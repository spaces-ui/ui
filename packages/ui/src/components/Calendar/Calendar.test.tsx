import { noop } from '@spaces-ui/utils';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { dateFormatter } from '../../lib/date';
import { baselineComponent, setNodeEnv, userEvent, withFakeTimers } from '../../testing/utils';
import { Calendar } from './Calendar';

const targetDate = new Date('2023-09-20T07:40:00.000Z');
const firstDayDate = new Date('2023-09-01T07:40:00.000Z');
const lastDayDate = new Date('2023-09-30T07:40:00.000Z');
const minDate = new Date('2023-09-15T10:35:00.000Z');
const maxDate = new Date('2023-09-29T07:20:00.000Z');

const dayTestId = (day: Date) => dateFormatter.format(day);

describe('Calendar', () => {
  baselineComponent(Calendar);

  it(
    'checks aria roles',
    withFakeTimers(
      async () => {
        render(<Calendar defaultValue={targetDate} dayTestId={dayTestId} />);

        expect(screen.getByRole('grid', { name: 'September 2023' })).toBeDefined();
        expect(screen.getByRole('gridcell', { name: 'Wednesday, September 20' })).toBeDefined();
        expect(screen.getByRole('columnheader', { name: 'Monday' })).toBeDefined();
        expect(screen.getByRole('columnheader', { name: 'Tuesday' })).toBeDefined();
        expect(screen.getByRole('columnheader', { name: 'Wednesday' })).toBeDefined();
        expect(screen.getByRole('columnheader', { name: 'Thursday' })).toBeDefined();
        expect(screen.getByRole('columnheader', { name: 'Friday' })).toBeDefined();
        expect(screen.getByRole('columnheader', { name: 'Saturday' })).toBeDefined();
        expect(screen.getByRole('columnheader', { name: 'Sunday' })).toBeDefined();

        let currentDate = screen.getByRole('gridcell', { name: 'Wednesday, September 20' });
        expect(currentDate.getAttribute('aria-current')).toBe('date');
        expect(currentDate.getAttribute('aria-selected')).toBe('true');

        await act(() =>
          userEvent.click(screen.getByRole('gridcell', { name: 'Tuesday, September 19' })),
        );

        currentDate = screen.getByRole('gridcell', { name: 'Wednesday, September 20' });
        expect(currentDate.getAttribute('aria-current')).toBe('date');
        expect(currentDate.getAttribute('aria-selected')).toBe('false');

        const selectedDate = screen.getByRole('gridcell', { name: 'Tuesday, September 19' });
        expect(selectedDate.getAttribute('aria-current')).toBe(null);
        expect(selectedDate.getAttribute('aria-selected')).toBe('true');
      },
      { now: targetDate },
    ),
    15_000,
  );

  it('fires onChange', () => {
    const onChange = vi.fn();

    render(<Calendar value={targetDate} onChange={onChange} dayTestId={dayTestId} />);
    fireEvent.click(screen.getByTestId(dayTestId(firstDayDate)));
    expect(onChange).toHaveBeenCalledExactlyOnceWith(firstDayDate);
  });

  it('does not fire onChange with the value out of minDateTime/maxDateTime', () => {
    const onChange = vi.fn();

    render(
      <Calendar
        value={targetDate}
        minDateTime={minDate}
        maxDateTime={maxDate}
        onChange={onChange}
        dayTestId={dayTestId}
      />,
    );
    fireEvent.click(screen.getByTestId(dayTestId(firstDayDate)));
    expect(onChange).not.toHaveBeenCalled();
    fireEvent.click(screen.getByTestId(dayTestId(firstDayDate)));
    expect(onChange).not.toHaveBeenCalled();
  });

  it('onChange respects minDateTime', () => {
    const onChange = vi.fn();

    render(
      <Calendar
        value={targetDate}
        minDateTime={minDate}
        onChange={onChange}
        dayTestId={dayTestId}
      />,
    );
    fireEvent.click(screen.getByTestId(dayTestId(minDate)));
    expect(onChange).toHaveBeenCalledExactlyOnceWith(minDate);
  });

  it('onChange respects maxDateTime', () => {
    const onChange = vi.fn();

    render(
      <Calendar
        value={targetDate}
        maxDateTime={maxDate}
        onChange={onChange}
        dayTestId={dayTestId}
      />,
    );
    fireEvent.click(screen.getByTestId(dayTestId(maxDate)));
    expect(onChange).toHaveBeenCalledExactlyOnceWith(maxDate);
  });

  it(
    'check navigation by keyboard between two months',
    withFakeTimers(async () => {
      const monthDropdownTestId = (monthIndex: number) => `month-picker-${monthIndex}`;

      render(
        <Calendar
          value={lastDayDate}
          dayTestId={dayTestId}
          monthDropdownTestId={monthDropdownTestId}
        />,
      );
      await userEvent.click(screen.getByTestId(dayTestId(lastDayDate)));
      await userEvent.keyboard('{ArrowRight}');

      expect(screen.getByTestId(monthDropdownTestId(9))).toBeInTheDocument();

      await userEvent.keyboard('{ArrowLeft}');

      expect(screen.getByTestId(monthDropdownTestId(8))).toBeInTheDocument();

      await userEvent.keyboard('{ArrowDown}');

      expect(screen.getByTestId(monthDropdownTestId(9))).toBeInTheDocument();

      await userEvent.keyboard('{ArrowUp}');

      expect(screen.getByTestId(monthDropdownTestId(8))).toBeInTheDocument();
    }),
  );

  it(
    'checks that previous focusable day still focusable after navigation out of Calendar using Tab',
    withFakeTimers(async () => {
      const day = new Date('2023-09-30T07:40:00.000Z');
      const dayBeforeTarget = new Date('2023-09-29T07:40:00.000Z');

      render(
        <div>
          <Calendar value={day} dayTestId={dayTestId} />
          <button type="button">Next button</button>
        </div>,
      );

      const getTargetDay = () => screen.getByTestId(dayTestId(day));
      const getDayBeforeTarget = () => screen.getByTestId(dayTestId(dayBeforeTarget));

      // the current calendar date is focusable
      expect(getTargetDay().tabIndex).toBe(0);
      // the neighboring day is not
      expect(getDayBeforeTarget().tabIndex).toBe(-1);

      // focus the current day with a click
      await userEvent.click(getTargetDay());
      // move to the previous day with the keyboard
      await userEvent.keyboard('{ArrowLeft}');

      // the current calendar date is no longer focusable
      expect(getTargetDay().tabIndex).toBe(-1);
      // the neighboring day must become keyboard-focusable
      expect(getDayBeforeTarget().tabIndex).toBe(0);

      // move focus out of the calendar with the keyboard
      await userEvent.tab();
      expect(document.activeElement).toBe(screen.getByText('Next button'));

      // the last selected calendar day can still be focused
      expect(getDayBeforeTarget().tabIndex).toBe(0);

      // go back with Shift + Tab
      await userEvent.tab({ shift: true });
      // the last selected day is focused again
      expect(document.activeElement).toStrictEqual(getDayBeforeTarget());
    }),
  );

  it(
    'checks that Enter or Space triggers click on day cell',
    withFakeTimers(async () => {
      const day = new Date('2023-09-30T07:40:00.000Z');

      const onChangeStub = vi.fn();

      render(<Calendar value={day} dayTestId={dayTestId} onChange={onChangeStub} />);

      const getTargetDay = () => screen.getByTestId(dayTestId(day));

      // the current calendar date is focusable
      expect(getTargetDay().tabIndex).toBe(0);

      // focus the current day with a click
      await userEvent.click(getTargetDay());

      expect(onChangeStub).toHaveBeenCalledExactlyOnceWith(day);
      // move to the previous day with the keyboard
      await userEvent.keyboard('{ArrowLeft}');
      await userEvent.keyboard('{ArrowLeft}');
      await userEvent.keyboard('{ArrowLeft}');

      // press Enter
      await userEvent.keyboard('{Enter}');
      expect(onChangeStub).toHaveBeenLastCalledWith(new Date('2023-09-27T07:40:00.000Z'));

      await userEvent.keyboard('{ArrowLeft}');

      // press Space
      await userEvent.keyboard(' ');
      expect(onChangeStub).toHaveBeenLastCalledWith(new Date('2023-09-26T07:40:00.000Z'));
    }),
  );

  it(
    'checks focusable days',
    withFakeTimers(async () => {
      render(<Calendar value={targetDate} dayTestId={dayTestId} />);

      // when the calendar opens, the focusable day matches the value
      expect(screen.getByTestId('20.09.2023').tabIndex).toBe(0);
      expect(screen.getByTestId('21.09.2023').tabIndex).toBe(-1);

      await userEvent.click(screen.getByTestId('20.09.2023'));
      // when moving to the next day with the keyboard, the next day becomes focusable
      await userEvent.keyboard('{ArrowRight}');

      expect(screen.getByTestId('20.09.2023').tabIndex).toBe(-1);
      expect(screen.getByTestId('21.09.2023').tabIndex).toBe(0);

      // when the month changes, the first day of the month becomes focusable
      await userEvent.click(screen.getByText(/Next month/));
      expect(screen.getByTestId('01.10.2023').tabIndex).toBe(0);
    }),
  );

  it('should display correct timezone time', () => {
    const onChange = vi.fn();
    render(
      <Calendar
        value={targetDate}
        onChange={onChange}
        minutesTestId="minutes"
        hoursTestId="hours"
        timezone="America/New_York"
        enableTime
      />,
    );

    const minuteSelect = screen.getByTestId<HTMLInputElement>('minutes');
    const hourSelect = screen.getByTestId<HTMLInputElement>('hours');

    fireEvent.click(hourSelect);
    expect(screen.queryByRole('option', { selected: true, name: '03' })).toBeInTheDocument();

    fireEvent.click(minuteSelect);
    expect(screen.queryByRole('option', { selected: true, name: '40' })).toBeInTheDocument();
  });

  it('checks disabled hours and minutes in the calendar time zone', () => {
    const onChange = vi.fn();
    render(
      <Calendar
        value={new Date('2024-12-31T16:30:00Z')}
        minDateTime={new Date('2024-12-31T15:00:00Z')}
        timezone="Asia/Tokyo"
        enableTime
        shouldDisableDate={(date) =>
          date.getDate() === 1 && (date.getHours() === 0 || date.getMinutes() === 31)
        }
        hoursTestId="hours"
        minutesTestId="minutes"
        onChange={onChange}
      />,
    );

    fireEvent.click(screen.getByTestId('hours'));
    expect(screen.getByRole('option', { name: '00' })).toHaveAttribute('aria-disabled', 'true');
    expect(screen.getByRole('option', { name: '01' })).toHaveAttribute('aria-disabled', 'false');

    fireEvent.click(screen.getByTestId('minutes'));
    expect(screen.getByRole('option', { name: '31' })).toHaveAttribute('aria-disabled', 'true');
    expect(screen.getByRole('option', { name: '32' })).toHaveAttribute('aria-disabled', 'false');

    fireEvent.click(screen.getByRole('option', { name: '32' }));
    expect(onChange).toHaveBeenCalledWith(new Date('2024-12-31T16:32:00Z'));
  });

  it('does not close time picker on scrollbar mouseDown', () => {
    render(<Calendar value={targetDate} hoursTestId="hours" enableTime />);

    fireEvent.click(screen.getByTestId('hours'));

    const option = screen.getByRole('option', { name: '10' });
    const scrollView = option.parentElement;
    const mouseDownEvent = new MouseEvent('mousedown', {
      bubbles: true,
      cancelable: true,
    });

    scrollView?.dispatchEvent(mouseDownEvent);

    expect(mouseDownEvent.defaultPrevented).toBe(true);
    expect(option).toBeInTheDocument();
  });

  describe('DEV errors', () => {
    beforeEach(() => setNodeEnv('development'));
    afterEach(() => setNodeEnv('test'));

    it('check calls Calendar', () => {
      const consoleErrorMock = vi.spyOn(console, 'error').mockImplementation(noop);

      const { rerender } = render(<Calendar value={lastDayDate} disablePickers={false} size="s" />);

      expect(consoleErrorMock).toHaveBeenCalledExactlyOnceWith(
        "%c[Spaces UI/Calendar] Month/year selects cannot be enabled when the calendar size is 's'",
        undefined,
      );

      rerender(<Calendar value={lastDayDate} enableTime size="s" />);

      expect(consoleErrorMock).toHaveBeenCalledTimes(2);
      expect(consoleErrorMock.mock.calls).toEqual([
        [
          "%c[Spaces UI/Calendar] Month/year selects cannot be enabled when the calendar size is 's'",
          undefined,
        ],
        [
          "%c[Spaces UI/Calendar] Time selection cannot be enabled when the calendar size is 's'",
          undefined,
        ],
      ]);
    });
  });
});
