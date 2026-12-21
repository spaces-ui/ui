'use client';

import * as React from 'react';
import { Icon16Cancel } from '@spaces-ui/icons';
import { classNames, hasReactNode } from '@spaces-ui/utils';
import { useAdaptivity } from '../../../hooks/useAdaptivity';
import { useFocusVisible } from '../../../hooks/useFocusVisible';
import { useFocusVisibleClassName } from '../../../hooks/useFocusVisibleClassName';
import type {
  HasComponent,
  HasDataAttribute,
  HasRender,
  HTMLAttributesWithRootRef,
} from '../../../types';
import { RootComponent } from '../../RootComponent/RootComponent';
import { Footnote } from '../../Typography/Footnote/Footnote';
import { VisuallyHidden } from '../../VisuallyHidden/VisuallyHidden';
import type { ChipOptionValue } from '../types';
import styles from './Chip.module.css';

const densityClassNames = {
  none: styles.densityNone,
  compact: styles.densityCompact,
} as const;

const modeClassNames = {
  primary: styles.modePrimary,
  secondary: styles.modeSecondary,
} as const;

export interface ChipProps
  extends HasComponent,
    HasDataAttribute,
    HTMLAttributesWithRootRef<HTMLElement>,
    HasRender<HTMLElement> {
  /**
   * Display mode of the component.
   */
  mode?: 'primary' | 'secondary' | undefined;
  /**
   * Chip value.
   */
  value?: ChipOptionValue | undefined;
  /**
   * Whether the chip can be removed.
   */
  removable?: boolean | undefined;
  /**
   * Disables interaction with the chip.
   */
  disabled?: boolean | undefined;
  /**
   * Read-only mode.
   */
  readOnly?: boolean | undefined;
  /**
   * Remove button text.
   */
  removeLabel?: string | undefined;
  /**
   * Content before the main content.
   */
  before?: React.ReactNode | undefined;
  /**
   * Content after the main content.
   */
  after?: React.ReactNode | undefined;
  /**
   * Chip remove handler.
   */
  onRemove?: ((event: React.MouseEvent, value: ChipOptionValue) => void) | undefined;
}

/**
 * @see https://spaces-ui.github.io/ui/components/chip
 */
export const Chip = ({
  mode = 'primary',
  Component = 'span',
  value = '',
  removable = true,
  onRemove,
  removeLabel = 'Delete',
  before,
  after,
  disabled,
  readOnly,
  children,
  className,
  onFocus: onFocusProp,
  onBlur: onBlurProp,
  ...restProps
}: ChipProps): React.ReactNode => {
  const { density = 'none' } = useAdaptivity();
  const { focusVisible, onFocus, onBlur } = useFocusVisible();
  const focusVisibleClassName = useFocusVisibleClassName({ focusVisible });

  const handleFocus = (event: React.FocusEvent<HTMLInputElement>) => {
    if (onFocusProp) {
      onFocusProp(event);
    }
    onFocus(event);
  };

  const handleBlur = (event: React.FocusEvent<HTMLInputElement>) => {
    if (onBlurProp) {
      onBlurProp(event);
    }
    onBlur(event);
  };

  const onRemoveWrapper = React.useCallback(
    (event: React.MouseEvent) => {
      onRemove?.(event, value);
    },
    [onRemove, value],
  );

  return (
    <RootComponent
      {...restProps}
      Component={Component}
      className={classNames(
        styles.host,
        density !== 'regular' && densityClassNames[density],
        modeClassNames[mode],
        focusVisibleClassName,
        className,
      )}
      aria-readonly={readOnly}
      aria-disabled={disabled}
      onFocus={disabled ? undefined : handleFocus}
      onBlur={disabled ? undefined : handleBlur}
    >
      <div className={styles.in}>
        {hasReactNode(before) && <div className={styles.before}>{before}</div>}
        <Footnote className={styles.content}>{children}</Footnote>
        {hasReactNode(after) && <div className={styles.after}>{after}</div>}
      </div>
      {!readOnly && removable && (
        <div className={styles.removable}>
          <button
            type="button"
            tabIndex={-1} // [reason]: so focus can only be set programmatically with `*.focus()`
            disabled={disabled}
            className={styles.remove}
            onClick={disabled ? undefined : onRemoveWrapper}
          >
            <VisuallyHidden>
              &nbsp; {removeLabel} {children}
            </VisuallyHidden>
            <Icon16Cancel />
          </button>
        </div>
      )}
    </RootComponent>
  );
};
