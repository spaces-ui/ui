import * as React from 'react';
import { getWindow, isHTMLElement } from '@spaces-ui/floating-ui/utils/dom';
import { debounce, noop } from '@spaces-ui/utils';
import { useNavTransition } from '../../../components/NavTransitionContext/NavTransitionContext';
import { useCustomEnsuredControl } from '../../../hooks/useEnsuredControl';
import { useGlobalOnClickOutside } from '../../../hooks/useGlobalOnClickOutside';
import { useStableCallback } from '../../../hooks/useStableCallback';
import { contains, getActiveElementByAnotherElement, useDOM } from '../../dom';
import { useIsomorphicLayoutEffect } from '../../useIsomorphicLayoutEffect';
import { autoUpdateFloatingElement, useFloating } from '../adapters';
import { convertFloatingDataToReactCSSProperties } from '../functions';
import type { UseFloatingOptions } from '../types/common';
import { DEFAULT_TRIGGER } from './constants';
import type {
  FloatingProps,
  ReferenceProps,
  ShownChangeReason,
  UseFloatingWithInteractionsProps,
  UseFloatingWithInteractionsReturn,
} from './types';
import { useResolveTriggerType } from './useResolveTriggerType';

type LocalState = { shown: boolean; reason?: ShownChangeReason };

const whileElementsMounted: UseFloatingOptions['whileElementsMounted'] = (...args) =>
  /* istanbul ignore next: no idea how to test */
  autoUpdateFloatingElement(...args, { elementResize: true });

/**
 * @private
 */
export const useFloatingWithInteractions = <T extends HTMLElement = HTMLElement>({
  trigger = DEFAULT_TRIGGER,

  // UseFloating
  placement: placementProp = 'bottom',
  strategy: strategyProp = 'fixed',
  middlewares,
  hideUntilPositioned = false,
  hoverDelay = 0,
  closeAfterClick = false,

  // disables
  disabled = false,
  disableInteractive = false,
  disableCloseOnClickOutside = false,
  disableCloseOnEscKey = false,
  ignoreClickOutside,
  ignoreIframeClickOutside,

  // uncontrolled
  defaultShown = false,

  // controlled
  shown: shownProp,
  onShownChange: onShownChangeProp,
  onShownChanged: onShownChangedProp,
}: UseFloatingWithInteractionsProps): UseFloatingWithInteractionsReturn<T> => {
  const memoizedValue = React.useMemo<LocalState | undefined>(
    () => (shownProp !== undefined ? { shown: shownProp } : undefined),
    [shownProp],
  );
  const { entering, animating } = useNavTransition();
  const { window: win } = useDOM();
  const [shownLocalState, setShownLocalState] = useCustomEnsuredControl<LocalState>({
    value: memoizedValue,
    disabled,
    defaultValue: { shown: defaultShown },
    onChange: useStableCallback(({ shown, reason }) => {
      if (onShownChangeProp) {
        onShownChangeProp(shown, reason);
      }
    }),
  });
  const onShownChanged = useStableCallback(onShownChangedProp ? onShownChangedProp : noop);
  const [shownFinalState, setShownFinalState] = React.useState(() => shownLocalState.shown);
  const [willBeHide, setWillBeHide] = React.useState(false);

  const hasCSSAnimation = React.useRef(false);

  const blockMouseEnterRef = React.useRef(false);
  const blockFocusRef = React.useRef(false);
  const blurTimeoutRef = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const handleCloseOnReferenceClickOutsideDisabled =
    disabled || disableCloseOnClickOutside || willBeHide || !shownLocalState.shown;
  const handleCloseOnFloatingClickOutsideDisabled =
    disableInteractive || handleCloseOnReferenceClickOutsideDisabled;

  const { triggerOnFocus, triggerOnClick, triggerOnHover } = useResolveTriggerType(trigger);

  // The `floating-ui` library
  const { placement, x, y, strategy, refs, middlewareData, isPositioned } = useFloating<T>({
    strategy: strategyProp,
    placement: placementProp,
    ...(hideUntilPositioned && { open: shownFinalState && !entering }),
    ...(middlewares !== undefined ? { middleware: middlewares } : {}),
    ...(!animating && { whileElementsMounted }),
  });

  const commitShownLocalState = React.useCallback(
    (nextShown: boolean, reason: ShownChangeReason) => {
      setShownLocalState((prevState) => {
        if (prevState.shown !== nextShown || prevState.reason !== reason) {
          return {
            shown: nextShown,
            reason,
          };
        }
        /* istanbul ignore next: a safeguard in case the state is already up to date when the update is called */
        return prevState;
      });
    },
    [setShownLocalState],
  );

  const [mouseEnterDelay, mouseLeaveDelay] =
    typeof hoverDelay === 'number' ? [hoverDelay, hoverDelay] : hoverDelay;

  const showWithDelay = React.useMemo(
    () => debounce(() => commitShownLocalState(true, 'hover'), mouseEnterDelay),
    [mouseEnterDelay, commitShownLocalState],
  );

  const hideWithDelay = React.useMemo(
    () => debounce(() => commitShownLocalState(false, 'hover'), mouseLeaveDelay),
    [mouseLeaveDelay, commitShownLocalState],
  );

  const handleFocusOnReference = useStableCallback(() => {
    // A repeated focus event results from a click on the reference element
    if (shownLocalState.shown) {
      if (!closeAfterClick && shownLocalState.reason === 'hover') {
        return;
      }
      commitShownLocalState(false, 'focus');
      return;
    }
    if (blockFocusRef.current) {
      /* istanbul ignore next: the web bug cannot be reproduced in Vitest (see onRestoreFocus) */
      blockFocusRef.current = false;
      return;
    }

    commitShownLocalState(true, 'focus');
  });

  const handleBlurOnReference = useStableCallback((event: React.FocusEvent) => {
    blockFocusRef.current = false;
    blockMouseEnterRef.current = false;

    if (!shownLocalState.shown) {
      clearTimeout(blurTimeoutRef.current);
      blurTimeoutRef.current = undefined;
      return;
    }

    const relatedTarget = event.relatedTarget;
    const blurTimeout = setTimeout(function waitWindowBlurFire() {
      blurTimeoutRef.current = undefined;

      const reference = refs.reference.current;
      // If the user left the current window while it was open,
      // do not close the popup element.
      /* istanbul ignore if: we cannot simulate leaving the current window */
      if (!relatedTarget && getActiveElementByAnotherElement(reference) === reference) {
        /* istanbul ignore next */
        return;
      }

      // If the user clicked the popup element, do not close it.
      // Note: for this the element must be focusable (for example, via `tabindex="-1"`).
      if (contains(refs.floating.current, relatedTarget) || contains(reference, relatedTarget)) {
        return;
      }

      commitShownLocalState(false, 'focus');
    });
    blurTimeoutRef.current = blurTimeout;
  });

  const handleClickOnReference = useStableCallback(() => {
    // The previous trigger (focus) already opened/closed the popup, ignore the call
    if (shownLocalState.reason === 'focus') {
      commitShownLocalState(shownLocalState.shown, 'click');
      return;
    }
    commitShownLocalState(!shownLocalState.shown, 'click');
  });

  const handleClickOnReferenceForOnlyClose = useStableCallback(() => {
    blockMouseEnterRef.current = true;
    commitShownLocalState(false, 'click');
  });

  const handleMouseEnterOnBoth = useStableCallback((event: React.MouseEvent<HTMLElement>) => {
    if (willBeHide && event.currentTarget === refs.floating.current) {
      return;
    }

    showWithDelay.cancel();
    hideWithDelay.cancel();

    if (!blockMouseEnterRef.current && !shownLocalState.shown) {
      showWithDelay();
    }
  });

  const handleMouseLeaveOnBothForHoverAndFocusStates = useStableCallback(
    (event: React.MouseEvent<HTMLElement>) => {
      if (willBeHide && event.currentTarget === refs.floating.current) {
        return;
      }

      blockFocusRef.current = false;
      blockMouseEnterRef.current = false;

      if (triggerOnHover) {
        showWithDelay.cancel();
        hideWithDelay.cancel();

        hideWithDelay();
      }
    },
  );

  const handleFloatingAnimationStart = () => {
    hasCSSAnimation.current = true;
  };

  const handleFloatingAnimationEnd = () => {
    if (willBeHide) {
      setShownFinalState(false);
      setWillBeHide(false);
      onShownChanged(false, shownLocalState.reason);
    }
  };

  const handleOnClose = React.useCallback(() => {
    blockFocusRef.current = true;
    commitShownLocalState(false, 'callback');
  }, [commitShownLocalState]);

  const handleRestoreFocus: UseFloatingWithInteractionsReturn['onRestoreFocus'] = React.useCallback(
    (restoreFocus = true) => {
      if (!restoreFocus) {
        return false;
      }
      if (restoreFocus === true) {
        return triggerOnFocus ? blockFocusRef.current : true;
      } else if (restoreFocus === 'anchor-element') {
        return refs.reference.current as HTMLElement;
      } else if (restoreFocus instanceof HTMLElement) {
        return restoreFocus;
      }
      return false;
    },
    [refs.reference, triggerOnFocus],
  );

  const handleEscapeKeyDown = React.useCallback(() => {
    blockFocusRef.current = true;
    commitShownLocalState(false, 'escape-key');
  }, [commitShownLocalState]);

  const handleClickOutside = React.useCallback(() => {
    blockFocusRef.current = true;
    commitShownLocalState(false, 'click-outside');
  }, [commitShownLocalState]);

  useGlobalOnClickOutside(
    (event) => {
      if (!ignoreClickOutside?.(event)) {
        handleClickOutside();
      }
    },
    handleCloseOnReferenceClickOutsideDisabled ? null : refs.reference,
    handleCloseOnFloatingClickOutsideDisabled ? null : refs.floating,
  );

  useIsomorphicLayoutEffect(
    function setGlobalBlurForIframeClickOutside() {
      if (!win || !shownFinalState || disabled || disableCloseOnClickOutside) {
        return;
      }

      let activeElementCheckTimeout: number | undefined;
      let activeIframeCheckInterval: number | undefined;

      const stopMonitoringActiveElement = () => {
        clearTimeout(activeElementCheckTimeout);
        clearInterval(activeIframeCheckInterval);
        activeElementCheckTimeout = undefined;
        activeIframeCheckInterval = undefined;
      };

      const checkActiveElement = (closeOutsideIframe = true) => {
        const reference = refs.reference.current;
        const floating = refs.floating.current;
        const activeElement = win.document.activeElement;
        if (!activeElement || activeElement.tagName !== 'IFRAME') {
          clearInterval(activeIframeCheckInterval);
          activeIframeCheckInterval = undefined;
          return;
        }

        if (
          !contains(floating, activeElement) &&
          !(reference && contains(reference, activeElement))
        ) {
          if (!closeOutsideIframe || ignoreIframeClickOutside?.()) {
            return;
          }

          blockFocusRef.current = true;
          commitShownLocalState(false, 'click-outside');
          stopMonitoringActiveElement();
          return;
        }

        if (activeIframeCheckInterval === undefined) {
          activeIframeCheckInterval = win.setInterval(checkActiveElement, 100);
        }
      };

      const handleGlobalBlurForIframeClick = () => {
        if (triggerOnFocus && blurTimeoutRef.current !== undefined) {
          clearTimeout(activeElementCheckTimeout);
          activeElementCheckTimeout = win.setTimeout(() => {
            activeElementCheckTimeout = undefined;
            checkActiveElement(false);
          }, 0);
          return;
        }

        clearTimeout(activeElementCheckTimeout);
        activeElementCheckTimeout = win.setTimeout(() => {
          activeElementCheckTimeout = undefined;
          checkActiveElement();
        }, 0);
      };

      win.addEventListener('blur', handleGlobalBlurForIframeClick);
      return () => {
        stopMonitoringActiveElement();
        win.removeEventListener('blur', handleGlobalBlurForIframeClick);
      };
    },
    [
      win,
      shownFinalState,
      triggerOnFocus,
      blurTimeoutRef,
      disabled,
      disableCloseOnClickOutside,
      ignoreIframeClickOutside,
      refs.reference,
      refs.floating,
      commitShownLocalState,
    ],
  );

  useIsomorphicLayoutEffect(
    /**
     * If the user left the active window and:
     * 1. the target element was focused;
     * 2. the popup element was closed;
     * then focus must be locked when the user comes back. Otherwise the popup element
     * would appear.
     */
    function setGlobalBlurForTriggerOnFocus() {
      if (!triggerOnFocus || !refs.reference.current) {
        return;
      }

      const handleGlobalBlur = () => {
        /* istanbul ignore next */
        const reference = refs.reference.current;
        /* istanbul ignore if: we cannot simulate leaving the current window */
        if (
          !shownLocalState.shown &&
          isHTMLElement(reference) &&
          reference === getActiveElementByAnotherElement(reference)
        ) {
          /* istanbul ignore next */
          blockFocusRef.current = true;
        }
      };

      const win = getWindow(refs.reference.current);
      win.addEventListener('blur', handleGlobalBlur);
      return () => {
        win.removeEventListener('blur', handleGlobalBlur);
      };
    },
    [triggerOnFocus, refs.reference, shownLocalState],
  );

  useIsomorphicLayoutEffect(
    function resolveShownStates() {
      if (willBeHide || shownLocalState.shown === shownFinalState) {
        return;
      }

      if (shownLocalState.shown) {
        setShownFinalState(true);
        onShownChanged(true, shownLocalState.reason);
      } else if (hasCSSAnimation.current) {
        setWillBeHide(true);
      } else {
        setShownFinalState(false);
      }

      return () => {
        clearTimeout(blurTimeoutRef.current);
        blurTimeoutRef.current = undefined;
      };
    },
    [shownLocalState, shownFinalState, willBeHide, onShownChanged],
  );

  const referenceProps: ReferenceProps = {};
  const floatingProps: FloatingProps = { style: {} };

  if (shownFinalState) {
    floatingProps.style = convertFloatingDataToReactCSSProperties({
      strategy,
      x,
      y,
      middlewareData,
    });

    if (hideUntilPositioned && !isPositioned) {
      floatingProps.style.visibility = 'hidden';
    }

    if (disableInteractive) {
      floatingProps.style.pointerEvents = 'none';
    }
  }

  if (triggerOnFocus) {
    referenceProps.onFocus = handleFocusOnReference;
    referenceProps.onBlur = handleBlurOnReference;
  }

  if (triggerOnClick) {
    referenceProps.onClick = handleClickOnReference;
  }

  if (triggerOnHover) {
    referenceProps.onMouseOver = handleMouseEnterOnBoth;

    if (closeAfterClick && !triggerOnClick) {
      referenceProps.onClick = handleClickOnReferenceForOnlyClose;
    }

    if (!disableInteractive) {
      floatingProps.onMouseOver = handleMouseEnterOnBoth;
    }
  }

  if (triggerOnHover || triggerOnFocus) {
    referenceProps.onMouseLeave = handleMouseLeaveOnBothForHoverAndFocusStates;

    if (!disableInteractive) {
      floatingProps.onMouseLeave = handleMouseLeaveOnBothForHoverAndFocusStates;
    }
  }

  if (shownFinalState) {
    floatingProps.onAnimationStart = handleFloatingAnimationStart;
    floatingProps.onAnimationEnd = handleFloatingAnimationEnd;
  }

  return {
    placement,
    shown: shownFinalState && !entering,
    willBeHide,
    refs,
    referenceProps,
    floatingProps,
    middlewareData,
    onClose: handleOnClose,
    onClickOutside: handleClickOutside,
    // FocusTrap already detects ESC presses, so the event name contains the specific key code
    // instead of just onKeyDown.
    onEscapeKeyDown: !shownFinalState || disableCloseOnEscKey ? undefined : handleEscapeKeyDown,
    // [Working around a FocusTrap bug]
    //
    // If you focus the target element with a click and then click outside
    // the target and popup elements, there is flickering, because FocusTrap
    // restores focus, so the popup element is shown again by
    // `handleFocusOnReference` and then hidden by `handleBlurOnReference`.
    onRestoreFocus: handleRestoreFocus,
  };
};
