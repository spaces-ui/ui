'use client';

import * as React from 'react';
import {
  Icon20CheckBoxIndetermanate,
  Icon20CheckBoxOff,
  Icon20CheckBoxOn,
  Icon24CheckBoxOff,
  Icon24CheckBoxOn,
} from '@spaces-ui/icons';
import { classNames } from '@spaces-ui/utils';
import { useAdaptivityConditionalRender } from '../../../hooks/useAdaptivityConditionalRender';
import { useExternRef } from '../../../hooks/useExternRef';
import { useMergeProps } from '../../../hooks/useMergeProps';
import { usePlatform } from '../../../hooks/usePlatform';
import { warnOnce } from '../../../lib/warnOnce';
import type { HasDataAttribute, HasRootRef } from '../../../types';
import { RootComponent } from '../../RootComponent/RootComponent';
import { VisuallyHidden } from '../../VisuallyHidden/VisuallyHidden';
import styles from './CheckboxInput.module.css';

type VendorIconType = typeof Icon20CheckBoxOn;

export type CheckboxInputIconType =
  | React.ComponentType<React.SVGProps<SVGSVGElement>>
  | VendorIconType;

function setIndeterminate(el: HTMLInputElement, indeterminate: boolean) {
  el.indeterminate = indeterminate;
}

export interface CheckboxInputProps
  extends Pick<
      React.ComponentProps<'input'>,
      | 'checked'
      | 'defaultChecked'
      | 'disabled'
      | 'readOnly'
      | 'required'
      | 'autoFocus'
      | 'onChange'
      | 'name'
      | 'value'
      | 'onFocus'
      | 'onBlur'
    >,
    Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange' | 'onFocus' | 'onBlur'>,
    HasRootRef<HTMLDivElement> {
  /**
   * @deprecated Since 7.9.0. Use `slotProps={ input: { getRootRef: ... } }` instead.
   */
  getRef?: React.Ref<HTMLInputElement> | undefined;
  /**
   * Props that can be passed into the component:
   * - `root`: props passed to the component root;
   * - `input`: props passed to the hidden `input`.
   */
  slotProps?:
    | {
        root?:
          | (Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> &
              HasRootRef<HTMLDivElement> &
              HasDataAttribute)
          | undefined;
        input?:
          | (React.ComponentProps<'input'> & HasRootRef<HTMLInputElement> & HasDataAttribute)
          | undefined;
      }
    | undefined;
  /**
   * Indeterminate checkbox state.
   */
  indeterminate?: boolean | undefined;
  /**
   * Default indeterminate checkbox state.
   */
  defaultIndeterminate?: boolean | undefined;
  /**
   * Icon for the checked state in compact mode.
   */
  IconOnCompact?: CheckboxInputIconType | undefined;
  /**
   * Icon for the checked state in regular mode.
   */
  IconOnRegular?: CheckboxInputIconType | undefined;
  /**
   * Icon for the unchecked state in compact mode.
   */
  IconOffCompact?: CheckboxInputIconType | undefined;
  /**
   * Icon for the unchecked state in regular mode.
   */
  IconOffRegular?: CheckboxInputIconType | undefined;
  /**
   * Icon for the indeterminate state.
   */
  IconIndeterminate?: CheckboxInputIconType | undefined;
}

const warn = warnOnce('Checkbox');

export function CheckboxInput({
  getRef,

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
  onChange: onChangeProp,
  onFocus,
  onBlur,

  // CheckboxInputProps
  indeterminate,
  defaultIndeterminate,
  IconOnCompact = Icon20CheckBoxOn,
  IconOnRegular = Icon24CheckBoxOn,
  IconOffCompact = Icon20CheckBoxOff,
  IconOffRegular = Icon24CheckBoxOff,
  IconIndeterminate = Icon20CheckBoxIndetermanate,

  slotProps,
  ...restProps
}: CheckboxInputProps) {
  const rootRest = useMergeProps(restProps, slotProps?.root);

  const {
    onChange,
    getRootRef: getInputRef,
    className: inputClassName,
    ...inputRest
  } = useMergeProps(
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
      onChange: onChangeProp,
      onFocus,
      onBlur,
    },
    slotProps?.input,
  );

  const inputRef = useExternRef<HTMLInputElement>(getInputRef);

  const platform = usePlatform();
  const { density: adaptiveDensity } = useAdaptivityConditionalRender();

  React.useEffect(() => {
    const indeterminateValue = indeterminate === undefined ? defaultIndeterminate : indeterminate;

    if (inputRef.current) {
      setIndeterminate(inputRef.current, Boolean(indeterminateValue));
    }
  }, [defaultIndeterminate, indeterminate, inputRef]);

  const handleChange = React.useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      if (
        defaultIndeterminate !== undefined &&
        indeterminate === undefined &&
        inputRest.checked === undefined &&
        inputRef.current
      ) {
        setIndeterminate(inputRef.current, false);
      }
      if (indeterminate !== undefined && inputRef.current) {
        setIndeterminate(inputRef.current, Boolean(indeterminate));
      }
      onChange && onChange(event);
    },
    [defaultIndeterminate, indeterminate, inputRest.checked, onChange, inputRef],
  );

  if (process.env.NODE_ENV === 'development') {
    /* istanbul ignore if: not covered by tests */
    if (getRef) {
      warn('The `getRef` prop is deprecated, use `slotProps={ input: { getRootRef: ... } }`');
    }

    if (defaultIndeterminate && inputRest.defaultChecked) {
      warn('defaultIndeterminate and defaultChecked cannot both be true', 'error');
    }

    if (indeterminate && inputRest.checked) {
      warn('indeterminate and checked cannot both be true', 'error');
    }

    if (inputRest.defaultChecked && inputRest.checked) {
      warn('defaultChecked and checked cannot both be true', 'error');
    }
  }

  return (
    <RootComponent baseClassName={styles.host} {...rootRest}>
      <VisuallyHidden
        Component="input"
        type="checkbox"
        onChange={handleChange}
        getRootRef={inputRef}
        className={classNames(inputClassName, styles.input)}
        {...inputRest}
      />
      {platform === 'web' ? (
        <IconOnCompact className={styles.iconOn} />
      ) : (
        <React.Fragment>
          {adaptiveDensity.compact && (
            <IconOnCompact
              className={classNames(styles.iconOn, adaptiveDensity.compact.className)}
            />
          )}
          {adaptiveDensity.regular && (
            <IconOnRegular
              className={classNames(styles.iconOn, adaptiveDensity.regular.className)}
            />
          )}
        </React.Fragment>
      )}
      {platform === 'web' ? (
        <IconOffCompact className={styles.iconOff} />
      ) : (
        <React.Fragment>
          {adaptiveDensity.compact && (
            <IconOffCompact
              className={classNames(styles.iconOff, adaptiveDensity.compact.className)}
            />
          )}
          {adaptiveDensity.regular && (
            <IconOffRegular
              className={classNames(styles.iconOff, adaptiveDensity.regular.className)}
            />
          )}
        </React.Fragment>
      )}
      {platform === 'web' ? (
        <IconIndeterminate width={20} height={20} className={styles.iconIndeterminate} />
      ) : (
        <React.Fragment>
          {adaptiveDensity.compact && (
            <IconIndeterminate
              className={classNames(styles.iconIndeterminate, adaptiveDensity.compact.className)}
              width={20}
              height={20}
            />
          )}
          {adaptiveDensity.regular && (
            <IconIndeterminate
              className={classNames(styles.iconIndeterminate, adaptiveDensity.regular.className)}
              width={24}
              height={24}
            />
          )}
        </React.Fragment>
      )}
    </RootComponent>
  );
}
