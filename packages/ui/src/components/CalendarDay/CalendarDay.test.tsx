import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ENABLE_KEYBOARD_INPUT_EVENT_NAME } from '../../hooks/useKeyboardInputTracker';
import { userEvent, withFakeTimers } from '../../testing/utils';
import { CalendarDay, type CalendarDayProps } from './CalendarDay';
import styles from './CalendarDay.module.css';
import stylesFocusVisible from '../../styles/focusVisible.module.css';

const day = new Date('1970-01-01');
const onChange = vi.fn();

const CalendarDayTest = (testProps: Omit<CalendarDayProps, 'day' | 'onChange'>) => (
  <CalendarDay day={day} onChange={onChange} {...testProps} />
);

describe('CalendarDay', () => {
  it('calls callback with day on click', () => {
    render(<CalendarDayTest />);
    fireEvent.click(screen.getByText('1'));

    expect(onChange).toHaveBeenCalledExactlyOnceWith(day);
  });
  it('renders hidden div', () => {
    render(<CalendarDayTest hidden />);

    expect(document.querySelector(`.${styles.hidden}`)).toBeInTheDocument();
  });
  it('check hinted className', () => {
    render(<CalendarDayTest hinted testId="day" />);
    const calendarDay = screen.getByTestId('day').firstElementChild!.firstElementChild!;
    expect(calendarDay).toHaveClass(styles.hintedActive);
  });

  it('check children render', () => {
    render(
      <CalendarDayTest>
        <span>Children</span>
      </CalendarDayTest>,
    );
    expect(screen.getByText('Children')).toBeInTheDocument();
  });

  it('check renderDayContent render', () => {
    render(
      <CalendarDayTest
        renderDayContent={(day) => <span data-testid="day">{day.getDate()}</span>}
      />,
    );
    expect(screen.queryByTestId('day')).toBeTruthy();
    expect(screen.queryByText('1')).toBeTruthy();
  });

  it(
    'can be disabled but focusable with focus visible',
    withFakeTimers(async () => {
      // Focus must be visible in the calendar when moving across disabled days
      // Since days may be disabled arbitrarily,
      // skipping them during navigation looks like a bad idea, both for the logic that finds the nearest enabled day
      // and for the user, who could unexpectedly land several months ahead; so focus must be visible even on a disabled day during keyboard navigation.
      document.dispatchEvent(new CustomEvent(ENABLE_KEYBOARD_INPUT_EVENT_NAME));
      render(
        <CalendarDayTest disabled testId="day" tabIndex={0}>
          31
        </CalendarDayTest>,
      );

      expect(screen.getByTestId('day')).not.toHaveClass(stylesFocusVisible.focusVisibleFocused);

      await userEvent.tab();

      expect(screen.getByTestId('day')).toHaveClass(stylesFocusVisible.focusVisibleFocused);
    }),
  );
});
