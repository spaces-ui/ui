'use client';

import * as React from 'react';
import { classNames } from '@spaces-ui/utils';
import { mergeStyle } from '../../helpers/mergeStyle';
import { useExternRef } from '../../hooks/useExternRef';
import { useMergeProps } from '../../hooks/useMergeProps';
import { minOr } from '../../lib/comparing';
import { defineComponentDisplayNames } from '../../lib/react/defineComponentDisplayNames';
import { getFetchPriorityProp } from '../../lib/utils';
import { warnOnce } from '../../lib/warnOnce';
import type {
  AnchorHTMLAttributesOnly,
  HasDataAttribute,
  HasRootRef,
  LiteralUnion,
} from '../../types';
import { Clickable } from '../Clickable/Clickable';
import { ImageBaseBadge, type ImageBaseBadgeProps } from './ImageBaseBadge/ImageBaseBadge';
import {
  type FloatElementIndentation,
  type FloatElementPlacement,
  ImageBaseFloatElement,
  type ImageBaseFloatElementProps,
} from './ImageBaseFloatElement/ImageBaseFloatElement';
import { ImageBaseOverlay, type ImageBaseOverlayProps } from './ImageBaseOverlay/ImageBaseOverlay';
import { ImageBaseContext } from './context';
import type { ImageBaseContextProps, ImageBaseExpectedIconProps, ImageBaseSize } from './types';
import { validateFallbackIcon, validateSize } from './validators';
import styles from './ImageBase.module.css';
import stylesPanelHeaderGlobal from '../PanelHeader/PanelHeader.global.module.css';

export type {
  ImageBaseSize,
  ImageBaseExpectedIconProps,
  ImageBaseBadgeProps,
  ImageBaseOverlayProps,
  ImageBaseContextProps,
  ImageBaseFloatElementProps,
  FloatElementPlacement,
  FloatElementIndentation,
};

export {
  getBadgeIconSizeByImageBaseSize,
  getFallbackIconSizeByImageBaseSize,
  getOverlayIconSizeByImageBaseSize,
} from './helpers';

export { ImageBaseContext };

const warn = warnOnce('ImageBase');

/**
 * Default size.
 */
const defaultSize = 24;

export interface ImageBaseProps
  extends React.ImgHTMLAttributes<HTMLElement>,
    AnchorHTMLAttributesOnly,
    HasRootRef<HTMLDivElement> {
  /**
   * Sets the image size.
   *
   * Use the sizes defined by the design system `16 | 20 | 24 | 28 | 32 | 36 | 40 | 44 | 48 | 56 | 64 | 72 | 80 | 88 | 96`.
   *
   * > ⚠️ A custom size is an edge case.
   */
  size?: LiteralUnion<ImageBaseSize, number> | undefined;
  /**
   * Image width.
   */
  widthSize?: number | string | undefined;
  /**
   * Image height.
   */
  heightSize?: number | string | undefined;
  /**
   * Disables the border.
   */
  noBorder?: boolean | undefined;
  /**
   * Fallback in case the image fails to load.
   *
   * > 📝 The size needed for `<ImageBase size={...} />` can be found with `getFallbackIconSizeByImageBaseSize()`.
   *
   * > Prefer icons from `@spaces-ui/icons`.
   *
   * > 📊️ If you pass a custom icon, name it with the `Icon<size><name>` pattern, or
   * > make sure it receives the `width` parameter. Then we can log a hint to the console about whether you
   * > used the right icon size.
   *
   * > ⚠️ May cover `children`.
   */
  fallbackIcon?: React.ReactElement<ImageBaseExpectedIconProps> | undefined;
  /**
   * Disables the default background. Useful for images with transparency.
   */
  withTransparentBackground?: boolean | undefined;
  /**
   * Custom object-fit value
   * Read more in the [documentation](https://developer.mozilla.org/en-US/docs/Web/CSS/object-fit).
   */
  objectFit?: React.CSSProperties['objectFit'] | undefined;
  /**
   * Custom object-position value
   * Read more in the [documentation](https://developer.mozilla.org/en-US/docs/Web/CSS/object-position).
   */
  objectPosition?: React.CSSProperties['objectPosition'] | undefined;
  /**
   * Keeps the image aspect ratio.
   * To work correctly, set the size of at least one side of the image.
   */
  keepAspectRatio?: boolean | undefined;
  /**
   * See https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/elementtiming.
   */
  elementTiming?: string | undefined;
  /**
   * Custom filter value.
   * Read more in the [documentation](https://developer.mozilla.org/en-US/docs/Web/CSS/filter).
   *
   * When this prop is passed, `<img />` is wrapped in an extra container.
   */
  filter?: React.CSSProperties['filter'] | undefined;
  /**
   * Props that can be passed into the component:
   * - `img`: props passed to the `<img>` tag.
   */
  slotProps?:
    | {
        img?:
          | (React.ComponentProps<'img'> & HasRootRef<HTMLImageElement> & HasDataAttribute)
          | undefined;
      }
    | undefined;
  /**
   * @deprecated Will be removed in a future major version. Use `slotProps={ img: { getRootRef: ... } }`.
   */
  getRef?: React.Ref<HTMLImageElement> | undefined; // TODO (next major): Remove the prop
}

const getObjectFitClassName = (objectFit: React.CSSProperties['objectFit']) => {
  switch (objectFit) {
    case 'contain':
      return styles.imgObjectFitContain;
    case 'cover':
      return styles.imgObjectFitCover;
    case 'none':
      return styles.imgObjectFitNone;
    case 'scale-down':
      return styles.imgObjectFitScaleDown;
  }
  return undefined;
};

const parsePx = (value: string): number | undefined => {
  if (value.endsWith('px')) {
    return parseInt(value);
  }
  return undefined;
};

const sizeToNumber = (size: number | string | undefined): number | undefined => {
  if (typeof size === 'string') {
    return parsePx(size);
  }
  return size;
};

/**
 * @see https://spaces-ui.github.io/ui/components/image-base
 */
export const ImageBase: React.FC<ImageBaseProps> & {
  Badge: typeof ImageBaseBadge;
  Overlay: typeof ImageBaseOverlay;
  FloatElement: typeof ImageBaseFloatElement;
} = ({
  alt,
  crossOrigin,
  decoding,
  loading,
  referrerPolicy,
  sizes,
  src,
  srcSet,
  useMap,
  fetchPriority: fetchPriorityProp,
  getRef,
  size: sizeProp,
  width: widthImg,
  height: heightImg,
  widthSize,
  heightSize,
  noBorder = false,
  fallbackIcon: fallbackIconProp,
  children,
  onLoad,
  onError,
  withTransparentBackground,
  objectFit = 'cover',
  objectPosition,
  filter,
  keepAspectRatio = false,
  getRootRef,
  ref: refProp,
  elementTiming,
  slotProps,
  ...restProps
}: ImageBaseProps) => {
  if (process.env.NODE_ENV === 'development') {
    /* istanbul ignore if: not covered by tests */
    if (getRef) {
      warn(
        'The `getRef` prop is deprecated and will be removed in a future major version. Use `slotProps={ img: { getRootRef: ... } }`',
      );
    }
  }

  const size = sizeProp ?? minOr([sizeToNumber(widthSize), sizeToNumber(heightSize)], defaultSize);
  const wrapperRef = useExternRef(getRootRef, refProp);

  const width = widthSize ?? (keepAspectRatio ? undefined : size);
  const height = heightSize ?? (keepAspectRatio ? undefined : size);

  const [loaded, setLoaded] = React.useState(false);
  const [failed, setFailed] = React.useState(false);

  const [mouseOverHandlers] = React.useState<VoidFunction[]>([]);
  const [mouseOutHandlers] = React.useState<VoidFunction[]>([]);

  const hasSrc = src || srcSet;
  const fallbackIcon = failed || !hasSrc ? fallbackIconProp : null;

  if (process.env.NODE_ENV === 'development') {
    validateSize(size);
    if (React.isValidElement(fallbackIcon)) {
      validateFallbackIcon(size, { name: 'fallbackIcon', value: fallbackIcon });
    }
  }

  const handleImageLoad = (event: React.SyntheticEvent<HTMLImageElement>) => {
    if (loaded) {
      return;
    }

    setLoaded(true);
    setFailed(false);
    onLoad?.(event);
  };

  const handleImageError = (event: React.SyntheticEvent<HTMLImageElement>) => {
    setLoaded(false);
    setFailed(true);
    onError?.(event);
  };

  const {
    getRootRef: getImgRef,
    fetchPriority,
    ...imgRest
  } = useMergeProps<React.ComponentProps<'img'> & HasRootRef<HTMLImageElement> & HasDataAttribute>(
    hasSrc
      ? {
          // safari and firefox need the `loading` attribute before `src`
          //
          loading,
          getRootRef: getRef,
          alt,
          className: classNames(
            styles.img,
            getObjectFitClassName(objectFit),
            objectPosition && styles.withObjectPosition,
            filter && styles.withFilter,
            keepAspectRatio && styles.imgKeepRatio,
            failed && styles.imgHiddenAlt,
          ),
          crossOrigin,
          decoding,
          referrerPolicy,
          style: mergeStyle(
            keepAspectRatio
              ? {
                  width: widthImg || width,
                  height: heightImg || height,
                }
              : undefined,
            objectPosition || filter
              ? {
                  '--spaces_internal--ImageBase_object_position': objectPosition,
                  '--spaces_internal--ImageBase_object_filter': filter,
                }
              : undefined,
          ),
          sizes,
          src,
          srcSet,
          useMap,
          width,
          height,
          onLoad: handleImageLoad,
          onError: handleImageError,
          fetchPriority: fetchPriorityProp,
          // @ts-expect-error: TS2322 missing in @types/react
          elementtiming: elementTiming, // eslint-disable-line react/no-unknown-property
        }
      : {},
    hasSrc ? slotProps?.img : undefined,
  );

  const imgRef = useExternRef(getImgRef);
  const isOnLoadStatusCheckedRef = React.useRef(false);
  React.useEffect(
    function dispatchLoadEventForAlreadyLoadedResourceIfReactInitializedLater() {
      if (isOnLoadStatusCheckedRef.current) {
        return;
      }
      isOnLoadStatusCheckedRef.current = true;

      if (imgRef.current && imgRef.current.complete && !loaded) {
        const event = new Event('load');
        imgRef.current.dispatchEvent(event);
      }
    },
    [imgRef, loaded],
  );

  const onMouseOver = () => {
    mouseOverHandlers.forEach((fn) => fn());
  };

  const onMouseOut = () => {
    mouseOutHandlers.forEach((fn) => fn());
  };

  const contextValue = React.useMemo(
    () => ({
      size,
      onMouseOverHandlers: mouseOverHandlers,
      onMouseOutHandlers: mouseOutHandlers,
    }),
    [mouseOutHandlers, mouseOverHandlers, size],
  );

  const imgSlot = hasSrc && (
    <img ref={imgRef} {...imgRest} {...getFetchPriorityProp(fetchPriority)} />
  );

  return (
    <ImageBaseContext.Provider value={contextValue}>
      <Clickable
        baseStyle={{ width, height }}
        baseClassName={classNames(
          styles.host,
          stylesPanelHeaderGlobal.imageBaseHost,
          hasSrc && loaded && styles.loaded,
          withTransparentBackground && styles.transparentBackground,
        )}
        getRootRef={wrapperRef}
        onMouseOver={onMouseOver}
        onMouseOut={onMouseOut}
        {...restProps}
      >
        {filter ? <div className={styles.imgWithFilterContainer}>{imgSlot}</div> : imgSlot}
        {fallbackIcon && <div className={styles.fallback}>{fallbackIcon}</div>}
        {children && <div className={styles.children}>{children}</div>}
        {!noBorder && <div aria-hidden className={styles.border} />}
      </Clickable>
    </ImageBaseContext.Provider>
  );
};
ImageBase.Badge = ImageBaseBadge;
ImageBase.Overlay = ImageBaseOverlay;
ImageBase.FloatElement = ImageBaseFloatElement;

if (process.env.NODE_ENV !== 'production') {
  defineComponentDisplayNames(ImageBase.Badge, 'ImageBase.Badge');
  defineComponentDisplayNames(ImageBase.Overlay, 'ImageBase.Overlay');
  defineComponentDisplayNames(ImageBase.FloatElement, 'ImageBase.FloatElement');
}
