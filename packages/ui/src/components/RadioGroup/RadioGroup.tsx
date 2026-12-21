import type * as React from 'react';
import { classNames } from '@spaces-ui/utils';
import type { HTMLAttributesWithRootRef } from '../../types';
import { RootComponent } from '../RootComponent/RootComponent';
import stylesGlobal from './RadioGroup.global.module.css';
import styles from './RadioGroup.module.css';
import stylesFormItemGlobal from '../FormItem/FormItem.global.module.css';

export interface RadioGroupProps extends HTMLAttributesWithRootRef<HTMLDivElement> {
  /**
   * Item layout mode.
   */
  mode?: 'vertical' | 'horizontal' | undefined;
}

/**
 * @see https://spaces-ui.github.io/ui/components/radio-group
 */
export const RadioGroup = ({
  mode = 'vertical',
  ...restProps
}: RadioGroupProps): React.ReactNode => {
  return (
    <RootComponent
      baseClassName={classNames(
        stylesFormItemGlobal.formItemChildHostNested,
        stylesFormItemGlobal.formItemChildHostContentBox,
        stylesGlobal.spacesInternalRadioGroup,
        mode === 'horizontal' && styles.modeHorizontal,
      )}
      role="radiogroup"
      {...restProps}
    />
  );
};
