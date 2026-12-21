import { canUseDOM } from '../dom';

export interface SpacesUITouchEvent extends MouseEvent, TouchEvent {}
export type SpacesUITouchEventHandler = (e: SpacesUITouchEvent) => void;

/*
 * Gets the X coordinate from a touch or mouse event
 */
const coordX = (event: MouseEvent | TouchEvent): number => {
  if ('clientX' in event) {
    return event.clientX;
  }
  return event.changedTouches && event.changedTouches[0].clientX;
};

/*
 * Gets the Y coordinate from a touch or mouse event
 */
const coordY = (event: MouseEvent | TouchEvent): number => {
  if ('clientY' in event) {
    return event.clientY;
  }
  return event.changedTouches && event.changedTouches[0].clientY;
};

// eslint-disable-next-line no-restricted-globals
const touchEnabled = (): boolean => canUseDOM && 'ontouchstart' in window;

/*
 * Returns the array of supported events
 * If the browser supports pointer events or handjs is loaded, returns pointer events.
 * Otherwise mouse events are used
 */
function getSupportedEvents(): string[] {
  if (touchEnabled()) {
    return ['touchstart', 'touchmove', 'touchend', 'touchcancel'];
  }

  return ['mousedown', 'mousemove', 'mouseup', 'mouseleave'];
}

/*
 * Calculates the "resistance" for iOS touch events
 */
function rubber(
  offset: number,
  dimension: number,
  resistanceRate: number,
  isAndroid: boolean,
): number {
  if (isAndroid || offset < 0) {
    return offset;
  }

  const offsettedResistance = offset * resistanceRate;
  return (offsettedResistance * dimension) / (offsettedResistance + dimension);
}

export { getSupportedEvents, coordX, coordY, touchEnabled, rubber };
