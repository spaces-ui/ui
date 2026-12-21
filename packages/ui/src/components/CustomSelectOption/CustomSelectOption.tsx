'use client';

import * as React from 'react';
import { Icon16Done } from '@spaces-ui/icons';
import { classNames, hasReactNode } from '@spaces-ui/utils';
import { mergeStyle } from '../../helpers/mergeStyle';
import { useAdaptivity } from '../../hooks/useAdaptivity';
import type { CSSCustomProperties, HTMLAttributesWithRootRef } from '../../types';
import { Footnote } from '../Typography/Footnote/Footnote';
import { Paragraph } from '../Typography/Paragraph/Paragraph';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden';
import styles from './CustomSelectOption.module.css';

const densityClassNames = {
  none: styles.densityNone,
  regular: styles.densityRegular,
};

export interface CustomSelectOptionProps extends HTMLAttributesWithRootRef<HTMLDivElement> {
  /**
   * Adds a description below the main block.
   */
  description?: React.ReactNode | undefined;
  /**
   * Inserts an element at the start of the block, before the main content.
   * For example, you can pass an `Avatar`, `Icon<Name>` or other images.
   */
  before?: React.ReactNode | undefined;
  /**
   * Inserts an element at the end of the block, after the main content.
   * For example, you can pass an `Avatar`, `Icon<Name>` or other images.
   */
  after?: React.ReactNode | undefined;
  /**
   * Allows nesting.
   */
  hierarchy?: number | undefined;
  /**
   * Turns on the selected state of the list item.
   */
  selected?: boolean | undefined;
  /**
   * Turns on the hover state.
   */
  hovered?: boolean | undefined;
  /**
   * Turns on the focus state.
   */
  focused?: boolean | undefined;
  /**
   * Disables the whole block.
   *
   * > ⚠️  Important: if CustomSelectOption is used inside [Select](https://spaces-ui.github.io/ui/components/select), [CustomSelect](https://spaces-ui.github.io/ui/components/custom-select) or [ChipsSelect](https://spaces-ui.github.io/ui/components/chips-select), the prop must be set explicitly only through the `options` structure.
   * > Do not set the `disabled` prop on options bypassing `options`, otherwise [CustomSelect](https://spaces-ui.github.io/ui/components/custom-select) and [ChipsSelect](https://spaces-ui.github.io/ui/components/chips-select) will not know the current state
   * of the option.
   */
  disabled?: boolean | undefined;
  /**
   * Prevents text wrapping inside the option.
   */
  textNoWrap?: boolean | undefined;
}

/**
 * @see https://spaces-ui.github.io/ui/components/custom-select#custom-select-option
 */
export const CustomSelectOption = ({
  children,
  hierarchy = 0,
  hovered: hoveredProp,
  selected,
  before,
  after,
  description,
  disabled,
  textNoWrap,
  style: styleProp,
  className,
  onClick,
  ...restProps
}: CustomSelectOptionProps): React.ReactNode => {
  const { density = 'none' } = useAdaptivity();
  const style: (React.CSSProperties & CSSCustomProperties<number>) | undefined = React.useMemo(
    () =>
      hierarchy > 0
        ? {
            '--spaces_internal--custom_select_option_hierarchy_level': hierarchy,
          }
        : undefined,
    [hierarchy],
  );
  const hovered = hoveredProp && !disabled ? true : false;

  return (
    <Paragraph
      {...restProps}
      onClick={disabled ? undefined : onClick}
      Component="div"
      role="option"
      aria-disabled={disabled}
      aria-selected={selected}
      data-hovered={hovered}
      className={classNames(
        styles.host,
        density !== 'compact' && densityClassNames[density],
        hovered && styles.hover,
        disabled && styles.disabled,
        hierarchy > 0 && styles.hierarchy,
        className,
      )}
      style={mergeStyle(style, styleProp)}
    >
      {hasReactNode(before) && <div className={styles.before}>{before}</div>}
      <div className={styles.main}>
        <div className={classNames(styles.children, textNoWrap && styles.textNoWrap)}>
          {children}
        </div>
        {hasReactNode(description) && (
          <Footnote className={styles.description}>
            <VisuallyHidden>&nbsp;</VisuallyHidden>
            {description}
          </Footnote>
        )}
      </div>
      <div className={styles.after}>
        {hasReactNode(after) && <div>{after}</div>}
        {selected && <Icon16Done className={styles.selectedIcon} />}
      </div>
    </Paragraph>
  );
};
