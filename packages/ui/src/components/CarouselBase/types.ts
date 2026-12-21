/* eslint-disable jsdoc/require-jsdoc */
import type * as React from 'react';
import type { HasAlign, HasRef, HTMLAttributesWithRootRef, LiteralUnion } from '../../types';
import type { ScrollArrowProps } from '../ScrollArrow/ScrollArrow';
import type { CustomTouchEvent, CustomTouchEventHandler } from '../Touch/Touch';
import type { BulletsTestIds } from './Bullets';
import type { ScrollArrowsTestIds } from './ScrollArrows';

export interface GallerySlidesState {
  coordX: number;
  width: number;
}

export interface LayoutState {
  containerWidth: number;
  viewportOffsetWidth: number;
  layerWidth: number;
  min?: number | undefined;
  max: number;
  slides: GallerySlidesState[];
  isFullyVisible: boolean;
}

export interface LoopPoint {
  /**
   * Slide index.
   */
  index: number;
  /**
   * Function that determines the slide shift from the current gallery shift.
   */
  target: (this: void, location: number) => void;
}

export interface ControlElementsState {
  /**
   * Controls showing the left arrow.
   */
  canSlideLeft: boolean;
  /**
   * Controls showing the right arrow.
   */
  canSlideRight: boolean;
  /**
   * Allows swiping slides by dragging.
   */
  isDraggable: boolean;
}

export interface SlidesManagerState {
  /**
   * Total width of all slides.
   */
  contentSize: number;
  /**
   * Array of boundary points of slides that need to be shifted so they always stay in view
   * (for example: for the last slide, the first n slides needed to fill the remaining width,
   * or for the first slide, the last n slides when centered).
   */
  loopPoints: LoopPoint[];
  /**
   * Array of right slide boundaries.
   */
  snaps: number[];
  /**
   * Width of the visible slides area.
   */
  viewportOffsetWidth: number;
  /**
   * Array of slides with the slide start coordinate and width.
   */
  slides: GallerySlidesState[];
  /**
   * All slides are visible without scrolling.
   */
  isFullyVisible: boolean;
  min: number | null;
  max: number | null;
  containerWidth: number;
  layerWidth: number;
}

export type PredefinedEasingType = 'linear' | 'ease' | 'ease-in' | 'ease-out' | 'ease-in-out';
export type CubicBezierEasingType = [number, number, number, number];

export interface BaseGalleryProps
  extends Omit<HTMLAttributesWithRootRef<HTMLDivElement>, 'onChange' | 'onDragStart' | 'onDragEnd'>,
    HasAlign,
    HasRef<HTMLElement>,
    BulletsTestIds,
    ScrollArrowsTestIds {
  /**
   * Slide size.
   *
   * The `"custom"` value is used when slides have different widths.
   */
  slideWidth?: LiteralUnion<'custom' | undefined, string> | number | undefined;
  slideIndex?: number | undefined;
  onDragStart?: CustomTouchEventHandler | undefined;
  onDragEnd?: ((e: CustomTouchEvent | undefined, targetIndex: number) => void) | undefined;
  onChange?: ((current: number) => void) | undefined;
  /**
   * Called when the left arrow button is clicked.
   */
  onPrevClick?: ((event: React.MouseEvent) => void) | undefined;
  /**
   * Called when the right arrow button is clicked.
   */
  onNextClick?: ((event: React.MouseEvent) => void) | undefined;
  bullets?: 'dark' | 'light' | 'overlay' | false | undefined;
  /**
   * Disables reacting to touch events.
   */
  dragDisabled?: boolean | undefined;
  showArrows?: boolean | 'always' | undefined;
  /**
   * Size of the arrows' active area (in pixels).
   * Defines the area around the arrows that reacts to user interaction. In the design it is called `arrowArea`.
   */
  arrowAreaHeight?: 'stretch' | 'fit' | undefined;
  hasPointer?: boolean | undefined;
  arrowSize?: ScrollArrowProps['size'] | undefined;
  /**
   * Text of the left (back) arrow button. Makes it accessible to assistive technologies.
   */
  arrowPrevLabel?: string | undefined;
  /**
   * Text of the right (forward) arrow button. Makes it accessible to assistive technologies.
   */
  arrowNextLabel?: string | undefined;
  /**
   * Slide text. Makes it accessible to assistive technologies. Can be a function.
   * By default sets an `aria-label` like `${Slide number} of ${Slide count}`.
   */
  slideLabel?: string | ((index: number, slidesCount: number) => string) | undefined;
  /**
   * Slide role description, for screen reader users. Default: `Slide`.
   */
  slideRoleDescription?: string | undefined;
  /**
   * Sets the `data-testid` attribute of the slide.
   */
  slideTestId?: ((index: number) => string) | undefined;
  /**
   * Makes the slides loop.
   */
  looped?: boolean | undefined;
  /**
   * Source type for size tracking:
   * - `window`: slide positions are recalculated when `window` is resized
   * - `element`: slide positions are recalculated when the component is resized.
   */
  resizeSource?: 'window' | 'element' | undefined;
  /**
   * Slide change animation duration in milliseconds.
   */
  animationDuration?: number | undefined;
  /**
   * Animation function.
   *
   * Takes one of the predefined values or [cubic-bezier](https://developer.mozilla.org/en-US/docs/Web/CSS/easing-function/cubic-bezier) function parameters.
   */
  animationEasing?: PredefinedEasingType | CubicBezierEasingType | undefined;
}
