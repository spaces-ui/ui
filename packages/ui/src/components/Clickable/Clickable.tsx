'use client';

import * as React from 'react';
import { classNames, noop } from '@spaces-ui/utils';
import { useFocusVisible } from '../../hooks/useFocusVisible';
import type { FocusVisibleModeProps } from '../../hooks/useFocusVisibleClassName';
import { useFocusVisibleClassName } from '../../hooks/useFocusVisibleClassName';
import { mergeCalls } from '../../lib/mergeCalls';
import { clickByKeyboardHandler } from '../../lib/utils';
import {
  RootComponent,
  type RootComponentExtendProps,
  type RootComponentProps,
} from '../RootComponent/RootComponent';
import { checkClickable } from './helpers';
import type { StateProps } from './useState';
import { ClickableLockStateContext, DEFAULT_ACTIVE_EFFECT_DELAY, useState } from './useState';
import styles from './Clickable.module.css';

export { checkClickable } from './helpers';

function nonClickableProps<T>({
  href,
  onClick,
  onClickCapture,
  activeClassName,
  hoverClassName,
  hasActive,
  hasHover,
  hovered,
  unlockParentHover,
  activated,
  activeEffectDelay,
  focusVisibleMode,
  DefaultComponent,
  Component,
  ...restProps
}: ClickableProps<T>) {
  return {
    Component: Component || DefaultComponent,
    ...restProps,
    lockStateContextValue: {
      lockHoverStateBubbling: undefined,
      lockActiveStateBubbling: undefined,
    },
  };
}

function useClickableProps<T>({
  baseClassName,
  focusVisibleMode = 'inside',
  activeClassName,
  hoverClassName,
  activeEffectDelay = DEFAULT_ACTIVE_EFFECT_DELAY,
  hasHover = true,
  hasActive = true,
  hovered,
  activated,
  hasHoverWithChildren,
  unlockParentHover,
  onPointerEnter,
  onPointerLeave,
  onPointerDown,
  onPointerCancel,
  onPointerUp,
  onBlur,
  onFocus,
  onKeyDown,
  DefaultComponent,
  disabled,
  ...restProps
}: ClickableProps<T>) {
  const { focusVisible, ...focusEvents } = useFocusVisible();
  const focusVisibleClassNames = useFocusVisibleClassName({ focusVisible, mode: focusVisibleMode });

  const {
    stateClassName,
    setLockHoverBubblingImmediate,
    setLockActiveBubblingImmediate,
    ...stateEvents
  } = useState({
    activeClassName,
    hoverClassName,
    activeEffectDelay,
    hasHover,
    hasActive,
    hovered,
    activated,
    disabled,
    unlockParentHover,
  });

  const handlers = mergeCalls(
    focusEvents,
    stateEvents,
    { onKeyDown: clickByKeyboardHandler },
    {
      onPointerEnter,
      onPointerLeave,
      onPointerDown,
      onPointerCancel,
      onPointerUp,
      onBlur,
      onFocus,
      onKeyDown,
    },
  );

  const lockStateContextValue = React.useMemo(
    () => ({
      lockHoverStateBubbling: hasHoverWithChildren ? noop : setLockHoverBubblingImmediate,
      lockActiveStateBubbling: setLockActiveBubblingImmediate,
    }),
    [setLockHoverBubblingImmediate, setLockActiveBubblingImmediate, hasHoverWithChildren],
  );

  return {
    baseClassName: classNames(
      baseClassName,
      styles.realClickable,
      focusVisibleClassNames,
      stateClassName,
    ),
    ...handlers,
    ...restProps,
    lockStateContextValue,
  };
}

function useProps<T>(props: ClickableProps<T>): RootComponentProps<T> &
  RootComponentExtendProps & {
    lockStateContextValue: {
      lockHoverStateBubbling: undefined | ((...args: any[]) => void);
      lockActiveStateBubbling: undefined | ((...args: any[]) => void);
    };
  } {
  const commonProps = component(props);
  const isClickable = checkClickable(props);

  const {
    baseClassName,
    disabled, // Ignore disabled from props, since it is handled in commonProps
    Component,
    ...restProps
  } = props;

  const nextProps = {
    baseClassName: classNames(baseClassName, styles.host),
    ...commonProps,
    ...restProps,
  };

  const clickableProps = useClickableProps({ ...nextProps, disabled });

  return isClickable ? clickableProps : nonClickableProps(nextProps);
}

export interface ClickableProps<T = HTMLElement>
  extends RootComponentProps<T>,
    RootComponentExtendProps,
    FocusVisibleModeProps,
    StateProps {
  /**
   * Component used when `onClick` is passed. Default: `"div"`.
   */
  DefaultComponent?: React.ElementType | undefined;
}

/**
 * Determines the right component and its props.
 *
 * - if Component is passed, use it
 * - with `href` it becomes `a`,
 * - with `onClick` it becomes a `div` with `role="button"` and `tabIndex="0"`.
 * - otherwise `div` is used.
 */
function component<T>({
  Component,
  DefaultComponent = 'div',
  onClick,
  onClickCapture,
  href,
  disabled,
}: ClickableProps<T>): RootComponentProps<T> {
  if (Component !== undefined) {
    return { Component, disabled };
  } else if (href !== undefined) {
    return {
      Component: 'a',

      /**
       * If the link is disabled, add accessibility attributes.
       *
       * - The `a` tag does not support the disabled attribute, so `aria-disabled` is used
       * - An `a` tag without `href` is not a link, so `role="link"` is added.
       *
       * @see https://w3c.github.io/html-aria/#example-communicate-a-disabled-link-with-aria.
       *
       */
      ...(disabled && {
        'aria-disabled': true,
        'role': 'link',
      }),
    };
  } else if (onClick !== undefined || onClickCapture !== undefined) {
    return {
      Component: DefaultComponent,
      role: 'button',
      ...(disabled ? { 'aria-disabled': true } : { tabIndex: 0 }),
    };
  }

  return {};
}

/**
 * Base clickable root component.
 *
 * - with `href` it becomes `a`,
 * - with `onClick` it becomes a `div` with `role="button"` and `tabIndex="0"`.
 * - otherwise `div` is used.
 *
 * Responsible for:
 *
 * - hover and active states
 * - component a11y.
 */
export const Clickable = <T,>(props: ClickableProps<T>): React.ReactNode => {
  const { lockStateContextValue, children, ...restProps } = useProps(props);

  return (
    <RootComponent {...restProps}>
      <ClickableLockStateContext.Provider value={lockStateContextValue}>
        {children}
      </ClickableLockStateContext.Provider>
    </RootComponent>
  );
};
