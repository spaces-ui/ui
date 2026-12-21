'use client';

import * as React from 'react';
import { classNames } from '@spaces-ui/utils';
import { useAdaptivity } from '../../hooks/useAdaptivity';
import { useExternRef } from '../../hooks/useExternRef';
import { useFocusVisibleClassName } from '../../hooks/useFocusVisibleClassName';
import { useFocusWithin } from '../../hooks/useFocusWithin';
import { useMergeProps } from '../../hooks/useMergeProps';
import type { HasComponent, HasRootRef } from '../../types';
import styles from './FormField.module.css';
import calendarHeaderStylesGlobal from '../CalendarHeader/CalendarHeader.global.module.css';
import stylesFormItemGlobal from '../FormItem/FormItem.global.module.css';
import stylesIconButtonGlobal from '../IconButton/IconButton.global.module.css';

const densityClassNames = {
  none: styles.densityNone,
  compact: styles.densityCompact,
};

const stylesStatus = {
  error: styles.statusError,
  valid: styles.statusValid,
};

const iconAlignClassNames = {
  center: undefined,
  start: styles.iconAlignStart,
  end: styles.iconAlignEnd,
};

const renderIcon = (icon: React.ReactNode, align: FieldIconsAlign, className: string) => {
  return (
    <div className={styles.iconWrapper}>
      <span className={classNames(iconAlignClassNames[align], className)}>{icon}</span>
    </div>
  );
};

export type FieldIconsAlign = 'start' | 'center' | 'end';

export interface FormFieldProps {
  /**
   * Field display status in a form.
   */
  status?: 'default' | 'error' | 'valid' | undefined;
  /**
   * Adds an icon on the left.
   *
   * Recommendations:
   *
   * - Use the following icon sizes: `12` | `16` | `20` | `24` | `28`.
   * - Use [IconButton](https://spaces-ui.github.io/ui/components/icon-button) if you need an icon that reacts to clicks.
   */
  before?: React.ReactNode | undefined;
  /**
   * Vertical alignment of the left icon.
   */
  beforeAlign?: FieldIconsAlign | undefined;
  /**
   * Adds an icon on the right.
   *
   * Recommendations:
   *
   * - Use the following icon sizes: `12` | `16` | `20` | `24` | `28`.
   * - Use [IconButton](https://spaces-ui.github.io/ui/components/icon-button) if you need an icon that reacts to clicks.
   */
  after?: React.ReactNode | undefined;
  /**
   * Vertical alignment of the right icon.
   */
  afterAlign?: FieldIconsAlign | undefined;
  /**
   * Display mode.
   *
   * - `default` — shows the background, the border and the placeholder text, if any.
   * - `plain` — shows only the placeholder text.
   */
  mode?: 'default' | 'plain' | undefined;
  /**
   * Maximum field height.
   */
  maxHeight?: number | undefined;
}

export interface FormFieldOwnProps
  extends React.AllHTMLAttributes<HTMLElement>,
    HasRootRef<HTMLElement>,
    HasComponent,
    FormFieldProps {
  /**
   * Disables interaction with the component.
   */
  disabled?: boolean | undefined;
  /**
   * Props that can be passed into the component:
   * - `scrollContainer`: props passed to the inner scroll container.
   */
  slotProps?:
    | {
        scrollContainer?:
          | (React.AllHTMLAttributes<HTMLDivElement> & HasRootRef<HTMLDivElement>)
          | undefined;
      }
    | undefined;
}

/**
 * @see https://spaces-ui.github.io/ui/components/form-field
 */
export const FormField = ({
  Component = 'span',
  status = 'default',
  children,
  getRootRef,
  ref: refProp,
  before,
  after,
  beforeAlign = 'center',
  afterAlign = 'center',
  disabled,
  mode = 'default',
  className,
  maxHeight,
  style,
  onMouseEnter,
  onMouseLeave,
  slotProps,
  ...restProps
}: FormFieldOwnProps): React.ReactNode => {
  const elRef = useExternRef(getRootRef, refProp);
  const {
    getRootRef: scrollContainerGetRootRef,
    ref: scrollContainerRefProp,
    ...scrollContainerRestProps
  } = useMergeProps({ className: styles.scrollContainer }, slotProps?.scrollContainer);
  const scrollContainerRef = useExternRef(scrollContainerGetRootRef, scrollContainerRefProp);
  const { density = 'none' } = useAdaptivity();
  const [hover, setHover] = React.useState(false);

  const focusWithin = useFocusWithin(elRef);
  const focusVisibleClassNames = useFocusVisibleClassName({
    focusVisible: focusWithin,
    mode: styles.focusVisible,
  });

  const handleMouseEnter = (e: React.MouseEvent<HTMLElement>) => {
    e.stopPropagation();
    setHover(true);
    onMouseEnter?.(e);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLElement>) => {
    e.stopPropagation();
    setHover(false);
    onMouseLeave?.(e);
  };

  return (
    <Component
      {...restProps}
      ref={elRef}
      style={{
        maxHeight,
        ...style,
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={classNames(
        styles.host,
        stylesFormItemGlobal.formFieldHost,
        mode === 'default' && styles.modeDefault,
        mode === 'default' && stylesFormItemGlobal.formFieldModeDefault,
        status !== 'default' && stylesStatus[status],
        density !== 'regular' && densityClassNames[density],
        disabled && styles.disabled,
        !disabled && hover && styles.hover,
        focusVisibleClassNames,
        focusWithin && stylesFormItemGlobal.formFieldFocusVisible,
        className,
      )}
    >
      <div {...scrollContainerRestProps} ref={scrollContainerRef}>
        {before && renderIcon(before, beforeAlign, styles.before)}
        <div className={styles.content}>{children}</div>
        {after &&
          renderIcon(
            after,
            afterAlign,
            classNames(
              styles.after,
              stylesFormItemGlobal.formFieldAfter,
              stylesIconButtonGlobal.iconButtonFormFieldAfter,
              calendarHeaderStylesGlobal.calendarFormFieldAfter,
            ),
          )}
      </div>
      <span
        aria-hidden
        className={classNames(styles.border, stylesFormItemGlobal.formFieldBorder)}
      />
    </Component>
  );
};
