import { classNames } from '@spaces-ui/utils';
import type { HTMLAttributesWithRootRef } from '../../types';
import { RootComponent } from '../RootComponent/RootComponent';
import styles from './Gradient.module.css';

const modeStyles = {
  overlay: styles.modeOverlay,
  tint: styles.modeTint,
};

export interface GradientProps extends HTMLAttributesWithRootRef<HTMLDivElement> {
  /**
   * Gradient type.
   */
  mode?: 'tint' | 'default' | 'overlay' | undefined;
  /**
   * Gradient direction.
   */
  to?: 'top' | 'bottom' | undefined;
}

/**
 * @see https://spaces-ui.github.io/ui/components/gradient
 */
export const Gradient = ({
  mode = 'default',
  to = 'top',
  ...restProps
}: GradientProps): React.ReactNode => {
  return (
    <RootComponent
      role="presentation"
      {...restProps}
      baseClassName={classNames(
        styles.host,
        mode !== 'default' && modeStyles[mode],
        to === 'bottom' && styles.toBottom,
      )}
    />
  );
};
