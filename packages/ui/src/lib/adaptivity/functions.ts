import type { Exact } from '../../types';
import type { PlatformType } from '../platform';
import { BREAKPOINTS } from './breakpoints';
import {
  type SizeTypeValues,
  VIEW_WIDTH_TO_CSS_BREAKPOINT_MAP,
  ViewHeight,
  type ViewHeightType,
  ViewWidth,
  type ViewWidthType,
} from './constants';
import type { CSSBreakpointsClassNames, MediaQueries } from './types';

/**
 * @public
 */
export function getViewWidthByViewportWidth(viewportWidth: number): ViewWidthType {
  if (viewportWidth >= BREAKPOINTS.DESKTOP) {
    return ViewWidth.DESKTOP;
  }
  if (viewportWidth >= BREAKPOINTS.TABLET) {
    return ViewWidth.TABLET;
  }
  if (viewportWidth >= BREAKPOINTS.SMALL_TABLET) {
    return ViewWidth.SMALL_TABLET;
  }
  if (viewportWidth >= BREAKPOINTS.MOBILE) {
    return ViewWidth.MOBILE;
  }
  return ViewWidth.SMALL_MOBILE;
}

export function getViewWidthByMediaQueries(mediaQueries: MediaQueries): ViewWidthType {
  /* eslint-disable no-restricted-properties */
  if (mediaQueries.desktopPlus.matches) {
    return ViewWidth.DESKTOP;
  }
  if (mediaQueries.tablet.matches) {
    return ViewWidth.TABLET;
  }
  if (mediaQueries.smallTablet.matches) {
    return ViewWidth.SMALL_TABLET;
  }
  if (mediaQueries.mobile.matches) {
    return ViewWidth.MOBILE;
  }
  /* eslint-enable no-restricted-properties */
  return ViewWidth.SMALL_MOBILE;
}

/**
 * @public
 */
export function getViewHeightByViewportHeight(viewportHeight: number): ViewHeightType {
  if (viewportHeight >= BREAKPOINTS.MEDIUM_HEIGHT) {
    return ViewHeight.MEDIUM;
  }
  if (viewportHeight >= BREAKPOINTS.MOBILE_LANDSCAPE_HEIGHT) {
    return ViewHeight.SMALL;
  }
  return ViewHeight.EXTRA_SMALL;
}

export function getViewHeightByMediaQueries(mediaQueries: MediaQueries): ViewHeightType {
  /* eslint-disable no-restricted-properties */
  if (mediaQueries.mediumHeight.matches) {
    return ViewHeight.MEDIUM;
  }
  if (mediaQueries.mobileLandscapeHeight.matches) {
    return ViewHeight.SMALL;
  }
  /* eslint-enable no-restricted-properties */
  return ViewHeight.EXTRA_SMALL;
}

/**
 * @deprecated Since 8.0.0.
 * TODO [>=10]: Remove the utility.
 */
export function getSizeX(viewWidth: ViewWidthType): SizeTypeValues {
  return viewWidth <= ViewWidth.MOBILE ? 'compact' : 'regular';
}

export function isCompactByViewWidth(
  viewWidth: ViewWidthType | undefined,
  hasPointer?: boolean,
): boolean | undefined {
  return viewWidth !== undefined && viewWidth >= ViewWidth.SMALL_TABLET && hasPointer;
}

export function isCompactByViewHeight(viewHeight: ViewHeightType | undefined): boolean {
  return viewHeight !== undefined && viewHeight <= ViewHeight.EXTRA_SMALL;
}

export function getDensity(
  viewWidth: ViewWidthType,
  viewHeight: ViewHeightType,
  hasPointer: boolean,
): SizeTypeValues {
  if (isCompactByViewWidth(viewWidth, hasPointer) || isCompactByViewHeight(viewHeight)) {
    return 'compact';
  }
  return 'regular';
}

/**
 * Desktop check.
 *
 * The function is guaranteed to return `boolean` or `null` depending on the conditions.
 *
 * Returns `null` if there is not enough data to determine the platform.
 *
 * ⚠️ With 'web' it always returns `true`.
 */
export function tryToCheckIsDesktop(
  viewWidth: ViewWidthType,
  viewHeight: ViewHeightType,
  hasPointer: undefined | boolean,
  platform?: PlatformType,
): boolean;
export function tryToCheckIsDesktop(
  viewWidth: ViewWidthType,
  viewHeight: undefined,
  hasPointer: boolean,
  platform?: PlatformType,
): boolean;
export function tryToCheckIsDesktop(
  viewWidth: undefined | ViewWidthType,
  viewHeight: undefined,
  hasPointer: undefined,
  platform?: PlatformType,
): null;
export function tryToCheckIsDesktop(
  viewWidth: undefined,
  viewHeight: undefined | ViewHeightType,
  hasPointer: undefined,
  platform?: PlatformType,
): null;
export function tryToCheckIsDesktop(
  viewWidth: undefined,
  viewHeight: undefined,
  hasPointer: undefined | boolean,
  platform?: PlatformType,
): null;
export function tryToCheckIsDesktop(
  viewWidth: undefined | ViewWidthType,
  viewHeight: undefined | ViewHeightType,
  hasPointer: undefined | boolean,
  platform?: PlatformType,
): null | boolean;
export function tryToCheckIsDesktop(
  viewWidth: undefined | ViewWidthType,
  viewHeight: undefined | ViewHeightType,
  hasPointer: undefined | boolean,
  platform?: PlatformType,
): null | boolean {
  // keeps the legacy behavior
  const IS_WEB_CRUTCH = platform === 'web';

  if (
    ((viewWidth === undefined || hasPointer === undefined) &&
      (viewWidth === undefined || viewHeight === undefined)) ||
    (hasPointer === undefined && viewHeight === undefined)
  ) {
    return IS_WEB_CRUTCH ? true : null;
  }

  const widthIsLikeDesktop = viewWidth >= ViewWidth.SMALL_TABLET;
  const otherParametersIsLikeDesktop =
    hasPointer || (viewHeight !== undefined ? viewHeight >= ViewHeight.MEDIUM : false);

  return (widthIsLikeDesktop && otherParametersIsLikeDesktop) || IS_WEB_CRUTCH;
}

/**
 * Converts `viewWidth` to CSS breakpoints (see the tests for clarity).
 *
 * > Note: the exclamation mark (!) forces TS to believe the property cannot be
 * > `undefined`. This is all because of `Partial<...>` applied to the object.
 */
export function viewWidthToClassName<T extends Partial<CSSBreakpointsClassNames>>(
  breakpointClassNames: Exact<CSSBreakpointsClassNames, T>,
  viewWidth: ViewWidthType | 'none' = 'none',
): string | null {
  if (viewWidth === 'none') {
    return breakpointClassNames.hasOwnProperty('none')
      ? // eslint-disable-next-line @typescript-eslint/no-unnecessary-type-assertion
        breakpointClassNames['none']!
      : null;
  }

  const breakpoints: string[] = [];
  const breakpointName = VIEW_WIDTH_TO_CSS_BREAKPOINT_MAP[viewWidth];

  if (breakpointClassNames.hasOwnProperty(breakpointName)) {
    // eslint-disable-next-line @typescript-eslint/no-unnecessary-type-assertion
    breakpoints.push(breakpointClassNames[breakpointName]!);
  }

  if (viewWidth >= ViewWidth.MOBILE) {
    if (breakpointClassNames.hasOwnProperty('mobilePlus')) {
      // eslint-disable-next-line @typescript-eslint/no-unnecessary-type-assertion
      breakpoints.push(breakpointClassNames['mobilePlus']!);
    }
  }

  if (viewWidth >= ViewWidth.SMALL_TABLET) {
    if (breakpointClassNames.hasOwnProperty('smallTabletPlus')) {
      // eslint-disable-next-line @typescript-eslint/no-unnecessary-type-assertion
      breakpoints.push(breakpointClassNames['smallTabletPlus']!);
    }
  } else {
    if (breakpointClassNames.hasOwnProperty('smallTabletMinus')) {
      // eslint-disable-next-line @typescript-eslint/no-unnecessary-type-assertion
      breakpoints.push(breakpointClassNames['smallTabletMinus']!);
    }
  }

  if (viewWidth >= ViewWidth.TABLET) {
    if (breakpointClassNames.hasOwnProperty('tabletPlus')) {
      // eslint-disable-next-line @typescript-eslint/no-unnecessary-type-assertion
      breakpoints.push(breakpointClassNames['tabletPlus']!);
    }
  } else {
    if (breakpointClassNames.hasOwnProperty('tabletMinus')) {
      // eslint-disable-next-line @typescript-eslint/no-unnecessary-type-assertion
      breakpoints.push(breakpointClassNames['tabletMinus']!);
    }
  }

  return breakpoints.length > 0 ? breakpoints.join(' ') : null;
}
