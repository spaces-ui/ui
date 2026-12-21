'use client';

import * as React from 'react';
import { useExternRef } from '../../hooks/useExternRef';
import { useStableCallback } from '../../hooks/useStableCallback';
import { getWindow, isHTMLElement, isSVGElement } from '../../lib/dom';
import { coordX, coordY, type SpacesUITouchEvent, touchEnabled } from '../../lib/touch';
import { useIsomorphicLayoutEffect } from '../../lib/useIsomorphicLayoutEffect';
import type { HasComponent, HasRootRef } from '../../types';

interface EventWithType {
  /**
   * Event type.
   */
  readonly type: string;
}

function isTouchEvent(event: EventWithType) {
  return event.type.startsWith('touch');
}

type CheckEvent = (event: EventWithType) => void;

type IsEventLock = (event: EventWithType) => boolean;

/**
 * Phones may send mouse events after touch events.
 * This can happen on a regular tap.
 *
 * The hook must not be used during rendering.
 */
function useMouseEventLock(): [IsEventLock, CheckEvent] {
  const isMouseEventLockRef = React.useRef<boolean>(false);
  const timerRef = React.useRef<ReturnType<typeof setTimeout>>(undefined);

  const isEventLock: IsEventLock = React.useCallback((event: EventWithType) => {
    return !isTouchEvent(event) && isMouseEventLockRef.current === true;
  }, []);

  const checkEvent: CheckEvent = React.useCallback((event: EventWithType) => {
    if (!isTouchEvent(event)) {
      return;
    }

    isMouseEventLockRef.current = true;

    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      isMouseEventLockRef.current = false;
    }, 1000);
  }, []);

  React.useEffect(() => () => clearTimeout(timerRef.current), []);

  return [isEventLock, checkEvent];
}

/**
 * A workaround to make TypeScript happy.
 */
type HTMLorSVGElementWithEvents = {
  /**
   * AddEventListener.
   */
  addEventListener: (<K extends keyof HTMLElementEventMap>(
    type: K,
    listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any,
    options?: boolean | AddEventListenerOptions,
  ) => void) &
    (<K extends keyof SVGElementEventMap>(
      type: K,
      listener: (this: SVGElement, ev: SVGElementEventMap[K]) => any,
      options?: boolean | AddEventListenerOptions,
    ) => void);
  /**
   * RemoveEventListener.
   */
  removeEventListener: (<K extends keyof HTMLElementEventMap>(
    type: K,
    listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any,
    options?: boolean | EventListenerOptions,
  ) => void) &
    (<K extends keyof SVGElementEventMap>(
      type: K,
      listener: (this: SVGElement, ev: SVGElementEventMap[K]) => any,
      options?: boolean | EventListenerOptions,
    ) => void);
};

export interface CustomTouchEvent extends Gesture {
  /**
   * Original event.
   */
  originalEvent: SpacesUITouchEvent;
}

export type HoverHandler = (outputEvent: MouseEvent) => void;

export type CustomTouchEventHandler = (event: CustomTouchEvent) => void;

export interface TouchProps
  extends React.AllHTMLAttributes<HTMLElement>,
    HasRootRef<HTMLElement>,
    HasComponent {
  /**
   * Use pointer-events for hover states.
   * Works on disabled elements (disabled inputs).
   */
  usePointerHover?: boolean | undefined;
  /**
   * Use the capture phase for events.
   */
  useCapture?: boolean | undefined;
  /**
   * Distance threshold in pixels to activate a swipe.
   * @default 5
   */
  slideThreshold?: number | undefined;
  /**
   * Block click events after a swipe is recognized.
   */
  noSlideClick?: boolean | undefined;
  /**
   * Stop event propagation.
   */
  stopPropagation?: boolean | undefined;
  /**
   * Pointer enter handler.
   */
  onEnter?: HoverHandler | undefined;
  /**
   * Pointer leave handler.
   */
  onLeave?: HoverHandler | undefined;
  /**
   * Common interaction start handler.
   */
  onStart?: CustomTouchEventHandler | undefined;
  /**
   * Horizontal move start handler.
   */
  onStartX?: CustomTouchEventHandler | undefined;
  /**
   * Vertical move start handler.
   */
  onStartY?: CustomTouchEventHandler | undefined;
  /**
   * Common move handler.
   */
  onMove?: CustomTouchEventHandler | undefined;
  /**
   * Horizontal move handler.
   */
  onMoveX?: CustomTouchEventHandler | undefined;
  /**
   * Vertical move handler.
   */
  onMoveY?: CustomTouchEventHandler | undefined;
  /**
   * Common interaction end handler.
   */
  onEnd?: CustomTouchEventHandler | undefined;
  /**
   * Horizontal swipe end handler.
   */
  onEndX?: CustomTouchEventHandler | undefined;
  /**
   * Vertical swipe end handler.
   */
  onEndY?: CustomTouchEventHandler | undefined;
}

export interface Gesture {
  /**
   * Initial X coordinate of the touch.
   */
  startX: number;

  /**
   * Initial Y coordinate of the touch.
   */
  startY: number;

  /**
   * Interaction start time.
   */
  startT: Date;

  /**
   * Interaction duration in milliseconds.
   */
  duration: number;

  /**
   * Active press flag.
   */
  isPressed: boolean;

  /**
   * Vertical move flag.
   */
  isY: boolean;

  /**
   * Horizontal move flag.
   */
  isX: boolean;

  /**
   * Horizontal swipe flag.
   */
  isSlideX: boolean;

  /**
   * Vertical swipe flag.
   */
  isSlideY: boolean;

  /**
   * Common swipe flag (vertical or horizontal).
   */
  isSlide: boolean;

  /**
   * Current X coordinate of the pointer/touch.
   */
  clientX: number;

  /**
   * Current Y coordinate of the pointer/touch.
   */
  clientY: number;

  /**
   * X offset from the start point.
   */
  shiftX: number;

  /**
   * Y offset from the start point.
   */
  shiftY: number;

  /**
   * Absolute X offset.
   */
  shiftXAbs: number;

  /**
   * Absolute Y offset.
   */
  shiftYAbs: number;
}

/**
 * @see https://spaces-ui.github.io/ui/components/touch
 */
export const Touch = ({
  onStart,
  onStartX,
  onStartY,
  onMove,
  onMoveX,
  onMoveY,
  onEnter,
  onLeave,
  onEnd,
  onEndX,
  onEndY,
  onClickCapture,
  usePointerHover,
  slideThreshold = 5,
  useCapture = false,
  Component = 'div',
  getRootRef,
  ref: refProp,
  noSlideClick = false,
  stopPropagation = false,
  ...restProps
}: TouchProps) => {
  const hostRef = useExternRef(getRootRef, refProp);
  const [isTouchEnabled] = React.useState(touchEnabled);
  const gestureRef = React.useRef<Gesture | null>(null);
  const didSlide = React.useRef(false);
  const disposeTargetNativeGestureEvents = React.useRef<VoidFunction | null>(null);

  const [isEventLock, checkEventForLock] = useMouseEventLock();

  const cleanupTargetNativeGestureEvents = () => {
    gestureRef.current = null;
    if (disposeTargetNativeGestureEvents.current) {
      disposeTargetNativeGestureEvents.current();
      disposeTargetNativeGestureEvents.current = null;
    }
  };

  React.useEffect(() => cleanupTargetNativeGestureEvents, []);

  /**
   * Note: use `useStableCallback()` so the `onEnd`/`onEndX`/`onEndY` scope is not lost.
   */
  const handleNativePointerUp = useStableCallback((event: MouseEvent | TouchEvent) => {
    const gesture = gestureRef.current;

    /* istanbul ignore if: needed for TypeScript */
    if (!gesture) {
      return;
    }

    if (gesture.isPressed) {
      dispatchUserHandlers(event, gesture, [onEnd, onEndX, onEndY], stopPropagation);
    }

    if (isTouchEvent(event)) {
      // https://github.com/spaces-ui/ui/issues/4414
      // if this is a touch device and touchmove was detected,
      // the click event is not fired
      if (gesture.isSlide) {
        didSlide.current = false;
      }
      // If it was a touch event, simulate hover cancellation
      if (onLeave) {
        onLeave(event as MouseEvent);
      }
    } else {
      didSlide.current = Boolean(gesture.isSlide);
    }

    cleanupTargetNativeGestureEvents();
  });

  /**
   * Note: use `useStableCallback()` so the `onMove`/`onMoveX`/`onMoveY` scope is not lost.
   */
  const handleNativePointerMove = useStableCallback((event: MouseEvent | TouchEvent) => {
    const gesture = gestureRef.current;

    /* istanbul ignore if: needed for TypeScript */
    if (!gesture) {
      return;
    }

    const clientX = coordX(event);
    const clientY = coordY(event);

    // offsets
    const shiftX = clientX - gesture.startX;
    const shiftY = clientY - gesture.startY;

    // absolute offset values
    const shiftXAbs = Math.abs(shiftX);
    const shiftYAbs = Math.abs(shiftY);

    // If multitouch is detected, abort the gesture
    if ('touches' in event && event.touches.length > 1) {
      return handleNativePointerUp(event);
    }

    // if we have not decided yet
    if (!gesture.isX && !gesture.isY) {
      const willBeX = shiftXAbs >= slideThreshold && shiftXAbs > shiftYAbs;
      const willBeY = shiftYAbs >= slideThreshold && shiftYAbs > shiftXAbs;
      const willBeSlidedX = willBeX && (!!onMoveX || !!onMove);
      const willBeSlidedY = willBeY && (!!onMoveY || !!onMove);

      gesture.isY = willBeY;
      gesture.isX = willBeX;
      gesture.isSlideX = willBeSlidedX;
      gesture.isSlideY = willBeSlidedY;
      gesture.isSlide = willBeSlidedX || willBeSlidedY;
    }

    if (gesture.isSlide) {
      gesture.clientX = clientX;
      gesture.clientY = clientY;
      gesture.shiftX = shiftX;
      gesture.shiftY = shiftY;
      gesture.shiftXAbs = shiftXAbs;
      gesture.shiftYAbs = shiftYAbs;

      dispatchUserHandlers(event, gesture, [onMove, onMoveX, onMoveY], stopPropagation);
    }
  });

  const handlePointerDown = useStableCallback(
    (event: React.MouseEvent<HTMLElement> | React.TouchEvent<HTMLElement> | TouchEvent) => {
      // If touchstart emulated mousedown, stop handling
      if (isEventLock(event)) {
        return;
      }

      // Mark that a touch event happened
      checkEventForLock(event);

      if (gestureRef.current !== null) {
        return;
      }

      const nativeEvent = 'nativeEvent' in event ? event.nativeEvent : event;

      gestureRef.current = initGesture(coordX(nativeEvent), coordY(nativeEvent));

      const shouldCallDirectionHandlerOnlyIsSlide = false;
      dispatchUserHandlers(
        event,
        gestureRef.current,
        [onStart, onStartX, onStartY],
        stopPropagation,
        shouldCallDirectionHandlerOnlyIsSlide,
      );

      const eventOptions = { capture: useCapture, passive: false };

      // FIXME: replace the touch/mouse events below with pointer events once the browsers from
      // .browserslistrc support them (see https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events#browser_compatibility).
      if (isTouchEvent(nativeEvent)) {
        if (isHTMLElement(event.target) || isSVGElement(event.target)) {
          // Touch events do not bubble, so attach the listeners to the target element
          // see https://stackoverflow.com/a/45760014
          const target: HTMLorSVGElementWithEvents = event.target;

          target.addEventListener('touchmove', handleNativePointerMove, eventOptions);
          target.addEventListener('touchend', handleNativePointerUp, eventOptions);
          target.addEventListener('touchcancel', handleNativePointerUp, eventOptions);

          disposeTargetNativeGestureEvents.current = () => {
            target.removeEventListener('touchmove', handleNativePointerMove, eventOptions);
            target.removeEventListener('touchend', handleNativePointerUp, eventOptions);
            target.removeEventListener('touchcancel', handleNativePointerUp, eventOptions);
          };
        }
      } else {
        // Use events on Document, since mouse events on the target element may be lost when
        // the pointer leaves the element.
        const doc = getWindow(event.currentTarget).document;

        doc.addEventListener('mousemove', handleNativePointerMove, eventOptions);
        doc.addEventListener('mouseup', handleNativePointerUp, eventOptions);
        doc.addEventListener('mouseleave', handleNativePointerUp, eventOptions);

        disposeTargetNativeGestureEvents.current = () => {
          doc.removeEventListener('mousemove', handleNativePointerMove, eventOptions);
          doc.removeEventListener('mouseup', handleNativePointerUp, eventOptions);
          doc.removeEventListener('mouseleave', handleNativePointerUp, eventOptions);
        };
      }
    },
  );

  const handlePointerEnter = onEnter
    ? (event: React.MouseEvent<HTMLElement>) => onEnter(event.nativeEvent)
    : undefined;

  const handlePointerLeave = onLeave
    ? (event: React.MouseEvent<HTMLElement>) => onLeave(event.nativeEvent)
    : undefined;

  /**
   * Cancels the native browser behavior for nested links and images.
   */
  const handleDragStart = (event: React.DragEvent<HTMLElement>) => {
    const target = event.target as HTMLElement;
    if (target.tagName === 'A' || target.tagName === 'IMG') {
      event.preventDefault();
    }
  };

  /**
   * Cancels navigation via a nested link if a swipe was detected.
   */
  const handleClickCapture: typeof onClickCapture = (event) => {
    if (!didSlide.current) {
      return onClickCapture && onClickCapture(event);
    }

    if (noSlideClick) {
      event.stopPropagation();

      // https://github.com/spaces-ui/ui/issues/1977
      // https://github.com/spaces-ui/ui/issues/3892
      event.preventDefault();
    } else {
      onClickCapture && onClickCapture(event);
    }

    didSlide.current = false;
  };

  useIsomorphicLayoutEffect(
    function initializeNativeTouchStartEventWithPassiveFalse() {
      const hostEl = hostRef.current;
      if (!hostEl || !isTouchEnabled) {
        return;
      }

      const options = { capture: useCapture, passive: false };
      hostEl.addEventListener('touchstart', handlePointerDown, options);

      return () => {
        hostEl.removeEventListener('touchstart', handlePointerDown, options);
      };
    },
    [hostRef, isTouchEnabled, useCapture, handlePointerDown],
  );

  return (
    <Component
      {...restProps}
      ref={hostRef}
      onDragStart={handleDragStart}
      onClickCapture={handleClickCapture}
      // onEnter
      onPointerEnter={usePointerHover ? handlePointerEnter : undefined}
      onMouseEnter={!usePointerHover ? handlePointerEnter : undefined}
      // onLeave
      onPointerLeave={usePointerHover ? handlePointerLeave : undefined}
      onMouseLeave={!usePointerHover ? handlePointerLeave : undefined}
      // handlePointerDown (onTouchStart is set separately via initializeNativeTouchEventStartWithPassiveFalse)
      onMouseDownCapture={useCapture ? handlePointerDown : undefined}
      onMouseDown={!useCapture ? handlePointerDown : undefined}
    />
  );
};

function initGesture(startX: number, startY: number): Gesture {
  return {
    startX,
    startY,
    startT: new Date(),
    duration: 0,
    isPressed: true,
    isY: false,
    isX: false,
    isSlideX: false,
    isSlideY: false,
    isSlide: false,
    clientX: 0,
    clientY: 0,
    shiftX: 0,
    shiftY: 0,
    shiftXAbs: 0,
    shiftYAbs: 0,
  };
}

type Handlers = [
  CustomTouchEventHandler | undefined,
  CustomTouchEventHandler | undefined,
  CustomTouchEventHandler | undefined,
];

function dispatchUserHandlers(
  event: MouseEvent | TouchEvent | React.MouseEvent | React.TouchEvent,
  gesture: Gesture,
  [handler, handlerX, handlerY]: Handlers,
  stopPropagation?: boolean,
  shouldCallDirectionHandlerOnlyIsSlide = true,
) {
  if (stopPropagation) {
    event.stopPropagation();
  }

  const data = {
    ...gesture,
    originalEvent: event as unknown as SpacesUITouchEvent,
    duration: Date.now() - gesture.startT.getTime(),
  };

  if (handler) {
    handler(data);
  }

  if (handlerX) {
    if (shouldCallDirectionHandlerOnlyIsSlide) {
      if (gesture.isSlideX) {
        handlerX(data);
      }
    } else {
      handlerX(data);
    }
  }

  if (handlerY) {
    if (shouldCallDirectionHandlerOnlyIsSlide) {
      if (gesture.isSlideY) {
        handlerY(data);
      }
    } else {
      handlerY(data);
    }
  }
}
