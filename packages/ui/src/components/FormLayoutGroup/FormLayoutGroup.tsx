'use client';

import * as React from 'react';
import { classNames } from '@spaces-ui/utils';
import { useAdaptivity } from '../../hooks/useAdaptivity';
import { useExternRef } from '../../hooks/useExternRef';
import type { HTMLAttributesWithRootRef } from '../../types';
import { Removable, type RemovableProps } from '../Removable/Removable';
import { RootComponent } from '../RootComponent/RootComponent';
import styles from './FormLayoutGroup.module.css';
import stylesGlobal from '../FormItem/FormItem.global.module.css';
import stylesIconButtonGlobal from '../IconButton/IconButton.global.module.css';

const densityClassNames = {
  none: stylesGlobal.formLayoutGroupDensityNone,
  compact: stylesGlobal.formLayoutGroupDensityCompact,
};

export interface FormLayoutGroupProps
  extends HTMLAttributesWithRootRef<HTMLDivElement>,
    RemovableProps {
  /**
   * Display direction of the form items.
   */
  mode?: 'vertical' | 'horizontal' | undefined;
  /**
   * Only for horizontal mode. Allows removing the whole `FormItem` group.
   *
   * The `indent` mode is for visual indentation.
   */
  removable?: boolean | 'indent' | undefined;

  /**
   * Allows joining several `FormItem`s together.
   */
  segmented?: boolean | undefined;
  /**
   * Removes the outer margins around the component.
   * @since 8.0.0
   */
  noPadding?: boolean | undefined;
}

/**
 * @see https://spaces-ui.github.io/ui/components/form-layout-group
 */
export const FormLayoutGroup = ({
  children,
  mode = 'vertical',
  removable,
  segmented,
  noPadding,
  removePlaceholder = 'Delete',
  onRemove,
  getRootRef,
  ref: refProp,
  disabled,
  ...restProps
}: FormLayoutGroupProps): React.ReactNode => {
  const { density = 'none' } = useAdaptivity();
  const isRemovable = removable && mode === 'horizontal';
  const rootEl = useExternRef(getRootRef, refProp);

  return (
    <RootComponent
      getRootRef={rootEl}
      Component="fieldset"
      baseClassName={classNames(
        styles.host,
        mode === 'horizontal' && !noPadding && styles.withPadding,
        density !== 'regular' && densityClassNames[density],
        mode === 'horizontal' &&
          classNames(styles.modeHorizontal, stylesGlobal.formLayoutGroupModeHorizontal),
        mode === 'vertical' && stylesGlobal.formLayoutGroupModeVertical,
        isRemovable && classNames(styles.withRemovable, stylesGlobal.formLayoutGroupRemovable),
        isRemovable && stylesIconButtonGlobal.iconButtonFormLayoutGroupRemovable,
        segmented && classNames(styles.segmented, stylesGlobal.formLayoutGroupSegmented),
      )}
      disabled={disabled}
      {...restProps}
    >
      {isRemovable ? (
        <Removable
          className={styles.removable}
          align="start"
          removePlaceholder={removePlaceholder}
          onRemove={(e) => {
            if (rootEl?.current) {
              onRemove?.(e, rootEl.current);
            }
          }}
          disabled={disabled}
          indent={removable === 'indent'}
          noPadding={noPadding}
        >
          {children}
        </Removable>
      ) : (
        <React.Fragment>
          {children}
          <span
            className={classNames(styles.offset, stylesGlobal.formLayoutGroupOffset)}
            aria-hidden
          />
        </React.Fragment>
      )}
    </RootComponent>
  );
};
