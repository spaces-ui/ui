'use client';

import * as React from 'react';
import { classNames } from '@spaces-ui/utils';
import { useConfigDirection } from '../../hooks/useConfigDirection';
import { useFocusVisible } from '../../hooks/useFocusVisible';
import { useFocusVisibleClassName } from '../../hooks/useFocusVisibleClassName';
import { useLocale } from '../../hooks/useLocale';
import { cacheDateTimeFormat } from '../../lib/intlCache';
import { mergeCalls } from '../../lib/mergeCalls';
import { defineComponentDisplayNames } from '../../lib/react/defineComponentDisplayNames';
import { Tappable } from '../Tappable/Tappable';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden';
import styles from './CalendarDay.module.css';

const labelDateTimeFormatOptions = {
  weekday: 'long',
  month: 'long',
  day: 'numeric',
} as const;

const labelDateTimeFormat = /*#__PURE__*/ cacheDateTimeFormat();

export type CalendarDayElementProps = Omit<
  React.AllHTMLAttributes<HTMLElement>,
  'onChange' | 'size' | 'disabled' | 'selected' | 'onFocus'
>;

export type CalendarDayTestsProps = {
  /**
   * Sets the `data-testid` attribute of the calendar day.
   */
  testId?: string | ((day: Date) => string) | undefined;
};

export interface CalendarDayProps extends CalendarDayElementProps, CalendarDayTestsProps {
  /**
   * Date this day represents.
   */
  day: Date;
  /**
   * Whether the day is today.
   */
  today?: boolean | undefined;
  /**
   * Whether the day is selected (in single selection mode or as part of a range).
   */
  selected?: boolean | undefined;
  /**
   * Whether the day starts the selected range.
   */
  selectionStart?: boolean | undefined;
  /**
   * Whether the day ends the selected range.
   */
  selectionEnd?: boolean | undefined;
  /**
   * Highlight the day as the start of a prospective range (on hover).
   */
  hintedSelectionStart?: boolean | undefined;
  /**
   * Highlight the day as the end of a prospective range (on hover).
   */
  hintedSelectionEnd?: boolean | undefined;
  /**
   * Whether the day is active (the current calendar date).
   */
  active?: boolean | undefined;
  /**
   * Hide the day (for example, days of neighboring months).
   */
  hidden?: boolean | undefined;
  /**
   * Disables interaction with the component.
   */
  disabled?: boolean | undefined;
  /**
   * Whether the day is focused (keyboard navigation).
   */
  focused?: boolean | undefined;
  /**
   * Whether the day is highlighted (hover).
   */
  hinted?: boolean | undefined;
  /**
   * Whether the day belongs to the currently displayed month.
   */
  sameMonth?: boolean | undefined;
  /**
   * Component size.
   */
  size?: 's' | 'm' | undefined;
  /**
   * Day select/change handler.
   */
  onChange: (value: Date) => void;
  /**
   * Day hover handler.
   */
  onEnter?: ((value: Date) => void) | undefined;
  /**
   * Day hover end handler.
   */
  onLeave?: ((value: Date) => void) | undefined;
  /**
   * Day focus handler.
   */
  onFocus?: ((value: Date) => void) | undefined;
  /**
   * Customizes rendering of the day content.
   */
  renderDayContent?: ((day: Date) => React.ReactNode) | undefined;
}

// eslint-disable-next-line react/display-name -- defineComponentDisplayNames is used
export const CalendarDay = React.memo(
  ({
    day,
    today,
    selected,
    onChange,
    hidden,
    disabled,
    active,
    selectionStart,
    selectionEnd,
    focused,
    onEnter,
    onLeave,
    onFocus,
    onBlur,
    hinted,
    hintedSelectionStart,
    hintedSelectionEnd,
    sameMonth,
    size,
    children,
    renderDayContent,
    testId,
    role,
    'aria-colindex': colIndex,
    ...restProps
  }: CalendarDayProps) => {
    const locale = useLocale();
    const direction = useConfigDirection();
    const ref = React.useRef<HTMLElement>(null);
    const onClick = React.useCallback(() => onChange(day), [day, onChange]);
    const handleEnter = React.useCallback(() => onEnter?.(day), [day, onEnter]);
    const handleLeave = React.useCallback(() => onLeave?.(day), [day, onLeave]);
    const handleFocus = React.useCallback(() => onFocus?.(day), [day, onFocus]);

    const focusVisibleMode = active ? 'outside' : 'inside';
    const { focusVisible, ...focusEvents } = useFocusVisible();
    const focusVisibleClassNames = useFocusVisibleClassName({
      focusVisible,
      mode: focusVisibleMode,
    });
    const focusHandlers = mergeCalls(focusEvents, { onFocus: handleFocus, onBlur });

    const label = labelDateTimeFormat(locale, labelDateTimeFormatOptions).format(day);

    React.useEffect(() => {
      if (focused && ref.current) {
        ref.current.focus();
      }
    }, [focused]);

    const content = React.useMemo(() => {
      if (renderDayContent) {
        return renderDayContent(day);
      }
      return (
        <div className={styles.dayNumber}>
          <VisuallyHidden>{children ?? label}</VisuallyHidden>
          <span aria-hidden>{day.getDate()}</span>
        </div>
      );
    }, [renderDayContent, day, children, label]);

    if (hidden) {
      return (
        <div
          role={role}
          aria-colindex={colIndex}
          className={classNames(styles.hidden, size === 's' && styles.sizeS)}
        />
      );
    }

    return (
      <Tappable
        baseClassName={classNames(
          styles.host,
          size === 's' && styles.sizeS,
          direction === 'rtl' && styles.rtl,
          focusVisibleClassNames,
        )}
        role={role}
        aria-colindex={colIndex}
        hoverMode={styles.hostHovered}
        activeMode={styles.hostActivated}
        hasActive={false}
        onClick={onClick}
        disabled={disabled}
        getRootRef={ref}
        onPointerEnter={handleEnter}
        onPointerLeave={handleLeave}
        data-testid={typeof testId === 'string' ? testId : testId?.(day)}
        {...restProps}
        {...focusHandlers}
      >
        <div
          className={classNames(
            styles.content,
            size === 's' && styles.sizeS,
            today && styles.today,
            selected && !disabled && styles.selected,
            selectionStart && styles.selectionStart,
            selectionEnd && styles.selectionEnd,
            disabled && styles.disabled,
            !sameMonth && styles.notSameMonth,
          )}
        >
          <div
            className={classNames(
              styles.hinted,
              hinted && styles.hintedActive,
              hintedSelectionStart && styles.hintedSelectionStart,
              hintedSelectionEnd && styles.hintedSelectionEnd,
            )}
          >
            <div className={classNames(styles.inner, active && !disabled && styles.innerActive)}>
              {content}
            </div>
          </div>
        </div>
      </Tappable>
    );
  },
);

if (process.env.NODE_ENV !== 'production') {
  defineComponentDisplayNames(CalendarDay, 'CalendarDay');
}
