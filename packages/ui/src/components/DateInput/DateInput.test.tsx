import * as React from 'react';
import { noop } from '@spaces-ui/utils';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { dateFormatter, isToday, isYesterday, subDays } from '../../lib/date';
import {
  baselineComponent,
  fakeTimersForScope,
  userEvent,
  withFakeTimers,
} from '../../testing/utils';
import { Button } from '../Button/Button';
import { DateInput, type DateInputPropsTestsProps } from './DateInput';

const date = new Date(2024, 6, 31, 11, 20, 0, 0);

const testIds = {
  dayFieldTestId: 'day-picker',
  monthFieldTestId: 'month-picker',
  yearFieldTestId: 'year-picker',
  hourFieldTestId: 'hour-picker',
  minuteFieldTestId: 'minute-picker',
  clearButtonTestId: 'clear-button',
  showCalendarButtonTestId: 'show-calendar-button',
} as const satisfies DateInputPropsTestsProps;

const getInputsLike = () => {
  return [
    screen.queryByTestId(testIds.dayFieldTestId),
    screen.queryByTestId(testIds.monthFieldTestId),
    screen.queryByTestId(testIds.yearFieldTestId),
    screen.queryByTestId(testIds.hourFieldTestId),
    screen.queryByTestId(testIds.minuteFieldTestId),
  ].filter(Boolean) as HTMLElement[];
};

const dayTestId = (day: Date) => dateFormatter.format(day);

const convertInputsToNumbers = (inputs: HTMLElement[]) => {
  return inputs.map((input) => Number(input.textContent));
};

describe('DateInput', () => {
  baselineComponent((props) => (
    <React.Fragment>
      <label htmlFor="date-input">Date range</label>
      <DateInput {...props} id="date-input" />
    </React.Fragment>
  ));

  it(
    'check correct readonly state',
    withFakeTimers(async () => {
      const onChange = vi.fn();

      render(
        <DateInput
          value={date}
          onChange={onChange}
          changeMonthLabel=""
          changeYearLabel=""
          changeDayLabel=""
          changeHoursLabel=""
          changeMinutesLabel=""
          readOnly={true}
          {...testIds}
        />,
      );
      const inputLikes = getInputsLike();
      inputLikes.forEach((inputLike) => {
        expect(inputLike).toHaveAttribute('aria-readonly', 'true');
      });

      const [dates, months, years] = inputLikes;

      await userEvent.type(dates, '30');
      await userEvent.type(months, '06');
      await userEvent.type(years, '2023');

      const normalizedDate = convertInputsToNumbers(inputLikes);
      expect(normalizedDate).toEqual([31, 7, 2024]);

      expect(onChange).not.toHaveBeenCalled();

      expect(screen.queryByTestId(testIds.clearButtonTestId)).toBeNull();
    }),
  );

  it('should be correct input value', () => {
    const onChange = vi.fn();
    render(
      <DateInput
        value={date}
        onChange={onChange}
        changeMonthLabel=""
        changeYearLabel=""
        changeDayLabel=""
        changeHoursLabel=""
        changeMinutesLabel=""
        {...testIds}
      />,
    );
    const inputLikes = getInputsLike();
    const normalizedDate = convertInputsToNumbers(inputLikes);
    expect(normalizedDate).toEqual([31, 7, 2024]);
  });

  it('should be correct input value with time', () => {
    const onChange = vi.fn();
    render(
      <DateInput
        value={date}
        onChange={onChange}
        enableTime={true}
        changeMonthLabel=""
        changeYearLabel=""
        changeDayLabel=""
        changeHoursLabel=""
        changeMinutesLabel=""
        {...testIds}
      />,
    );
    const inputLikes = getInputsLike();
    const normalizedDate = convertInputsToNumbers(inputLikes);
    expect(normalizedDate).toEqual([31, 7, 2024, 11, 20]);
  });

  it('should be correct input value with time and specific timezone', () => {
    const onChange = vi.fn();
    render(
      <DateInput
        value={date}
        onChange={onChange}
        enableTime={true}
        timezone="America/New_York"
        changeMonthLabel=""
        changeYearLabel=""
        changeDayLabel=""
        changeHoursLabel=""
        changeMinutesLabel=""
        {...testIds}
      />,
    );
    const inputLikes = getInputsLike();
    const normalizedDate = convertInputsToNumbers(inputLikes);
    expect(normalizedDate).toEqual([31, 7, 2024, 7, 20]);
  });

  it(
    'should correct update value when typing text in input',
    withFakeTimers(async () => {
      const onChange = vi.fn();
      render(
        <DateInput
          value={date}
          onChange={onChange}
          enableTime={true}
          closeOnChange={true}
          changeMonthLabel=""
          changeYearLabel=""
          changeDayLabel=""
          changeHoursLabel=""
          changeMinutesLabel=""
          accessible={false}
          {...testIds}
        />,
      );
      const inputLikes = getInputsLike();

      const [dates, months, years, hours, minutes] = inputLikes;
      await userEvent.type(dates, '30');
      await userEvent.type(months, '06');
      await userEvent.type(years, '2023');
      await userEvent.type(hours, '15');
      await userEvent.type(minutes, '40');

      const normalizedDate = convertInputsToNumbers(inputLikes);
      expect(normalizedDate).toEqual([30, 6, 2023, 15, 40]);

      expect(onChange).toHaveBeenCalledTimes(5);
      expect(onChange).toHaveBeenLastCalledWith(new Date(2023, 5, 30, 15, 40, 0, 0));
    }),
  );

  it(
    'should call onChange with zero sec/ms',
    withFakeTimers(async () => {
      const onChange = vi.fn();
      render(<DateInput value={undefined} onChange={onChange} accessible={false} {...testIds} />);
      const inputLikes = getInputsLike();

      const [dates, months, years] = inputLikes;

      await userEvent.type(dates, '30');
      await userEvent.type(months, '06');
      await userEvent.type(years, '2023');

      expect(onChange).toHaveBeenCalledExactlyOnceWith(new Date(2023, 5, 30, 0, 0, 0, 0));
    }),
  );

  it(
    'should call onChange callback when change data by calendar',
    withFakeTimers(async () => {
      const onChange = vi.fn();
      render(
        <DateInput
          value={date}
          onChange={onChange}
          closeOnChange={true}
          {...testIds}
          calendarTestsProps={{
            dayTestId,
          }}
        />,
      );
      const inputLikes = getInputsLike();

      const [dates] = inputLikes;

      await userEvent.click(dates);

      const resultDate = new Date(date);
      resultDate.setDate(date.getDate() - 1);

      expect(screen.queryByRole('dialog', { name: 'Calendar' })).toBeTruthy();
      fireEvent.click(screen.getByTestId(dayTestId(resultDate)));

      expect(onChange).toHaveBeenCalledExactlyOnceWith(resultDate);

      expect(screen.queryByRole('dialog', { name: 'Calendar' })).toBeFalsy();
    }),
  );

  it(
    'should call onCloseCalendar calendar was closed',
    withFakeTimers(async () => {
      const onCalendarOpenChanged = vi.fn();
      render(
        <DateInput
          value={date}
          onCalendarOpenChanged={onCalendarOpenChanged}
          {...testIds}
          calendarTestsProps={{
            dayTestId,
          }}
        />,
      );
      const inputLikes = getInputsLike();

      const [dates] = inputLikes;

      await userEvent.click(dates);
      expect(onCalendarOpenChanged).toHaveBeenCalledExactlyOnceWith(true);

      expect(screen.queryByRole('dialog', { name: 'Calendar' })).toBeTruthy();
      fireEvent.click(screen.getByTestId(dayTestId(subDays(date, 1))));

      expect(onCalendarOpenChanged).toHaveBeenCalledTimes(2);
      expect(onCalendarOpenChanged).toHaveBeenLastCalledWith(false);

      expect(screen.queryByRole('dialog', { name: 'Calendar' })).toBeFalsy();
    }),
  );

  it('should call onApply when clicking Done button', async () => {
    const onApply = vi.fn();
    const onChange = vi.fn();
    const onCalendarOpenChanged = vi.fn();
    render(
      <DateInput
        value={date}
        onChange={onChange}
        onApply={onApply}
        enableTime={true}
        onCalendarOpenChanged={onCalendarOpenChanged}
        {...testIds}
        calendarTestsProps={{
          dayTestId,
          doneButtonTestId: 'done-button',
        }}
      />,
    );

    const [dates] = getInputsLike();
    fireEvent.click(dates);

    expect(onCalendarOpenChanged).toHaveBeenCalledTimes(1);

    const doneButton = screen.getByTestId('done-button');
    fireEvent.click(doneButton);

    expect(onApply).toHaveBeenCalledExactlyOnceWith(date);
    expect(onChange).toHaveBeenCalledExactlyOnceWith(date);
  });

  it(
    'should keep calendar open when selecting time in dropdown',
    withFakeTimers(async () => {
      const onCalendarOpenChanged = vi.fn();
      render(
        <DateInput
          value={date}
          enableTime={true}
          onCalendarOpenChanged={onCalendarOpenChanged}
          {...testIds}
          calendarTestsProps={{
            dayTestId,
            hoursTestId: 'hours-picker',
            minutesTestId: 'minutes-picker',
          }}
        />,
      );

      const [dates] = getInputsLike();
      await userEvent.click(dates);
      expect(onCalendarOpenChanged).toHaveBeenCalledExactlyOnceWith(true);
      expect(screen.queryByRole('dialog', { name: 'Calendar' })).toBeTruthy();

      const hoursInput = screen.getByTestId('hours-picker');
      fireEvent.click(hoursInput);

      const hoursOption = screen.getByRole('option', { selected: false, name: '15' });
      fireEvent.click(hoursOption);

      expect(screen.queryByRole('dialog', { name: 'Calendar' })).toBeTruthy();
      expect(onCalendarOpenChanged).toHaveBeenCalledTimes(1);
    }),
  );

  it(
    'should not call onChange when selecting date in calendar with enableTime',
    withFakeTimers(async () => {
      const onChange = vi.fn();
      render(
        <DateInput
          value={date}
          onChange={onChange}
          enableTime={true}
          changeMonthLabel=""
          changeYearLabel=""
          changeDayLabel=""
          changeHoursLabel=""
          changeMinutesLabel=""
          {...testIds}
          calendarTestsProps={{
            dayTestId,
          }}
        />,
      );

      const [dates] = getInputsLike();
      await userEvent.click(dates);

      const resultDate = subDays(date, 1);
      fireEvent.click(screen.getByTestId(dayTestId(resultDate)));

      const inputLikes = getInputsLike();
      const normalizedDate = convertInputsToNumbers(inputLikes);

      expect(normalizedDate).toEqual([
        resultDate.getDate(),
        resultDate.getMonth() + 1,
        resultDate.getFullYear(),
        resultDate.getHours(),
        resultDate.getMinutes(),
      ]);

      expect(onChange).not.toHaveBeenCalled();
    }),
  );

  it(
    'check customValue visibility',
    withFakeTimers(async () => {
      let newDate: Date | undefined = undefined;
      const Fixture = () => {
        const [dateValue, setDateValue] = React.useState<Date | undefined>(undefined);
        return (
          <>
            <DateInput
              value={dateValue}
              renderCustomValue={(date) => {
                if (!date) {
                  return undefined;
                }
                if (isToday(date)) {
                  return 'Today';
                }
                if (isYesterday(date)) {
                  return 'Yesterday';
                }
                return undefined;
              }}
              onChange={noop}
              {...testIds}
            />
            <Button data-testid="add-date" onClick={() => setDateValue(newDate)}>
              Add a date
            </Button>
          </>
        );
      };

      render(<Fixture />);
      expect(screen.queryByText('Today')).toBeFalsy();
      expect(screen.queryByText('Yesterday')).toBeFalsy();

      newDate = new Date();
      fireEvent.click(screen.getByTestId('add-date'));
      expect(screen.queryByText('Today')).toBeTruthy();

      newDate = subDays(new Date(), 1);
      fireEvent.click(screen.getByTestId('add-date'));
      expect(screen.queryByText('Yesterday')).toBeTruthy();

      const inputLikes = getInputsLike();
      const [dates] = inputLikes;
      await userEvent.click(dates);

      expect(screen.queryByText('Yesterday')).toBeFalsy();
    }),
  );

  it('should call onChange with undefined when click on clear button', async () => {
    const onChange = vi.fn();

    render(<DateInput value={new Date(2023, 5, 30)} onChange={onChange} {...testIds} />);

    fireEvent.click(screen.getByTestId(testIds.clearButtonTestId));

    expect(onChange).toHaveBeenCalledExactlyOnceWith(null);
  });

  it('should toggle calendar open state on calendar icon click', async () => {
    const onCalendarOpenChanged = vi.fn();
    render(
      <DateInput showCalendarLabel="Show calendar" onCalendarOpenChanged={onCalendarOpenChanged} />,
    );

    // check that the calendar is closed
    expect(screen.queryByRole('dialog', { name: 'Calendar' })).toBeFalsy();

    const calendarIcon = screen.getByText('Show calendar');
    fireEvent.click(calendarIcon);

    expect(onCalendarOpenChanged).toHaveBeenCalledExactlyOnceWith(true);
    expect(screen.queryByRole('dialog', { name: 'Calendar' })).toBeTruthy();

    fireEvent.click(calendarIcon);

    expect(onCalendarOpenChanged).toHaveBeenCalledTimes(2);
    expect(onCalendarOpenChanged).toHaveBeenLastCalledWith(false);
    expect(screen.queryByRole('dialog', { name: 'Calendar' })).toBeFalsy();
  });

  it(
    'closes calendar on click outside (focus should not return to the input)',
    withFakeTimers(async () => {
      render(
        <div>
          <button type="button">Previous button</button>
          <DateInput value={new Date()} accessible {...testIds} />
        </div>,
      );

      const [dayPicker] = getInputsLike();
      await userEvent.click(dayPicker);

      // the calendar is open
      expect(screen.queryByRole('dialog', { name: 'Calendar' })).toBeTruthy();

      await userEvent.click(screen.getByText(/Previous button/));

      // the calendar is closed
      expect(screen.queryByRole('dialog', { name: 'Calendar' })).toBeFalsy();
      // we must wait, because on error
      // focus may jump to the wrong place (via FocusTrap)
      // after some time
      vi.runOnlyPendingTimers();
      expect(document.activeElement).toBe(screen.getByText(/Previous button/));
    }),
  );

  describe('keyboard', () => {
    fakeTimersForScope();
    it('controls focus when arrows or tab keys are pressed', async () => {
      render(
        <div>
          <button type="button">Previous button</button>
          <DateInput enableTime accessible={false} {...testIds} />
        </div>,
      );

      const [dayPicker, monthPicker, yearPicker, hourPicker, minutePicker] = getInputsLike();

      await act(() => userEvent.click(dayPicker));
      expect(document.activeElement).toBe(dayPicker);

      await act(() => userEvent.tab());
      expect(document.activeElement).toBe(monthPicker);

      await act(() => userEvent.tab());
      expect(document.activeElement).toBe(yearPicker);

      await act(() => userEvent.tab());
      expect(document.activeElement).toBe(hourPicker);

      await act(() => userEvent.tab());
      expect(document.activeElement).toBe(minutePicker);

      await act(() => userEvent.tab());
      expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Show calendar' }));

      await act(() => userEvent.tab({ shift: true }));
      expect(document.activeElement).toBe(minutePicker);

      await act(() => userEvent.tab({ shift: true }));
      expect(document.activeElement).toBe(hourPicker);

      await act(() => userEvent.tab({ shift: true }));
      expect(document.activeElement).toBe(yearPicker);

      await act(() => userEvent.tab({ shift: true }));
      expect(document.activeElement).toBe(monthPicker);

      await act(() => userEvent.keyboard('{ArrowRight}'));
      expect(document.activeElement).toBe(yearPicker);

      await act(() => userEvent.keyboard('{ArrowLeft}'));
      expect(document.activeElement).toBe(monthPicker);

      await act(() => userEvent.keyboard('{ArrowLeft}'));
      expect(document.activeElement).toBe(dayPicker);

      await act(() => userEvent.tab({ shift: true }));
      expect(document.activeElement).toBe(screen.getByText('Previous button'));
    });

    it('clears part of input data by pressing delete', async () => {
      render(
        <DateInput
          changeMonthLabel=""
          changeYearLabel=""
          changeDayLabel=""
          changeHoursLabel=""
          changeMinutesLabel=""
          value={date}
          onChange={vi.fn()}
          accessible={false}
          {...testIds}
        />,
      );

      const inputLikes = getInputsLike();
      const [dayPicker] = inputLikes;

      await act(() => userEvent.click(dayPicker));
      expect(document.activeElement).toBe(dayPicker);

      let normalizedDate = convertInputsToNumbers(inputLikes);
      expect(normalizedDate).toEqual([31, 7, 2024]);

      await act(() => userEvent.keyboard('{Del}'));

      normalizedDate = convertInputsToNumbers(inputLikes);
      expect(normalizedDate).toEqual([0, 7, 2024]);
    });

    it('changes input values by arrow keys', async () => {
      render(
        <DateInput
          changeMonthLabel=""
          changeYearLabel=""
          changeDayLabel=""
          changeHoursLabel=""
          changeMinutesLabel=""
          value={date}
          onChange={vi.fn()}
          accessible={false}
          {...testIds}
        />,
      );

      const inputLikes = getInputsLike();
      const [dayPicker] = inputLikes;

      await act(() => userEvent.click(dayPicker));
      expect(document.activeElement).toBe(dayPicker);

      let normalizedDate = convertInputsToNumbers(inputLikes);
      expect(normalizedDate).toEqual([31, 7, 2024]);

      await act(() => userEvent.keyboard('{ArrowUp}'));

      normalizedDate = convertInputsToNumbers(inputLikes);
      expect(normalizedDate).toEqual([1, 7, 2024]);

      await act(() => userEvent.keyboard('{ArrowRight}'));
      await act(() => userEvent.keyboard('{ArrowDown}'));
      normalizedDate = convertInputsToNumbers(inputLikes);
      expect(normalizedDate).toEqual([1, 6, 2024]);

      await act(() => userEvent.keyboard('{ArrowRight}'));
      await act(() => userEvent.keyboard('{ArrowDown}'));

      normalizedDate = convertInputsToNumbers(inputLikes);
      expect(normalizedDate).toEqual([1, 6, 2023]);

      await act(() => userEvent.keyboard('{Del}'));
      await act(() => userEvent.keyboard('2'));
      await act(() => userEvent.keyboard('0'));
      await act(() => userEvent.keyboard('0'));
      await act(() => userEvent.keyboard('1'));
      normalizedDate = convertInputsToNumbers(inputLikes);
      expect(normalizedDate).toEqual([1, 6, 2001]);
    });

    it('removes digit by digit on backspace', async () => {
      render(
        <DateInput
          changeMonthLabel=""
          changeYearLabel=""
          changeDayLabel=""
          changeHoursLabel=""
          changeMinutesLabel=""
          value={date}
          onChange={vi.fn()}
          accessible={false}
          {...testIds}
        />,
      );

      const inputLikes = getInputsLike();
      const [dayPicker] = inputLikes;

      await act(() => userEvent.click(dayPicker));
      expect(document.activeElement).toBe(dayPicker);

      let normalizedDate = convertInputsToNumbers(inputLikes);
      expect(normalizedDate).toEqual([31, 7, 2024]);

      await act(() => userEvent.keyboard('{backspace}'));
      await act(() => userEvent.keyboard('{backspace}'));
      normalizedDate = convertInputsToNumbers(inputLikes);
      expect(normalizedDate).toEqual([0, 7, 2024]);
    });
  });

  describe('accessible mode', () => {
    fakeTimersForScope();
    it('opens/closes calendar with keyboard/mouse', async () => {
      const onCalendarOpenChangedStub = vi.fn();
      render(
        <DateInput
          accessible
          enableTime
          onCalendarOpenChanged={onCalendarOpenChangedStub}
          {...testIds}
        />,
      );

      const inputLikesLabels = ['Day', 'Month', 'Year', 'Hour', 'Minute'];

      for (const inputLabel of inputLikesLabels) {
        onCalendarOpenChangedStub.mockClear();
        // focus one of the input fields
        await userEvent.tab();
        // focus is on the input
        const inputPart = screen.getByRole('spinbutton', { name: inputLabel });
        expect(document.activeElement).toBe(inputPart);

        // the calendar is closed on focus
        expect(screen.queryByRole('dialog', { name: 'Calendar' })).toBeFalsy();

        // press space
        await userEvent.keyboard(' ');
        // the calendar is open
        expect(screen.queryByRole('dialog', { name: 'Calendar' })).toBeTruthy();
        await act(vi.runOnlyPendingTimers);

        // onCalendarOpenChanged was called only once
        expect(onCalendarOpenChangedStub).toHaveBeenCalledTimes(1);
        onCalendarOpenChangedStub.mockClear();

        // focus is on a button in the calendar
        expect(document.activeElement).toBe(screen.getByRole('button', { name: /Previous month/ }));

        // close by pressing Esc
        await userEvent.keyboard('{Escape}');
        // the calendar is closed
        expect(screen.queryByRole('dialog', { name: 'Calendar' })).toBeFalsy();
        await act(vi.runOnlyPendingTimers);

        // onCalendarOpenChanged was called only once
        expect(onCalendarOpenChangedStub).toHaveBeenCalledTimes(1);
        onCalendarOpenChangedStub.mockClear();

        // focus returns to the input part
        expect(document.activeElement).toBe(inputPart);

        // click the same input part to open the calendar
        await userEvent.click(inputPart);
        expect(screen.queryByRole('dialog', { name: 'Calendar' })).toBeTruthy();

        // onCalendarOpenChanged was called only once
        expect(onCalendarOpenChangedStub).toHaveBeenCalledTimes(1);
        onCalendarOpenChangedStub.mockClear();

        // close by pressing Esc
        await userEvent.keyboard('{Escape}');
        await act(vi.runOnlyPendingTimers);

        // focus returns to the input part
        expect(document.activeElement).toBe(inputPart);
      }
    }, 15_000);
  });
});
