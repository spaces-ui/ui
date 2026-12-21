'use client';

import * as React from 'react';
import { classNames } from '@spaces-ui/utils';
import { mergeStyle } from '../../helpers/mergeStyle';
import { defineComponentDisplayNames } from '../../lib/react/defineComponentDisplayNames';
import type { CSSCustomProperties } from '../../types';
import { ImageBase, type ImageBaseOverlayProps, type ImageBaseProps } from '../ImageBase/ImageBase';
import { ImageBadge, type ImageBadgeProps } from './ImageBadge/ImageBadge';
import styles from './Image.module.css';

export type { ImageBadgeProps, ImageBaseOverlayProps as ImageOverlayProps };

const IMAGE_DEFAULT_SIZE = 48;

export interface ImageProps extends Omit<ImageBaseProps, 'badge'> {
  /**
   * Corner radius.
   */
  borderRadius?: 's' | 'l' | 'm' | undefined;
  /**
   * Radius of the corner between the block-start and inline-start sides.
   */
  borderStartStartRadius?: 's' | 'l' | 'm' | undefined;
  /**
   * Radius of the corner between the block-start side and the inline-end side.
   */
  borderStartEndRadius?: 's' | 'l' | 'm' | undefined;
  /**
   * Radius of the corner between the block-end side and the inline-start side.
   */
  borderEndStartRadius?: 's' | 'l' | 'm' | undefined;
  /**
   * Radius of the corner between the block-end and inline-end sides.
   */
  borderEndEndRadius?: 's' | 'l' | 'm' | undefined;
}

const getBorderRadiusBySize = (
  size: Exclude<ImageBaseProps['size'], undefined>,
  borderRadius: Exclude<ImageProps['borderRadius'], undefined>,
) => {
  switch (borderRadius) {
    case 's': {
      if (size <= 32) {
        return 2;
      }
      if (size <= 56) {
        return 3;
      }
      return 4;
    }
    case 'm': {
      if (size <= 32) {
        return 3;
      }
      if (size <= 48) {
        return 4;
      }
      if (size <= 72) {
        return 6;
      }
      if (size <= 80) {
        return 8;
      }
      return 10;
    }
    case 'l': {
      if (size <= 16) {
        return 4;
      }
      if (size <= 20) {
        return 5;
      }
      if (size <= 32) {
        return 6;
      }
      if (size <= 40) {
        return 8;
      }
      if (size <= 48) {
        return 10;
      }
      if (size <= 56) {
        return 12;
      }
      if (size <= 64) {
        return 14;
      }
      return 16;
    }
  }
};

const getBorderRadiusBySizeInPx = (
  size: Exclude<ImageBaseProps['size'], undefined>,
  borderRadius: ImageProps['borderRadius'],
) => {
  if (!borderRadius) {
    return undefined;
  }

  return `${getBorderRadiusBySize(size, borderRadius)}px`;
};

/**
 * @see https://spaces-ui.github.io/ui/components/image
 */
export const Image: React.FC<ImageProps> & {
  Badge: typeof ImageBadge;
  Overlay: typeof ImageBase.Overlay;
  FloatElement: typeof ImageBase.FloatElement;
} = ({
  size = IMAGE_DEFAULT_SIZE,
  borderRadius = 'm',
  borderStartStartRadius,
  borderStartEndRadius,
  borderEndStartRadius,
  borderEndEndRadius,
  style,
  className,
  objectFit = 'cover',
  ...restProps
}: ImageProps) => {
  const borderStyles: CSSCustomProperties<string | undefined> = React.useMemo(
    () => ({
      '--spaces_internal--Image_border_radius': getBorderRadiusBySizeInPx(size, borderRadius),
      '--spaces_internal--Image_border_start_start_radius': getBorderRadiusBySizeInPx(
        size,
        borderStartStartRadius,
      ),
      '--spaces_internal--Image_border_start_end_radius': getBorderRadiusBySizeInPx(
        size,
        borderStartEndRadius,
      ),
      '--spaces_internal--Image_border_end_start_radius': getBorderRadiusBySizeInPx(
        size,
        borderEndStartRadius,
      ),
      '--spaces_internal--Image_border_end_end_radius': getBorderRadiusBySizeInPx(
        size,
        borderEndEndRadius,
      ),
    }),
    [
      borderRadius,
      borderStartStartRadius,
      borderStartEndRadius,
      borderEndStartRadius,
      borderEndEndRadius,
      size,
    ],
  );

  return (
    <ImageBase
      {...restProps}
      objectFit={objectFit}
      size={size}
      style={mergeStyle(borderStyles, style)}
      className={classNames(
        className,
        styles.host,
        borderStartStartRadius && styles.borderStartStartRadius,
        borderStartEndRadius && styles.borderStartEndRadius,
        borderEndStartRadius && styles.borderEndStartRadius,
        borderEndEndRadius && styles.borderEndEndRadius,
      )}
    />
  );
};

Image.Badge = ImageBadge;
Image.Overlay = ImageBase.Overlay;
Image.FloatElement = ImageBase.FloatElement;

if (process.env.NODE_ENV !== 'production') {
  defineComponentDisplayNames(Image.Badge, 'Image.Badge');
  defineComponentDisplayNames(Image.Overlay, 'Image.Overlay');
  defineComponentDisplayNames(Image.FloatElement, 'Image.FloatElement');
}
