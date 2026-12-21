import { classNames } from '@spaces-ui/utils';
import type { AlignType, HTMLAttributesWithRootRef } from '../../types';
import { RootComponent } from '../RootComponent/RootComponent';
import styles from './ButtonGroup.module.css';

const stylesMode = {
  vertical: styles.modeVertical,
  horizontal: styles.modeHorizontal,
};

const stylesGap = {
  space: styles.gapSpace,
  s: styles.gapS,
  m: styles.gapM,
};

const stylesAlign = {
  left: styles.alignLeft,
  center: styles.alignCenter,
  right: styles.alignRight,
};

export interface ButtonGroupProps extends HTMLAttributesWithRootRef<HTMLDivElement> {
  /**
   * Sets the layout of items inside the group: vertical or horizontal.
   */
  mode?: 'vertical' | 'horizontal' | undefined;
  /**
   * Sets the vertical or horizontal gap depending on `mode`.
   */
  gap?: 'none' | 'space' | 's' | 'm' | undefined;
  /**
   * Stretches the component to the full container width.
   *
   * Note: define the matching behavior for children yourself where needed.
   */
  stretched?: boolean | undefined;
  /**
   * Horizontal alignment of items inside the group.
   */
  align?: AlignType | undefined;
}

/**
 * @see https://spaces-ui.github.io/ui/components/button-group
 */
export const ButtonGroup = ({
  mode = 'horizontal',
  gap = 'm',
  stretched = false,
  align = 'left' /* NOTE: so blocks do not stretch to the full container width by default */,
  ...restProps
}: ButtonGroupProps): React.ReactNode => {
  return (
    <RootComponent
      baseClassName={classNames(
        styles.host,
        stylesMode[mode],
        gap !== 'none' && stylesGap[gap],
        stretched && styles.stretched,
        stylesAlign[align],
      )}
      role="group"
      {...restProps}
    />
  );
};
