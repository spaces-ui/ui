'use client';

import { useRef } from 'react';
import type * as React from 'react';
import { classNames } from '@spaces-ui/utils';
import { Keys, pressedKey } from '../../lib/accessibility';
import { setHours, setMinutes } from '../../lib/date';
import { AdaptivityProvider } from '../AdaptivityProvider/AdaptivityProvider';
import { Button, type ButtonProps } from '../Button/Button';
import { CalendarTimePicker } from './CalendarTimePicker';
import { padStartTimeValue } from './helpers';
import styles from './CalendarTime.module.css';

const MAX_HOURS = 23;
const MAX_MINUTES = 59;

function generateLabels(
  min: number,
  max: number,
): Array<{
  value: string;
  label: string;
}> {
  const array = new Array(Math.ceil(max - min + 1));

  for (let i = min; i <= max; i += 1) {
    const value = padStartTimeValue(i);

    array[i - min] = { value, label: value };
  }

  return array;
}

const hours = generateLabels(0, MAX_HOURS);

const minutes = generateLabels(0, MAX_MINUTES);

export type CalendarTimeTestsProps = {
  /**
   * Sets the `data-testid` attribute of the hour dropdown in the calendar.
   */
  hoursTestId?: string | undefined;
  /**
   * Sets the `data-testid` attribute of the minute dropdown in the calendar.
   */
  minutesTestId?: string | undefined;
  /**
   * Sets the `data-testid` attribute of the "Done" button in the calendar.
   */
  doneButtonTestId?: string | undefined;
};

export type CalendarDoneButtonProps = {
  /**
   * Custom rendering of the `"Done"` button.
   */
  DoneButton?: React.ComponentType<ButtonProps> | undefined;
  /**
   * Text shown in the `"Done"` button.
   */
  doneButtonText?: string | undefined;
  /**
   * Controls whether the `"Done"` button is shown.
   */
  doneButtonShow?: boolean | undefined;
  /**
   * Disables the "Done" button.
   */
  doneButtonDisabled?: boolean | undefined;
  /**
   * `"Done"` button click handler.
   */
  onDoneButtonClick?: (() => void) | undefined;
};

export interface CalendarTimeProps extends CalendarTimeTestsProps, CalendarDoneButtonProps {
  /**
   * Displayed date.
   */
  value: Date;
  /**
   * Text of the hour dropdown. Makes it accessible to assistive technologies.
   */
  changeHoursLabel?: string | undefined;
  /**
   * Text of the minute dropdown. Makes it accessible to assistive technologies.
   */
  changeMinutesLabel?: string | undefined;
  /**
   * Time change handler.
   */
  onChange?: ((value: Date) => void) | undefined;
  /**
   * Function that sets the hour (for a time-zone-aware calendar).
   */
  setHours?: ((date: Date, hours: number) => Date) | undefined;
  /**
   * Function that sets the minutes (for a time-zone-aware calendar).
   */
  setMinutes?: ((date: Date, minutes: number) => Date) | undefined;
  /**
   * Function that checks whether a date and time are disabled.
   */
  isDayDisabled?: ((day: Date, withTime?: boolean) => boolean) | undefined;
}

export const CalendarTime = ({
  value,
  onChange,
  onDoneButtonClick,
  changeHoursLabel,
  changeMinutesLabel,
  setHours: setHoursFn = setHours,
  setMinutes: setMinutesFn = setMinutes,
  doneButtonText = 'Done',
  doneButtonDisabled = false,
  doneButtonShow = true,
  minutesTestId,
  hoursTestId,
  doneButtonTestId,
  DoneButton,
  isDayDisabled,
}: CalendarTimeProps): React.ReactNode => {
  const hoursInputRef = useRef<HTMLInputElement | null>(null);
  const minutesInputRef = useRef<HTMLInputElement | null>(null);
  const doneButtonRef = useRef<HTMLButtonElement | null>(null);

  const localHours = isDayDisabled
    ? hours.map((hour) => {
        return { ...hour, disabled: isDayDisabled(setHoursFn(value, Number(hour.value)), true) };
      })
    : hours;

  const localMinutes = isDayDisabled
    ? minutes.map((minute) => {
        return {
          ...minute,
          disabled: isDayDisabled(setMinutesFn(value, Number(minute.value)), true),
        };
      })
    : minutes;

  const onPickerKeyDown = (e: React.KeyboardEvent) => {
    const key = pressedKey(e);
    /* We want to move quickly with Enter between
     * the hour and minute selects, the same way as with Tab */
    if (key !== Keys.ENTER) {
      return;
    }

    const steps = [hoursInputRef, minutesInputRef, doneButtonRef].filter((ref) =>
      Boolean(ref.current),
    );
    const currentStepIndex = steps.findIndex((step) => step.current === e.target);
    const nextStepIndex = currentStepIndex + 1;
    if (nextStepIndex >= steps.length) {
      return;
    }
    const nextStep = steps[nextStepIndex];

    if (nextStep.current) {
      e.preventDefault();
      nextStep.current?.focus();
    }
  };

  const onHoursInputEnd = () => {
    minutesInputRef.current?.focus();
  };

  const renderDoneButton = () => {
    const ButtonComponent = DoneButton ?? Button;
    return (
      <ButtonComponent
        mode="secondary"
        onClick={onDoneButtonClick}
        size="l"
        getRootRef={doneButtonRef}
        onKeyDown={onPickerKeyDown}
        disabled={doneButtonDisabled}
        data-testid={doneButtonTestId}
      >
        {doneButtonText}
      </ButtonComponent>
    );
  };

  return (
    <div className={classNames(styles.host, !doneButtonShow && styles.host__withoutDone)}>
      <AdaptivityProvider density="compact">
        <div className={styles.picker}>
          <CalendarTimePicker
            valueDate={value}
            value={value.getHours()}
            onChange={onChange}
            options={localHours}
            setTime={setHoursFn}
            onKeyDown={onPickerKeyDown}
            inputRef={hoursInputRef}
            inputLabel={changeHoursLabel}
            inputTestId={hoursTestId}
            maxValue={MAX_HOURS}
            onInputEnd={onHoursInputEnd}
            isDayDisabled={isDayDisabled}
          />
        </div>
        <div className={styles.divider}>:</div>
        <div className={styles.picker}>
          <CalendarTimePicker
            valueDate={value}
            value={value.getMinutes()}
            onChange={onChange}
            options={localMinutes}
            setTime={setMinutesFn}
            onKeyDown={onPickerKeyDown}
            inputRef={minutesInputRef}
            inputLabel={changeMinutesLabel}
            inputTestId={minutesTestId}
            maxValue={MAX_MINUTES}
            isDayDisabled={isDayDisabled}
          />
        </div>
      </AdaptivityProvider>
      {doneButtonShow && (
        <div className={styles.button}>
          <AdaptivityProvider density="compact">{renderDoneButton()}</AdaptivityProvider>
        </div>
      )}
    </div>
  );
};
