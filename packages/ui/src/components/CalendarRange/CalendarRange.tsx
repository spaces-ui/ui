'use client';

import * as React from 'react';
import { isSameDate } from '@spaces-ui/utils';
import { useCalendar } from '../../hooks/useCalendar';
import { useCustomEnsuredControl } from '../../hooks/useEnsuredControl';
import { useRootRef } from '../../hooks/useExternRef';
import { isFirstDay, isLastDay } from '../../lib/calendar';
import {
  addMonths,
  endOfDay,
  isWithinInterval,
  MONDAY,
  startOfDay,
  subMonths,
} from '../../lib/date';
import type { HTMLAttributesWithRootRef } from '../../types';
import {
  CalendarDays,
  type CalendarDaysProps,
  type CalendarDaysTestsProps,
} from '../CalendarDays/CalendarDays';
import {
  CalendarHeader,
  type CalendarHeaderProps,
  type CalendarHeaderTestsProps,
} from '../CalendarHeader/CalendarHeader';
import { RootComponent } from '../RootComponent/RootComponent';
import type { DateRangeType } from './types';
import { useCalendarKeyboardNavigation, useIsDayFocusable } from './utils';
import styles from './CalendarRange.module.css';

export type { DateRangeType };

export type CalendarRangeTestsProps = CalendarDaysTestsProps & {
  /**
   * Sets `data-testid` attributes of the interactive elements in the left calendar header.
   */
  leftPartHeaderTestsData?: CalendarHeaderTestsProps | undefined;
  /**
   * Sets `data-testid` attributes of the interactive elements in the right calendar header.
   */
  rightPartHeaderTestsData?: CalendarHeaderTestsProps | undefined;
};

export interface CalendarRangeProps
  extends Omit<HTMLAttributesWithRootRef<HTMLDivElement>, 'onChange' | 'defaultValue'>,
    Pick<
      CalendarHeaderProps,
      | 'prevMonthLabel'
      | 'nextMonthLabel'
      | 'changeMonthLabel'
      | 'changeYearLabel'
      | 'prevMonthIcon'
      | 'nextMonthIcon'
    >,
    Pick<CalendarDaysProps, 'listenDayChangesForUpdate' | 'renderDayContent'>,
    CalendarRangeTestsProps {
  /**
   * Currently selected range.
   */
  value?: DateRangeType | null | undefined;
  /**
   * Initial range on mount.
   */
  defaultValue?: DateRangeType | null | undefined;
  /**
   * Disables selecting dates in the past.
   * Applies if `shouldDisableDate` and `disableFuture` are not set.
   */
  disablePast?: boolean | undefined;
  /**
   * Disables selecting dates in the future.
   * Applies if `shouldDisableDate` is not set.
   */
  disableFuture?: boolean | undefined;
  /**
   * Disables the month/year selects.
   */
  disablePickers?: boolean | undefined;
  /**
   * `aria-label` for changing the day.
   *
   * @deprecated Will be removed in a future major version.
   *
   * Was used to set the aria-label of the calendar days container.
   * Now this container is a table (via role="grid") and
   * its aria-label renders the month and year currently open in the calendar.
   */
  changeDayLabel?: string | undefined; // TODO (next major): remove the unused prop
  /**
   * Day the week starts on.
   */
  weekStartsOn?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | undefined;
  /**
   * Selected range change handler.
   */
  onChange?: ((value: DateRangeType) => void) | undefined;
  /**
   * Function that checks whether a date is disabled.
   */
  shouldDisableDate?: ((value: Date) => boolean) | undefined;
  /**
   * @deprecated Will be removed in a future major version.
   */
  onClose?: (() => void) | undefined; // TODO (next major): remove the unused prop
}

const getIsDaySelected = (day: Date, value?: DateRangeType | null) => {
  if (!value?.[0] || !value[1]) {
    return false;
  }

  return isWithinInterval(day, [startOfDay(value[0]), endOfDay(value[1])]);
};

/**
 * @see https://spaces-ui.github.io/ui/components/calendar-range
 */
export const CalendarRange = ({
  'value': valueProp,
  defaultValue,
  onChange,
  disablePast,
  disableFuture,
  shouldDisableDate,
  weekStartsOn = MONDAY,
  disablePickers,
  prevMonthLabel = 'Previous month',
  nextMonthLabel = 'Next month',
  changeMonthLabel = 'Change month',
  changeYearLabel = 'Change year',
  'aria-label': ariaLabel = 'Calendar',
  prevMonthIcon,
  nextMonthIcon,
  listenDayChangesForUpdate,
  renderDayContent,
  dayTestId,
  leftPartHeaderTestsData,
  rightPartHeaderTestsData,
  getRootRef: getRootRefProp,
  ref: refProp,
  ...props
}: CalendarRangeProps): React.ReactNode => {
  const getRootRef = useRootRef(getRootRefProp, refProp);
  const _onChange = (newRange: DateRangeType | null) => {
    if (newRange && onChange) {
      onChange(newRange);
    }
  };

  const [value, updateValue] = useCustomEnsuredControl<DateRangeType | null>({
    value: valueProp,
    defaultValue: defaultValue as DateRangeType | null,
    onChange: _onChange,
  });

  const {
    viewDate,
    setViewDate,
    setPrevMonth,
    setNextMonth,
    focusedDay,
    setFocusedDay,
    isDayFocused,
    isDayDisabled,
    isMonthDisabled,
    isYearDisabled,
  } = useCalendar({ value, disableFuture, disablePast, shouldDisableDate });

  const [hintedDate, setHintedDate] = React.useState<DateRangeType>();
  const secondViewDate = addMonths(viewDate, 1);

  const {
    focusableDayOnFirstCalendar,
    focusableDayOnSecondCalendar,
    handleFirstCalendarKeyDown,
    handleSecondCalendarKeyDown,
    handleDayFocus,
  } = useCalendarKeyboardNavigation({
    focusedDay,
    setFocusedDay,
    value,
    viewDates: [viewDate, secondViewDate],
    setViewDate,
  });

  const getNewValue = React.useCallback(
    (date: Date): DateRangeType => {
      const isValueEmpty = !value || (value[0] === null && value[1] === null);
      const isRangeSelected = value && !!value[0] && !!value[1];
      if (isValueEmpty || isRangeSelected) {
        return [date, null];
      }

      const [start] = value;
      if (start && isSameDate(date, start)) {
        return [startOfDay(start), endOfDay(start)];
      } else if (start && date < start) {
        return [startOfDay(date), endOfDay(start)];
      } else if (start && date > start) {
        return [start, endOfDay(date)];
      }
      return value;
    },
    [value],
  );

  const onDayChange = React.useCallback(
    (date: Date) => {
      updateValue(getNewValue(date));
      setHintedDate(undefined);
    },
    [updateValue, getNewValue],
  );

  const isDaySelected = React.useCallback((day: Date) => getIsDaySelected(day, value), [value]);

  const isDayActive = React.useCallback(
    (day: Date) =>
      Boolean(
        (value?.[0] && isSameDate(day, value[0])) || (value?.[1] && isSameDate(day, value[1])),
      ),
    [value],
  );

  const isDaySelectionEnd = React.useCallback(
    (day: Date, dayOfWeek: number) =>
      Boolean(isLastDay(day, dayOfWeek) || (value?.[1] && isSameDate(day, value[1]))),
    [value],
  );

  const isHintedDaySelectionEnd = React.useCallback(
    (day: Date, dayOfWeek: number) =>
      Boolean(isLastDay(day, dayOfWeek) || (hintedDate?.[1] && isSameDate(day, hintedDate[1]))),
    [hintedDate],
  );

  const isDaySelectionStart = React.useCallback(
    (day: Date, dayOfWeek: number) =>
      Boolean(isFirstDay(day, dayOfWeek) || (value?.[0] && isSameDate(day, value[0]))),
    [value],
  );

  const isHintedDaySelectionStart = React.useCallback(
    (day: Date, dayOfWeek: number) =>
      Boolean(isFirstDay(day, dayOfWeek) || (hintedDate?.[0] && isSameDate(day, hintedDate[0]))),
    [hintedDate],
  );

  const onDayEnter = React.useCallback(
    (date: Date) => setHintedDate(getNewValue(date)),
    [setHintedDate, getNewValue],
  );

  const onDayLeave = React.useCallback(() => setHintedDate(undefined), [setHintedDate]);

  const isDayHinted = React.useCallback(
    (day: Date) => getIsDaySelected(day, hintedDate),
    [hintedDate],
  );

  const onRightPartViewDateChange = React.useCallback(
    (newDate: Date) => setViewDate(subMonths(newDate, 1)),
    [setViewDate],
  );

  const isDayFocusableInFirstCalendar = useIsDayFocusable({
    value,
    focusableDayOnFirstCalendar,
    focusableDayOnSecondCalendar,
    viewDate,
    isDayActive,
  });

  const isDayFocusableInSecondCalendar = useIsDayFocusable({
    value,
    focusableDayOnFirstCalendar,
    focusableDayOnSecondCalendar,
    viewDate: secondViewDate,
    isDayActive,
  });

  const onDayFocus = React.useCallback(
    (date: Date) => {
      if (focusedDay && isSameDate(focusedDay, date)) {
        return;
      }

      setFocusedDay(date);
      handleDayFocus(date);
    },
    [focusedDay, handleDayFocus, setFocusedDay],
  );

  return (
    <RootComponent
      aria-label={ariaLabel}
      {...props}
      baseClassName={styles.host}
      getRootRef={getRootRef}
    >
      <div className={styles.inner}>
        <CalendarHeader
          viewDate={viewDate}
          onChange={setViewDate}
          nextMonthHidden
          onPrevMonth={setPrevMonth}
          disablePickers={disablePickers}
          className={styles.header}
          prevMonthLabel={prevMonthLabel}
          nextMonthLabel={nextMonthLabel}
          changeMonthLabel={changeMonthLabel}
          changeYearLabel={changeYearLabel}
          prevMonthIcon={prevMonthIcon}
          isMonthDisabled={isMonthDisabled}
          isYearDisabled={isYearDisabled}
          {...leftPartHeaderTestsData}
        />
        <CalendarDays
          viewDate={viewDate}
          value={value}
          weekStartsOn={weekStartsOn}
          onKeyDown={handleFirstCalendarKeyDown}
          onDayFocus={onDayFocus}
          isDayFocused={isDayFocused}
          isDayFocusable={isDayFocusableInFirstCalendar}
          onDayChange={onDayChange}
          isDaySelected={isDaySelected}
          isDayActive={isDayActive}
          isDaySelectionEnd={isDaySelectionEnd}
          isDaySelectionStart={isDaySelectionStart}
          isDayHinted={isDayHinted}
          onDayEnter={onDayEnter}
          onDayLeave={onDayLeave}
          isHintedDaySelectionEnd={isHintedDaySelectionEnd}
          isHintedDaySelectionStart={isHintedDaySelectionStart}
          isDayDisabled={isDayDisabled}
          listenDayChangesForUpdate={listenDayChangesForUpdate}
          renderDayContent={renderDayContent}
          dayTestId={dayTestId}
        />
      </div>
      <div className={styles.inner}>
        <CalendarHeader
          viewDate={secondViewDate}
          onChange={onRightPartViewDateChange}
          prevMonthHidden
          onNextMonth={setNextMonth}
          disablePickers={disablePickers}
          className={styles.header}
          prevMonthLabel={prevMonthLabel}
          nextMonthLabel={nextMonthLabel}
          changeMonthLabel={changeMonthLabel}
          changeYearLabel={changeYearLabel}
          nextMonthIcon={nextMonthIcon}
          isMonthDisabled={isMonthDisabled}
          isYearDisabled={isYearDisabled}
          {...rightPartHeaderTestsData}
        />
        <CalendarDays
          viewDate={secondViewDate}
          value={value}
          weekStartsOn={weekStartsOn}
          onKeyDown={handleSecondCalendarKeyDown}
          onDayFocus={onDayFocus}
          isDayFocused={isDayFocused}
          isDayFocusable={isDayFocusableInSecondCalendar}
          onDayChange={onDayChange}
          isDaySelected={isDaySelected}
          isDayActive={isDayActive}
          isDaySelectionEnd={isDaySelectionEnd}
          isDaySelectionStart={isDaySelectionStart}
          isDayHinted={isDayHinted}
          onDayEnter={onDayEnter}
          onDayLeave={onDayLeave}
          isHintedDaySelectionEnd={isHintedDaySelectionEnd}
          isHintedDaySelectionStart={isHintedDaySelectionStart}
          isDayDisabled={isDayDisabled}
          listenDayChangesForUpdate={listenDayChangesForUpdate}
          renderDayContent={renderDayContent}
          dayTestId={dayTestId}
        />
      </div>
    </RootComponent>
  );
};
