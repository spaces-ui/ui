'use client';

import * as React from 'react';
import { classNames, isSameDate } from '@spaces-ui/utils';
import { useCalendar } from '../../hooks/useCalendar';
import { useCustomEnsuredControl } from '../../hooks/useEnsuredControl';
import { useRootRef } from '../../hooks/useExternRef';
import { Keys, pressedKey } from '../../lib/accessibility';
import { clamp, isFirstDay, isLastDay, navigateDate, NAVIGATION_KEYS } from '../../lib/calendar';
import {
  convertDateFromTimeZone,
  convertDateToTimeZone,
  createDateInTimeZone,
  isSameMonth,
  startOfMonth,
} from '../../lib/date';
import { isHTMLElement } from '../../lib/dom';
import { useIsomorphicLayoutEffect } from '../../lib/useIsomorphicLayoutEffect';
import { warnOnce } from '../../lib/warnOnce';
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
import {
  type CalendarDoneButtonProps,
  CalendarTime,
  type CalendarTimeProps,
  type CalendarTimeTestsProps,
} from '../CalendarTime/CalendarTime';
import { RootComponent } from '../RootComponent/RootComponent';
import styles from './Calendar.module.css';

export type CalendarTestsProps = CalendarDaysTestsProps &
  CalendarHeaderTestsProps &
  CalendarTimeTestsProps;

export interface CalendarProps
  extends Omit<HTMLAttributesWithRootRef<HTMLDivElement>, 'onChange' | 'defaultValue'>,
    Pick<CalendarTimeProps, 'changeHoursLabel' | 'changeMinutesLabel'>,
    Pick<
      CalendarHeaderProps,
      | 'prevMonthLabel'
      | 'nextMonthLabel'
      | 'changeMonthLabel'
      | 'changeYearLabel'
      | 'onNextMonth'
      | 'onPrevMonth'
      | 'prevMonthIcon'
      | 'nextMonthIcon'
      | 'prevMonthProps'
      | 'nextMonthProps'
    >,
    Pick<CalendarDaysProps, 'dayProps' | 'listenDayChangesForUpdate' | 'renderDayContent'>,
    CalendarDoneButtonProps,
    CalendarTestsProps {
  /**
   * Currently selected date.
   */
  value?: Date | null | undefined;
  /**
   * Initial date on mount.
   */
  defaultValue?: Date | null | undefined;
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
   * Enables time selection.
   */
  enableTime?: boolean | undefined;
  /**
   * Disables the month/year selects.
   */
  disablePickers?: boolean | undefined;
  /**
   * `aria-label` for changing the day.
   *
   * @deprecated Will be removed in a future major version.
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
   * Show days of neighboring months.
   */
  showNeighboringMonth?: boolean | undefined;
  /**
   * Calendar size.
   */
  size?: 's' | 'm' | undefined;
  /**
   * Selected date change handler.
   */
  onChange?: ((value: Date) => void) | undefined;
  /**
   * Function that checks whether a date is disabled.
   */
  shouldDisableDate?: ((value: Date) => boolean) | undefined;
  /**
   * Date of the displayed month.
   * When used, the date must be updated outside the component.
   */
  viewDate?: Date | undefined;
  /**
   * Handler for date changes in the calendar header.
   */
  onHeaderChange?: ((value: Date) => void) | undefined;
  /**
   * Minimum selectable date and time.
   * Applies if `shouldDisableDate` and `disablePast`/`disableFuture` are not set.
   */
  minDateTime?: Date | undefined;
  /**
   * Maximum selectable date and time.
   * Applies if `shouldDisableDate` and `disablePast`/`disableFuture` are not set.
   */
  maxDateTime?: Date | undefined;
  /**
   * Time zone for displaying the date.
   */
  timezone?: string | undefined;
}

const warn = warnOnce('Calendar');

/**
 * @see https://spaces-ui.github.io/ui/components/calendar
 */
export const Calendar = ({
  getRootRef: getRootRefProp,
  ref: refProp,
  'value': valueProp,
  defaultValue,
  onChange,
  disablePast,
  disableFuture,
  shouldDisableDate,
  onDoneButtonClick,
  enableTime = false,
  doneButtonText,
  doneButtonDisabled,
  doneButtonShow,
  DoneButton,
  weekStartsOn = 1,
  disablePickers,
  'aria-label': ariaLabel = 'Calendar',
  changeHoursLabel = 'Change hour',
  changeMinutesLabel = 'Change minute',
  prevMonthLabel = 'Previous month',
  nextMonthLabel = 'Next month',
  changeMonthLabel = 'Change month',
  changeYearLabel = 'Change year',
  showNeighboringMonth,
  size = 'm',
  'viewDate': externalViewDate,
  onHeaderChange,
  onNextMonth,
  onPrevMonth,
  prevMonthIcon,
  nextMonthIcon,
  prevMonthProps,
  nextMonthProps,
  dayProps,
  listenDayChangesForUpdate,
  renderDayContent,
  minDateTime,
  maxDateTime,
  timezone,
  minutesTestId,
  hoursTestId,
  doneButtonTestId,
  prevMonthButtonTestId,
  nextMonthButtonTestId,
  monthDropdownTestId,
  yearDropdownTestId,
  dayTestId,
  ...props
}: CalendarProps): React.ReactNode => {
  const getRootRef = useRootRef(getRootRefProp, refProp);
  const _onChange = React.useCallback(
    (date: Date | null) => {
      const newDate = convertDateFromTimeZone(date, timezone);
      if (newDate && onChange) {
        onChange(newDate);
      }
    },
    [onChange, timezone],
  );

  const [value, updateValue] = useCustomEnsuredControl<Date | null>({
    value: valueProp,
    defaultValue: defaultValue as Date | null,
    onChange: _onChange,
  });

  const timeZonedValue: Date | null | undefined = React.useMemo(
    () => convertDateToTimeZone(value, timezone),
    [timezone, value],
  );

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
  } = useCalendar({
    value: timeZonedValue,
    disableFuture,
    disablePast,
    shouldDisableDate,
    onHeaderChange,
    onNextMonth,
    onPrevMonth,
    minDateTime,
    maxDateTime,
  });
  // the day that can be focused with Tab
  const [focusableDay, setFocusableDay] = React.useState<Date>();

  useIsomorphicLayoutEffect(() => {
    if (timeZonedValue) {
      setViewDate(timeZonedValue);
    }
  }, [timeZonedValue, setViewDate]);

  if (process.env.NODE_ENV === 'development' && !disablePickers && size === 's') {
    warn("Month/year selects cannot be enabled when the calendar size is 's'", 'error');
  }

  if (process.env.NODE_ENV === 'development' && enableTime && size === 's') {
    warn("Time selection cannot be enabled when the calendar size is 's'", 'error');
  }

  const handleKeyDown = React.useCallback(
    (event: React.KeyboardEvent) => {
      const key = pressedKey(event);
      if (key && NAVIGATION_KEYS.includes(key)) {
        event.preventDefault();

        const newFocusedDay = navigateDate(focusedDay ?? timeZonedValue, key);

        if (newFocusedDay && !isSameMonth(newFocusedDay, viewDate)) {
          setViewDate(newFocusedDay);
        }
        setFocusedDay(newFocusedDay);
        setFocusableDay(newFocusedDay);

        return;
      }

      if (key === Keys.TAB) {
        setFocusedDay(undefined);
        setFocusableDay(focusedDay);

        return;
      }

      if ((key === Keys.ENTER || key === Keys.SPACE) && isHTMLElement(event.target)) {
        event.preventDefault();
        event.target.click?.();
      }
    },
    [focusedDay, setFocusedDay, setFocusableDay, setViewDate, timeZonedValue, viewDate],
  );

  const onDayChange = React.useCallback(
    (date: Date) => {
      let actualDate = createDateInTimeZone(timeZonedValue ?? date, timezone, {
        year: date.getFullYear(),
        month: date.getMonth(),
        date: date.getDate(),
      });

      if (minDateTime || maxDateTime) {
        actualDate = clamp(actualDate, { min: minDateTime, max: maxDateTime });
      }
      updateValue(actualDate);
    },
    [timezone, timeZonedValue, updateValue, maxDateTime, minDateTime],
  );

  const onDayFocus = React.useCallback(
    (date: Date) => {
      if (focusedDay && isSameDate(focusedDay, date)) {
        return;
      }

      setFocusedDay(date);
      if (!focusableDay || !isSameDate(date, focusableDay)) {
        setFocusableDay(date);
      }
    },
    [focusableDay, focusedDay, setFocusedDay],
  );

  // activeDay is the calendar day matching the input value
  const isDayActive = React.useCallback(
    (day: Date) => Boolean(timeZonedValue && isSameDate(day, timeZonedValue)),
    [timeZonedValue],
  );

  const timeZoneSetHours = React.useCallback(
    (date: Date, hours: number) => createDateInTimeZone(date, timezone, { hours }),
    [timezone],
  );

  const timeZoneSetMinutes = React.useCallback(
    (date: Date, minutes: number) => createDateInTimeZone(date, timezone, { minutes }),
    [timezone],
  );

  const isFocusableDayInViewDateMonth = focusableDay && isSameMonth(focusableDay, viewDate);
  const isInputValueDateInViewDateMonth = timeZonedValue && isSameMonth(timeZonedValue, viewDate);
  /**
   * Checks whether a calendar day is the day that
   * can be reached with Tab.
   * The only day in the calendar table with tabIndex="0",
   * so it can be reached from the calendar header.
   */
  const isDayFocusable = React.useCallback(
    (day: Date) => {
      // if focusableDay is among the days of the currently open month, it gets tabIndex="0",
      if (isFocusableDayInViewDateMonth) {
        return isSameDate(focusableDay, day);
      }

      // when the calendar opens, focusableDay is undefined,
      // so the day matching the input day gets tabIndex="0"
      if (isInputValueDateInViewDateMonth) {
        return isDayActive(day);
      }

      // after switching the month, any Tab navigation starts
      // from the first day of the month.
      return isSameDate(startOfMonth(viewDate), day);
    },
    [
      focusableDay,
      viewDate,
      isDayActive,
      isFocusableDayInViewDateMonth,
      isInputValueDateInViewDateMonth,
    ],
  );

  return (
    <RootComponent
      aria-label={ariaLabel}
      {...props}
      baseClassName={classNames(styles.host, size === 's' && styles.sizeS)}
      getRootRef={getRootRef}
    >
      <CalendarHeader
        viewDate={externalViewDate || viewDate}
        onChange={setViewDate}
        onNextMonth={setNextMonth}
        onPrevMonth={setPrevMonth}
        disablePickers={disablePickers || size === 's'}
        className={styles.header}
        prevMonthLabel={prevMonthLabel}
        nextMonthLabel={nextMonthLabel}
        changeMonthLabel={changeMonthLabel}
        changeYearLabel={changeYearLabel}
        prevMonthIcon={prevMonthIcon}
        nextMonthIcon={nextMonthIcon}
        prevMonthProps={prevMonthProps}
        nextMonthProps={nextMonthProps}
        isMonthDisabled={isMonthDisabled}
        isYearDisabled={isYearDisabled}
        nextMonthButtonTestId={nextMonthButtonTestId}
        prevMonthButtonTestId={prevMonthButtonTestId}
        monthDropdownTestId={monthDropdownTestId}
        yearDropdownTestId={yearDropdownTestId}
      />
      <CalendarDays
        viewDate={externalViewDate || viewDate}
        value={timeZonedValue}
        weekStartsOn={weekStartsOn}
        onKeyDown={handleKeyDown}
        onDayChange={onDayChange}
        isDayActive={isDayActive}
        onDayFocus={onDayFocus}
        isDayFocused={isDayFocused}
        isDayFocusable={isDayFocusable}
        isDaySelectionStart={isFirstDay}
        isDaySelectionEnd={isLastDay}
        isDayDisabled={isDayDisabled}
        showNeighboringMonth={showNeighboringMonth}
        size={size}
        dayProps={dayProps}
        listenDayChangesForUpdate={listenDayChangesForUpdate}
        renderDayContent={renderDayContent}
        dayTestId={dayTestId}
      />
      {enableTime && timeZonedValue && size !== 's' && (
        <div className={styles.time}>
          <CalendarTime
            value={timeZonedValue}
            onChange={updateValue}
            setHours={timeZoneSetHours}
            setMinutes={timeZoneSetMinutes}
            onDoneButtonClick={onDoneButtonClick}
            doneButtonText={doneButtonText}
            doneButtonDisabled={doneButtonDisabled}
            doneButtonShow={doneButtonShow}
            DoneButton={DoneButton}
            changeHoursLabel={changeHoursLabel}
            changeMinutesLabel={changeMinutesLabel}
            isDayDisabled={minDateTime || maxDateTime ? isDayDisabled : undefined}
            minutesTestId={minutesTestId}
            hoursTestId={hoursTestId}
            doneButtonTestId={doneButtonTestId}
          />
        </div>
      )}
    </RootComponent>
  );
};
