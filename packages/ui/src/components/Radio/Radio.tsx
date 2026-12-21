'use client';

import type * as React from 'react';
import { classNames } from '@spaces-ui/utils';
import { useMergeProps } from '../../hooks/useMergeProps';
import { warnOnce } from '../../lib/warnOnce';
import { withLabelClickWrapper } from '../../lib/withLabelClickWrapper';
import type { HasDataAttribute, HasRootRef } from '../../types';
import { SelectionControl } from '../SelectionControl/SelectionControl';
import { SelectionControlLabel } from '../SelectionControl/SelectionControlLabel/SelectionControlLabel';
import type { TappableOmitProps } from '../Tappable/Tappable';
import { RadioInput } from './RadioInput/RadioInput';
import stylesRadioGroupGlobal from '../RadioGroup/RadioGroup.global.module.css';

const warn = warnOnce('Radio');

export interface RadioProps
  extends Pick<
      React.InputHTMLAttributes<HTMLInputElement>,
      | 'checked'
      | 'defaultChecked'
      | 'disabled'
      | 'readOnly'
      | 'required'
      | 'autoFocus'
      | 'name'
      | 'value'
      | 'form'
      | 'onChange'
      | 'onFocus'
      | 'onBlur'
    >,
    Omit<React.LabelHTMLAttributes<HTMLLabelElement>, 'onChange' | 'onFocus' | 'onBlur'>,
    HasRootRef<HTMLLabelElement>,
    Pick<
      TappableOmitProps,
      'hoverMode' | 'activeMode' | 'hasHover' | 'hasActive' | 'focusVisibleMode'
    > {
  /**
   * Props that can be passed into the component:
   * - `root`: props passed to the component root;
   * - `input`: props passed to the hidden `input`.
   */
  slotProps?:
    | {
        root?:
          | (Omit<React.LabelHTMLAttributes<HTMLLabelElement>, 'children'> &
              HasRootRef<HTMLLabelElement> &
              HasDataAttribute)
          | undefined;
        input?:
          | (React.ComponentProps<'input'> & HasRootRef<HTMLInputElement> & HasDataAttribute)
          | undefined;
      }
    | undefined;
  /**
   * @deprecated Since 7.9.0. Use `slotProps={ input: { getRootRef: ... } }` instead.
   */
  getRef?: React.Ref<HTMLInputElement> | undefined;
  /**
   * Extra description below the main text.
   */
  description?: React.ReactNode | undefined;
  /**
   * Element after the main text.
   */
  titleAfter?: React.ReactNode | undefined;
  /**
   * @deprecated Since 7.9.0. Use `slotProps={ root: {...} }` instead.
   *
   * Lets you pass data-* attributes to the label element.
   **/
  labelProps?: HasDataAttribute | undefined;
}

/**
 * @see https://spaces-ui.github.io/ui/components/radio
 */
export const Radio = ({
  // RadioProps
  children,
  description,
  titleAfter,
  labelProps,
  getRef,
  className,

  // Tappable props
  hoverMode,
  activeMode,
  hasHover,
  hasActive,
  focusVisibleMode,

  // Input props
  checked,
  defaultChecked,
  disabled,
  readOnly,
  required,
  autoFocus,
  id,
  name,
  value,
  form,
  onChange,
  onFocus,
  onBlur,

  slotProps,
  ...restProps
}: RadioProps): React.ReactNode => {
  /* istanbul ignore if: not covered by tests */
  if (process.env.NODE_ENV === 'development') {
    if (labelProps) {
      warn('The `labelProps` prop is deprecated, use `slotProps={ root: {...} }`');
    }
    if (getRef) {
      warn('The `getRef` prop is deprecated, use `slotProps={ input: { getRootRef: ... } }`');
    }
  }

  const { onClick: onRootClick, ...rootRest } = useMergeProps(
    {
      className: classNames(stylesRadioGroupGlobal.radioHost, className),
      ...labelProps,
      ...restProps,
    },
    slotProps?.root ?? undefined,
  );

  const inputRest = useMergeProps(
    {
      getRootRef: getRef,
      checked,
      defaultChecked,
      disabled,
      readOnly,
      required,
      autoFocus,
      id,
      name,
      value,
      form,
      onChange,
      onFocus,
      onBlur,
    },
    slotProps?.input ?? undefined,
  );

  return (
    <SelectionControl
      hoverMode={hoverMode}
      activeMode={activeMode}
      hasHover={hasHover}
      hasActive={hasActive}
      focusVisibleMode={focusVisibleMode}
      disabled={inputRest.disabled}
      onClick={withLabelClickWrapper(onRootClick)}
      {...rootRest}
    >
      <RadioInput slotProps={{ input: inputRest }} />
      <SelectionControlLabel titleAfter={titleAfter} description={description}>
        {children}
      </SelectionControlLabel>
    </SelectionControl>
  );
};

Radio.Input = RadioInput;
