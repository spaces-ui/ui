import { classNames } from '@spaces-ui/utils';
import { RootComponent, type RootComponentProps } from '../RootComponent/RootComponent';
import styles from './VisuallyHidden.module.css';

export type VisuallyHiddenProps<T> = RootComponentProps<T>;

/**
 * A wrapper component. Hides content visually but keeps it
 * accessible to assistive technologies. Default: `span`.
 *
 * @since 5.4.0
 * @see https://spaces-ui.github.io/ui/components/visually-hidden
 */
export const VisuallyHidden = <T,>({
  Component = 'span',
  ...restProps
}: VisuallyHiddenProps<T>): React.ReactNode => (
  <RootComponent
    Component={Component}
    baseClassName={classNames(styles.host, Component === 'input' && styles.focusableInput)}
    {...restProps}
  />
);
