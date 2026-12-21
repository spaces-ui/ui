import type * as React from 'react';
import { classNames } from '@spaces-ui/utils';
import type { Placement } from '../../lib/floating';
import type { HasDataAttribute, HTMLAttributesWithRootRef } from '../../types';
import { RootComponent } from '../RootComponent/RootComponent';
import { DefaultIcon } from './DefaultIcon';
import styles from './FloatingArrow.module.css';

export type Coords = {
  /** The x coordinate. */
  x?: number | undefined;
  /** The y coordinate. */
  y?: number | undefined;
};

export const placementClassNames = {
  right: styles.placementRight,
  bottom: styles.placementBottom,
  left: styles.placementLeft,
};

export interface FloatingArrowProps
  extends HTMLAttributesWithRootRef<HTMLDivElement>,
    HasDataAttribute {
  /**
   * Arrow offset relative to the current coordinates.
   */
  offset?: number | undefined;
  /**
   * Enables absolute offset by `offset`.
   */
  isStaticOffset?: boolean | undefined;
  /**
   * Arrow coordinates.
   */
  coords?: Coords | undefined;
  /**
   * Popup element placement.
   */
  placement?: Placement | undefined;
  /**
   * Icon styles.
   */
  iconStyle?: React.CSSProperties | undefined;
  /**
   * `className` for the icon.
   */
  iconClassName?: string | undefined;
  /**
   * Icon used to draw the arrow.
   */
  Icon?: React.ComponentType<React.SVGAttributes<SVGSVGElement>> | undefined;
}

/**
 * Arrow icon for popups.
 *
 * @since 7.0.0
 */
export const FloatingArrow = ({
  offset,
  isStaticOffset,
  coords,
  iconStyle,
  iconClassName,
  placement = 'bottom',
  Icon = DefaultIcon,
  ...restProps
}: FloatingArrowProps): React.ReactNode => {
  const [arrowPlacement, arrowStyles] = getArrowPositionData(
    placement,
    coords,
    offset,
    isStaticOffset,
  );

  return (
    <RootComponent
      baseStyle={arrowStyles}
      baseClassName={classNames(styles.host, arrowPlacement && placementClassNames[arrowPlacement])}
      {...restProps}
    >
      <Icon className={classNames(styles.in, iconClassName)} style={iconStyle} />
    </RootComponent>
  );
};

function getArrowPositionData(
  placement: Placement,
  coords: Coords = { x: 0, y: 0 },
  offset = 0,
  isStaticOffset = false,
): [undefined | 'right' | 'bottom' | 'left', React.CSSProperties] {
  const withOffset = (isVerticalPlacement: boolean) => {
    const parsedCoords = { x: coords.x || 0, y: coords.y || 0 };

    if (isVerticalPlacement) {
      return isStaticOffset ? offset : parsedCoords.y + offset;
    } else {
      return isStaticOffset ? offset : parsedCoords.x + offset;
    }
  };

  if (placement.startsWith('top')) {
    const xOffsetProp = getXOffsetProp(placement, isStaticOffset);
    return [
      'bottom',
      {
        top: '100%',
        [xOffsetProp]: withOffset(false),
      },
    ];
  } else if (placement.startsWith('right')) {
    const yOffsetProp = getYOffsetProp(placement, isStaticOffset);
    return [
      'left',
      {
        [yOffsetProp]: withOffset(true),
        left: 0,
      },
    ];
  } else if (placement.startsWith('bottom')) {
    const xOffsetProp = getXOffsetProp(placement, isStaticOffset);
    return [
      undefined,
      {
        bottom: '100%',
        [xOffsetProp]: withOffset(false),
      },
    ];
  } else {
    const yOffsetProp = getYOffsetProp(placement, isStaticOffset);
    return [
      'right',
      {
        [yOffsetProp]: withOffset(true),
        right: 0,
      },
    ];
  }
}

function getXOffsetProp(placement: Placement, isStaticOffset: boolean) {
  return placement.endsWith('end') && isStaticOffset ? 'right' : 'left';
}

function getYOffsetProp(placement: Placement, isStaticOffset: boolean) {
  return placement.endsWith('end') && isStaticOffset ? 'bottom' : 'top';
}
