import type * as React from 'react';
import type { HasAlign, HasDataAttribute, HasRootRef } from '../../types';
import type { FormFieldProps } from '../FormField/FormField';
import type { FormFieldClearButtonProps } from '../FormFieldClearButton/FormFieldClearButton';
import type { ChipProps } from './Chip/Chip';

export type NavigateTo = 'prev' | 'next' | 'last' | 'first';

export type ChipOptionValue = string | number;

export type ChipOptionLabel = React.ReactElement | string | number;

export type ChipOption = {
  /**
   * Option value.
   */
  value: ChipOptionValue;
  /**
   * Displayed option text.
   */
  label: ChipOptionLabel;
  /**
   * Disables interaction with the option.
   */
  disabled?: boolean | undefined;
  [index: string]: any;
};

export interface RenderChipProps extends ChipProps {
  /**
   * Displayed chip text.
   */
  label: ChipOptionLabel;
}

export type RenderChip<O extends ChipOption = ChipOption> = (
  props: RenderChipProps,
  option: O,
) => React.ReactNode;

export type GetOptionValue<O extends ChipOption = ChipOption> = (option: O) => ChipOptionValue;

export type GetOptionLabel<O extends ChipOption = ChipOption> = (option: O) => ChipOptionLabel;

export type GetNewOptionData<O extends ChipOption = ChipOption> = (
  value: ChipOptionValue,
  label: ChipOptionLabel,
) => O;

export type OnChange<O extends ChipOption = ChipOption> = (value: O[]) => void;

export type OnInputChange = (event: React.ChangeEvent<HTMLInputElement>) => void;

/**
 * @public
 */
export interface UseChipsInputBaseProps<O extends ChipOption = ChipOption> {
  /**
   * Disables interaction with the component.
   */
  disabled?: boolean | undefined;
  /**
   * Selected options.
   */
  value?: O[] | undefined;
  /**
   * Default selected options.
   */
  defaultValue?: O[] | undefined;
  /**
   * Selected options change handler.
   */
  onChange?: OnChange<O> | undefined;
  /**
   * Input value.
   */
  inputValue?: string | undefined;
  /**
   * Default input value.
   */
  defaultInputValue?: string | undefined;
  /**
   * Input value change handler.
   */
  onInputChange?: OnInputChange | undefined;
  /**
   * A character or string used as a delimiter to create options automatically from the text typed in the input.
   * Accepts:
   * - `string` - a plain string
   * - `RegExp` - a regular expression
   * - `string[]` - an array of strings to split the input by.
   *
   * Works in two scenarios:
   * 1. When a delimiter is typed, the text before it is turned into a new option.
   *    For example, with `delimiter=","` typing "option1," creates the option "option1".
   *
   * 2. When pasting from the clipboard, if the pasted text contains delimiters,
   *    it is split into several options automatically.
   *    For example, with `delimiter=","` pasting "option1,option2,option3" creates
   *    three separate options: "option1", "option2" and "option3".
   */
  delimiter?: string | RegExp | string[] | undefined;
}

/**
 * @private
 */
type UseChipsInputBaseOnlyNeededProps<O extends ChipOption = ChipOption> = Omit<
  UseChipsInputBaseProps<O>,
  'onChange' | 'defaultValue' | 'defaultInputValue'
>;

/**
 * @public
 */
export interface ChipsInputBaseProps<O extends ChipOption = ChipOption>
  extends UseChipsInputBaseOnlyNeededProps<O>,
    Pick<
      React.InputHTMLAttributes<HTMLInputElement>,
      'readOnly' | 'onFocus' | 'onBlur' | 'placeholder'
    >,
    Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange' | 'onFocus' | 'onBlur' | 'defaultValue'>,
    HasRootRef<HTMLDivElement>,
    HasAlign {
  /**
   * @deprecated Since 7.9.0. Use `slotProps={ input: { getRootRef: ... } }` instead.
   */
  getRef?: React.Ref<HTMLInputElement> | undefined;
  /**
   * Props that can be passed into the component:
   * - `root`: props passed to the component root;
   * - `input`: props passed to the input.
   */
  slotProps?:
    | {
        root?:
          | (React.HTMLAttributes<HTMLDivElement> & HasRootRef<HTMLDivElement> & HasDataAttribute)
          | undefined;
        input?:
          | (React.InputHTMLAttributes<HTMLInputElement> &
              HasRootRef<HTMLInputElement> &
              HasDataAttribute)
          | undefined;
      }
    | undefined;
  /**
   * Adds the value to the list on the `onBlur` event.
   */
  addOnBlur?: boolean | undefined;
  /**
   * Render prop function that returns your own component.
   *
   * @default [Chip](#/Chip) is used
   */
  renderChip?: RenderChip<O> | undefined;
  /**
   * Whether to show the clear button.
   */
  clearButtonShown?: boolean | undefined;
  /**
   * (e2e) testId of the clear button.
   */
  clearButtonTestId?: string | undefined;
  /**
   * Custom clear button.
   * Must accept the required `onClick` prop.
   */
  ClearButton?: React.ComponentType<FormFieldClearButtonProps> | undefined;
  /**
   * `aria-label` for the list of selected options.
   */
  chipsListLabel?: string | undefined;
}

/**
 * @private
 */
export interface ChipsInputBasePrivateProps<O extends ChipOption = ChipOption>
  extends ChipsInputBaseProps<O>,
    Pick<FormFieldProps, 'mode' | 'status' | 'before' | 'after' | 'maxHeight'> {
  /**
   * Handler for clearing all selected options.
   */
  onClear: () => void;
  /**
   * Handler for adding a new chip option.
   */
  onAddChipOption: (value: string) => void;
  /**
   * Handler for removing a chip option.
   */
  onRemoveChipOption: (value: O | ChipOptionValue) => void;
}
