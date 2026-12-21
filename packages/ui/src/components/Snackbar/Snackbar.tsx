'use client';

import { useContext } from 'react';
import * as React from 'react';
import { classNames, noop } from '@spaces-ui/utils';
import { useConfigDirection } from '../../hooks/useConfigDirection';
import { useExternRef } from '../../hooks/useExternRef';
import { useFocusWithin } from '../../hooks/useFocusWithin';
import { useGlobalEscKeyDown } from '../../hooks/useGlobalEscKeyDown';
import { useMediaQueries } from '../../hooks/useMediaQueries';
import { useMergeProps } from '../../hooks/useMergeProps';
import { usePlatform } from '../../hooks/usePlatform';
import { SnackbarsContainerContext } from '../../hooks/useSnackbarManager/components/SnackbarsContainerContext';
import { useStableCallback } from '../../hooks/useStableCallback';
import { useCSSKeyframesAnimationController } from '../../lib/animation';
import { callMultiple } from '../../lib/callMultiple';
import { getRelativeBoundingClientRect } from '../../lib/dom';
import { UIPanGestureRecognizer } from '../../lib/touch';
import { useIsomorphicLayoutEffect } from '../../lib/useIsomorphicLayoutEffect';
import type { HasDataAttribute, HasRootRef, HTMLAttributesWithRootRef } from '../../types';
import { Button } from '../Button/Button';
import { RootComponent } from '../RootComponent/RootComponent';
import { Basic, type BasicProps } from './subcomponents/Basic/Basic';
import type { ShiftData, SnackbarPlacement } from './types';
import {
  getInitialShiftData,
  getMovedShiftData,
  resolveOffsetYCssStyle,
  shouldBeClosedByShiftData,
} from './utils';
import styles from './Snackbar.module.css';
import stylesEpicGlobal from '../Epic/Epic.global.module.css';

export type { BasicProps as SnackbarBasicProps };

const placementClassNames = {
  'top-start': styles.placementTopStart,
  'top': styles.placementTop,
  'top-end': styles.placementTopEnd,
  'bottom-start': styles.placementBottomStart,
  'bottom': styles.placementBottom,
  'bottom-end': styles.placementBottomEnd,
};

const animationStateClassNames = {
  enter: styles.stateEnter,
  entering: styles.stateEntering,
  entered: styles.stateEntered,
  exit: styles.stateExit,
  exiting: styles.stateExiting,
  exited: undefined,
};

export type SnackbarCloseReason = 'swipe' | 'timeout' | 'click-action' | 'escape-key' | 'manual';

export interface SnackbarProps
  extends Omit<HTMLAttributesWithRootRef<HTMLDivElement>, 'role'>,
    BasicProps {
  /**
   * Props that can be passed into the component:
   * - `root`: props passed to the component root;
   * - `action`: props passed to the action button.
   */
  slotProps?:
    | {
        root?:
          | (Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> &
              HasRootRef<HTMLDivElement> &
              HasDataAttribute)
          | undefined;
        action?:
          | (React.HTMLAttributes<HTMLElement> & HasRootRef<HTMLElement> & HasDataAttribute)
          | undefined;
      }
    | undefined;
  /**
   * Sets the component placement.
   *
   * > Note: in mobile mode:
   * > - `"top-start"`/`"top-end"` become `"top"`, so the behavior resembles native
   * >   notifications;
   * > - `"bottom"` becomes `"bottom-start"`, to avoid triggering system
   * >   features such as **Pull To Refresh** and **One-handed mode**.
   * > - `"bottom-start"`/`"bottom-end"` are dismissed by swiping in either direction
   * >   along the horizontal axis.
   */
  placement?: SnackbarPlacement | undefined;
  /**
   * Name of the action button in the notification
   * Cannot be used together with `subtitle`.
   */
  action?: React.ReactNode | undefined;
  /**
   * Called when the action button is clicked.
   */
  onActionClick?: ((event: React.MouseEvent) => void) | undefined;
  /**
   * Time in milliseconds after which the bar hides.
   */
  duration?: number | null | undefined;
  /**
   * Notification close handler.
   */
  onClose?: ((reason: SnackbarCloseReason) => void) | undefined;
  /**
   * Notification close handler called after the animation ends.
   */
  onClosed: () => void;
  /**
   * Bottom offset. Used to position the element when the Snackbar should not cover important interface elements when it appears.
   */
  offsetY?: React.CSSProperties['bottom'] | undefined;
  /**
   * For controlled management of the snackbar open state.
   */
  open?: boolean | undefined;
}

/**
 * @see https://spaces-ui.github.io/ui/components/snackbar
 */
export const Snackbar: React.FC<SnackbarProps> & { Basic: typeof Basic } = ({
  placement = 'bottom-start',
  children,
  layout,
  action,
  before,
  after,
  duration = 4000,
  onActionClick: onActionClickProp,
  onClosed,
  onClose: onCloseProp,
  mode = 'default',
  subtitle,
  offsetY,
  getRootRef: getRootRefProp,
  ref: refProp,

  slotProps,
  open: openProp,
  id,
  ...restProps
}: SnackbarProps) => {
  const { getRootRef, ...rootRest } = useMergeProps(
    {
      getRootRef: getRootRefProp,
      ...restProps,
    },
    slotProps?.root,
  );

  const { onClick: onActionClick, ...actionRest } = useMergeProps(
    {
      onClick: onActionClickProp,
    },
    slotProps?.action,
  );

  const onClose = useStableCallback(onCloseProp || noop);

  const platform = usePlatform();
  const {
    isInsideContainer,
    onOpen,
    onClosed: onClosedFromContext,
  } = useContext(SnackbarsContainerContext);

  const [open, setOpen] = React.useState(openProp !== undefined ? openProp : true);
  const [touched, setTouched] = React.useState(false);

  const direction = useConfigDirection();
  const isRtl = direction === 'rtl';

  const rootRef = useExternRef(getRootRef, refProp);
  const focused = useFocusWithin(rootRef);
  const inRef = React.useRef<HTMLDivElement>(null);
  const panGestureRecognizer = React.useRef<UIPanGestureRecognizer | null>(null);

  const shiftDataRef = React.useRef<ShiftData | null>(null);

  const rafRef = React.useRef<ReturnType<typeof requestAnimationFrame> | null>(null);
  const closeTimeoutIdRef = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const mediaQueries = useMediaQueries();
  const [animationState, animationHandlers] = useCSSKeyframesAnimationController(
    open ? 'enter' : 'exit',
    {
      onEnter: id ? () => onOpen(id) : undefined,
      onExited: callMultiple(onClosed, id ? () => onClosedFromContext(id) : undefined),
    },
    false,
    true,
  );

  useIsomorphicLayoutEffect(
    function updateForceOpen() {
      if (openProp !== undefined) {
        if (!openProp) {
          onClose?.('manual');
        }
        setOpen(openProp);
      }
    },
    [openProp, onClose],
  );

  const clearRAF = React.useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const updateShiftAxisCSSProperties = React.useCallback(
    (x: number | null, y: number | null, direction: number | null) => {
      rafRef.current = requestAnimationFrame(() => {
        if (rootRef.current) {
          x === null
            ? rootRef.current.style.removeProperty('--spaces_internal--snackbar_shift_x')
            : rootRef.current.style.setProperty('--spaces_internal--snackbar_shift_x', `${x}px`);
          y === null
            ? rootRef.current.style.removeProperty('--spaces_internal--snackbar_shift_y')
            : rootRef.current.style.setProperty('--spaces_internal--snackbar_shift_y', `${y}px`);
          direction === null
            ? rootRef.current.style.removeProperty('--spaces_internal--snackbar_direction')
            : /* istanbul ignore next: TODO to test this case, mock useMediaQueries() to override mediaQueries.smallTabletPlus.matches */
              rootRef.current.style.setProperty(
                '--spaces_internal--snackbar_direction',
                `${direction}`,
              );
        }
      });
    },
    [rootRef],
  );

  const close = React.useCallback(
    (reason: SnackbarCloseReason) => {
      onClose?.(reason);
      if (openProp === undefined) {
        setOpen(false);
      }
    },
    [onClose, openProp],
  );

  const handleActionClick = (event: React.MouseEvent) => {
    close('click-action');
    if (action) {
      onActionClick?.(event as React.MouseEvent<HTMLElement>);
    }
  };

  const handleTouchStart = (event: React.UIEvent<HTMLDivElement>) => {
    panGestureRecognizer.current = new UIPanGestureRecognizer();
    panGestureRecognizer.current.setStartCoords(event.nativeEvent);
    shiftDataRef.current = getInitialShiftData(
      rootRef.current!.offsetWidth,
      rootRef.current!.offsetHeight,
      mediaQueries,
    );
    setTouched(true);
  };

  const handleTouchMove = (event: React.UIEvent<HTMLDivElement>) => {
    if (shiftDataRef.current && panGestureRecognizer.current) {
      panGestureRecognizer.current.setInitialTimeOnce();
      panGestureRecognizer.current.setEndCoords(event.nativeEvent);
      shiftDataRef.current = getMovedShiftData(
        placement,
        shiftDataRef.current,
        panGestureRecognizer.current.delta(),
        isRtl,
      );

      if (shiftDataRef.current.shifted) {
        updateShiftAxisCSSProperties(
          shiftDataRef.current.x,
          shiftDataRef.current.y,
          shiftDataRef.current.direction,
        );
      }
    }
  };

  const handleTouchEnd = () => {
    if (
      touched &&
      shiftDataRef.current &&
      panGestureRecognizer.current &&
      shouldBeClosedByShiftData(
        placement,
        shiftDataRef.current,
        getRelativeBoundingClientRect(rootRef.current!, inRef.current!),
        panGestureRecognizer.current.velocity(),
        isRtl,
      )
    ) {
      close('swipe');
    }

    setTouched(false);
  };

  useIsomorphicLayoutEffect(
    function closeAfterDelay() {
      if (!open || focused || touched || animationState !== 'entered' || !duration) {
        return;
      }
      const onTimeout = () => close('timeout');

      closeTimeoutIdRef.current = setTimeout(onTimeout, duration);
      return function preventCloseAfterDelayOnUnmount() {
        clearTimeout(closeTimeoutIdRef.current);
      };
    },
    [open, focused, touched, animationState, close, duration],
  );

  useIsomorphicLayoutEffect(
    function clearUserInteractionDataAfterTouchEnd() {
      if (!touched) {
        clearRAF();
        shiftDataRef.current = null;
        panGestureRecognizer.current = null;

        if (open) {
          updateShiftAxisCSSProperties(null, null, null);
        }
      }
    },
    [touched, open, updateShiftAxisCSSProperties, clearRAF],
  );

  React.useEffect(() => clearRAF, [clearRAF]);

  const onEscKeyDown = React.useCallback(() => close('escape-key'), [close]);

  useGlobalEscKeyDown(open, onEscKeyDown);

  if (animationState === 'exited') {
    return null;
  }

  return (
    <RootComponent
      id={id}
      role="presentation"
      baseClassName={classNames(
        styles.host,
        stylesEpicGlobal.snackbarHost,
        !isInsideContainer && styles.fixed,
        platform === 'ios' && styles.ios,
        touched && styles.touched,
        placementClassNames[placement],
        animationStateClassNames[animationState],
        isRtl && styles.rtl,
      )}
      baseStyle={resolveOffsetYCssStyle(placement, offsetY)}
      getRootRef={rootRef}
      {...rootRest}
    >
      <div
        role="alert"
        className={styles.in}
        ref={inRef}
        // mobile
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        // desktop
        onMouseDown={handleTouchStart}
        onMouseMove={handleTouchMove}
        onMouseUp={handleTouchEnd}
        onMouseLeave={handleTouchEnd}
        {...animationHandlers}
      >
        <Basic
          mode={mode}
          layout={layout}
          before={before}
          after={after}
          subtitle={subtitle}
          action={
            action && (
              <Button
                align="left"
                mode="link"
                appearance={
                  mode === 'dark' ? /* istanbul ignore next: covered by e2e */ 'overlay' : 'accent'
                }
                size="s"
                onClick={handleActionClick}
                {...actionRest}
              >
                {action}
              </Button>
            )
          }
        >
          {children}
        </Basic>
      </div>
    </RootComponent>
  );
};

Snackbar.Basic = Basic;
