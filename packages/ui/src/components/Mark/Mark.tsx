import type * as React from 'react';
import type { HTMLAttributesWithRootRef } from '../../types';
import { RootComponent } from '../RootComponent/RootComponent';
import styles from './Mark.module.css';

export type MarkProps = HTMLAttributesWithRootRef<HTMLDivElement>;

/**
 * The component highlights fragments of text,
 * for example when searching for certain words or highlighting text in a quote.
 *
 * @since 6.1.0
 * @see https://spaces-ui.github.io/ui/components/mark
 */
export const Mark = (props: MarkProps): React.ReactNode => (
  <RootComponent baseClassName={styles.host} Component="mark" {...props} />
);
