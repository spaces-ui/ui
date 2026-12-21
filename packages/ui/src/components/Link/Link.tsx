import type { ReactElement } from 'react';
import { classNames } from '@spaces-ui/utils';
import { Tappable, type TappableOmitProps } from '../Tappable/Tappable';
import styles from './Link.module.css';

export interface LinkProps extends TappableOmitProps {
  /**
   * Icon on the left.
   */
  before?: ReactElement | undefined;
  /**
   * Icon on the right.
   */
  after?: ReactElement | undefined;
  /**
   * Disables the underline on hover.
   */
  noUnderline?: boolean | undefined;
  /**
   * Enables the `visited` state, which lets the user see whether they have visited the link.
   */
  hasVisited?: boolean | undefined;
}

/**
 * @see https://spaces-ui.github.io/ui/components/link
 */
export const Link = ({
  before: beforeProp,
  after: afterProp,
  noUnderline,
  hasVisited,
  children,
  ...restProps
}: LinkProps): React.ReactNode => {
  const before = beforeProp ? <span className={styles.before}>{beforeProp}</span> : null;
  const after = afterProp ? <span className={styles.after}>{afterProp}</span> : null;

  return (
    <Tappable
      activeMode="opacity"
      hoverMode={styles.hover}
      focusVisibleMode="outside"
      DefaultComponent="span"
      {...restProps}
      baseClassName={classNames(
        styles.host,
        hasVisited && styles.hasVisited,
        !noUnderline && styles.withUnderline,
      )}
    >
      {before}
      {children}
      {after}
    </Tappable>
  );
};
