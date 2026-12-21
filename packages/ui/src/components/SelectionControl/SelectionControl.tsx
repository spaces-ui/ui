'use client';

import type * as React from 'react';
import { classNames } from '@spaces-ui/utils';
import { useAdaptivity } from '../../hooks/useAdaptivity';
import { usePlatform } from '../../hooks/usePlatform';
import type { HasComponent, HasRootRef } from '../../types';
import { DEFAULT_ACTIVE_EFFECT_DELAY } from '../Clickable/useState';
import { Tappable, type TappableOmitProps } from '../Tappable/Tappable';
import { SelectionControlContext } from './SelectionControlContext';
import { SelectionControlLabel } from './SelectionControlLabel/SelectionControlLabel';
import styles from './SelectionControl.module.css';
import stylesFormItemGlobal from '../FormItem/FormItem.global.module.css';

const densityClassNames = {
  none: styles.densityNone,
  compact: styles.densityCompact,
};

export interface SelectionControlProps
  extends React.ComponentProps<'label'>,
    HasRootRef<HTMLLabelElement>,
    HasComponent,
    Pick<
      TappableOmitProps,
      'hoverMode' | 'activeMode' | 'hasHover' | 'hasActive' | 'focusVisibleMode' | 'disabled'
    > {
  /**
   * Removes the paddings. With this prop, `hoverMode` and `activeMode` default to `"opacity"`.
   */
  noPadding?: boolean | undefined;
}

/**
 * @see https://spaces-ui.github.io/ui/components/selection-control
 */
export const SelectionControl = ({
  noPadding = false,
  hoverMode: hoverModeProp,
  activeMode: activeModeProp,
  ...restProps
}: SelectionControlProps): React.ReactNode => {
  const { density = 'none' } = useAdaptivity();
  const platform = usePlatform();

  const hoverMode = hoverModeProp || (noPadding ? 'opacity' : 'background');
  const activeMode = activeModeProp || (noPadding ? 'opacity' : 'background');

  return (
    <SelectionControlContext.Provider value={{ noPadding }}>
      <Tappable
        Component="label"
        baseClassName={classNames(
          styles.host,
          stylesFormItemGlobal.formItemChildHostNested,
          density !== 'regular' && densityClassNames[density],
          !noPadding && styles.withPadding,
        )}
        activeEffectDelay={platform === 'ios' ? 100 : DEFAULT_ACTIVE_EFFECT_DELAY}
        hoverMode={hoverMode}
        activeMode={activeMode}
        {...restProps}
      />
    </SelectionControlContext.Provider>
  );
};

SelectionControl.Label = SelectionControlLabel;
