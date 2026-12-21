import type * as React from 'react';
import {
  hasAccessibleName,
  hasOwnInteractiveSemantics,
  supportsAriaExpanded,
} from '../lib/accessibility';
import { clickByKeyboardHandler, isValidNotReactFragmentElement } from '../lib/utils';
import { COMMON_WARNINGS, warnOnce } from '../lib/warnOnce';
import { usePatchChildren } from './usePatchChildren';

const warn = warnOnce('useReferenceElement');

/**
 * Turns a non-interactive trigger into a button.
 *
 * Floating components add `aria-expanded` and a click handler to the trigger, but not a role or
 * focusability. On a `div` this gives an element that cannot be reached with the keyboard, and
 * an `aria-allowed-attr` violation: a state without the role it belongs to.
 *
 * The role and `tabIndex` are added only to an element without its own interactive semantics and with an accessible
 * name. If the role is set explicitly or the element is a native control, the decision was made by the consumer or
 * the platform and must not be overridden. A nameless button is no better than a `div`: it becomes a tab
 * stop that announces nothing. In both cases the only thing left is to remove the invalid attribute.
 */
function enhanceNonInteractiveReference<
  Props extends {
    'aria-expanded'?: unknown;
    'onClick'?: unknown;
  },
>(element: React.ReactElement, injectProps: Props | undefined): Props | undefined {
  if (!injectProps || injectProps['aria-expanded'] === undefined) {
    return injectProps;
  }

  if (supportsAriaExpanded(element)) {
    return injectProps;
  }

  const elementProps = (element.props ?? {}) as React.AriaAttributes & {
    children?: React.ReactNode;
    tabIndex?: number;
    title?: string;
  };
  const openedByClick = typeof injectProps.onClick === 'function';
  const canBecomeButton = openedByClick && hasAccessibleName(elementProps);

  if (hasOwnInteractiveSemantics(element) || !canBecomeButton) {
    if (process.env.NODE_ENV === 'development') {
      warn(COMMON_WARNINGS.a11y['aria-allowed-attr'], 'error');
    }

    const { 'aria-expanded': omittedAriaExpanded, ...restInjectProps } = injectProps;

    return restInjectProps as Props;
  }

  return {
    ...injectProps,
    role: 'button',
    tabIndex: elementProps.tabIndex ?? 0,
    onKeyDown: clickByKeyboardHandler,
  };
}

export const useReferenceElement = <ElementType extends HTMLElement = HTMLElement>(
  ...args: Parameters<typeof usePatchChildren<ElementType>>
) => {
  const [children, injectProps, externRef] = args;
  const child = isValidNotReactFragmentElement(children) ? children : <span>{children}</span>;

  const [, patchedChild] = usePatchChildren(
    child,
    enhanceNonInteractiveReference(child, injectProps),
    externRef,
  );

  return patchedChild;
};
