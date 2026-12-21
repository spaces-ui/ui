'use client';

import * as React from 'react';
import { classNames, isSameDate } from '@spaces-ui/utils';
import { useRootRef } from '../../hooks/useExternRef';
import { useLocale } from '../../hooks/useLocale';
import { useTodayDate } from '../../hooks/useTodayDate';
import { getDaysNames, getWeeks } from '../../lib/calendar';
import { isSameMonth } from '../../lib/date';
import { cacheDateTimeFormat } from '../../lib/intlCache';
import type { HTMLAttributesWithRootRef } from '../../types';
import {
  CalendarDay,
  type CalendarDayElementProps,
  type CalendarDayProps,
  type CalendarDayTestsProps,
} from '../CalendarDay/CalendarDay';
import { RootComponent } from '../RootComponent/RootComponent';
import { Footnote } from '../Typography/Footnote/Footnote';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden';
import styles from './CalendarDays.module.css';

const labelDateTimeFormatOptions = {
  year: 'numeric',
  month: 'long',
} as const;

const labelDateTimeFormat = /*#__PURE__*/ cacheDateTimeFormat();

export type CalendarDaysTestsProps = {
  /**
   * Sets the `data-testid` attribute of the calendar day.
   */
  dayTestId?: CalendarDayTestsProps['testId'] | undefined;
};

export interface CalendarDaysProps
  extends Omit<HTMLAttributesWithRootRef<HTMLDivElement>, 'onChange'>,
    Pick<CalendarDayProps, 'renderDayContent'>,
    CalendarDaysTestsProps {
  /**
   * Selected date or date range.
   */
  value?: Date | Array<Date | null> | null | undefined;
  /**
   * Date that defines the displayed month.
   */
  viewDate: Date;
  /**
   * Day the week starts on (0 - Sunday, 6 - Saturday).
   */
  weekStartsOn: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  /**
   * Show days of neighboring months.
   */
  showNeighboringMonth?: boolean | undefined;
  /**
   * Calendar size.
   */
  size?: 's' | 'm' | undefined;
  /**
   * Extra props for day elements.
   */
  dayProps?: CalendarDayElementProps | undefined;
  /**
   * Watch day changes to update the UI.
   */
  listenDayChangesForUpdate?: boolean | undefined;
  /**
   * Selected day change handler.
   */
  onDayChange: (value: Date) => void;
  /**
   * Checks whether a day is disabled.
   */
  isDayDisabled: (value: Date) => boolean;
  /**
   * Determines whether a day starts the selected range.
   */
  isDaySelectionStart: (value: Date, dayOfWeek: number) => boolean;
  /**
   * Determines whether a day ends the selected range.
   */
  isDaySelectionEnd: (value: Date, dayOfWeek: number) => boolean;
  /**
   * Determines the range start on hover (highlight).
   */
  isHintedDaySelectionStart?: ((value: Date, dayOfWeek: number) => boolean) | undefined;
  /**
   * Determines the range end on hover (highlight).
   */
  isHintedDaySelectionEnd?: ((value: Date, dayOfWeek: number) => boolean) | undefined;
  /**
   * Checks whether a day is active (the current date).
   */
  isDayActive: (value: Date) => boolean;
  /**
   * Checks whether a day is highlighted (on hover).
   */
  isDayHinted?: ((value: Date) => boolean) | undefined;
  /**
   * Checks whether a day can be focused with the keyboard.
   */
  isDayFocusable?: ((value: Date) => boolean) | undefined;
  /**
   * Checks whether a day is selected.
   */
  isDaySelected?: ((value: Date) => boolean) | undefined;
  /**
   * Checks whether a day is focused.
   */
  isDayFocused: (value: Date) => boolean;
  /**
   * 'pointerenter' event handler on a day element.
   */
  onDayEnter?: ((value: Date) => void) | undefined;
  /**
   * 'pointerleave' event handler on a day element.
   */
  onDayLeave?: ((value: Date) => void) | undefined;
  /**
   * `focus` event handler on a day element.
   */
  onDayFocus?: ((value: Date) => void) | undefined;
}

export const CalendarDays = ({
  viewDate,
  value,
  weekStartsOn,
  onDayChange,
  isDaySelected,
  isDayActive,
  isDaySelectionEnd,
  isDaySelectionStart,
  onDayEnter,
  onDayLeave,
  onDayFocus,
  isDayHinted,
  isHintedDaySelectionStart,
  isHintedDaySelectionEnd,
  isDayFocused,
  isDayFocusable,
  isDayDisabled,
  size,
  showNeighboringMonth = false,
  dayProps,
  listenDayChangesForUpdate = false,
  getRootRef: getRootRefProp,
  ref: refProp,
  renderDayContent,
  dayTestId,
  ...props
}: CalendarDaysProps): React.ReactNode => {
  const getRootRef = useRootRef(getRootRefProp, refProp);
  const locale = useLocale();
  const now = useTodayDate(listenDayChangesForUpdate);

  const weeks = React.useMemo(() => getWeeks(viewDate, weekStartsOn), [weekStartsOn, viewDate]);

  const daysNames = React.useMemo(
    () => getDaysNames(now, weekStartsOn, locale),
    [locale, now, weekStartsOn],
  );

  const handleDayChange = React.useCallback(
    (date: Date) => {
      onDayChange(date);
    },
    [onDayChange],
  );

  const viewDateLabelId = React.useId();
  const currentMonthLabel = value
    ? labelDateTimeFormat(locale, labelDateTimeFormatOptions).format(viewDate)
    : null;

  return (
    <React.Fragment>
      {/*
       * The currentMonthLabel text must not be placed inside role="grid" or in aria-label,
       * otherwise NVDA users cannot move around the table
       * with the <Ctrl+Alt+arrows> hotkeys.
       * This refers to the combination (not visible on screen):
       * - jumping from the calendar header into the table with the <T> key
       * - moving across cells with <Ctrl+Alt+arrows>
       * NVDA would say the user is outside a table cell.
       * It is also important to keep aria-live="polite". This way NVDA reads the current
       * month and year when they change in the calendar header.
       */}
      <VisuallyHidden aria-live="polite" id={viewDateLabelId}>
        {currentMonthLabel}
      </VisuallyHidden>
      <RootComponent
        getRootRef={getRootRef}
        role="grid"
        {...props}
        baseClassName={styles.host}
        aria-labelledby={viewDateLabelId}
      >
        <div
          role="row"
          aria-rowindex={1}
          className={classNames(styles.row, size === 's' && styles.rowSizeS)}
        >
          {daysNames.map(({ short: shortDayName, long: longDayName }) => (
            <Footnote
              role="columnheader"
              aria-label={longDayName}
              key={shortDayName}
              className={styles.weekday}
            >
              {shortDayName}
            </Footnote>
          ))}
        </div>

        {weeks.map((week, i) => (
          <div
            role="row"
            aria-rowindex={i + 2}
            className={classNames(styles.row, size === 's' && styles.rowSizeS)}
            key={i}
          >
            {week.map((day, i) => {
              const sameMonth = isSameMonth(day, viewDate);
              const isHidden = !showNeighboringMonth && !sameMonth;
              const isToday = isSameDate(day, now);
              const isActive = isDayActive(day);
              const isFocused = isDayFocused(day);
              return (
                <CalendarDay
                  role="gridcell"
                  aria-current={isToday ? 'date' : undefined}
                  aria-selected={isActive ? 'true' : 'false'}
                  aria-colindex={i + 1}
                  tabIndex={isDayFocusable?.(day) ? 0 : -1}
                  key={day.toISOString()}
                  day={day}
                  today={isToday}
                  active={isActive}
                  onChange={handleDayChange}
                  hidden={isHidden}
                  disabled={isDayDisabled(day)}
                  selectionStart={isDaySelectionStart(day, i)}
                  selectionEnd={isDaySelectionEnd(day, i)}
                  hintedSelectionStart={isHintedDaySelectionStart?.(day, i)}
                  hintedSelectionEnd={isHintedDaySelectionEnd?.(day, i)}
                  selected={isDaySelected?.(day)}
                  focused={isFocused}
                  onEnter={onDayEnter}
                  onLeave={onDayLeave}
                  onFocus={onDayFocus}
                  hinted={isDayHinted?.(day)}
                  sameMonth={sameMonth}
                  size={size}
                  renderDayContent={renderDayContent}
                  testId={dayTestId}
                  {...dayProps}
                  className={classNames(dayProps?.className, styles.rowDay)}
                />
              );
            })}
          </div>
        ))}
      </RootComponent>
    </React.Fragment>
  );
};
