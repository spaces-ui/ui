'use client';

import type { ChangeEvent, ChangeEventHandler } from 'react';
import * as React from 'react';
import { classNames } from '@spaces-ui/utils';
import { useAdaptivity } from '../../hooks/useAdaptivity';
import { useExternRef } from '../../hooks/useExternRef';
import { useMergeProps } from '../../hooks/useMergeProps';
import { callMultiple } from '../../lib/callMultiple';
import { getFormFieldModeFromSelectType } from '../../lib/select';
import { useIsomorphicLayoutEffect } from '../../lib/useIsomorphicLayoutEffect';
import { warnOnce } from '../../lib/warnOnce';
import type { HasAlign, HasDataAttribute, HasRootRef } from '../../types';
import { DropdownIcon } from '../DropdownIcon/DropdownIcon';
import { FormField, type FormFieldProps } from '../FormField/FormField';
import { RootComponent } from '../RootComponent/RootComponent';
import type { SelectType } from '../Select/Select';
import { SelectTypography } from '../SelectTypography/SelectTypography';
import {
  NOT_SELECTED,
  remapFromNativeValueToSelectValue,
  remapFromSelectValueToNativeValue,
  type SelectValue,
} from './helpers';
import calendarHeaderStylesGlobal from '../CalendarHeader/CalendarHeader.global.module.css';
import stylesFormItemGlobal from '../FormItem/FormItem.global.module.css';
import styles from '../Select/Select.module.css';

const warn = warnOnce('NativeSelect');

const densityClassNames = {
  none: styles.densityNone,
  compact: styles.densityCompact,
};

export type { NativeSelectValue, SelectValue } from './helpers';
export {
  NOT_SELECTED,
  remapFromNativeValueToSelectValue,
  remapFromSelectValueToNativeValue,
} from './helpers';

export type NativeHTMLSelectProps = Omit<
  React.SelectHTMLAttributes<HTMLSelectElement>,
  'multiple' | 'value' | 'defaultValue' | 'onChange'
>;

export interface NativeSelectProps
  extends Pick<
      React.SelectHTMLAttributes<HTMLSelectElement>,
      'disabled' | 'required' | 'autoFocus' | 'name' | 'form' | 'onFocus' | 'onBlur' | 'onClick'
    >,
    Omit<
      React.HTMLAttributes<HTMLDivElement>,
      'defaultValue' | 'onChange' | 'onFocus' | 'onBlur' | 'onClick'
    >,
    HasRootRef<HTMLDivElement>,
    HasAlign,
    Pick<FormFieldProps, 'before' | 'status'> {
  /**
   * Props that can be passed into the component:
   * - `root`: props passed to the component root;
   * - `select`: props passed to the native `select`.
   */
  slotProps?:
    | {
        root?:
          | (Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> &
              HasDataAttribute &
              HasRootRef<HTMLDivElement>)
          | undefined;
        select?:
          | (NativeHTMLSelectProps & HasRootRef<HTMLSelectElement> & HasDataAttribute)
          | undefined;
      }
    | undefined;
  /**
   * @deprecated Since 7.9.0. Use `slotProps={ select: { getRootRef: ... } }` instead.
   */
  getRef?: React.Ref<HTMLSelectElement> | undefined;
  /**
   * Selected value.
   *
   * > ⚠️  Important: when `undefined` is passed, the component is treated as `Uncontrolled`.
   * >
   * > Do not use `undefined` to show the unselected state. Use `null` instead.
   */
  value?: SelectValue | undefined;
  /**
   * See `value`.
   */
  defaultValue?: SelectValue | undefined;
  /**
   * Handler called when the selected value changes.
   * The new value is passed as the second argument.
   *
   * > ⚠️ Prefer using the second argument when working with the component.
   */
  onChange?: ((e: ChangeEvent<HTMLSelectElement>, newValue: SelectValue) => void) | undefined;
  /**
   * Placeholder text shown when nothing is selected.
   */
  placeholder?: string | undefined;
  /**
   * Enables multiline mode.
   */
  multiline?: boolean | undefined;
  /**
   * Select type that affects its look.
   */
  selectType?: SelectType | undefined;
  /**
   * Dropdown icon.
   */
  icon?: React.ReactNode | undefined;
}

/**
 * @see https://spaces-ui.github.io/ui/components/native-select
 */
export const NativeSelect = ({
  // NativeSelectProps
  children,
  align,
  placeholder,
  multiline,
  selectType = 'default',
  status,
  icon = <DropdownIcon />,
  before,
  onChange,
  value,
  defaultValue,
  getRef,

  // Select props
  disabled,
  required,
  autoFocus,
  id,
  name,
  form,
  onClick,
  onFocus,
  onBlur,

  slotProps,
  ...restProps
}: NativeSelectProps): React.ReactNode => {
  /* istanbul ignore if: not covered by tests */
  if (process.env.NODE_ENV === 'development' && getRef) {
    warn('The `getRef` prop is deprecated, use `slotProps={ select: { getRootRef: ... } }`');
  }

  const [title, setTitle] = React.useState('');
  const [empty, setEmpty] = React.useState(false);
  const { density = 'none' } = useAdaptivity();

  const { className, style, getRootRef, ...rootRest } = useMergeProps(restProps, slotProps?.root);

  const { getRootRef: getSelectRef, ...selectRest } = useMergeProps(
    { getRootRef: getRef, disabled, required, autoFocus, id, name, form, onClick, onFocus, onBlur },
    slotProps?.select,
  );

  const selectRef = useExternRef(getSelectRef);

  const checkSelectedOption = () => {
    const selectedOption = selectRef.current?.options[selectRef.current.selectedIndex];
    if (selectedOption) {
      setTitle(selectedOption.text);
      setEmpty(selectedOption.value === NOT_SELECTED.NATIVE && placeholder != null);
    }
  };

  const _onChange: ChangeEventHandler<HTMLSelectElement> = (e) => {
    const newValue = remapFromNativeValueToSelectValue(e.target.value);
    if (e.target.value === NOT_SELECTED.NATIVE) {
      e.target.value = '';
    }
    if (e.currentTarget.value === NOT_SELECTED.NATIVE) {
      e.currentTarget.value = '';
    }
    onChange?.(e, newValue);
  };
  useIsomorphicLayoutEffect(checkSelectedOption, [children, placeholder, selectRef]);
  // eslint-disable-next-line react-hooks/refs
  const onSelectChange = callMultiple(_onChange, checkSelectedOption);

  return (
    <FormField
      Component="div"
      className={classNames(
        styles.host,
        stylesFormItemGlobal.nativeSelect,
        before && styles.hasBefore,
        empty && styles.empty,
        multiline && styles.multiline,
        align === 'center' && styles.alignCenter,
        align === 'right' && styles.alignRight,
        density !== 'regular' && densityClassNames[density],
        className,
      )}
      style={style}
      getRootRef={getRootRef}
      disabled={selectRest.disabled}
      before={before}
      after={icon}
      status={status}
      mode={getFormFieldModeFromSelectType(selectType)}
      {...rootRest}
    >
      <RootComponent
        Component="select"
        baseClassName={styles.el}
        value={value !== undefined ? remapFromSelectValueToNativeValue(value) : value}
        defaultValue={
          defaultValue !== undefined
            ? remapFromSelectValueToNativeValue(defaultValue)
            : defaultValue
        }
        onChange={onSelectChange}
        getRootRef={selectRef}
        {...selectRest}
      >
        {placeholder && <option value={NOT_SELECTED.NATIVE}>{placeholder}</option>}
        {children}
      </RootComponent>
      <div
        className={classNames(styles.container, calendarHeaderStylesGlobal.calendarSelectContainer)}
        aria-hidden
      >
        <SelectTypography className={styles.title} selectType={selectType}>
          {title}
        </SelectTypography>
      </div>
    </FormField>
  );
};
