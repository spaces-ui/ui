import type * as React from 'react';
import { warnOnce } from '../../lib/warnOnce';
import type { HTMLAttributesWithRootRef } from '../../types';
import { RootComponent } from '../RootComponent/RootComponent';
import styles from './Div.module.css';

export type DivProps = HTMLAttributesWithRootRef<HTMLDivElement>;

const warn = warnOnce('Div');

/**
 * @see https://spaces-ui.github.io/ui/components/div
 *
 * @deprecated Since 7.9.0. Will be removed in **Spaces UI v9**.
 * Use the `Box` component instead.
 */
export const Div = (props: DivProps): React.ReactNode => {
  if (process.env.NODE_ENV === 'development') {
    warn('The Div component is deprecated, use the Box component instead.');
  }

  return <RootComponent baseClassName={styles.host} {...props} />;
};
