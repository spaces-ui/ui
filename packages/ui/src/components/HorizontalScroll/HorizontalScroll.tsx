'use client';

import * as React from 'react';
import { classNames, noop } from '@spaces-ui/utils';
import { useConfigDirection } from '../../hooks/useConfigDirection';
import { useExternRef } from '../../hooks/useExternRef';
import { useFocusVisible } from '../../hooks/useFocusVisible';
import { useFocusVisibleClassName } from '../../hooks/useFocusVisibleClassName';
import { useMergeProps } from '../../hooks/useMergeProps';
import { useReducedMotion } from '../../lib/animation/useReducedMotion';
import { easeInOutSine } from '../../lib/fx';
import { mergeCalls } from '../../lib/mergeCalls';
import { useIsomorphicLayoutEffect } from '../../lib/useIsomorphicLayoutEffect';
import { warnOnce } from '../../lib/warnOnce';
import type { HasDataAttribute, HasRef, HTMLAttributesWithRootRef } from '../../types';
import { useHover } from '../Clickable/useState';
import { RootComponent } from '../RootComponent/RootComponent';
import { ScrollArrow, type ScrollArrowProps } from '../ScrollArrow/ScrollArrow';
import styles from './HorizontalScroll.module.css';
import stylesTabsGlobal from '../Tabs/Tabs.global.module.css';

/* eslint-disable jsdoc/require-jsdoc */
interface ScrollContext {
  scrollElement: HTMLElement | null;
  scrollAnimationDuration: number;
  animationQueue: VoidFunction[];
  getScrollPosition: (currentPosition: number) => number;
  onScrollToEndBorder: VoidFunction;
  onScrollEnd: VoidFunction;
  onScrollStart: VoidFunction;
  /**
   * Initial scroll width.
   * In some cases it may differ from the current scroll width because of transforms: translate.
   */
  initialScrollWidth: number;
  textDirection: 'ltr' | 'rtl';
  reducedMotion: boolean | undefined;
  activeAnimation: React.RefObject<{ finish: VoidFunction; cancel: VoidFunction } | null>;
}
/* eslint-enable jsdoc/require-jsdoc */

export type ScrollPositionHandler = (currentPosition: number) => number;

const warn = warnOnce('HorizontalScroll');

export interface HorizontalScrollProps
  extends HTMLAttributesWithRootRef<HTMLDivElement>,
    HasRef<HTMLDivElement> {
  /**
   * Function that calculates the scroll amount when the left arrow is clicked.
   */
  getScrollToLeft?: ScrollPositionHandler | undefined;
  /**
   * Function that calculates the scroll amount when the right arrow is clicked.
   */
  getScrollToRight?: ScrollPositionHandler | undefined;
  /**
   * Arrow size.
   */
  arrowSize?: ScrollArrowProps['size'] | undefined;
  /**
   * Shifts the navigation button icons vertically.
   */
  arrowOffsetY?: number | string | undefined;
  /**
   * Shifts the navigation button icons horizontally.
   */
  arrowOffsetX?: number | string;
  /**
   * Whether to show the arrows.
   */
  showArrows?: boolean | 'always' | undefined;
  /**
   * Props that can be passed into the component:
   * - `prevArrow`: props passed to the "back" arrow;
   * - `nextArrow`: props passed to the "forward" arrow.
   */
  slotProps?: {
    prevArrow?: Partial<ScrollArrowProps> & HasDataAttribute;
    nextArrow?: Partial<ScrollArrowProps> & HasDataAttribute;
  };
  /**
   * Scroll animation duration.
   */
  scrollAnimationDuration?: number | undefined;
  /**
   * Allows scrolling the content with any mouse wheel.
   * By default it scrolls like any horizontal content, with shift.
   */
  scrollOnAnyWheel?: boolean | undefined;
  /**
   * @deprecated Since 8.0.0. Use `slotProps={ prevArrow: { 'data-testid': ... } }` instead.
   * Sets the `data-testid` attribute of the button that scrolls towards the previous item.
   */
  prevButtonTestId?: string | undefined;
  /**
   * @deprecated Since 8.0.0. Use `slotProps={ nextArrow: { 'data-testid': ... } }` instead.
   * Sets the `data-testid` attribute of the button that scrolls towards the next item.
   */
  nextButtonTestId?: string | undefined;
  /**
   * Changes the tag used to wrap the content passed in `children`.
   */
  ContentWrapperComponent?: React.ElementType | undefined;
  /**
   * `ref` for the wrapper of the content passed in `children`.
   */
  contentWrapperRef?: React.Ref<HTMLElement> | undefined;
  /**
   * Specific `className` for the wrapper of the content passed in `children`.
   */
  contentWrapperClassName?: string | undefined;
  /**
   * Adds paddings to the content inside.
   */
  withPadding?: boolean | undefined;
}

/**
 * Timing method.
 */
function now() {
  return performance && performance.now ? performance.now() : Date.now();
}

/**
 * Rounds away from zero.
 *
 * ## Example
 *
 * ```ts
 * import { strict as assert } from 'node:assert';
 *
 * assert.equal(roundingAwayFromZero(5.1), 6)
 * assert.equal(roundingAwayFromZero(-5.1), -6)
 * ```
 */
function roundingAwayFromZero(value: number): number {
  return value > 0 ? Math.ceil(value) : Math.floor(value);
}

/**
 * Round el.scrollLeft
 * https://github.com/spaces-ui/ui/pull/2445.
 */
const roundUpElementScrollLeft = (el: HTMLElement) => roundingAwayFromZero(el.scrollLeft);

/**
 * Scroll animation code, based on the polyfill: https://github.com/iamdustan/smoothscroll
 * The constant comes from the polyfill (468); the design review set it to 250.
 * @var {number} SCROLL_ONE_FRAME_TIME scroll animation time
 */
const SCROLL_ONE_FRAME_TIME = 250;

function doScroll({
  scrollElement,
  getScrollPosition,
  animationQueue,
  onScrollToEndBorder,
  onScrollEnd,
  onScrollStart,
  initialScrollWidth,
  scrollAnimationDuration,
  textDirection,
  reducedMotion,
  activeAnimation,
}: ScrollContext) {
  if (!scrollElement || !getScrollPosition) {
    return;
  }

  /**
   * Edge offset value.
   */
  const extremeScrollLeft =
    (textDirection === 'ltr' ? 1 : -1) * (initialScrollWidth - scrollElement.offsetWidth);

  const startScrollLeft = roundUpElementScrollLeft(scrollElement);
  const remappedStartScrollLeft = startScrollLeft * (textDirection === 'rtl' ? -1 : 1);

  let endScrollLeft = getScrollPosition(remappedStartScrollLeft);

  const diff = endScrollLeft - remappedStartScrollLeft;
  if (textDirection === 'rtl') {
    endScrollLeft = startScrollLeft - diff;
  }

  onScrollStart();

  /**
   * If the scroll end went past zero.
   */
  if (startScrollLeft * endScrollLeft < 0) {
    endScrollLeft = 0;
  }

  if (Math.abs(endScrollLeft) >= Math.abs(extremeScrollLeft)) {
    onScrollToEndBorder();
    endScrollLeft = extremeScrollLeft;
  }

  const startTime = now();
  let frameId: number | undefined;
  const cancel = () => {
    if (frameId !== undefined) {
      cancelAnimationFrame(frameId);
      frameId = undefined;
    }
  };
  const finish = () => {
    cancel();
    activeAnimation.current = null;
    scrollElement.scrollLeft = endScrollLeft;
    onScrollEnd();
    animationQueue.shift();
    animationQueue[0]?.();
  };
  activeAnimation.current = { finish, cancel };

  if (reducedMotion || scrollAnimationDuration <= 0) {
    finish();
    return;
  }

  (function scroll() {
    const elapsed = Math.min((now() - startTime) / scrollAnimationDuration, 1);
    const value = easeInOutSine(elapsed);
    const currentScrollLeft = startScrollLeft + (endScrollLeft - startScrollLeft) * value;
    scrollElement.scrollLeft = roundingAwayFromZero(currentScrollLeft);

    const scrollEnd =
      textDirection === 'ltr' ? Math.max(0, endScrollLeft) : Math.min(0, endScrollLeft);
    if (roundUpElementScrollLeft(scrollElement) !== scrollEnd && elapsed !== 1) {
      frameId = requestAnimationFrame(scroll);
      return;
    }

    finish();
  })();
}

/**
 * @see https://spaces-ui.github.io/ui/components/horizontal-scroll
 */
export const HorizontalScroll = ({
  children,
  getScrollToLeft,
  getScrollToRight,
  showArrows = true,
  arrowSize = 'm',
  arrowOffsetY,
  arrowOffsetX,
  scrollAnimationDuration = SCROLL_ONE_FRAME_TIME,
  getRef,
  scrollOnAnyWheel = false,
  prevButtonTestId,
  nextButtonTestId,
  // ContentWrapper
  ContentWrapperComponent = 'div',
  contentWrapperRef,
  contentWrapperClassName,
  withPadding,
  onPointerEnter,
  onPointerLeave,
  onMouseEnter,

  slotProps,
  ...restProps
}: HorizontalScrollProps): React.ReactNode => {
  /* istanbul ignore if: not covered by tests */
  if (process.env.NODE_ENV === 'development' && (prevButtonTestId || nextButtonTestId)) {
    warn(
      "The `prevButtonTestId` and `nextButtonTestId` props are deprecated, use `slotProps={ prevArrow: { 'data-testid': ... }, nextArrow: { 'data-testid': ... } }`",
    );
  }

  const [canScrollStart, setCanScrollStart] = React.useState(false);
  const [canScrollEnd, setCanScrollEnd] = React.useState(false);
  const isInitialRender = React.useRef(true);
  const { focusVisible, ...focusEvents } = useFocusVisible();
  const focusVisibleClassNames = useFocusVisibleClassName({
    focusVisible,
  });

  const direction = useConfigDirection();
  const isRtl = direction === 'rtl';

  const isCustomScrollingRef = React.useRef(false);

  const scrollerRef = useExternRef(getRef);

  const animationQueue = React.useRef<VoidFunction[]>([]);
  const activeAnimation = React.useRef<{ finish: VoidFunction; cancel: VoidFunction } | null>(null);
  const reducedMotion = useReducedMotion();
  const reducedMotionRef = React.useRef(reducedMotion);

  useIsomorphicLayoutEffect(() => {
    reducedMotionRef.current = reducedMotion;
    if (reducedMotion) {
      activeAnimation.current?.finish();
    }
  }, [reducedMotion]);

  React.useEffect(
    () => () => {
      activeAnimation.current?.cancel();
      activeAnimation.current = null;
      animationQueue.current.length = 0;
    },
    [],
  );

  const { isHovered, ...hoverHandlers } = useHover();

  const calculateArrowsVisibility = React.useCallback(() => {
    if (showArrows && scrollerRef.current && !isCustomScrollingRef.current) {
      const scrollElement = scrollerRef.current;
      const scrollLeft = scrollElement.scrollLeft;

      setCanScrollStart(isRtl ? scrollLeft < 0 : scrollLeft > 0);
      setCanScrollEnd(
        Math.abs(roundUpElementScrollLeft(scrollElement)) + scrollElement.offsetWidth <
          scrollElement.scrollWidth,
      );
    }
  }, [showArrows, scrollerRef, isRtl]);

  const scrollTo = React.useCallback(
    (getScrollPosition: ScrollPositionHandler) => {
      const scrollElement = scrollerRef.current;
      if (!scrollElement) {
        return;
      }

      animationQueue.current.push(() =>
        doScroll({
          scrollElement,
          getScrollPosition,
          animationQueue: animationQueue.current,
          onScrollToEndBorder: () => setCanScrollEnd(false),
          onScrollEnd: () => {
            isCustomScrollingRef.current = false;
            calculateArrowsVisibility();
          },
          onScrollStart: () => (isCustomScrollingRef.current = true),
          initialScrollWidth: scrollElement?.firstElementChild?.scrollWidth || 0,
          scrollAnimationDuration,
          textDirection: direction,
          reducedMotion: reducedMotionRef.current,
          activeAnimation,
        }),
      );
      if (animationQueue.current.length === 1) {
        animationQueue.current[0]();
      }
    },
    [scrollerRef, scrollAnimationDuration, direction, calculateArrowsVisibility],
  );

  const scrollToStart = React.useCallback(() => {
    const getScrollPosition =
      getScrollToLeft ?? ((i: number) => i - scrollerRef.current!.offsetWidth);
    scrollTo(getScrollPosition);
  }, [getScrollToLeft, scrollTo, scrollerRef]);

  const scrollToEnd = React.useCallback(() => {
    const getScrollPosition =
      getScrollToRight ?? ((i: number) => i + scrollerRef.current!.offsetWidth);
    scrollTo(getScrollPosition);
  }, [getScrollToRight, scrollTo, scrollerRef]);

  React.useEffect(() => {
    if (isInitialRender.current) {
      isInitialRender.current = false;
      if (showArrows !== 'always') {
        return;
      }
    }

    calculateArrowsVisibility();
  }, [calculateArrowsVisibility, children, showArrows]);

  useIsomorphicLayoutEffect(
    function addWheelEventHandler() {
      const scrollEl = scrollerRef.current;
      if (!scrollEl) {
        return noop;
      }

      let animationFrameId: number | undefined;

      const onScroll = () => {
        if (animationFrameId !== undefined) {
          return;
        }

        animationFrameId = requestAnimationFrame(() => {
          animationFrameId = undefined;
          calculateArrowsVisibility();
        });
      };

      /**
       * Scrolling with any mouse wheel.
       */
      const onWheel = (e: WheelEvent) => {
        scrollerRef.current!.scrollBy({ left: e.deltaX + e.deltaY, behavior: 'auto' });
        e.preventDefault();
      };

      const listenerOptions = { passive: false };

      if (scrollOnAnyWheel) {
        scrollEl.addEventListener('wheel', onWheel, listenerOptions);
      }
      scrollEl.addEventListener('scroll', onScroll, listenerOptions);

      return () => {
        if (animationFrameId !== undefined) {
          cancelAnimationFrame(animationFrameId);
        }
        if (scrollOnAnyWheel) {
          // @ts-expect-error: TS2769 EventListenerOptions has no passive property for wheel
          scrollEl.removeEventListener('wheel', onWheel, listenerOptions);
        }
        // @ts-expect-error: TS2769 EventListenerOptions has no passive property for scroll
        scrollEl.removeEventListener('scroll', onScroll, listenerOptions);
      };
    },
    [scrollOnAnyWheel, calculateArrowsVisibility, scrollerRef],
  );

  const handlers = mergeCalls(hoverHandlers, { onPointerEnter, onPointerLeave });

  const prevArrowProps = useMergeProps(
    {
      className: classNames(styles.arrow, styles.arrowLeft),
      onClick: scrollToStart,
    },
    slotProps?.prevArrow,
  );

  const nextArrowProps = useMergeProps(
    {
      className: classNames(styles.arrow, styles.arrowRight),
      onClick: scrollToEnd,
    },
    slotProps?.nextArrow,
  );

  return (
    <RootComponent
      {...restProps}
      {...handlers}
      baseClassName={classNames(
        styles.host,
        stylesTabsGlobal.horizontalScrollHost,
        (showArrows === 'always' || isHovered) && styles.showArrows,
        isRtl && styles.rtl,
        withPadding && styles.withPadding,
      )}
      // FIXME: onMouseEnter from restProps gets overwritten, and with callMultiply the linter complains about refs.
      onMouseEnter={calculateArrowsVisibility}
    >
      {showArrows && canScrollStart && (
        <ScrollArrow
          data-testid={prevButtonTestId}
          size={arrowSize}
          offsetY={arrowOffsetY}
          offsetX={arrowOffsetX}
          direction="left"
          aria-hidden
          tabIndex={-1}
          {...prevArrowProps}
        />
      )}
      {showArrows && canScrollEnd && (
        <ScrollArrow
          data-testid={nextButtonTestId}
          size={arrowSize}
          offsetY={arrowOffsetY}
          offsetX={arrowOffsetX}
          direction="right"
          aria-hidden
          tabIndex={-1}
          {...nextArrowProps}
        />
      )}
      <div
        className={classNames(styles.in, focusVisibleClassNames)}
        ref={scrollerRef}
        {...focusEvents}
      >
        <ContentWrapperComponent
          className={classNames(
            styles.inWrapper,
            contentWrapperClassName,
            stylesTabsGlobal.horizontalScrollInWrapper,
          )}
          ref={contentWrapperRef}
        >
          {children}
        </ContentWrapperComponent>
      </div>
    </RootComponent>
  );
};
