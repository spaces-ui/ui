import * as React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { addDays, dateFormatter } from '../../lib/date';
import {
  baselineComponent,
  fakeTimersForScope,
  userEvent,
  withFakeTimers,
} from '../../testing/utils';
import { DateRangeInput } from './DateRangeInput';

const startDate = new Date(2024, 6, 20);
const endDate = new Date(2024, 6, 31);

const dayTestId = (day: Date) => dateFormatter.format(day);

const testsProps = {
  startDateTestsProps: {
    day: 'start-day',
    month: 'start-month',
    year: 'start-year',
  },
  endDateTestsProps: {
    day: 'end-day',
    month: 'end-month',
    year: 'end-year',
  },
  clearButtonTestId: 'clear-button',
  showCalendarButtonTestId: 'show-calendar-button',
};

const getInputsLike = () => {
  return [
    screen.getByTestId(testsProps.startDateTestsProps.day),
    screen.getByTestId(testsProps.startDateTestsProps.month),
    screen.getByTestId(testsProps.startDateTestsProps.year),
    screen.getByTestId(testsProps.endDateTestsProps.day),
    screen.getByTestId(testsProps.endDateTestsProps.month),
    screen.getByTestId(testsProps.endDateTestsProps.year),
  ];
};

const convertInputsToNumbers = (inputs: HTMLElement[]) => {
  return inputs.map((input) => Number(input.textContent));
};

describe('DateRangeInput', () => {
  baselineComponent((props) => (
    <React.Fragment>
      <label htmlFor="range-input">Date range</label>
      <DateRangeInput {...props} id="range-input" />
    </React.Fragment>
  ));

  it('should be correct input value', () => {
    render(
      <DateRangeInput
        value={[startDate, endDate]}
        changeStartDayLabel=""
        changeStartMonthLabel=""
        changeStartYearLabel=""
        changeEndDayLabel=""
        changeEndMonthLabel=""
        changeEndYearLabel=""
        {...testsProps}
      />,
    );
    const inputLikes = getInputsLike();
    const normalizedDate = convertInputsToNumbers(inputLikes);
    expect(normalizedDate).toEqual([20, 7, 2024, 31, 7, 2024]);
  });

  it(
    'check correct readonly state',
    withFakeTimers(async () => {
      render(
        <DateRangeInput
          value={[startDate, endDate]}
          changeStartDayLabel=""
          changeStartMonthLabel=""
          changeStartYearLabel=""
          changeEndDayLabel=""
          changeEndMonthLabel=""
          changeEndYearLabel=""
          readOnly={true}
          {...testsProps}
        />,
      );
      const inputLikes = getInputsLike();
      const [startDates, startMonths, startYears, endDates, endMonths, endYears] = inputLikes;

      inputLikes.forEach((inputLike) => {
        expect(inputLike).toHaveAttribute('aria-readonly', 'true');
      });

      await userEvent.type(startDates, '10');
      await userEvent.type(startMonths, '04');
      await userEvent.type(startYears, '2023');

      await userEvent.type(endDates, '15');
      await userEvent.type(endMonths, '06');
      await userEvent.type(endYears, '2024');

      const normalizedDate = convertInputsToNumbers(inputLikes);
      expect(normalizedDate).toEqual([20, 7, 2024, 31, 7, 2024]);

      expect(screen.queryByTestId(testsProps.clearButtonTestId)).toBeNull();
    }),
  );

  it(
    'should correct update value when typing text in input',
    withFakeTimers(async () => {
      const onChange = vi.fn();
      render(
        <DateRangeInput
          value={[startDate, endDate]}
          onChange={onChange}
          changeStartDayLabel=""
          changeStartMonthLabel=""
          changeStartYearLabel=""
          changeEndDayLabel=""
          changeEndMonthLabel=""
          changeEndYearLabel=""
          accessible={false}
          {...testsProps}
        />,
      );
      const inputLikes = getInputsLike();
      const [startDates, startMonths, startYears, endDates, endMonths, endYears] = inputLikes;

      await userEvent.type(startDates, '10');
      await userEvent.type(startMonths, '04');
      await userEvent.type(startYears, '2023');

      await userEvent.type(endDates, '15');
      await userEvent.type(endMonths, '06');
      await userEvent.type(endYears, '2024');

      const normalized = convertInputsToNumbers(inputLikes);
      expect(normalized).toEqual([10, 4, 2023, 15, 6, 2024]);

      expect(onChange).toHaveBeenCalledTimes(6);
    }),
  );

  it(
    'should call onChange callback when change data by calendar',
    withFakeTimers(async () => {
      const onChange = vi.fn();
      const { container } = render(
        <DateRangeInput
          value={[startDate, endDate]}
          onChange={onChange}
          changeStartDayLabel=""
          changeStartMonthLabel=""
          changeStartYearLabel=""
          changeEndDayLabel=""
          changeEndMonthLabel=""
          changeEndYearLabel=""
          accessible={false}
          {...testsProps}
          calendarTestsProps={{
            dayTestId,
          }}
        />,
      );
      const inputLikes = getInputsLike();
      const [dates] = inputLikes;

      await userEvent.click(dates);

      expect(container.contains(document.activeElement)).toBeTruthy();

      const resultStartDate = new Date(startDate);
      resultStartDate.setDate(15);

      fireEvent.click(screen.getByTestId(dayTestId(resultStartDate)));

      expect(onChange.mock.calls).toEqual([[[resultStartDate, null]]]);

      expect(container.contains(document.activeElement)).toBeTruthy();
    }),
  );

  it(
    'should not update value when typing incorrect date in input',
    withFakeTimers(async () => {
      const onChange = vi.fn();
      render(
        <DateRangeInput
          value={[startDate, endDate]}
          onChange={onChange}
          changeStartDayLabel=""
          changeStartMonthLabel=""
          changeStartYearLabel=""
          changeEndDayLabel=""
          changeEndMonthLabel=""
          changeEndYearLabel=""
          {...testsProps}
        />,
      );
      const inputLikes = getInputsLike();
      const startDates = inputLikes[0];
      const endDates = inputLikes[3];

      await userEvent.type(startDates, '40');
      await userEvent.type(endDates, '32');

      expect(onChange).toHaveBeenCalledTimes(0);
    }),
  );

  it(
    'should call onCalendarClose callback when calendar was closed',
    withFakeTimers(async () => {
      const onCalendarOpenChanged = vi.fn();
      const { container } = render(
        <DateRangeInput
          value={[startDate, null]}
          onCalendarOpenChanged={onCalendarOpenChanged}
          accessible={false}
          {...testsProps}
          calendarTestsProps={{
            dayTestId,
          }}
        />,
      );
      const inputLikes = getInputsLike();
      const [dates] = inputLikes;

      await userEvent.click(dates);

      expect(onCalendarOpenChanged).toHaveBeenCalledExactlyOnceWith(true);

      expect(container.contains(document.activeElement)).toBeTruthy();
      await userEvent.click(screen.getByTestId(dayTestId(addDays(startDate, 10))));

      expect(onCalendarOpenChanged).toHaveBeenCalledTimes(2);
      expect(onCalendarOpenChanged).toHaveBeenLastCalledWith(false);

      expect(container.contains(document.activeElement)).toBeFalsy();
    }),
  );

  it('should call onChange with undefined when click on clear button', async () => {
    const onChange = vi.fn();
    render(<DateRangeInput value={[startDate, endDate]} onChange={onChange} {...testsProps} />);

    fireEvent.click(screen.getByTestId(testsProps.clearButtonTestId));

    expect(onChange).toHaveBeenCalledExactlyOnceWith(null);
  });

  it(
    'should toggle calendar open state on calendar icon click',
    withFakeTimers(async () => {
      const onCalendarOpenChanged = vi.fn();
      render(
        <DateRangeInput
          showCalendarLabel="Show calendar"
          onCalendarOpenChanged={onCalendarOpenChanged}
          showCalendarButtonTestId="show-calendar"
        />,
      );

      // check that the calendar is closed
      expect(screen.queryByRole('dialog', { name: 'Calendar' })).toBeFalsy();

      const calendarIcon = screen.getByTestId('show-calendar');
      await userEvent.click(calendarIcon);

      expect(onCalendarOpenChanged).toHaveBeenCalledExactlyOnceWith(true);
      expect(screen.queryByRole('dialog', { name: 'Calendar' })).toBeTruthy();

      await userEvent.click(calendarIcon);

      expect(onCalendarOpenChanged).toHaveBeenCalledTimes(2);
      expect(onCalendarOpenChanged).toHaveBeenLastCalledWith(false);
      expect(screen.queryByRole('dialog', { name: 'Calendar' })).toBeFalsy();
    }),
  );

  describe('keyboard', () => {
    fakeTimersForScope();
    it('controls focus when arrows or tab keys are pressed', async () => {
      render(
        <div>
          <button type="button">Previous button</button>
          <DateRangeInput accessible={false} {...testsProps} />
        </div>,
      );

      const [
        startDayPicker,
        startMonthPicker,
        startYearPicker,
        endDayPicker,
        endMonthPicker,
        endYearPicker,
      ] = getInputsLike();

      await act(() => userEvent.click(startDayPicker));
      expect(document.activeElement).toBe(startDayPicker);

      await act(() => userEvent.tab());
      expect(document.activeElement).toBe(startMonthPicker);

      await act(() => userEvent.tab());
      expect(document.activeElement).toBe(startYearPicker);

      await act(() => userEvent.tab());
      expect(document.activeElement).toBe(endDayPicker);

      await act(() => userEvent.tab());
      expect(document.activeElement).toBe(endMonthPicker);

      await act(() => userEvent.tab());
      expect(document.activeElement).toBe(endYearPicker);

      await act(() => userEvent.tab());
      expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Show calendar' }));

      await act(() => userEvent.tab({ shift: true }));
      expect(document.activeElement).toBe(endYearPicker);

      await act(() => userEvent.tab({ shift: true }));
      expect(document.activeElement).toBe(endMonthPicker);

      await act(() => userEvent.tab({ shift: true }));
      expect(document.activeElement).toBe(endDayPicker);

      await act(() => userEvent.tab({ shift: true }));
      expect(document.activeElement).toBe(startYearPicker);

      await act(() => userEvent.tab({ shift: true }));
      expect(document.activeElement).toBe(startMonthPicker);

      await act(() => userEvent.tab({ shift: true }));
      expect(document.activeElement).toBe(startDayPicker);

      await act(() => userEvent.keyboard('{ArrowRight}'));
      expect(document.activeElement).toBe(startMonthPicker);

      await act(() => userEvent.keyboard('{ArrowLeft}'));
      expect(document.activeElement).toBe(startDayPicker);

      await act(() => userEvent.keyboard('{ArrowLeft}'));
      expect(document.activeElement).toBe(startDayPicker);

      await act(() => userEvent.tab({ shift: true }));
      expect(document.activeElement).toBe(screen.getByText('Previous button'));
    });

    it('clears part of input data by pressing delete', async () => {
      render(
        <DateRangeInput
          changeStartDayLabel=""
          changeStartMonthLabel=""
          changeStartYearLabel=""
          changeEndDayLabel=""
          changeEndMonthLabel=""
          changeEndYearLabel=""
          value={[startDate, endDate]}
          onChange={vi.fn()}
          accessible={false}
          {...testsProps}
        />,
      );

      const inputLikes = getInputsLike();
      const [startDayPicker] = inputLikes;

      await act(() => userEvent.click(startDayPicker));
      expect(document.activeElement).toBe(startDayPicker);

      let normalizedDate = convertInputsToNumbers(inputLikes);
      expect(normalizedDate).toEqual([20, 7, 2024, 31, 7, 2024]);

      await act(() => userEvent.keyboard('{Del}'));

      normalizedDate = convertInputsToNumbers(inputLikes);
      expect(normalizedDate).toEqual([0, 7, 2024, 31, 7, 2024]);
    });

    it('changes input values by arrow keys', async () => {
      render(
        <DateRangeInput
          changeStartDayLabel=""
          changeStartMonthLabel=""
          changeStartYearLabel=""
          changeEndDayLabel=""
          changeEndMonthLabel=""
          changeEndYearLabel=""
          value={[startDate, endDate]}
          onChange={vi.fn()}
          accessible={false}
          {...testsProps}
        />,
      );

      const inputLikes = getInputsLike();
      const [dayPicker] = inputLikes;

      await act(() => userEvent.click(dayPicker));
      expect(document.activeElement).toBe(dayPicker);

      let normalizedDate = convertInputsToNumbers(inputLikes);
      expect(normalizedDate).toEqual([20, 7, 2024, 31, 7, 2024]);

      await act(() => userEvent.keyboard('{ArrowUp}'));

      normalizedDate = convertInputsToNumbers(inputLikes);
      expect(normalizedDate).toEqual([21, 7, 2024, 31, 7, 2024]);

      await act(() => userEvent.keyboard('{ArrowRight}'));
      await act(() => userEvent.keyboard('{ArrowDown}'));
      normalizedDate = convertInputsToNumbers(inputLikes);
      expect(normalizedDate).toEqual([21, 6, 2024, 31, 7, 2024]);

      await act(() => userEvent.keyboard('{ArrowRight}'));
      await act(() => userEvent.keyboard('{ArrowDown}'));

      normalizedDate = convertInputsToNumbers(inputLikes);
      expect(normalizedDate).toEqual([21, 6, 2023, 31, 7, 2024]);

      await act(() => userEvent.keyboard('{Del}'));
      await act(() => userEvent.keyboard('2'));
      await act(() => userEvent.keyboard('0'));
      await act(() => userEvent.keyboard('0'));
      await act(() => userEvent.keyboard('1'));
      normalizedDate = convertInputsToNumbers(inputLikes);
      expect(normalizedDate).toEqual([21, 6, 2001, 31, 7, 2024]);
    });
  });

  describe('accessible mode', () => {
    fakeTimersForScope(false);
    it('opens/closes calendar with keyboard/mouse', async () => {
      const onCalendarOpenChangedStub = vi.fn();
      render(
        <DateRangeInput
          accessible
          onCalendarOpenChanged={onCalendarOpenChangedStub}
          {...testsProps}
        />,
      );

      const inputLikesLabels = [
        'Start day',
        'Start month',
        'Start year',
        'End day',
        'End month',
        'End year',
      ];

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

    it('does not close calendar when Escape is pressed to close inner dropdown (month, year)', async () => {
      const onCalendarOpenChangedStub = vi.fn();
      const dateNow = new Date();
      render(
        <DateRangeInput
          value={[dateNow, addDays(dateNow, 1)]}
          accessible
          onCalendarOpenChanged={onCalendarOpenChangedStub}
          calendarTestsProps={{
            leftPartHeaderTestsData: {
              monthDropdownTestId: 'month-dropdown',
              yearDropdownTestId: 'year-dropdown',
            },
          }}
        />,
      );

      // check that the calendar is closed
      expect(screen.queryByRole('dialog', { name: 'Calendar' })).toBeFalsy();

      const calendarIcon = screen.getByText('Show calendar');
      await userEvent.click(calendarIcon);

      expect(screen.queryByRole('dialog', { name: 'Calendar' })).toBeTruthy();
      expect(onCalendarOpenChangedStub).toHaveBeenCalledTimes(1);

      const calendarSelectsIds = ['month-dropdown', 'year-dropdown'];

      for (const selectTestId of calendarSelectsIds) {
        // the dropdown is closed
        expect(screen.queryByRole('listbox')).toBeFalsy();
        // open the dropdown of one of the selects
        await userEvent.click(screen.getByTestId(selectTestId));
        // the dropdown is open
        expect(screen.queryByRole('listbox')).toBeTruthy();

        // close the dropdown with Escape
        await userEvent.keyboard('{Escape}');
        expect(screen.queryByRole('listbox')).toBeFalsy();

        // the calendar must still be open
        expect(screen.queryByRole('dialog', { name: 'Calendar' })).toBeTruthy();
        expect(onCalendarOpenChangedStub).toHaveBeenCalledTimes(1);
      }

      // close the calendar with Escape
      await userEvent.keyboard('{Escape}');
      // the calendar is closed
      expect(screen.queryByRole('dialog', { name: 'Calendar' })).toBeFalsy();
      expect(onCalendarOpenChangedStub).toHaveBeenCalledTimes(2);
    });
  });
});
