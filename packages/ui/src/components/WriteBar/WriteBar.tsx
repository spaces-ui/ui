'use client';

import type * as React from 'react';
import { hasReactNode } from '@spaces-ui/utils';
import { useMergeProps } from '../../hooks/useMergeProps';
import { warnOnce } from '../../lib/warnOnce';
import type { HasDataAttribute, HasRootRef } from '../../types';
import { WriteBarBeforeOrAfter } from './WriteBarBeforeOrAfter/WriteBarBeforeOrAfter';
import { WriteBarFormField } from './WriteBarFormField/WriteBarFormField';
import { WriteBarFormFieldInlineAfter } from './WriteBarFormField/WriteBarFormFieldInlineAfter/WriteBarFormFieldInlineAfter';
import { WriteBarRoot } from './WriteBarRoot/WriteBarRoot';
import { WriteBarTextarea } from './WriteBarTextarea/WriteBarTextarea';

const warn = warnOnce('WriteBar');

export interface WriteBarProps
  extends Pick<
      React.TextareaHTMLAttributes<HTMLTextAreaElement>,
      | 'autoComplete'
      | 'autoCapitalize'
      | 'autoCorrect'
      | 'cols'
      | 'dirName'
      | 'disabled'
      | 'maxLength'
      | 'minLength'
      | 'name'
      | 'placeholder'
      | 'readOnly'
      | 'required'
      | 'rows'
      | 'value'
      | 'wrap'
      | 'form'
      | 'onChange'
      | 'onFocus'
      | 'onBlur'
    >,
    Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange' | 'onFocus' | 'onBlur'>,
    HasRootRef<HTMLDivElement> {
  /**
   * @deprecated Since 7.9.0. Use `slotProps={ textArea: { getRootRef: ... } }` instead.
   */
  getRef?: React.Ref<HTMLTextAreaElement> | undefined;
  /**
   * Props that can be passed into the component:
   * - `root`: props passed to the component root;
   * - `textArea`: props passed to the input.
   */
  slotProps?:
    | {
        root?:
          | (Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> &
              HasRootRef<HTMLDivElement> &
              HasDataAttribute)
          | undefined;
        textArea?:
          | (React.TextareaHTMLAttributes<HTMLTextAreaElement> &
              HasRootRef<HTMLTextAreaElement> &
              HasDataAttribute)
          | undefined;
      }
    | undefined;
  /**
   * Content shown to the left of the input.
   */
  before?: React.ReactNode | undefined;
  /**
   * Content shown over the input (relevant for iOS).
   */
  inlineAfter?: React.ReactNode | undefined;
  /**
   * Content shown to the right of the input.
   */
  after?: React.ReactNode | undefined;
  /**
   * Called when the input height changes.
   */
  onHeightChange?: VoidFunction | undefined;
  /**
   * Adds a shadow around the input.
   */
  shadow?: boolean | undefined;
  /**
   * @deprecated An unused prop.
   */
  children?: never | undefined;
}

/**
 * @see https://spaces-ui.github.io/ui/components/write-bar
 */
export const WriteBar = ({
  // WriteBarProps
  before,
  inlineAfter,
  after,
  onHeightChange,
  shadow = false,
  getRef,

  // textarea props
  autoComplete,
  autoCapitalize,
  autoCorrect,
  cols,
  dirName,
  disabled,
  maxLength,
  minLength,
  name,
  placeholder,
  readOnly,
  required,
  value: valueProp,
  wrap,
  rows,
  form,
  onChange,
  onFocus,
  onBlur,
  id,
  inputMode,
  defaultValue,
  autoFocus,
  tabIndex,
  spellCheck,

  slotProps,
  ...restProps
}: WriteBarProps): React.ReactNode => {
  /* istanbul ignore if: not covered by tests */
  if (process.env.NODE_ENV === 'development' && getRef) {
    warn('The `getRef` prop is deprecated, use `slotProps={ textArea: { getRootRef: ... } }`');
  }

  const rootProps = useMergeProps(restProps, slotProps?.root);

  const textAreaRest = useMergeProps(
    {
      getRootRef: getRef,
      autoComplete,
      autoCapitalize,
      autoCorrect,
      cols,
      dirName,
      disabled,
      maxLength,
      minLength,
      name,
      placeholder,
      readOnly,
      required,
      value: valueProp,
      wrap,
      rows,
      form,
      onChange,
      onFocus,
      onBlur,
      id,
      inputMode,
      defaultValue,
      autoFocus,
      tabIndex,
      spellCheck,
    },
    slotProps?.textArea,
  );

  return (
    <WriteBarRoot shadow={shadow} {...rootProps}>
      {hasReactNode(before) && <WriteBarBeforeOrAfter>{before}</WriteBarBeforeOrAfter>}
      <WriteBarFormField>
        <WriteBarTextarea onHeightChange={onHeightChange} {...textAreaRest} />
        {hasReactNode(inlineAfter) && (
          <WriteBarFormFieldInlineAfter>{inlineAfter}</WriteBarFormFieldInlineAfter>
        )}
      </WriteBarFormField>
      {hasReactNode(after) && <WriteBarBeforeOrAfter>{after}</WriteBarBeforeOrAfter>}
    </WriteBarRoot>
  );
};

WriteBar.FormField = WriteBarFormField;
WriteBar.Textarea = WriteBarTextarea;
WriteBar.Root = WriteBarRoot;
WriteBar.Before = WriteBarBeforeOrAfter;
WriteBar.After = WriteBarBeforeOrAfter;
