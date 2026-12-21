'use client';

import type * as React from 'react';
import { classNames, hasReactNode } from '@spaces-ui/utils';
import { getFetchPriorityProp } from '../../lib/utils';
import type { HasComponent, HasRef, HasRootRef } from '../../types';
import { Card, type CardProps } from '../Card/Card';
import { Tappable, type TappableOmitProps } from '../Tappable/Tappable';
import { Caption } from '../Typography/Caption/Caption';
import { Footnote } from '../Typography/Footnote/Footnote';
import { Headline } from '../Typography/Headline/Headline';
import { Text } from '../Typography/Text/Text';
import styles from './ContentCard.module.css';

export interface ContentCardProps
  extends HasRootRef<HTMLDivElement>,
    HasComponent,
    Omit<TappableOmitProps, 'getRootRef' | 'ref' | 'crossOrigin' | 'title' | 'src'>,
    Omit<React.ImgHTMLAttributes<HTMLImageElement>, keyof React.HTMLAttributes<HTMLImageElement>>,
    HasRef<HTMLImageElement> {
  /**
   Text above the title.
   */
  overTitle?: React.ReactNode | undefined;
  /**
   Title.
   */
  title?: React.ReactNode | undefined;
  /**
   Changes the tag used for the title.
   */
  titleComponent?: React.ElementType | undefined;
  /**
   Text.
   */
  description?: React.ReactNode | undefined;
  /**
   Bottom text.
   */
  caption?: React.ReactNode | undefined;
  /**
    Maximum image height.
   */
  maxHeight?: number | undefined;
  /**
   * Card appearance.
   */
  mode?: CardProps['mode'] | undefined;
  /**
   * Custom `object-fit` value for the image
   * Read more in the [documentation](https://developer.mozilla.org/en-US/docs/Web/CSS/object-fit).
   */
  imageObjectFit?: React.CSSProperties['objectFit'] | undefined;
}

/**
 * @see https://spaces-ui.github.io/ui/components/content-card
 */
export const ContentCard = ({
  overTitle,
  title,
  titleComponent = 'span',
  description,
  caption,
  // card props
  className,
  mode = 'shadow',
  style,
  getRootRef,
  ref: refProp,
  // img props
  getRef,
  maxHeight,
  src,
  srcSet,
  alt = '',
  width = '100%',
  height,
  crossOrigin,
  decoding,
  loading,
  referrerPolicy,
  sizes,
  useMap,
  fetchPriority,
  imageObjectFit,
  hasHover = false,
  hasActive = false,
  Component = 'li',
  render,
  ...restProps
}: ContentCardProps): React.ReactNode => {
  return (
    <Card
      mode={mode}
      getRootRef={getRootRef}
      ref={refProp}
      Component={Component}
      render={render}
      style={style}
      className={classNames(restProps.disabled && styles.disabled, className)}
    >
      <Tappable
        hasHover={hasHover}
        hasActive={hasActive}
        {...restProps}
        baseClassName={styles.tappable}
      >
        {(src || srcSet) && (
          <img
            // safari and firefox need the `loading` attribute before `src`
            //
            loading={loading}
            ref={getRef}
            className={styles.img}
            src={src}
            srcSet={srcSet}
            alt={alt}
            crossOrigin={crossOrigin}
            decoding={decoding}
            referrerPolicy={referrerPolicy}
            sizes={sizes}
            useMap={useMap}
            {...getFetchPriorityProp(fetchPriority)}
            height={height}
            width={width}
            style={{ maxHeight, objectFit: imageObjectFit }}
          />
        )}
        <div className={styles.body}>
          {hasReactNode(overTitle) && (
            <Caption
              className={classNames(styles.text, styles.overTitle)}
              weight="1"
              level="3"
              caps
            >
              {overTitle}
            </Caption>
          )}
          {hasReactNode(title) && (
            <Headline className={styles.text} weight="2" level="1" Component={titleComponent}>
              {title}
            </Headline>
          )}
          {hasReactNode(description) && <Text className={styles.text}>{description}</Text>}
          {hasReactNode(caption) && (
            <Footnote className={classNames(styles.text, styles.caption)}>{caption}</Footnote>
          )}
        </div>
      </Tappable>
    </Card>
  );
};
