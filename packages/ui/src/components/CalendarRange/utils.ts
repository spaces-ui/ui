import * as React from 'react';
import { isSameDate } from '@spaces-ui/utils';
import { Keys, pressedKey } from '../../lib/accessibility';
import { navigateDate, NAVIGATION_KEYS } from '../../lib/calendar';
import { isSameMonth, startOfMonth } from '../../lib/date';
import { isHTMLElement } from '../../lib/dom';
import type { DateRangeType } from './types';

export function useCalendarKeyboardNavigation({
  focusedDay,
  value,
  setFocusedDay,
  viewDates: [firstCalendarViewDate, secondCalendarViewDate],
  setViewDate,
}: {
  focusedDay: Date | undefined;
  setViewDate: (date: Date) => void;
  setFocusedDay: React.Dispatch<React.SetStateAction<Date | undefined>>;
  viewDates: [Date, Date];
  value: DateRangeType | null | undefined;
}) {
  // the day that can be focused with Tab
  const [focusableDayOnFirstCalendar, setFocusableDayOnFirstCalendar] = React.useState<Date>();
  const [focusableDayOnSecondCalendar, setFocusableDayOnSecondCalendar] = React.useState<Date>();

  const handleCalendarKeyDown = React.useCallback(
    (event: React.KeyboardEvent, isFirst: boolean) => {
      const key = pressedKey(event);
      if (!key) {
        return;
      }

      if (NAVIGATION_KEYS.includes(key)) {
        event.preventDefault();

        const newFocusedDay = navigateDate(focusedDay ?? value?.[0], key);

        if (
          newFocusedDay &&
          !isSameMonth(newFocusedDay, firstCalendarViewDate) &&
          !isSameMonth(newFocusedDay, secondCalendarViewDate)
        ) {
          setViewDate(newFocusedDay);
        }

        if (isFirst) {
          if (isSameMonth(newFocusedDay, firstCalendarViewDate)) {
            setFocusableDayOnFirstCalendar(newFocusedDay);
          } else if (newFocusedDay > firstCalendarViewDate) {
            setFocusableDayOnSecondCalendar(newFocusedDay);
          }
        } else {
          if (isSameMonth(newFocusedDay, secondCalendarViewDate)) {
            setFocusableDayOnSecondCalendar(newFocusedDay);
          } else if (newFocusedDay < secondCalendarViewDate) {
            setFocusableDayOnFirstCalendar(newFocusedDay);
          }
        }

        setFocusedDay(newFocusedDay);

        return;
      }

      if (key === Keys.TAB) {
        setFocusedDay(undefined);
        if (isFirst) {
          setFocusableDayOnFirstCalendar(focusedDay);
        } else {
          setFocusableDayOnSecondCalendar(focusedDay);
        }

        return;
      }

      if ((key === Keys.ENTER || key === Keys.SPACE) && isHTMLElement(event.target)) {
        event.preventDefault();
        event.target.click?.();
      }
    },
    [focusedDay, value, firstCalendarViewDate, secondCalendarViewDate, setFocusedDay, setViewDate],
  );

  const handleFirstCalendarKeyDown = React.useCallback(
    (event: React.KeyboardEvent) => {
      handleCalendarKeyDown(event, true);
    },
    [handleCalendarKeyDown],
  );

  const handleSecondCalendarKeyDown = React.useCallback(
    (event: React.KeyboardEvent) => {
      handleCalendarKeyDown(event, false);
    },
    [handleCalendarKeyDown],
  );

  const handleDayFocus = React.useCallback(
    (value: Date) => {
      if (
        isSameMonth(firstCalendarViewDate, value) &&
        (!focusableDayOnFirstCalendar || !isSameDate(focusableDayOnFirstCalendar, value))
      ) {
        setFocusableDayOnFirstCalendar(value);
      }
      if (
        isSameMonth(secondCalendarViewDate, value) &&
        (!focusableDayOnSecondCalendar || !isSameDate(focusableDayOnSecondCalendar, value))
      ) {
        setFocusableDayOnSecondCalendar(value);
      }
    },
    [
      firstCalendarViewDate,
      focusableDayOnFirstCalendar,
      focusableDayOnSecondCalendar,
      secondCalendarViewDate,
    ],
  );

  return {
    focusableDayOnFirstCalendar,
    focusableDayOnSecondCalendar,
    handleFirstCalendarKeyDown,
    handleSecondCalendarKeyDown,
    handleDayFocus,
  };
}

/**
 * Returns a function that checks whether a calendar day is the day that
 * can be reached with Tab.
 * The only day in the calendar table with tabIndex="0",
 * so it can be reached from the calendar header.
 */
export function useIsDayFocusable({
  value,
  focusableDayOnFirstCalendar,
  focusableDayOnSecondCalendar,
  viewDate,
  isDayActive,
}: {
  value: DateRangeType | null | undefined;
  focusableDayOnFirstCalendar: Date | undefined;
  focusableDayOnSecondCalendar: Date | undefined;
  viewDate: Date;
  isDayActive: (date: Date) => boolean;
}) {
  const isValueVisibleOnCalendar = Boolean(
    value &&
      ((value[0] && isSameMonth(value[0], viewDate)) ||
        (value[1] && isSameMonth(value[1], viewDate))),
  );

  const isCalendarHasFocusableDay = Boolean(
    (focusableDayOnFirstCalendar && isSameMonth(focusableDayOnFirstCalendar, viewDate)) ||
      (focusableDayOnSecondCalendar && isSameMonth(focusableDayOnSecondCalendar, viewDate)),
  );

  const isDayFocusable = React.useCallback(
    (day: Date) => {
      // if focusableDay is among the days of the currently open month, it gets tabIndex="0",
      if (isCalendarHasFocusableDay) {
        return Boolean(
          (focusableDayOnFirstCalendar && isSameDate(focusableDayOnFirstCalendar, day)) ||
            (focusableDayOnSecondCalendar && isSameDate(focusableDayOnSecondCalendar, day)),
        );
      }

      // when the calendar opens, focusableDay is undefined,
      // so the day matching the input day gets tabIndex="0"
      if (isValueVisibleOnCalendar) {
        return isDayActive(day);
      }

      // after switching the month, any Tab navigation starts
      // from the first day of the month.
      return isSameDate(startOfMonth(viewDate), day);
    },
    [
      isCalendarHasFocusableDay,
      isValueVisibleOnCalendar,
      viewDate,
      isDayActive,
      focusableDayOnFirstCalendar,
      focusableDayOnSecondCalendar,
    ],
  );
  return isDayFocusable;
}
