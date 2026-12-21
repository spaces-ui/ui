'use client';

import {
  type CSSProperties,
  type Dispatch,
  type SetStateAction,
  type UIEvent,
  type UIEventHandler,
  useMemo,
  useState,
} from 'react';
import { noop } from '@spaces-ui/utils';
import { useStableCallback } from '../../hooks/useStableCallback';
import { useIsomorphicLayoutEffect } from '../useIsomorphicLayoutEffect';
import {
  BottomSheetController,
  type SnapPoint,
  type SnapPointChange,
} from './controllers/BottomSheetController';
import { CSSTransitionController } from './controllers/CSSTransitionController';

export type UseBottomSheetOptions = {
  sheetCSSProperty: string;
  backdropCSSProperty: string;
  snapPoint: SnapPoint;
  blocked?: boolean | undefined;
  onSnapPointChange?: SnapPointChange | undefined;
  onDismiss?: VoidFunction | undefined;
};

export type UseBottomSheetHandlers = {
  onTouchStart: UIEventHandler<HTMLElement>;
  onTouchMove: UIEventHandler<HTMLElement>;
  onTouchEnd: UIEventHandler<HTMLElement>;
  onTouchCancel: UIEventHandler<HTMLElement>;
  onMouseDown: UIEventHandler<HTMLElement>;
  onMouseMove: UIEventHandler<HTMLElement>;
  onMouseUp: UIEventHandler<HTMLElement>;
  onMouseLeave: UIEventHandler<HTMLElement>;
};

export type UseBottomSheetResult = [
  {
    initialStyle?: CSSProperties | undefined;
    setSheetEl: Dispatch<SetStateAction<HTMLElement | null>>;
    setSheetScrollEl: Dispatch<SetStateAction<HTMLElement | null>>;
    setBackdropEl: Dispatch<SetStateAction<HTMLElement | null>>;
  },
  UseBottomSheetHandlers | undefined,
];

/**
 * # Checklist
 *
 * ## Features
 *
 * - [x] can open to a certain size (see `snapPoint`)
 * - [x] can close on a strong swipe down
 * - [x] interaction can be disabled on certain elements with a data attribute
 * - [x] interaction can be disabled on certain elements with stopPropagation()
 *
 * ## Animations
 *
 * - [x] the overlay gets lighter depending on the collapse percentage
 *    - [x] with `snapPoint !== 'auto'` the percentage is relative to the passed `snapPoint.initial`
 * - [x] dragging past the limits plays a tension animation
 *   > note: `ModalPage` has no such effect at 100% height because of `max-block-size: 100%`
 *
 * ## Edge cases
 *
 * - [x] ⚠️ does not block interaction with _horizontal_ scrolling
 * - [x] ⚠️ does not block interaction with _vertical_ scrolling
 * - [x] ⚠️ does not block interaction with inputs
 * - [x] ⚠️ does not block interaction with elements outside the root element
 *
 * @private
 */
export const useBottomSheet = (
  enabled: boolean,
  {
    blocked,
    snapPoint,
    sheetCSSProperty,
    backdropCSSProperty,
    onSnapPointChange: onSnapPointChangeProp,
    onDismiss: onDismissProp,
  }: UseBottomSheetOptions,
): UseBottomSheetResult => {
  const [sheetScrollEl, setSheetScrollEl] = useState<HTMLElement | null>(null);
  const [sheetEl, setSheetEl] = useState<HTMLElement | null>(null);
  const [backdropEl, setBackdropEl] = useState<HTMLElement | null>(null);

  const initialStyle = useMemo<CSSProperties | undefined>(
    () =>
      enabled && snapPoint !== 'auto' ? { [sheetCSSProperty]: `${snapPoint.initial}%` } : undefined,
    [enabled, snapPoint, sheetCSSProperty],
  );

  const onSnapPointChange = useStableCallback(onSnapPointChangeProp || noop);
  const onDismiss = useStableCallback(onDismissProp || noop);
  const bsController = useMemo<BottomSheetController | null>(() => {
    if (!enabled || sheetEl === null) {
      return null;
    }

    return new BottomSheetController(sheetEl, {
      sheetScrollEl: sheetScrollEl || null,
      sheetTransitionController: new CSSTransitionController<string>(sheetEl, sheetCSSProperty),
      backdropTransitionController: backdropEl
        ? new CSSTransitionController(backdropEl, backdropCSSProperty)
        : null,
      onSnapPointChange,
      onDismiss,
    });
  }, [
    enabled,
    sheetEl,
    sheetCSSProperty,
    sheetScrollEl,
    backdropEl,
    backdropCSSProperty,
    onSnapPointChange,
    onDismiss,
  ]);

  const onPanStart = function onPanStart(event: UIEvent<HTMLElement>) {
    if (!blocked) {
      bsController!.panStart(event.nativeEvent);
    }
  };

  const onPanMove = function onPanMove(event: UIEvent<HTMLElement>) {
    bsController!.panMove(event.nativeEvent);
  };

  const onPanEnd = function onPanEnd() {
    bsController!.panEnd();
  };

  useIsomorphicLayoutEffect(
    function init() {
      if (bsController) {
        bsController.init(snapPoint);
      }
    },
    [snapPoint, bsController],
  );

  useIsomorphicLayoutEffect(
    () =>
      function unmount() {
        if (bsController) {
          bsController.destroy();
        }
      },
    [bsController],
  );

  return [
    {
      initialStyle,
      setSheetEl,
      setSheetScrollEl,
      setBackdropEl,
    },
    bsController !== null
      ? {
          onTouchStart: onPanStart,
          onTouchMove: onPanMove,
          onTouchEnd: onPanEnd,
          onTouchCancel: onPanEnd,
          onMouseDown: onPanStart,
          onMouseMove: onPanMove,
          onMouseUp: onPanEnd,
          onMouseLeave: onPanEnd,
        }
      : undefined,
  ];
};
