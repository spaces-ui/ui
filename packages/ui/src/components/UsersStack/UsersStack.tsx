'use client';

import * as React from 'react';
import { classNames, hasReactNode } from '@spaces-ui/utils';
import { useConfigDirection } from '../../hooks/useConfigDirection';
import type { HTMLAttributesWithRootRef } from '../../types';
import { RootComponent } from '../RootComponent/RootComponent';
import { Caption } from '../Typography/Caption/Caption';
import { Footnote } from '../Typography/Footnote/Footnote';
import styles from './UsersStack.module.css';

const stylesSize = {
  s: styles.sizeS,
  m: styles.sizeM,
  l: styles.sizeL,
};

const avatarsPositionStyles = {
  'inline-start': styles.avatarsPositionInlineStart,
  'inline-end': styles.avatarsPositionInlineEnd,
  'block-start': styles.avatarsPositionBlockStart,
};

export type UsersStackRenderWrapperProps = {
  /**
   * Content to wrap.
   */
  children: React.ReactElement;
  /**
   * Photo path.
   */
  ['data-src']: string;
};

export type UsersStackPhoto = {
  /**
   * Photo path.
   */
  src: string;
  /**
   * Function that renders a wrapper around the photo.
   */
  renderWrapper?: ((props: UsersStackRenderWrapperProps) => React.ReactElement) | undefined;
};

export interface UsersStackProps extends HTMLAttributesWithRootRef<HTMLDivElement> {
  /**
   * Array of photo links or array of `UsersStackPhoto` structures.
   */
  photos?: string[] | UsersStackPhoto[] | undefined;
  /**
   * Avatar size.
   */
  size?: 's' | 'm' | 'l' | undefined;
  /**
   * Number of avatars to show.
   * If `photos` has more items and the `s` size is not used, the number of remaining items is shown.
   */
  visibleCount?: number | undefined;
  /**
   * Number shown in the counter.
   * Calculated as `photos.length - visibleCount` by default.
   * If the number is greater than 99, the counter is hidden.
   */
  count?: number | undefined;
  /**
   * Determines the avatar placement
   * The `block-start` mode is recommended with size `m`.
   */
  avatarsPosition?: 'inline-start' | 'block-start' | 'inline-end' | undefined;
}

interface PathElementProps extends React.SVGAttributes<SVGElement> {
  /**
   * Photo size.
   */
  photoSize: number;
  /**
   * Photo cropping type.
   */
  direction: 'circle' | 'right' | 'left';
}

type PhotoSizeType = 16 | 24 | 32;

function PathElement({ photoSize, direction, ...props }: PathElementProps) {
  switch (direction) {
    case 'circle':
      const radius = photoSize / 2;

      return <circle cx={radius} cy={radius} r={radius} {...props} />;

    case 'right':
      switch (photoSize) {
        case 16:
          return (
            <path
              d="M14,13.285A8 8 0 0 1 8 16A8 8 0 0 1 8 0A8 8 0 0 1 14 2.715A8 8 0 0 0 14,13.285"
              {...props}
            />
          );
        case 24:
          return (
            <path
              d="M22,18.625A12 12 0 0 1 12 24A12 12 0 0 1 12 0A12 12 0 0 1 22 5.375A12 12 0 0 0 22,18.625"
              {...props}
            />
          );

        default:
          return (
            <path
              d="M30,23.75A16 16 0 0 1 16 32A16 16 0 0 1 16 0A16 16 0 0 1 30 8.25A16 16 0 0 0 30,23.75"
              {...props}
            />
          );
      }

    default:
      switch (photoSize) {
        case 16:
          return (
            <path
              d="M2,13.285A8 8 0 0 0 8 16A8 8 0 0 0 8 0A8 8 0 0 0 2 2.715A8 8 0 0 1 2,13.285"
              {...props}
            />
          );
        case 24:
          return (
            <path
              d="M2,18.625A12 12 0 0 0 12 24A12 12 0 0 0 12 0A12 12 0 0 0 2 5.375A12 12 0 0 1 2,18.625"
              {...props}
            />
          );

        default:
          return (
            <path
              d="M2,23.75A16 16 0 0 0 16 32A16 16 0 0 0 16 0A16 16 0 0 0 2 8.25A16 16 0 0 1 2,23.75"
              {...props}
            />
          );
      }
  }
}

const photoSizes: Record<NonNullable<UsersStackProps['size']>, PhotoSizeType> = {
  s: 16,
  m: 24,
  l: 32,
};

/**
 * @see https://spaces-ui.github.io/ui/components/users-stack
 */
export const UsersStack = ({
  photos = [],
  visibleCount = 3,
  count = Math.max(0, photos.length - visibleCount),
  size = 'm',
  children,
  avatarsPosition = 'inline-start',
  ...restProps
}: UsersStackProps): React.ReactNode => {
  const cmpId = React.useId();
  const direction = useConfigDirection();

  const canShowOthers = count > 0 && count < 100 && size !== 's';
  const CounterTypography = size === 'l' ? Footnote : Caption;

  const photoSize = photoSizes[size];
  const directionClip =
    direction === 'ltr' ? (canShowOthers ? 'right' : 'left') : canShowOthers ? 'left' : 'right';

  const photosElements = photos.slice(0, visibleCount).map((photo, i) => {
    const direction = i === 0 && !canShowOthers ? 'circle' : directionClip;

    const id = `UsersStackDefs${cmpId}${i}`;
    const hrefID = `#${id}`;
    const maskID = `UsersStackMask${cmpId}${i}`;

    const isPhotoType = typeof photo === 'object';
    const photoSrc = isPhotoType ? photo.src : photo;

    let photoElement = (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className={classNames(styles.photo, styles.item)}
        aria-hidden
        display="block"
      >
        <defs>
          <PathElement id={id} direction={direction} photoSize={photoSize} />
        </defs>
        <clipPath id={maskID}>
          <use href={hrefID} />
        </clipPath>
        <g clipPath={`url(#${maskID})`}>
          <use href={hrefID} className={styles.fill} />
          <image href={photoSrc} width={photoSize} height={photoSize} />
          <use href={hrefID} fill="none" stroke="rgba(0, 0, 0, 0.08)" />
        </g>
      </svg>
    );
    if (isPhotoType && photo.renderWrapper) {
      photoElement = photo.renderWrapper({
        'children': photoElement,
        'data-src': photoSrc,
      });
    }

    return (
      <div className={styles.photoWrapper} key={i}>
        {photoElement}
      </div>
    );
  });

  const othersElement = canShowOthers ? (
    <div className={styles.photoWrapper}>
      <CounterTypography caps weight="1" className={classNames(styles.item, styles.counter)}>
        +{count}
      </CounterTypography>
    </div>
  ) : null;

  return (
    <RootComponent
      {...restProps}
      baseClassName={classNames(
        styles.host,
        stylesSize[size],
        avatarsPositionStyles[avatarsPosition],
      )}
    >
      {(photosElements.length > 0 || othersElement) && (
        <div className={styles.photos} aria-hidden>
          {photosElements}
          {othersElement}
        </div>
      )}
      {hasReactNode(children) && <Footnote className={styles.text}>{children}</Footnote>}
    </RootComponent>
  );
};
