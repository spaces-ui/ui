'use client';

import * as React from 'react';
import { useReferenceElement } from '../../hooks/useReferenceElement';
import type { FloatingComponentProps, OnShownChange } from '../../lib/floating';
import type { FloatingArrowProps as FloatingArrowPropsPrivate } from '../FloatingArrow/FloatingArrow';
import type { TooltipBaseProps } from '../TooltipBase/TooltipBase';
import { useTooltip } from './useTooltip';

type AllowedFloatingComponentProps = Pick<
  FloatingComponentProps,
  | 'arrowHeight'
  | 'arrowPadding'
  | 'hoverDelay'
  | 'placement'
  | 'offsetByMainAxis'
  | 'offsetByCrossAxis'
  | 'defaultShown'
  | 'onShownChange'
  | 'hideWhenReferenceHidden'
  | 'onReferenceHiddenChange'
  | 'children'
  | 'zIndex'
  | 'usePortal'
  | 'onPlacementChange'
  | 'disableFlipMiddleware'
  | 'disableShiftMiddleware'
  | 'strategy'
  | 'overflowPadding'
>;

type AllowedTooltipBaseProps = Omit<TooltipBaseProps, 'arrowProps' | 'onCloseIconClick'>;

/**
 * @alias
 * @public
 */
export type TooltipArrowProps = Omit<
  FloatingArrowPropsPrivate,
  'getRootRef' | 'coords' | 'placement' | 'Icon'
>;

/**
 * @alias
 * @public
 */
export type TooltipOnShownChange = OnShownChange;

export interface TooltipProps extends AllowedFloatingComponentProps, AllowedTooltipBaseProps {
  /**
   * Passing a `boolean` lets you control showing and hiding manually. Use it
   * together with `onShownChange`.
   *
   * > To show the tooltip once on the first render, use `defaultShown`.
   */
  shown?: boolean | undefined;
  /**
   * Allows hovering over the tooltip.
   */
  enableInteractive?: boolean | undefined;
  /**
   * Allows closing the tooltip with a cross icon.
   *
   * > Works together with `enableInteractive` or when using `shown` and `onShownChange`.
   */
  closable?: boolean | undefined;
  /**
   * Hides the arrow pointing to the anchor element.
   */
  disableArrow?: boolean | undefined;
  /**
   * Disables closing on click.
   */
  disableCloseAfterClick?: boolean | undefined;
  /**
   * Disables showing on focus.
   */
  disableTriggerOnFocus?: boolean | undefined;
}

/**
 * @see https://spaces-ui.github.io/ui/components/tooltip
 */
export const Tooltip = ({ children, ...restProps }: TooltipProps): React.ReactNode => {
  const { anchorRef, anchorProps, tooltip } = useTooltip(restProps);

  const anchor = useReferenceElement(children, anchorProps, anchorRef);

  return (
    <React.Fragment>
      {anchor}
      {tooltip}
    </React.Fragment>
  );
};
