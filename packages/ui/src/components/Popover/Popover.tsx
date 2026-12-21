'use client';

import * as React from 'react';
import { useReferenceElement } from '../../hooks/useReferenceElement';
import type {
  FloatingComponentProps,
  FloatingContentRenderProp,
  OnShownChange,
} from '../../lib/floating';
import type { HasDataAttribute, HTMLAttributesWithRootRef } from '../../types';
import type { FloatingArrowProps as FloatingArrowPropsPrivate } from '../FloatingArrow/FloatingArrow';
import { usePopover } from './usePopover';

/**
 * @alias
 * @public
 */
export type PopoverArrowProps = Omit<
  FloatingArrowPropsPrivate,
  'getRootRef' | 'coords' | 'placement' | 'Icon'
>;

/**
 * @alias
 * @public
 */
export type PopoverOnShownChange = OnShownChange;

/**
 * @alias
 * @public
 */
export type PopoverContentRenderProp = FloatingContentRenderProp;

type AllowedFloatingComponentProps = Pick<
  FloatingComponentProps,
  | 'arrow'
  | 'arrowHeight'
  | 'arrowPadding'
  | 'placement'
  | 'onPlacementChange'
  | 'trigger'
  | 'content'
  | 'hoverDelay'
  | 'closeAfterClick'
  | 'offsetByMainAxis'
  | 'offsetByCrossAxis'
  | 'defaultShown'
  | 'shown'
  | 'onShownChange'
  | 'onShownChanged'
  | 'usePortal'
  | 'sameWidth'
  | 'hideWhenReferenceHidden'
  | 'onReferenceHiddenChange'
  | 'disabled'
  | 'disableInteractive'
  | 'disableCloseOnClickOutside'
  | 'disableCloseOnEscKey'
  | 'autoFocus'
  | 'restoreFocus'
  | 'children'
  | 'zIndex'
  | 'disableFlipMiddleware'
  | 'disableShiftMiddleware'
  | 'customMiddlewares'
  | 'strategy'
  | 'disableFocusTrap'
>;

/**
 * @public
 */
export interface PopoverProps
  extends Omit<AllowedFloatingComponentProps, 'autoFocus'>,
    Omit<HTMLAttributesWithRootRef<HTMLDivElement>, keyof FloatingComponentProps> {
  /**
   * Disables the default styling of the popup element.
   *
   * For `content`:
   * - _background_
   * - _border-radius_
   * - _box-shadow_.
   *
   * For `arrow`:
   * - _color_.
   *
   * Use it when you need your own styling. For `arrow`, _color_ can be
   * set with `arrowProps.iconClassName` or `arrowProps.iconStyle`.
   */
  noStyling?: boolean | undefined;
  /**
   * Lets you put custom attributes on the arrow.
   */
  arrowProps?: PopoverArrowProps | undefined;
  /**
   * Custom SVG icon.
   *
   * Requirements:
   *
   * 1. The icon must point up by default (a.k.a `IconUp`).
   * 2. To avoid a gap between the arrow and the content on some screens,
   *    stretch the curve by `1px` in height and increase the SVG `height` and `viewBox` by that amount.
   *    (this avoids a rendering gap at some zoom levels).
   * 3. Pass the icon height in `arrowHeight`. The height value may exclude the `1px` hack from item 2.
   * 4. Make sure the component accepts all valid SVG attributes.
   * 5. Make sure the SVG and its elements inherit the color via `fill="currentColor"`.
   */
  ArrowIcon?: FloatingArrowPropsPrivate['Icon'] | undefined;
  /**
   * Keeps the popup element in the DOM tree when hidden.
   */
  keepMounted?: boolean | undefined;
  /**
   * Controls autofocus when the popup element opens.
   */
  autoFocus?: boolean | 'root' | undefined;
  /**
   * Props passed to the inner elements of the component:
   * - `backdrop` — the popup element backdrop.
   */
  slotProps?:
    | {
        backdrop?:
          | (Omit<HTMLAttributesWithRootRef<HTMLDivElement>, 'children'> & HasDataAttribute)
          | undefined;
      }
    | undefined;
  /**
   * Enables modal mode: shows a backdrop, blocks interaction with the page content
   * and its scrolling.
   */
  modal?: boolean | undefined;
}

/**
 * @see https://spaces-ui.github.io/ui/components/popover
 */
export const Popover = ({ children, ...restProps }: PopoverProps): React.ReactNode => {
  const { anchorRef, anchorProps, popover } = usePopover<HTMLDivElement>(restProps);

  const reference = useReferenceElement(children, anchorProps, anchorRef);

  return (
    <React.Fragment>
      {reference}
      {popover}
    </React.Fragment>
  );
};
