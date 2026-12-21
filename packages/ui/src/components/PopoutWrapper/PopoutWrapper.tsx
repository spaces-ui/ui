'use client';

import type * as React from 'react';
import { classNames } from '@spaces-ui/utils';
import type { HTMLAttributesWithRootRef } from '../../types';
import { RootComponent } from '../RootComponent/RootComponent';
import styles from './PopoutWrapper.module.css';

const stylesAlignX = {
  center: styles.alignXCenter,
  left: styles.alignXLeft,
  right: styles.alignXRight,
};

const stylesAlignY = {
  center: styles.alignYCenter,
  top: styles.alignYTop,
  bottom: styles.alignYBottom,
};

const stylesStrategy = {
  fixed: styles.fixed,
  absolute: styles.absolute,
  none: undefined,
};

export interface PopoutWrapperProps extends HTMLAttributesWithRootRef<HTMLDivElement> {
  /**
   * Makes the backdrop transparent.
   */
  noBackground?: boolean | undefined;
  /**
   * Positioning strategy:
   *
   * - `fixed`: the container has `position: fixed`
   * - `absolute`: the container has `position: absolute`
   * - `none`: the container has no `position`.
   *
   * @default 'fixed'
   */
  strategy?: 'fixed' | 'absolute' | 'none' | undefined;
  /**
   * Aligns the content horizontally.
   */
  alignX?: 'left' | 'center' | 'right' | undefined;
  /**
   * Aligns the content vertically.
   */
  alignY?: 'top' | 'center' | 'bottom' | undefined;
  /**
   * Hides the component with a fade-out animation.
   */
  closing?: boolean | undefined;
  /**
   * Sets z-index with a token or a number.
   */
  zIndex?: number | string | undefined;
}

/**
 * @see https://spaces-ui.github.io/ui/components/popout-wrapper
 */
export const PopoutWrapper = ({
  alignY = 'center',
  alignX = 'center',
  closing = false,
  noBackground = false,
  strategy = 'fixed',
  children,
  onClick,
  zIndex = 'var(--spaces--z_index_popout)',
  ...restProps
}: PopoutWrapperProps): React.ReactNode => (
  <RootComponent
    {...restProps}
    baseClassName={classNames(
      styles.host,
      stylesAlignY[alignY],
      stylesAlignX[alignX],
      closing ? styles.closing : styles.opened,
      strategy && stylesStrategy[strategy],
      !noBackground && styles.masked,
    )}
    baseStyle={{ zIndex }}
  >
    <div className={styles.overlay} onClick={onClick} />
    {children}
  </RootComponent>
);
