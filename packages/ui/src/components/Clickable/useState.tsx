/* eslint-disable jsdoc/require-jsdoc */

import * as React from 'react';
import { classNames, noop } from '@spaces-ui/utils';
import { mergeCalls } from '../../lib/mergeCalls';
import { useStateWithDelay } from './useStateWithDelay';

export interface StateProps {
  /**
   * Whether the component reacts to the `hover` state.
   */
  hasHover?: boolean | undefined;
  /**
   * Lets you control the `hovered` state from outside.
   */
  hovered?: boolean | undefined;
  /**
   * Lets you control the `activated` state from outside.
   */
  activated?: boolean | undefined;
  /**
   * Whether the component reacts to the `active` state.
   */
  hasActive?: boolean | undefined;

  /**
   * Disables the component. When it becomes `disabled`, the internal `hovered` state
   * is reset so it does not "stick" after returning to the active state
   * (for example, when the cursor left the disabled element without firing
   * `pointerleave`, which is typical for native `<button disabled>`).
   */
  disabled?: boolean | undefined;

  /**
   * Lets the parent component
   * have the `hovered` state when hovering
   * any child element.
   * By default the parent's hovered state is reset.
   *
   * Set on the parent component.
   *
   * @example
   * <Tappable hasHoverWithChildren>
   *   <IconButton />
   *   <IconButton />
   *   <IconButton />
   * </Tappable>
   */
  hasHoverWithChildren?: boolean | undefined;

  /**
   * Lets the parent component show the hovered state when hovering
   * the current child component.
   *
   * Set on the child component.
   *
   * @example
   * <Tappable>
   *   <IconButton unlockParentHover />
   *   <IconButton unlockParentHover />
   *   <IconButton />
   * </Tappable>
   */
  unlockParentHover?: boolean | undefined;

  /**
   * Duration of the `active` state.
   */
  activeEffectDelay?: number | undefined;

  /**
   * Highlight style of the `active` state.
   */
  activeClassName?: string | undefined;

  /**
   * Highlight style of the `hover` state.
   */
  hoverClassName?: string | undefined;
}

export const DEFAULT_ACTIVE_EFFECT_DELAY = 600;

const ACTIVE_DELAY = 70;

interface UseHoverProps extends Pick<StateProps, 'hovered' | 'hasHover' | 'disabled'> {
  /**
   * Blocks state activation.
   */
  lockState?: boolean | undefined;
  setParentStateLock?: ((v: boolean) => void) | undefined;
}

/**
 * Handles hovering the component, ignores touch events.
 */
export function useHover({
  hovered,
  hasHover = true,
  disabled = false,
  lockState = false,
  setParentStateLock = noop,
}: UseHoverProps = {}) {
  const [hoveredStateLocal, setHoveredStateLocal] = React.useState(false);

  const prevIsHoveredRef = React.useRef<boolean | undefined>(undefined);

  React.useEffect(() => {
    if (!hasHover) {
      setHoveredStateLocal(false);
      prevIsHoveredRef.current = false;
      setParentStateLock(false);
    }
  }, [hasHover, setParentStateLock]);

  // A disabled component does not receive pointer events (for example,
  // a native `<button disabled>`), so `pointerleave` may not fire
  // and `hoveredStateLocal` stays `true`. Reset it when becoming
  // `disabled` so hover does not "stick" after returning to the active state.
  React.useEffect(() => {
    if (disabled) {
      setHoveredStateLocal(false);
      prevIsHoveredRef.current = false;
      setParentStateLock(false);
    }
  }, [disabled, setParentStateLock]);

  const handleHover = React.useCallback(
    (isHover: boolean) => {
      setHoveredStateLocal(isHover);

      const isHovered =
        hovered ??
        calculateStateValue({
          hasState: hasHover,
          isLocked: lockState,
          stateValueLocal: isHover,
        });

      // the check reduces how often the parent context
      // state is updated
      if (isHovered !== prevIsHoveredRef.current) {
        prevIsHoveredRef.current = isHovered;
        setParentStateLock(isHovered);
      }
    },
    [setParentStateLock, hasHover, hovered, lockState],
  );

  const onPointerEnter: React.PointerEventHandler<any> = (e) => {
    if (e.pointerType === 'touch') {
      return;
    }

    handleHover(true);
  };

  const onPointerLeave = () => {
    handleHover(false);
  };

  const isHovered =
    hovered ??
    calculateStateValue({
      hasState: hasHover,
      isLocked: lockState,
      stateValueLocal: hoveredStateLocal,
    });

  return {
    isHovered,
    onPointerEnter: hasHover ? onPointerEnter : noop,
    onPointerLeave: hasHover ? onPointerLeave : noop,
  };
}

interface UseActiveProps
  extends Pick<StateProps, 'activated' | 'activeEffectDelay' | 'hasActive' | 'disabled'> {
  /**
   * Blocks state activation.
   */
  lockState: boolean;
  setParentStateLock: (v: boolean) => void;
}

/**
 * Handles component activation.
 */
function useActive({
  activated,
  activeEffectDelay,
  hasActive = true,
  disabled = false,
  lockState,
  setParentStateLock,
}: UseActiveProps) {
  // pass setParentStateLock so it is called together with setting the state;
  // if setting is delayed with delay, the call is delayed too
  const [activatedState, setActivated] = useStateWithDelay<boolean>(false, 0, setParentStateLock);

  // List of presses that do not need to be canceled
  const pointersUpRef = React.useRef<Set<number>>(null);
  if (pointersUpRef.current === null) {
    pointersUpRef.current = new Set<number>();
  }

  React.useEffect(() => {
    if (lockState || !hasActive || disabled) {
      // Reset setActivated if lockState, !hasActive or disabled is detected.
      // A disabled component does not receive pointer events, so
      // `pointerup`/`pointercancel` may not fire and `activatedState`
      // stays `true`; reset it so active does not "stick" after
      // returning to the active state.
      setActivated(false);
    }
  }, [lockState, hasActive, disabled, setActivated]);

  const onPointerDown = () => {
    if (lockState) {
      return;
    }

    setActivated(true, ACTIVE_DELAY);
    // set the lock intentionally, because the setActivated call is delayed
    // and with a delayed setActivated, setParentStateLock is also called later
    // the parent will now handle the same PointerDown event too
    // if we do not lock the parent's activatedState now, the parent will set the active state
    setParentStateLock(true);
  };

  const onPointerCancel: React.PointerEventHandler = (e) => {
    if (pointersUpRef.current!.has(e.pointerId)) {
      pointersUpRef.current!.delete(e.pointerId);
      return;
    }

    setActivated(false);
  };

  const onPointerUp: React.PointerEventHandler = (e) => {
    pointersUpRef.current!.add(e.pointerId);

    if (lockState) {
      return;
    }

    setActivated(true);
    setActivated(false, activeEffectDelay);
  };

  const isActivated =
    activated ??
    calculateStateValue({
      hasState: hasActive,
      isLocked: lockState,
      stateValueLocal: activatedState,
    });

  return {
    isActivated,
    onPointerLeave: hasActive ? onPointerCancel : noop,
    onPointerDown: hasActive ? onPointerDown : noop,
    onPointerCancel: hasActive ? onPointerCancel : noop,
    onPointerUp: hasActive ? onPointerUp : noop,
  };
}

interface ClickableLockStateContextInterface {
  lockHoverStateBubbling?: ((v: boolean) => void) | undefined;
  lockActiveStateBubbling?: ((v: boolean) => void) | undefined;
}

export const ClickableLockStateContext: React.Context<ClickableLockStateContextInterface> =
  React.createContext<ClickableLockStateContextInterface>({
    lockHoverStateBubbling: undefined,
    lockActiveStateBubbling: undefined,
  });

/**
 * Locks the state from bubbling.
 */
function useLockState(
  setParentStateLockBubbling: (v: boolean) => void,
): readonly [boolean, (v: boolean) => void, (...args: any[]) => void] {
  const [lockState, setLockState] = React.useState(false);

  const setStateLockBubblingImmediate = React.useCallback(
    (isLock: boolean) => {
      setLockState(isLock);
      setParentStateLockBubbling(isLock);
    },
    [setParentStateLockBubbling],
  );

  return [lockState, setParentStateLockBubbling, setStateLockBubblingImmediate] as const;
}

/**
 * Manages the component state.
 */
export function useState({
  hovered,
  hasHover,
  disabled,
  activated,
  hasActive,
  activeEffectDelay,
  unlockParentHover,
  hoverClassName,
  activeClassName,
}: StateProps): {
  stateClassName: string;
  setLockHoverBubblingImmediate: (...args: any[]) => void;
  setLockActiveBubblingImmediate: (...args: any[]) => void;
} {
  const { lockHoverStateBubbling = noop, lockActiveStateBubbling = noop } =
    React.useContext(ClickableLockStateContext);

  const [lockHoverState, setParentStateLockHoverBubbling, setLockHoverBubblingImmediate] =
    useLockState(unlockParentHover ? noop : lockHoverStateBubbling);
  const [lockActiveState, setParentStateLockActiveBubbling, setLockActiveBubblingImmediate] =
    useLockState(lockActiveStateBubbling);

  const { isHovered, ...hoverEvent } = useHover({
    hasHover,
    hovered,
    disabled,
    lockState: lockHoverState,
    setParentStateLock: setParentStateLockHoverBubbling,
  });

  const { isActivated, ...activeEvent } = useActive({
    activated,
    hasActive,
    activeEffectDelay,
    disabled,
    lockState: lockActiveState,
    setParentStateLock: setParentStateLockActiveBubbling,
  });

  const stateClassName = classNames(isHovered && hoverClassName, isActivated && activeClassName);
  const handlers = mergeCalls(hoverEvent, activeEvent);

  return {
    stateClassName,
    setLockHoverBubblingImmediate,
    setLockActiveBubblingImmediate,
    ...handlers,
  };
}

// Shared function that determines the final active/hovered state
function calculateStateValue({
  hasState,
  isLocked,
  stateValueLocal,
}: {
  hasState: boolean;
  isLocked: boolean;
  stateValueLocal: boolean;
}): boolean {
  return hasState && !isLocked && stateValueLocal;
}
