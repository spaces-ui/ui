'use client';

import * as React from 'react';
import { classNames } from '@spaces-ui/utils';
import { useAdaptivity } from '../../hooks/useAdaptivity';
import { useExternRef } from '../../hooks/useExternRef';
import { useMergeProps } from '../../hooks/useMergeProps';
import { usePlatform } from '../../hooks/usePlatform';
import { useResizeObserver } from '../../hooks/useResizeObserver';
import { callMultiple } from '../../lib/callMultiple';
import { useDOM } from '../../lib/dom';
import { warnOnce } from '../../lib/warnOnce';
import type { HasAlign, HasDataAttribute, HasRootRef } from '../../types';
import { FormField, type FormFieldProps } from '../FormField/FormField';
import { UnstyledTextField } from '../UnstyledTextField/UnstyledTextField';
import { useResizeTextarea } from './useResizeTextarea';
import styles from './Textarea.module.css';

const warn = warnOnce('Textarea');

const densityClassNames = {
  none: styles.densityNone,
  compact: styles.densityCompact,
};

export interface TextareaProps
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
    Omit<React.HTMLAttributes<HTMLElement>, 'onChange' | 'onFocus' | 'onBlur'>,
    HasRootRef<HTMLElement>,
    HasAlign,
    FormFieldProps {
  /**
   * @deprecated Since 7.9.0. Use `slotProps={ textArea: { getRootRef: ... } }` instead.
   */
  getRef?: React.Ref<HTMLTextAreaElement> | undefined;
  /**
   * Props that can be passed into the component:
   * - `root`: props passed to the component root;
   * - `textArea`: props passed to the input;
   * - `scrollContainer`: props passed to the scroll container.
   */
  slotProps?:
    | {
        root?:
          | (React.HTMLAttributes<HTMLElement> & HasRootRef<HTMLElement> & HasDataAttribute)
          | undefined;
        textArea?: React.TextareaHTMLAttributes<HTMLTextAreaElement> &
          HasRootRef<HTMLTextAreaElement> &
          HasDataAttribute;
        scrollContainer?:
          | (React.AllHTMLAttributes<HTMLDivElement> & HasRootRef<HTMLDivElement>)
          | undefined;
      }
    | undefined;
  /**
   * Controls automatic height adjustment of the component.
   */
  grow?: boolean | undefined;
  /**
   * Handler called when the component is resized.
   */
  onResize?: ((el: HTMLTextAreaElement) => void) | undefined;
  /**
   * Default value.
   */
  defaultValue?: string | undefined;
}

/**
 * @see https://spaces-ui.github.io/ui/components/textarea
 */
export const Textarea = ({
  // FormFieldProps
  status,
  mode,
  after,
  before,
  afterAlign,
  beforeAlign,
  maxHeight,

  // TextareaProps
  grow = true,
  onResize,
  align,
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
  rows = 2,
  form,
  onChange: onChangeProp,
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
}: TextareaProps): React.ReactNode => {
  /* istanbul ignore if: not covered by tests */
  if (process.env.NODE_ENV === 'development' && getRef) {
    warn('The `getRef` prop is deprecated, use `slotProps={ textArea: { getRootRef: ... } }`');
  }

  const { density = 'none' } = useAdaptivity();
  const platform = usePlatform();
  const { window } = useDOM();

  const { className, ...rootProps } = useMergeProps(restProps, slotProps?.root);

  const {
    onChange,
    getRootRef: getTextAreaRef,
    value,
    ...textAreaRest
  } = useMergeProps(
    {
      className: styles.el,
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
      onChange: onChangeProp,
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

  const scrollContainerRef = React.useRef<HTMLDivElement>(null);
  const [refResizeTextarea, resize, resizeAfterInput] = useResizeTextarea(
    onResize,
    grow,
    scrollContainerRef,
  );
  const elementRef = useExternRef(getTextAreaRef, refResizeTextarea);
  const scrollContainerSlotProps = useMergeProps(
    { getRootRef: scrollContainerRef },
    slotProps?.scrollContainer,
  );

  React.useEffect(resize, [resize, density, platform, value]);
  useResizeObserver(window, resize);

  return (
    <FormField
      className={classNames(
        styles.host,
        density !== 'regular' && densityClassNames[density],
        align === 'right' && styles.alignRight,
        align === 'center' && styles.alignCenter,
        className,
      )}
      disabled={textAreaRest.disabled}
      status={status}
      mode={mode}
      after={after}
      before={before}
      afterAlign={afterAlign}
      beforeAlign={beforeAlign}
      maxHeight={maxHeight}
      {...rootProps}
      slotProps={{ scrollContainer: scrollContainerSlotProps }}
    >
      <UnstyledTextField
        value={value}
        as="textarea"
        rows={rows}
        getRootRef={elementRef}
        onChange={callMultiple(onChange, resizeAfterInput)}
        {...textAreaRest}
      />
    </FormField>
  );
};
