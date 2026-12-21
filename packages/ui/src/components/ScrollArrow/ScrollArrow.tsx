'use client';

import type * as React from 'react';
import { Icon16Chevron, Icon24Chevron } from '@spaces-ui/icons';
import { classNames } from '@spaces-ui/utils';
import { useConfigDirection } from '../../hooks/useConfigDirection';
import type { HasRootRef } from '../../types';
import { RootComponent } from '../RootComponent/RootComponent';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden';
import styles from './ScrollArrow.module.css';

const stylesSize = {
  s: styles.sizeS,
  m: styles.sizeM,
};

const stylesDirection = {
  up: styles.directionUp,
  right: styles.directionRight,
  down: styles.directionDown,
  left: styles.directionLeft,
};

const labelDirection = {
  up: 'Back',
  right: 'Forward',
  down: 'Forward',
  left: 'Back',
};

const ArrowIcon = ({ size }: Pick<ScrollArrowProps, 'size'>) => {
  let Icon = Icon24Chevron;
  if (size === 's') {
    Icon = Icon16Chevron;
  }

  return <Icon className={styles.defaultIcon} />;
};

export interface ScrollArrowProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    HasRootRef<HTMLButtonElement> {
  /**
   * Arrow direction.
   */
  direction: 'up' | 'right' | 'down' | 'left';
  /**
   * Arrow size.
   */
  size?: 's' | 'm' | undefined;
  /**
   * Shifts the navigation button icon vertically.
   */
  offsetY?: number | string | undefined;
  /**
   * Shifts the navigation button icon horizontally.
   * For `direction="left"` it applies to `left` (in LTR) or `right` (in RTL).
   * For `direction="right"` it applies to `right` (in LTR) or `left` (in RTL).
   */
  offsetX?: number | string | undefined;
  /**
   * [a11y]: Used by assistive technologies.
   */
  label?: string | undefined;
}

/**
 * Arrow component. Used in [HorizontalScroll](#/HorizontalScroll) and [Gallery](#/Gallery).
 *
 * @since 5.4.0
 * @see https://spaces-ui.github.io/ui/components/scroll-arrow
 */
export const ScrollArrow = ({
  size = 'm',
  offsetY,
  offsetX,
  direction,
  label: labelProp,
  children = <ArrowIcon size={size} />,
  ...restProps
}: ScrollArrowProps): React.ReactNode => {
  const textDirection = useConfigDirection();
  const label = labelProp ?? labelDirection[direction];

  const iconStyle: React.CSSProperties = {};
  if (offsetY) {
    iconStyle.top = offsetY;
  }
  if (offsetX) {
    const isRtl = textDirection === 'rtl';
    if (direction === 'left') {
      iconStyle[isRtl ? 'right' : 'left'] = offsetX;
    } else if (direction === 'right') {
      iconStyle[isRtl ? 'left' : 'right'] = offsetX;
    }
  }

  return (
    <RootComponent
      Component="button"
      type="button"
      baseClassName={classNames(
        styles.host,
        stylesSize[size],
        stylesDirection[direction],
        textDirection === 'rtl' && styles.rtl,
      )}
      {...restProps}
    >
      {label && <VisuallyHidden>{label}</VisuallyHidden>}
      <span
        className={styles.icon}
        style={Object.keys(iconStyle).length > 0 ? iconStyle : undefined}
      >
        {children}
      </span>
    </RootComponent>
  );
};
