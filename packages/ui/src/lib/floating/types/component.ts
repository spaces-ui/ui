import type * as React from 'react';
import type { UseFloatingMiddlewaresBootstrapOptions } from '../useFloatingMiddlewaresBootstrap';
import type {
  RestoreFocusType,
  UseFloatingWithInteractionsProps,
  UseFloatingWithInteractionsReturn,
} from '../useFloatingWithInteractions';
import type { OnPlacementChange } from './common';

/**
 * @private use aliases if a component needs to export the type
 */
export type FloatingContentRenderProp = (
  props: Pick<UseFloatingWithInteractionsReturn, 'onClose'>,
) => React.ReactNode;

/**
 * Common API for popup elements.
 *
 * @private
 */
export interface FloatingComponentProps
  extends UseFloatingMiddlewaresBootstrapOptions,
    Omit<UseFloatingWithInteractionsProps, 'placement' | 'middlewares'> {
  /**
   * Popup content.
   *
   * When the content is passed as a [render prop](https://react.dev/reference/react/cloneElement#passing-data-with-a-render-prop),
   * the function argument provides an `onClose` method that closes the popup
   * programmatically.
   */
  content?: React.ReactNode | FloatingContentRenderProp | undefined;
  /**
   * Target element. The popup appears next to it.
   *
   * > ⚠️ If this is a custom component, it must:
   * > 1. provide either `getRootRef` or `ref` (see `React.forwardRef()`) to get a reference to the DOM node;
   * > 2. accept DOM attributes and events.
   */
  children?: React.ReactElement | undefined;
  /**
   * Whether to autofocus the popup element during keyboard navigation.
   */
  autoFocus?: boolean | undefined;
  /**
   * Whether to return focus to the previously active element after the popup closes.
   */
  restoreFocus?: RestoreFocusType | undefined;
  /**
   * Overrides the default zIndex.
   */
  zIndex?: number | string | undefined;
  /**
   * document.body is used by default.
   */
  usePortal?: boolean | HTMLElement | React.RefObject<HTMLElement | null> | undefined;
  /**
   * Depending on the viewport, the position may change to a more suitable one
   * so the popup fits in the viewport.
   */
  onPlacementChange?: OnPlacementChange | undefined;
  /**
   * Event fired when the component hides/shows with the `hideWhenReferenceHidden` prop.
   *
   * > Note that the event is also fired on a new render of the component
   */
  onReferenceHiddenChange?: ((hidden: boolean) => void) | undefined;
  /**
   * Disables focus trapping.
   */
  disableFocusTrap?: boolean | undefined;
}
