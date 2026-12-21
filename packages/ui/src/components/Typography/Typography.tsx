import type * as React from 'react';
import { classNames } from '@spaces-ui/utils';
import type { HasComponent, HasRender, HasRootRef } from '../../types';
import { RootComponent } from '../RootComponent/RootComponent';
import styles from './Typography.module.css';

const stylesWeight = {
  '1': styles.weight1,
  '2': styles.weight2,
  '3': styles.weight3,
};

const stylesAlign = {
  start: styles.alignStart,
  center: styles.alignCenter,
  end: styles.alignEnd,
};

export function weightClassNames(weight: '1' | '2' | '3' | undefined, useAccentWeight = false) {
  if (!weight) {
    return '';
  }

  return classNames(stylesWeight[weight], useAccentWeight && styles.accent);
}

export interface HasCaps {
  /**
   * Shows the text in uppercase.
   */
  caps?: boolean | undefined;
}

export interface TypographyProps
  extends React.AllHTMLAttributes<HTMLElement>,
    HasComponent,
    HasRootRef<HTMLElement>,
    HasRender<HTMLElement> {
  /**
   * Sets a font weight other than the default.
   */
  weight?: '1' | '2' | '3' | undefined;
  /**
   * Enables the accent font weight.
   * The fontWeightAccent[1, 2, 3] tokens are used
   * Used only together with `weight`.
   */
  useAccentWeight?: boolean | undefined;
  /**
   * Removes the outer margins.
   */
  normalize?: boolean | undefined;
  /**
   * Makes the block inline.
   */
  inline?: boolean | undefined;
  /**
   * Text alignment. Has no effect with inline={true}.
   */
  align?: 'start' | 'center' | 'end' | undefined;
}

export const Typography = ({
  weight,
  useAccentWeight,
  Component = 'span',
  normalize,
  inline,
  align,
  ...restProps
}: TypographyProps): React.ReactNode => (
  <RootComponent
    Component={Component}
    baseClassName={classNames(
      styles.host,
      normalize && styles.normalize,
      inline && styles.inline,
      weightClassNames(weight, useAccentWeight),
      align && stylesAlign[align],
    )}
    {...restProps}
  />
);
