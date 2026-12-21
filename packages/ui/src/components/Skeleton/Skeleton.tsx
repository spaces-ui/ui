'use client';

import * as React from 'react';
import { classNames } from '@spaces-ui/utils';
import { mergeStyle } from '../../helpers/mergeStyle';
import { useBooleanState } from '../../hooks/useBooleanState';
import { useExternRef } from '../../hooks/useExternRef';
import { useResizeObserver } from '../../hooks/useResizeObserver';
import { useStateWithPrev } from '../../hooks/useStateWithPrev';
import { millisecondsInSecond } from '../../lib/date';
import { useDOM } from '../../lib/dom';
import { animationVisibilityDelayStyles } from '../../styles/animationVisibilityDelay';
import type { CSSCustomProperties, HTMLAttributesWithRootRef } from '../../types';
import { RootComponent } from '../RootComponent/RootComponent';
import styles from './Skeleton.module.css';
import stylesDelay from '../../styles/animationVisibilityDelay.module.css';

const CUSTOM_PROPERTY_GRADIENT_LEFT = '--spaces_internal--skeleton_gradient_left';

/**
 * Synchronizes skeleton animation using time slices.
 *
 * ## visibilitychange
 *
 * The synchronization does not account for browser optimizations when
 * switching to another tab, since it is not clear whether such cases
 * happen with skeletons. If such a case comes up, handle
 * the `visibilitychange` event using `syncAnimation`.
 *
 * See https://developer.chrome.com/blog/page-lifecycle-api/.
 *
 * @param duration Animation duration in seconds.
 */
function useSkeletonSyncAnimation(disableAnimation: boolean, duration = 1.5) {
  const [isAnimationStarted, setIsAnimationStartedTrue, setIsAnimationStartedFalse] =
    useBooleanState();
  const timer = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const syncAnimation = React.useCallback(() => {
    clearTimeout(timer.current);
    setIsAnimationStartedFalse();

    const durationInMilliseconds = duration * millisecondsInSecond;
    const delay = durationInMilliseconds - (performance.now() % durationInMilliseconds);

    timer.current = setTimeout(setIsAnimationStartedTrue, delay);

    return () => clearTimeout(timer.current);
  }, [duration, setIsAnimationStartedFalse, setIsAnimationStartedTrue]);

  React.useEffect(() => {
    if (disableAnimation) {
      setIsAnimationStartedFalse();
      return;
    }

    if (isAnimationStarted) {
      return;
    }

    return syncAnimation();
  }, [disableAnimation, isAnimationStarted, setIsAnimationStartedFalse, syncAnimation]);

  return isAnimationStarted;
}

/**
 * Calculates the skeleton position.
 */
function useSkeletonPosition(rootRef: React.RefObject<HTMLElement | null>) {
  const { window } = useDOM();
  const [[skeletonGradientLeft, prevSkeletonGradientLeft], setSkeletonGradientLeft] =
    useStateWithPrev('0');

  const updatePosition = React.useCallback(() => {
    const el = rootRef.current;
    if (!el) {
      return;
    }

    const value = -(
      el.getBoundingClientRect().left - el.ownerDocument.body.getBoundingClientRect().left
    );
    const gradientValue = value === 0 ? '0' : `${value}px`;
    if (prevSkeletonGradientLeft !== gradientValue) {
      setSkeletonGradientLeft(gradientValue);
    }
  }, [prevSkeletonGradientLeft, rootRef, setSkeletonGradientLeft]);

  React.useEffect(updatePosition, [updatePosition]);
  useResizeObserver(window, updatePosition);

  return skeletonGradientLeft;
}

export interface SkeletonProps
  extends HTMLAttributesWithRootRef<HTMLDivElement | HTMLSpanElement>,
    Pick<
      React.CSSProperties,
      | 'width'
      | 'height'
      | 'inlineSize'
      | 'blockSize'
      | 'maxWidth'
      | 'maxInlineSize'
      | 'borderRadius'
      | 'margin'
    > {
  /**
   * Initial animation color.
   */
  colorFrom?: string | undefined;

  /**
   * Final animation color.
   */
  colorTo?: string | undefined;

  /**
   * Turns off the animation, so only one color is shown.
   */
  noAnimation?: boolean | undefined;

  /**
   * Animation duration in seconds.
   */
  duration?: number | undefined;

  /**
   * Delays rendering the element by the given number of milliseconds.
   */
  visibilityDelay?: number | undefined;
}

/**
 * > Try to keep the number of placeholders on the screen low. Not every element
 * > on the screen needs a placeholder.
 * >
 * > Text blocks are best shortened to three lines. The width of the last skeleton line
 * > is 75% of the text block width. The skeleton height
 * > adapts to the font size automatically, so it fits
 * > perfectly into component slots that usually expect text.
 *
 * @since 6.1.0
 *
 * @see https://spaces-ui.github.io/ui/components/skeleton
 *
 */
export const Skeleton = ({
  width,
  height,
  inlineSize,
  blockSize,
  maxWidth,
  maxInlineSize,
  borderRadius,
  children,
  colorFrom,
  colorTo,
  noAnimation = false,
  duration,
  margin,
  getRootRef,
  ref: refProp,
  visibilityDelay,
  ...restProps
}: SkeletonProps): React.ReactNode => {
  const rootRef = useExternRef(getRootRef, refProp);

  const disableAnimation = !useSkeletonSyncAnimation(noAnimation, duration);
  const skeletonGradientLeft = useSkeletonPosition(rootRef);

  const skeletonStyle: React.CSSProperties & CSSCustomProperties = {
    width,
    height,
    inlineSize,
    blockSize,
    maxWidth,
    maxInlineSize,
    borderRadius,
    margin,
    [CUSTOM_PROPERTY_GRADIENT_LEFT]: skeletonGradientLeft,
  };

  if (colorFrom) {
    skeletonStyle['--spaces_internal--skeleton_color_from'] = colorFrom;
  }

  if (colorTo) {
    skeletonStyle['--spaces_internal--skeleton_color_to'] = colorTo;
  }

  if (Number.isFinite(duration)) {
    skeletonStyle['--spaces_internal--skeleton_animation_duration'] = `${duration}s`;
  }

  return (
    <RootComponent
      getRootRef={rootRef}
      Component="span"
      baseClassName={classNames(
        styles.host,
        disableAnimation && styles.disableAnimation,
        visibilityDelay && stylesDelay.visibilityDelay,
      )}
      baseStyle={mergeStyle(skeletonStyle, animationVisibilityDelayStyles(visibilityDelay))}
      {...restProps}
    >
      {children || <>&zwnj;</>}
    </RootComponent>
  );
};
