'use client';
/* eslint-disable jsdoc/require-jsdoc */

import type * as React from 'react';
import { useFocusVisible } from '../../hooks/useFocusVisible';
import { ScrollArrow } from '../ScrollArrow/ScrollArrow';
import { getArrowClassName } from './scrollArrowHelpers';
import type { BaseGalleryProps } from './types';

export { getArrowClassName } from './scrollArrowHelpers';

export interface ScrollArrowsTestIds {
  /**
   * Sets the `data-testid` attribute of the next slide button.
   */
  nextArrowTestId?: string | undefined;
  /**
   * Sets the `data-testid` attribute of the previous slide button.
   */
  prevArrowTestId?: string | undefined;
}

interface ScrollArrowsProps
  extends Pick<
      BaseGalleryProps,
      'showArrows' | 'arrowSize' | 'arrowAreaHeight' | 'arrowPrevLabel' | 'arrowNextLabel'
    >,
    ScrollArrowsTestIds {
  canSlideLeft: boolean;
  canSlideRight: boolean;
  onSlideLeft: (e: React.MouseEvent) => void;
  onSlideRight: (e: React.MouseEvent) => void;
  slidesContainerId: string;
}

export const ScrollArrows = ({
  canSlideLeft,
  canSlideRight,
  onSlideRight,
  onSlideLeft,
  showArrows = false,
  arrowSize = 'm',
  arrowAreaHeight = 'stretch',
  arrowPrevLabel,
  arrowNextLabel,
  nextArrowTestId,
  prevArrowTestId,
  slidesContainerId,
}: ScrollArrowsProps) => {
  const { focusVisible: prevArrowFocusVisible, ...prevArrowFocusHandlers } = useFocusVisible();
  const { focusVisible: nextArrowFocusVisible, ...nextArrowFocusHandlers } = useFocusVisible();

  const isAlwaysVisible = showArrows === 'always';
  // With `showArrows === "always"` always show the arrows, ignoring slide boundaries.
  const showLeftArrow = isAlwaysVisible || canSlideLeft;
  const showRightArrow = isAlwaysVisible || canSlideRight;

  return showArrows ? (
    <>
      {showLeftArrow && (
        <ScrollArrow
          className={getArrowClassName('start', arrowAreaHeight, prevArrowFocusVisible)}
          direction="left"
          onClick={onSlideLeft}
          size={arrowSize}
          data-testid={prevArrowTestId}
          label={arrowPrevLabel}
          aria-controls={slidesContainerId}
          {...prevArrowFocusHandlers}
        />
      )}
      {showRightArrow && (
        <ScrollArrow
          className={getArrowClassName('end', arrowAreaHeight, nextArrowFocusVisible)}
          direction="right"
          onClick={onSlideRight}
          size={arrowSize}
          data-testid={nextArrowTestId}
          label={arrowNextLabel}
          aria-controls={slidesContainerId}
          {...nextArrowFocusHandlers}
        />
      )}
    </>
  ) : null;
};
