'use client';

import * as React from 'react';
import { clamp, overflow } from '../../helpers/math';
import { useBooleanState } from '../../hooks/useBooleanState';
import { useExternRef } from '../../hooks/useExternRef';
import { Keys } from '../../lib/accessibility';
import { isActiveElement } from '../../lib/dom';
import { ComboBox } from './ComboBox';
import { padStartTimeValue } from './helpers';
import styles from './CalendarTime.module.css';

export { padStartTimeValue } from './helpers';

function validateValueInput(event: React.ChangeEvent<HTMLInputElement>, maxValue: number) {
  if (event.target.value === '') {
    return event.target.value;
  }

  const inputValue = /\d\d?/.exec(event.target.value)?.[0] || '';
  if (event.target.value !== inputValue) {
    return inputValue;
  }

  const inputValueNumber = Number(inputValue);
  if (isNaN(inputValueNumber)) {
    return '';
  }

  const resultValueNumber = clamp(inputValueNumber, 0, maxValue);

  if (inputValueNumber === resultValueNumber) {
    return inputValue;
  }

  return resultValueNumber.toString();
}

function newValueOnInputKeyDown(event: React.KeyboardEvent<HTMLInputElement>, maxValue: number) {
  if (!(event.target instanceof HTMLInputElement)) {
    return '';
  }

  switch (event.key) {
    case Keys.ARROW_UP:
      return padStartTimeValue(overflow(Number(event.target.value) + 1, 0, maxValue));
    case Keys.ARROW_DOWN:
      return padStartTimeValue(overflow(Number(event.target.value) - 1, 0, maxValue));
  }

  return event.target.value;
}

/* eslint-disable jsdoc/require-jsdoc */
interface CalendarTimePickerProps {
  valueDate: Date;
  options: ReadonlyArray<{
    value: string;
    label: string;
  }>;
  onChange?: ((value: Date) => void) | undefined;
  setTime: (value: Date, time: number) => Date;
  inputRef: React.Ref<HTMLInputElement>;
  inputLabel?: string | undefined;
  inputTestId?: string | undefined;
  value: number;
  maxValue: number;
  onInputEnd?: () => void;
  onKeyDown?: (e: React.KeyboardEvent) => void;
  isDayDisabled?: ((day: Date, withTime?: boolean) => boolean) | undefined;
}
/* eslint-enable jsdoc/require-jsdoc */

export const CalendarTimePicker = ({
  valueDate,
  value,
  options,
  onChange,
  setTime,
  inputRef,
  inputLabel,
  inputTestId,
  maxValue,
  onInputEnd,
  onKeyDown: onKeyDownProp,
  isDayDisabled,
}: CalendarTimePickerProps) => {
  const ref = useExternRef(inputRef);

  const [isInputFocused, onFocus, setInputBlur] = useBooleanState(false);

  const [editableValue, setEditableValueState] = React.useState(padStartTimeValue(value));
  // the ref keeps the current editableValue synchronously (including uncommitted
  // intermediate values) so the onBlur handler works correctly even with
  // batched updates, when props have not been updated yet.
  const editableValueRef = React.useRef(editableValue);

  // Update the ref synchronously (at call time, not during render)
  // so onBlur always sees the latest value, even in batched scenarios
  // (for example, when onInputEnd moves focus and blur fires in the same tick).
  const setEditableValue = React.useCallback((next: React.SetStateAction<string>) => {
    const resolved = typeof next === 'function' ? next(editableValueRef.current) : next;
    editableValueRef.current = resolved;
    setEditableValueState(resolved);
  }, []);

  const valueAsString = padStartTimeValue(value);

  // Intermediate input: the user has not finished typing the value.
  // Do not validate against isDayDisabled and do not call onChange, to let
  // the user type the second character (for example, "2" as the start of "20"
  // with minDateTime=15:00). Otherwise a single digit is treated as 2 hours and
  // immediately reset to the minimum value.
  const updateValue = (newValue: string, options?: { intermediate?: boolean }) => {
    const { intermediate = false } = options ?? {};

    if (intermediate) {
      setEditableValue(newValue);
      return;
    }

    const newDate = setTime(valueDate, Number(newValue));
    if (isDayDisabled?.(newDate, true)) {
      // The final value is invalid: roll back to the last valid value
      setEditableValue(valueAsString);
      return;
    }
    setEditableValue(newValue);
    onChange?.(newDate);
  };

  // Input handling

  const onInput = (event: React.ChangeEvent<HTMLInputElement>) => {
    const validateValue = validateValueInput(event, maxValue);
    // A single digit is an intermediate value; the user will keep typing.
    // Empty and two-digit values are treated as final.
    updateValue(validateValue, { intermediate: validateValue.length === 1 });

    if (validateValue.length > 1 && event.target.selectionStart) {
      onInputEnd?.();
    }
  };

  // Change the number with the up/down arrow keys.

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    // React only to arrows. For other keys (including digits)
    // the value is handled in onInput, which also applies the
    // intermediate input logic. Calling updateValue here for digits would cause
    // premature validation of an uncommitted intermediate value
    // (for example, "2" before typing "0" → "20") and reset it to min.
    if (event.key !== Keys.ARROW_UP && event.key !== Keys.ARROW_DOWN) {
      return;
    }
    const validateValue = newValueOnInputKeyDown(event, maxValue);
    updateValue(validateValue);
  };

  // Caret handling when the time is already set

  const onSelectionChange = React.useCallback((event: Event) => {
    if (event.target instanceof HTMLInputElement) {
      if (event.target.value.length > 1 && isActiveElement(event.target)) {
        event.target.select();
      }
    }
  }, []);

  React.useEffect(() => {
    const el = ref.current;
    el?.addEventListener('selectionchange', onSelectionChange);

    return () => {
      el?.removeEventListener('selectionchange', onSelectionChange);
    };
  }, [onSelectionChange, ref]);

  // Handle leaving the input

  const onBlur = () => {
    setInputBlur();
    const currentEditable = editableValueRef.current;
    // A two-digit value is already committed (or rolled back to a valid one) during input
    // or list selection; do not call onChange again to avoid duplicates.
    if (currentEditable.length >= 2) {
      setEditableValue(padStartTimeValue(currentEditable));
      return;
    }
    // A single digit is an uncommitted intermediate value. Commit it
    // as final (padded to two digits and validated against isDayDisabled).
    const padded = padStartTimeValue(currentEditable);
    const newDate = setTime(valueDate, Number(padded));
    if (isDayDisabled?.(newDate, true)) {
      setEditableValue(valueAsString);
    } else if (padded !== valueAsString) {
      setEditableValue(padded);
      onChange?.(newDate);
    } else {
      setEditableValue(padded);
    }
  };

  // Handle the value when clicked in the drum

  const onClickOption = (newValue: string) => {
    updateValue(newValue);
  };

  const viewValue =
    isInputFocused || padStartTimeValue(editableValue) !== valueAsString
      ? editableValue
      : valueAsString;

  return (
    <div className={styles.picker}>
      <ComboBox
        value={viewValue}
        slotProps={{
          input: {
            'getRootRef': ref,
            'aria-label': inputLabel,
            'data-testid': inputTestId,
            'onKeyDown': onKeyDownProp,
          },
        }}
        labels={options}
        onChange={onInput}
        onKeyDown={onKeyDown}
        onClickOption={onClickOption}
        onFocus={onFocus}
        onBlur={onBlur}
      />
    </div>
  );
};
