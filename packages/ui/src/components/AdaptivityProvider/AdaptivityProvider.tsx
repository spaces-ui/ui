'use client';

import * as React from 'react';
import { getSizeX, isCompactByViewHeight, isCompactByViewWidth } from '../../lib/adaptivity';
import { warnOnce } from '../../lib/warnOnce';
import type { HasChildren } from '../../types';
import { AdaptivityContext, type AdaptivityProps } from './AdaptivityContext';

const warn = warnOnce('AdaptivityProvider');

export interface AdaptivityProviderProps extends AdaptivityProps, HasChildren {}

/**
 * @see https://spaces-ui.github.io/ui/components/adaptivity-provider
 */
export const AdaptivityProvider = ({
  viewWidth,
  viewHeight,
  sizeX: sizeXProp,
  sizeY: sizeYProp,
  density: densityProp,
  hasPointer,
  hasHover,
  children,
}: AdaptivityProviderProps): React.ReactNode => {
  const adaptivity = React.useMemo(() => {
    const nextProps: AdaptivityProps = {
      viewWidth,
      viewHeight,
      sizeX: sizeXProp,
      sizeY: sizeYProp || densityProp,
      density: densityProp || sizeYProp,
      hasPointer,
      hasHover,
    };

    if (process.env.NODE_ENV === 'development') {
      if (sizeXProp !== undefined) {
        warn(
          'The prop is deprecated since 8.0.0 and will be removed in **Spaces UI v10**. For backward compatibility, use `viewWidth={ViewWidth.MOBILE}` instead of `sizeX="compact"` and `viewWidth={ViewWidth.SMALL_TABLET}` instead of `sizeX="regular"`.',
        );
      }
      if (sizeYProp !== undefined) {
        warn(
          'The prop is deprecated since 8.0.0 and will be removed in **Spaces UI v10**. Use `density`.',
        );
      }
      if (hasHover !== undefined) {
        warn(
          'The prop is deprecated since 7.3.0 and will be removed in **Spaces UI v9**. Use `hasPointer`.',
        );
      }
    }

    // TODO [>=10]: remove this block
    if (sizeXProp === undefined && viewWidth !== undefined) {
      nextProps.sizeX = getSizeX(viewWidth);
    }

    // TODO [>=10]: remove sizeY
    if (sizeYProp === undefined && densityProp === undefined) {
      if (isCompactByViewWidth(viewWidth, hasPointer) || isCompactByViewHeight(viewHeight)) {
        nextProps.sizeY = 'compact';
        nextProps.density = 'compact';
      } else if (viewWidth !== undefined || viewHeight !== undefined) {
        nextProps.sizeY = 'regular';
        nextProps.density = 'regular';
      }
    }

    return nextProps;
  }, [viewWidth, viewHeight, sizeXProp, sizeYProp, densityProp, hasPointer, hasHover]);

  return <AdaptivityContext.Provider value={adaptivity}>{children}</AdaptivityContext.Provider>;
};
