import * as React from 'react';
import { isEqual } from '@spaces-ui/utils';
import type { SimulateReactInputTargetState } from '../../lib/react';
import { defaultFilterFn, type FilterFn, type SortFn } from '../../lib/select';
import { useIsomorphicLayoutEffect } from '../../lib/useIsomorphicLayoutEffect';
import {
  transformValue,
  useChipsInput,
  type UseChipsInputProps,
} from '../ChipsInput/useChipsInput';
import {
  DEFAULT_INPUT_VALUE,
  DEFAULT_VALUE,
  getNewOptionDataDefault,
  getOptionLabelDefault,
  getOptionValueDefault,
} from '../ChipsInputBase/constants';
import type { ChipOption, ChipOptionLabel, ChipOptionValue } from '../ChipsInputBase/types';
import { DEFAULT_EMPTY_TEXT, DEFAULT_SELECTED_BEHAVIOR, isNotServicePreset } from './constants';
import type { OptionPreset } from './types';

export interface UseChipsSelectProps<O extends ChipOption = ChipOption>
  extends UseChipsInputProps<O> {
  /**
   * List of options in the dropdown.
   */
  options?: O[] | undefined;
  /**
   * Allows creating chips that are not in the list:
   * - `true` – added with the Enter key;
   * - `<text>` – besides adding with Enter, a menu item with this text appears.
   * Text of the menu item that creates chips on click; it also controls whether the item is shown
   * (it is shown once no options are left in the list).
   */
  creatable?: boolean | string | undefined;
  /**
   * Text shown when the list of options is empty.
   */
  emptyText?: string | undefined;
  /**
   * Show or hide already selected options.
   */
  selectedBehavior?: 'hide' | 'highlight' | undefined;
  /**
   * Function that filters the options in the list.
   */
  filterFn?: false | FilterFn<O> | undefined;
  /**
   * Function that sorts the options in the list.
   */
  sortFn?: false | SortFn<O> | undefined;
  /**
   * Called when the dropdown hides.
   */
  onClose?: VoidFunction | undefined;
  /**
   * Called when the dropdown opens.
   */
  onOpen?: VoidFunction | undefined;
}

export const useChipsSelect = <O extends ChipOption>({
  // common
  disabled,
  delimiter,

  // option
  value: valueProp,
  defaultValue,
  onChange,
  getOptionLabel = getOptionLabelDefault,
  getOptionValue = getOptionValueDefault,
  getNewOptionData = getNewOptionDataDefault,

  // input
  inputValue: inputValueProp,
  defaultInputValue = DEFAULT_INPUT_VALUE,
  onInputChange: onInputChangeProp,

  // dropdown
  creatable = false,
  emptyText = DEFAULT_EMPTY_TEXT,
  filterFn = defaultFilterFn,
  sortFn = false,
  selectedBehavior = DEFAULT_SELECTED_BEHAVIOR,
  options: optionsProp = DEFAULT_VALUE,
  onClose,
  onOpen,
}: UseChipsSelectProps<O>): {
  // options
  value: Array<
    O & {
      label: ChipOptionLabel;
      value: ChipOptionValue;
    }
  >;
  // input
  inputValue: string;
  onInputChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  // dropdown states
  options: Array<OptionPreset<O>>;
  opened: boolean;
  setOpened: (isOpened: boolean) => void;
  focusedOption: O | null;
  focusedOptionIndex: number | null;
  setFocusedOption: React.Dispatch<React.SetStateAction<O | null>>;
  setFocusedOptionIndex: React.Dispatch<React.SetStateAction<number | null>>;
  addOption: (newValue: string | O) => void;
  addOptionFromInput: (inputValue: string) => void;
  removeOption: (newValue: ChipOptionValue | O) => void;
  clearOptions: () => void;
  inputRef: React.RefObject<(HTMLInputElement & SimulateReactInputTargetState) | null>;
  clearInput: () => void;
} => {
  const { value, inputValue, onInputChange, ...restChipsInputProps } = useChipsInput({
    // option
    value: valueProp,
    defaultValue,
    onChange,
    getOptionValue,
    getOptionLabel,
    getNewOptionData,

    // input
    inputValue: inputValueProp,
    defaultInputValue,
    onInputChange: onInputChangeProp,

    // other
    disabled,
    delimiter,
  });

  // dropdown
  const [opened, setOpened] = React.useState(false);
  const [options, setOptions] = React.useState<Array<OptionPreset<O>>>(() =>
    opened
      ? transformOptions({
          value,
          getOptionValue,
          getOptionLabel,
          inputValue,
          emptyText,
          creatable,
          filterFn,
          sortFn,
          options: optionsProp,
          selectedBehavior,
        })
      : [],
  );
  const [focusedOptionIndex, setFocusedOptionIndex] = React.useState<number | null>(0);
  const [focusedOption, setFocusedOption] = React.useState<O | null>(null);

  const handleOpened = React.useCallback(
    (isOpened: boolean) => {
      isOpened ? onOpen?.() : onClose?.();
      setOpened(isOpened);
    },
    [onOpen, onClose],
  );

  const handleInputChange = React.useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      onInputChange(event, !!creatable);

      if (!opened) {
        handleOpened(true);
        setFocusedOptionIndex(0);
      }
    },
    [onInputChange, creatable, opened, handleOpened],
  );

  useIsomorphicLayoutEffect(
    function handleDropdownOpen() {
      if (!opened) {
        return;
      }

      setOptions((prevOptions) => {
        const nextOptions = transformOptions({
          value,
          getOptionValue,
          getOptionLabel,
          inputValue,
          emptyText,
          creatable,
          filterFn,
          sortFn,
          options: optionsProp,
          selectedBehavior,
        });

        if (isEqual(prevOptions, nextOptions)) {
          return prevOptions;
        }

        return nextOptions;
      });
    },
    [
      opened,
      value,
      getOptionLabel,
      getOptionValue,
      inputValue,
      optionsProp,
      creatable,
      selectedBehavior,
      filterFn,
      sortFn,
      emptyText,
    ],
  );

  return {
    ...restChipsInputProps,

    // options
    value,

    // input
    inputValue,
    onInputChange: handleInputChange,

    // dropdown states
    options,
    opened,
    setOpened: handleOpened,
    focusedOption,
    focusedOptionIndex,
    setFocusedOption,
    setFocusedOptionIndex,
  };
};

function transformOptions<O extends ChipOption>({
  value,
  getOptionValue = getOptionValueDefault,
  getOptionLabel = getOptionLabelDefault,
  inputValue = DEFAULT_INPUT_VALUE,
  emptyText = DEFAULT_EMPTY_TEXT,
  creatable = false,
  sortFn = false,
  filterFn = defaultFilterFn,
  options: optionsProp = DEFAULT_VALUE,
  selectedBehavior = DEFAULT_SELECTED_BEHAVIOR,
}: {
  value: O[];
} & Pick<
  UseChipsSelectProps<O>,
  | 'getOptionValue'
  | 'getOptionLabel'
  | 'inputValue'
  | 'emptyText'
  | 'creatable'
  | 'filterFn'
  | 'sortFn'
  | 'options'
  | 'selectedBehavior'
>) {
  const filteredOptionsProp = filterFn
    ? optionsProp.filter((option) => filterFn(inputValue, option, getOptionLabel))
    : optionsProp;

  if (filteredOptionsProp.length === 0) {
    if (inputValue !== DEFAULT_INPUT_VALUE && typeof creatable === 'string') {
      return [{ actionText: creatable }];
    }
    return [{ placeholder: emptyText }];
  }

  if (sortFn) {
    filteredOptionsProp.sort((optionA, optionB) => sortFn(optionA, optionB, inputValue));
  }

  const parsedOptions = transformValue(filteredOptionsProp, getOptionValue, getOptionLabel);

  if (selectedBehavior === 'hide') {
    const selected = value.map((item) => item.value);
    return parsedOptions.filter((item) =>
      isNotServicePreset(item) ? !selected.includes(item.value) : false,
    );
  }
  return parsedOptions;
}
