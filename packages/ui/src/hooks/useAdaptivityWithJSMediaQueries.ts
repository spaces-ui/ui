import * as React from 'react';
import { canUseDOM, hasHover as hasHoverLib, hasMouse as hasPointerLib } from '@spaces-ui/utils';
import {
  AdaptivityContext,
  type AdaptivityProps as BaseAdaptivityProps,
} from '../components/AdaptivityProvider/AdaptivityContext';
import { getOrDefault } from '../helpers/getOrDefault';
import {
  getDensity,
  getSizeX,
  getViewHeightByMediaQueries,
  getViewWidthByMediaQueries,
  type SizeTypeValues,
  tryToCheckIsDesktop,
  ViewWidth,
  type ViewWidthType,
} from '../lib/adaptivity';
import { warnOnce } from '../lib/warnOnce';
import { useMediaQueries } from './useMediaQueries';
import { usePlatform } from './usePlatform';

/**
 * @private
 *
 * @param legacySizeX Value from the `useAdaptivityWithJSMediaQueries` hook
 * @param viewWidth Value from the `useAdaptivityWithJSMediaQueries` hook
 * @param legacySizeXContext Value from the `useAdaptivity` hook
 *
 * TODO (next major): remove the function and move the `viewWidth` check to where it is called.
 */
export const isSizeXCompactFallback = (
  viewWidth: ViewWidthType,
  legacySizeX: SizeTypeValues,
  legacySizeXContext: SizeTypeValues | undefined,
) =>
  legacySizeXContext === undefined ? viewWidth < ViewWidth.SMALL_TABLET : legacySizeX !== 'regular';

type RequiredNonNullable<T> = { [P in keyof T]-?: NonNullable<T[P]> };

export interface UseAdaptivityWithJSMediaQueries extends RequiredNonNullable<BaseAdaptivityProps> {
  isDesktop: boolean;
}

/**
 * Calculates and returns the adaptivity parameters when the viewport changes.
 *
 * Values from `AdaptivityContext` take priority.
 *
 * > ⚠ SSR
 * >
 * > To avoid hydration errors, do not use this hook if the component may be rendered
 * > on the server.
 * >
 * > Best used for popups, since they are shown only after the page loads,
 * > either by the user or programmatically.
 */
const warn = warnOnce('useAdaptivityWithJSMediaQueries');

export const useAdaptivityWithJSMediaQueries = (): UseAdaptivityWithJSMediaQueries => {
  if (!canUseDOM) {
    warn(
      `It looks like you are trying to use the hook outside the browser.

Try to avoid this to prevent hydration errors: with SSR there is no information about the screen size.

Use a CSS Media Query or a library such as https://github.com/artsy/fresnel.`,
      'error',
    );
  }

  const {
    viewWidth: viewWidthContext,
    viewHeight: viewHeightContext,
    sizeX: sizeXContext,
    density: densityContext,
    hasPointer: hasPointerContext,
    hasHover: hasHoverContext,
  } = React.useContext(AdaptivityContext);

  const platform = usePlatform();
  const mediaQueries = useMediaQueries();

  const [[viewWidthLocal, viewHeightLocal], setViewSizeLocal] = React.useState(() => [
    getOrDefault(viewWidthContext, getViewWidthByMediaQueries(mediaQueries)),
    getOrDefault(viewHeightContext, getViewHeightByMediaQueries(mediaQueries)),
  ]);

  const adaptivityProps = React.useMemo(() => {
    const hasPointer = getOrDefault(hasPointerContext, hasPointerLib);
    const hasHover = getOrDefault(hasHoverContext, hasHoverLib);
    const viewWidth = getOrDefault(viewWidthContext, viewWidthLocal);
    const viewHeight = getOrDefault(viewHeightContext, viewHeightLocal);
    const sizeX = getOrDefault(sizeXContext, getSizeX(viewWidth));
    const density = getOrDefault(densityContext, getDensity(viewWidth, viewHeight, hasPointer));
    const isDesktop = tryToCheckIsDesktop(viewWidth, viewHeight, hasPointer, platform);

    return {
      viewWidth,
      viewHeight,
      sizeX,
      sizeY: density,
      density,
      hasPointer,
      hasHover,
      isDesktop,
    };
  }, [
    viewWidthLocal,
    viewHeightLocal,
    viewWidthContext,
    viewHeightContext,
    sizeXContext,
    densityContext,
    hasPointerContext,
    hasHoverContext,
    platform,
  ]);

  React.useEffect(() => {
    const handleMediaQuery = () => {
      setViewSizeLocal((prevSizeLocal) => {
        const newViewWidthLocal = getOrDefault(
          viewWidthContext,
          getViewWidthByMediaQueries(mediaQueries),
        );
        const newViewHeightLocal = getOrDefault(
          viewHeightContext,
          getViewHeightByMediaQueries(mediaQueries),
        );

        const [prevViewWidthLocal, prevViewHeightLocal] = prevSizeLocal;

        if (
          prevViewWidthLocal !== newViewWidthLocal ||
          prevViewHeightLocal !== newViewHeightLocal
        ) {
          return [newViewWidthLocal, newViewHeightLocal];
        }

        return prevSizeLocal;
      });
    };

    if (!viewWidthContext) {
      [
        mediaQueries.desktopPlus,
        mediaQueries.tablet,
        mediaQueries.smallTablet,
        mediaQueries.mobile,
      ].forEach((matchMediaListener) =>
        matchMediaListener.addEventListener('change', handleMediaQuery),
      );
    }

    if (!viewHeightContext) {
      [mediaQueries.mediumHeight, mediaQueries.mobileLandscapeHeight].forEach(
        (matchMediaListener) => matchMediaListener.addEventListener('change', handleMediaQuery),
      );
    }

    return () => {
      [
        mediaQueries.desktopPlus,
        mediaQueries.tablet,
        mediaQueries.smallTablet,
        mediaQueries.mobile,
        mediaQueries.mediumHeight,
        mediaQueries.mobileLandscapeHeight,
      ].forEach((matchMediaListener) =>
        matchMediaListener.removeEventListener('change', handleMediaQuery),
      );
    };
  }, [mediaQueries, viewWidthContext, viewHeightContext]);

  return adaptivityProps;
};
