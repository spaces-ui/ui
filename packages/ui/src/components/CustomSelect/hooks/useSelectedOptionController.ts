import type { ChangeEvent } from 'react';
import * as React from 'react';
import { useStateWithPrev } from '../../../hooks/useStateWithPrev';
import {
  type NativeSelectValue,
  NOT_SELECTED,
  remapFromNativeValueToSelectValue,
  remapFromSelectValueToNativeValue,
  type SelectValue,
} from '../../NativeSelect/helpers';
import type { SelectProps } from '../CustomSelect';

/* eslint-disable jsdoc/require-jsdoc */
type UseSelectedOptionControllerProps = Pick<SelectProps, 'value' | 'defaultValue'> & {
  isControlledOutside: boolean;
  allowClearButton: boolean;
  onChange?: ((e: ChangeEvent<HTMLSelectElement>, newValue: SelectValue) => void) | undefined;
};
/* eslint-enable jsdoc/require-jsdoc */

export function useSelectedOptionController({
  value,
  defaultValue,
  isControlledOutside,
  allowClearButton,
  onChange,
}: UseSelectedOptionControllerProps) {
  const [[nativeSelectValue, prevNativeSelectValue], setNativeSelectValue] =
    useStateWithPrev<NativeSelectValue>(() => {
      if (value !== undefined) {
        return remapFromSelectValueToNativeValue(value);
      }
      if (defaultValue !== undefined) {
        return remapFromSelectValueToNativeValue(defaultValue);
      }
      return NOT_SELECTED.NATIVE;
    });
  const nativeSelectValueRef = React.useRef<NativeSelectValue>(nativeSelectValue);

  const [selectedOptionValue, setSelectedOptionValue] = React.useState<SelectValue>(() =>
    remapFromNativeValueToSelectValue(nativeSelectValue),
  );

  const _setNativeSelectValue = React.useCallback(
    (newValue: NativeSelectValue) => {
      setNativeSelectValue(newValue);
      nativeSelectValueRef.current = newValue;
    },
    [setNativeSelectValue],
  );

  React.useEffect(
    function syncNativeSelectValueWithPropValue() {
      if (value !== undefined) {
        _setNativeSelectValue(remapFromSelectValueToNativeValue(value));
      }
    },
    [value, _setNativeSelectValue],
  );

  React.useEffect(
    function syncNativeSelectValueWithSelectedOptionValue() {
      const remappedSelectedValue = remapFromSelectValueToNativeValue(selectedOptionValue);
      if (nativeSelectValueRef.current !== remappedSelectedValue) {
        setNativeSelectValue(remappedSelectedValue);
      }
    },
    [selectedOptionValue, setNativeSelectValue],
  );

  const onNativeSelectChange: React.ChangeEventHandler<HTMLSelectElement> = (e) => {
    // for cases where the option value is a string and value/defaultValue is a number
    // and vice versa, convert nativeSelectValue from the state to a string,
    // since nativeSelect always returns a string in onChange, while the user
    // may use numbers for options
    //
    // native select always returns a string as value in onChange
    // When the select is controlled, the user may store a string (for example '3') in their state in onChange, although
    // the option value may be a number (3);
    // then the string value ('3') from the user state
    // is passed to CustomSelect, and after nativeSelectValue (3) and props.value ('3') sync and a click on the already selected option (3),
    // when nativeSelectValue updates to the option value (the number 3),
    // comparing nativeSelectValue (3) and prevNativeSelectValue ('3') may fail just because of their different types.
    const convertedNativeSelectValue =
      typeof nativeSelectValue === 'number' &&
      (typeof value === 'string' || typeof prevNativeSelectValue === 'string')
        ? String(nativeSelectValue)
        : nativeSelectValue;

    const isCalledWithSameControlledOptionValue =
      isControlledOutside &&
      value === remapFromNativeValueToSelectValue(convertedNativeSelectValue);

    const isNativeValueChanged =
      convertedNativeSelectValue !== prevNativeSelectValue && prevNativeSelectValue !== undefined;

    const isTriggeredByClearButton =
      allowClearButton &&
      // Check that the new value is NOT_SELECTED.NATIVE
      nativeSelectValue === NOT_SELECTED.NATIVE &&
      // Check that the previous value is not undefined (the first render case, when there was no previous value)
      prevNativeSelectValue !== undefined &&
      // Check that the previous value is not NOT_SELECTED.NATIVE (if the value had already been reset)
      prevNativeSelectValue !== NOT_SELECTED.NATIVE;

    const shouldCallOnChange =
      !isCalledWithSameControlledOptionValue && (isNativeValueChanged || isTriggeredByClearButton);

    if (!shouldCallOnChange) {
      return;
    }

    const remappedNativeValue = remapFromNativeValueToSelectValue(e.currentTarget.value);

    if (e.target.value === NOT_SELECTED.NATIVE) {
      e.target.value = '';
    }
    if (e.currentTarget.value === NOT_SELECTED.NATIVE) {
      e.currentTarget.value = '';
    }

    onChange?.(e, remappedNativeValue);
  };

  return {
    selectedOptionValue,
    setSelectedOptionValue,
    nativeSelectValue,
    setNativeSelectValue: _setNativeSelectValue,
    onNativeSelectChange,
  };
}
