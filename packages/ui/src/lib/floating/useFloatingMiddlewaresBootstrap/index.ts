import * as React from 'react';
import {
  arrowMiddleware,
  autoPlacementMiddleware,
  flipMiddleware,
  type FlipMiddlewareOptions,
  hideMiddleware,
  offsetMiddleware,
  shiftMiddleware,
  type ShiftMiddlewareOptions,
  sizeMiddleware,
} from '../adapters';
import { checkIsNotAutoPlacement, getAutoPlacementAlign } from '../functions';
import type {
  ArrowOptions,
  Placement,
  PlacementWithAuto,
  UseFloatingMiddleware,
} from '../types/common';

export interface UseFloatingMiddlewaresBootstrapOptions {
  /**
   * By default the component picks the best placement itself, but this prop sets the preferred one.
   */
  placement?: PlacementWithAuto | undefined;
  /**
   * The given `placement` is forced even if there is not enough room for the dropdown element.
   * Has no effect with the `placement` values `'auto' | 'auto-start' | 'auto-end'`
   */
  disableFlipMiddleware?: boolean | undefined;
  /**
   * Disables the main axis shift
   * that keeps the popup element within the viewport.
   */
  disableShiftMiddleware?: boolean | undefined;
  /**
   * Sets a fallback placement on the cross axis.
   */
  flipMiddlewareFallbackAxisSideDirection?:
    | FlipMiddlewareOptions['fallbackAxisSideDirection']
    | undefined;
  /**
   * Main axis offset.
   */
  offsetByMainAxis?: number | undefined;
  /**
   * Cross axis offset.
   */
  offsetByCrossAxis?: number | undefined;
  /**
   * Shift offset.
   */
  overflowPadding?: ShiftMiddlewareOptions['padding'] | undefined;
  arrowRef?: ArrowOptions['element'] | undefined;
  /**
   * Whether to show an arrow pointing to the anchor element.
   */
  arrow?: boolean | undefined;
  /**
   * Arrow height. Added to `mainAxis` so the arrow does not overlap the anchor element.
   */
  arrowHeight?: number | undefined;
  /**
   * Safe area around the arrow so it does not go past the content edges.
   */
  arrowPadding?: number | undefined;
  /**
   * Make the width equal to the target element.
   */
  sameWidth?: boolean | undefined;
  /**
   * Sets or overrides **Floating UI** library modifiers (see the [middleware](https://floating-ui.com/docs/middleware) docs).
   */
  customMiddlewares?: UseFloatingMiddleware[] | undefined;
  /**
   * Forcibly hides the component when the target element leaves the viewport.
   */
  hideWhenReferenceHidden?: boolean | undefined;
}

export const useFloatingMiddlewaresBootstrap = ({
  placement = 'bottom-start',
  arrowRef = null,
  arrow,
  arrowHeight,
  arrowPadding,
  sameWidth,
  offsetByMainAxis = 0,
  offsetByCrossAxis = 0,
  customMiddlewares,
  hideWhenReferenceHidden,
  disableFlipMiddleware = false,
  disableShiftMiddleware = false,
  flipMiddlewareFallbackAxisSideDirection = 'end',
  overflowPadding,
}: UseFloatingMiddlewaresBootstrapOptions): {
  middlewares: UseFloatingMiddleware[];
  strictPlacement: Placement | undefined;
} => {
  return React.useMemo(() => {
    const isAutoPlacement = !checkIsNotAutoPlacement(placement);
    const middlewares: UseFloatingMiddleware[] = [
      offsetMiddleware({
        crossAxis: offsetByCrossAxis,
        mainAxis: arrow && arrowHeight ? offsetByMainAxis + arrowHeight : offsetByMainAxis,
      }),
    ];

    const shift = disableShiftMiddleware
      ? null
      : overflowPadding !== undefined
        ? shiftMiddleware({ padding: overflowPadding })
        : shiftMiddleware();

    // see https://github.com/floating-ui/floating-ui/blob/%40floating-ui/core%401.7.1/website/pages/docs/flip.mdx#conflict-with-autoplacementjs
    if (isAutoPlacement) {
      middlewares.push(autoPlacementMiddleware({ alignment: getAutoPlacementAlign(placement) }));
      if (shift) {
        middlewares.push(shift);
      }
    } else if (!disableFlipMiddleware) {
      const flip = flipMiddleware({
        crossAxis: 'alignment',
        fallbackAxisSideDirection: flipMiddlewareFallbackAxisSideDirection,
      });

      // see https://github.com/floating-ui/floating-ui/blob/%40floating-ui/core%401.7.1/website/pages/docs/flip.mdx#combining-with-shiftjs
      if (placement.includes('-')) {
        middlewares.push(flip);
        if (shift) {
          middlewares.push(shift);
        }
      } else {
        if (shift) {
          middlewares.push(shift);
        }
        middlewares.push(flip);
      }
    } else if (shift) {
      middlewares.push(shift);
    }

    if (sameWidth) {
      middlewares.push(
        sizeMiddleware({
          apply({ rects, elements }) {
            Object.assign(elements.floating.style, {
              width: `${rects.reference.width}px`,
            });
          },
        }),
      );
    }

    if (customMiddlewares) {
      middlewares.push(...customMiddlewares);
    }

    // see https://github.com/floating-ui/floating-ui/blob/%40floating-ui/core%401.7.1/website/pages/docs/arrow.mdx#order
    if (arrow) {
      middlewares.push(
        arrowMiddleware(
          arrowPadding !== undefined
            ? { element: arrowRef ?? null, padding: arrowPadding }
            : { element: arrowRef ?? null },
        ),
      );
    }

    if (hideWhenReferenceHidden) {
      middlewares.push(hideMiddleware());
    }

    return { middlewares, strictPlacement: isAutoPlacement ? undefined : placement };
  }, [
    placement,
    offsetByCrossAxis,
    arrow,
    arrowHeight,
    offsetByMainAxis,
    disableFlipMiddleware,
    disableShiftMiddleware,
    flipMiddlewareFallbackAxisSideDirection,
    sameWidth,
    customMiddlewares,
    hideWhenReferenceHidden,
    arrowRef,
    arrowPadding,
    overflowPadding,
  ]);
};
