'use client';

import * as React from 'react';
import { Icon16Clear, Icon20CalendarOutline } from '@spaces-ui/icons';
import { classNames } from '@spaces-ui/utils';
import { useAdaptivity } from '../../hooks/useAdaptivity';
import { useDateInput } from '../../hooks/useDateInput';
import { useCustomEnsuredControl } from '../../hooks/useEnsuredControl';
import { useExternRef } from '../../hooks/useExternRef';
import { useGlobalEscKeyDown } from '../../hooks/useGlobalEscKeyDown';
import { useLocale } from '../../hooks/useLocale';
import { dateFormatter, isMatch, parse } from '../../lib/date';
import type { PlacementWithAuto } from '../../lib/floating';
import { cacheDateTimeFormat } from '../../lib/intlCache';
import type { HasRootRef } from '../../types';
import {
  CalendarRange,
  type CalendarRangeProps,
  type CalendarRangeTestsProps,
  type DateRangeType,
} from '../CalendarRange/CalendarRange';
import { FocusTrap } from '../FocusTrap/FocusTrap';
import { FormField, type FormFieldProps } from '../FormField/FormField';
import { IconButton } from '../IconButton/IconButton';
import { InputLikeDivider } from '../InputLike/InputLikeDivider';
import { NumberInputLike } from '../NumberInputLike/NumberInputLike';
import { Popper } from '../Popper/Popper';
import { Text } from '../Typography/Text/Text';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden';
import dateInputStyles from '../DateInput/DateInput.module.css';

const labelDateTimeFormatOptions = {
  weekday: 'long',
  year: 'numeric',
  month: 'long',
  day: 'numeric',
} as const;

const labelDateTimeFormat = /*#__PURE__*/ cacheDateTimeFormat();

const densityClassNames = {
  none: dateInputStyles.densityNone,
  compact: dateInputStyles.densityCompact,
};

type DateTestsProps = {
  /**
   * Sets the `data-testid` attribute of the day input.
   */
  day?: string | undefined;
  /**
   * Sets the `data-testid` attribute of the month input.
   */
  month?: string | undefined;
  /**
   * Sets the `data-testid` attribute of the year input.
   */
  year?: string | undefined;
};

export type DateRangeInputTestsProps = {
  /**
   * Sets `data-testid` attributes of the start date inputs.
   */
  startDateTestsProps?: DateTestsProps | undefined;
  /**
   * Sets `data-testid` attributes of the end date inputs.
   */
  endDateTestsProps?: DateTestsProps | undefined;
  /**
   * Sets the `data-testid` attribute of the show calendar button.
   */
  showCalendarButtonTestId?: string | undefined;
  /**
   * Sets the `data-testid` attribute of the clear date button.
   */
  clearButtonTestId?: string | undefined;
};

export interface DateRangeInputProps
  extends Omit<React.InputHTMLAttributes<HTMLDivElement>, 'value' | 'defaultValue' | 'onChange'>,
    Pick<
      CalendarRangeProps,
      | 'disablePast'
      | 'disableFuture'
      | 'shouldDisableDate'
      | 'value'
      | 'defaultValue'
      | 'weekStartsOn'
      | 'disablePickers'
      | 'prevMonthLabel'
      | 'nextMonthLabel'
      | 'changeMonthLabel'
      | 'changeYearLabel'
      | 'changeDayLabel'
      | 'prevMonthIcon'
      | 'nextMonthIcon'
      | 'renderDayContent'
    >,
    HasRootRef<HTMLDivElement>,
    Omit<FormFieldProps, 'maxHeight'>,
    DateRangeInputTestsProps {
  /**
   * Selected range change handler.
   */
  onChange?: ((value: DateRangeType | null) => void) | undefined;
  /**
   * Sets `data-testid` attributes of the interactive elements in the calendar.
   */
  calendarTestsProps?: CalendarRangeTestsProps | undefined;
  /**
   * Calendar placement relative to the input.
   */
  calendarPlacement?: PlacementWithAuto | undefined;
  /**
   * Close the calendar automatically on changes.
   */
  closeOnChange?: boolean | undefined;
  /**
   * Calendar open state change handler.
   */
  onCalendarOpenChanged?: ((opened: boolean) => void) | undefined;
  /**
   * Calendar label.
   */
  calendarLabel?: string | undefined;
  /**
   * Label of the clear button. Makes it accessible to assistive technologies.
   */
  clearFieldLabel?: string | undefined;
  /**
   * Label of the open calendar button. Makes it accessible to assistive technologies.
   */
  showCalendarLabel?: string | undefined;
  /**
   * Label of the start date day input. Makes it accessible to assistive technologies.
   */
  changeStartDayLabel?: string | undefined;
  /**
   * Label of the start date month input. Makes it accessible to assistive technologies.
   */
  changeStartMonthLabel?: string | undefined;
  /**
   * Label of the start date year input. Makes it accessible to assistive technologies.
   */
  changeStartYearLabel?: string | undefined;
  /**
   * Label of the end date day input. Makes it accessible to assistive technologies.
   */
  changeEndDayLabel?: string | undefined;
  /**
   * Label of the end date month input. Makes it accessible to assistive technologies.
   */
  changeEndMonthLabel?: string | undefined;
  /**
   * Label of the end date year input. Makes it accessible to assistive technologies.
   */
  changeEndYearLabel?: string | undefined;
  /**
   * Disables opening the calendar.
   */
  disableCalendar?: boolean | undefined;
  /**
   * Disables focus trapping when the calendar appears.
   */
  disableFocusTrap?: boolean | undefined;
  /**
   * Controls returning focus when the popup closes.
   * @default true
   */
  restoreFocus?: boolean | (() => boolean | HTMLElement) | undefined;
  /**
   * @deprecated Will be removed in a future major version.
   *
   * Enables the mode in which DateRangeInput is accessible
   * to assistive technologies.
   * In this mode:
   * - the calendar no longer opens on DateRangeInput focus;
   * - the calendar icon is always visible so users
   * of assistive technologies can open the calendar by clicking the icon;
   * - the calendar gets focus when opened; keyboard
   * focus is trapped and does not leave the calendar until it is closed.
   */
  accessible?: boolean /* TODO (next major): remove the prop */ | undefined;
}

const elementsConfig = (index: number) => {
  let length = 2;
  let min = 1;
  let max = 0;

  switch (index) {
    case 0:
    case 3:
      max = 31;
      break;
    case 1:
    case 4:
      max = 12;
      break;
    case 2:
    case 5:
      max = 2100;
      min = 1900;
      length = 4;
      break;
  }

  return { length, min, max };
};

const getInternalValue = (value: CalendarRangeProps['value']) => {
  const newValue = ['', '', '', '', '', ''];
  if (value?.[0]) {
    newValue[0] = String(value[0].getDate()).padStart(2, '0');
    newValue[1] = String(value[0].getMonth() + 1).padStart(2, '0');
    newValue[2] = String(value[0].getFullYear()).padStart(4, '0');
  }
  if (value?.[1]) {
    newValue[3] = String(value[1].getDate()).padStart(2, '0');
    newValue[4] = String(value[1].getMonth() + 1).padStart(2, '0');
    newValue[5] = String(value[1].getFullYear()).padStart(4, '0');
  }
  return newValue;
};

/**
 * @see https://spaces-ui.github.io/ui/components/date-range-input
 */
export const DateRangeInput = ({
  shouldDisableDate,
  disableFuture,
  disablePast,
  'value': valueProp,
  defaultValue,
  onChange,
  'calendarPlacement': calendarPlacementProp = 'bottom-start',
  style,
  className,
  closeOnChange = true,
  disablePickers,
  getRootRef,
  ref: refProp,
  name,
  autoFocus,
  disabled,
  disableFocusTrap,
  restoreFocus,
  calendarLabel = 'Calendar',
  prevMonthLabel = 'Previous month',
  nextMonthLabel = 'Next month',
  changeMonthLabel = 'Month',
  changeYearLabel = 'Year',
  changeStartDayLabel = 'Start day',
  changeStartMonthLabel = 'Start month',
  changeStartYearLabel = 'Start year',
  changeEndDayLabel = 'End day',
  changeEndMonthLabel = 'End month',
  changeEndYearLabel = 'End year',
  clearFieldLabel = 'Clear field',
  showCalendarLabel = 'Show calendar',
  'aria-label': ariaLabel = '',
  prevMonthIcon,
  nextMonthIcon,
  onCalendarOpenChanged,
  renderDayContent,
  calendarTestsProps,
  startDateTestsProps,
  endDateTestsProps,
  clearButtonTestId,
  showCalendarButtonTestId,
  id,
  accessible = true,
  readOnly,
  'disableCalendar': disableCalendarProp = false,
  before,
  ...props
}: DateRangeInputProps): React.ReactNode => {
  const daysStartRef = React.useRef<HTMLSpanElement>(null);
  const monthsStartRef = React.useRef<HTMLSpanElement>(null);
  const yearsStartRef = React.useRef<HTMLSpanElement>(null);
  const daysEndRef = React.useRef<HTMLSpanElement>(null);
  const monthsEndRef = React.useRef<HTMLSpanElement>(null);
  const yearsEndRef = React.useRef<HTMLSpanElement>(null);
  const focusTrapRootRef = React.useRef<HTMLDivElement | null>(null);

  const disableCalendar = readOnly ? true : disableCalendarProp;

  const [value, updateValue] = useCustomEnsuredControl<DateRangeType | null>({
    value: valueProp,
    defaultValue: defaultValue as DateRangeType | null,
    onChange,
  });

  const onInternalValueChange = React.useCallback(
    (internalValue: string[]) => {
      let isStartValid = true;
      let isEndValid = true;
      for (let i = 0; i <= 2; i += 1) {
        if (internalValue[i].length < elementsConfig(i).length) {
          isStartValid = false;
        }
      }
      for (let i = 3; i <= 5; i += 1) {
        if (internalValue[i].length < elementsConfig(i).length) {
          isEndValid = false;
        }
      }
      const formattedStartValue = `${internalValue[0]}.${internalValue[1]}.${internalValue[2]}`;
      const formattedEndValue = `${internalValue[3]}.${internalValue[4]}.${internalValue[5]}`;
      const mask = 'dd.MM.yyyy';

      if (!isMatch(formattedStartValue, mask)) {
        isStartValid = false;
      }
      if (!isMatch(formattedEndValue, mask)) {
        isEndValid = false;
      }

      if (!isStartValid && !isEndValid) {
        return;
      }

      const valueExists = Array.isArray(value);
      const now = new Date();
      const start = isStartValid
        ? parse(formattedStartValue, mask, (valueExists && value?.[0]) || now)
        : null;
      const end = isEndValid
        ? parse(formattedEndValue, mask, (valueExists && value?.[1]) || now)
        : null;
      if (start && end && end > start) {
        updateValue([start, end]);
      }
    },
    [updateValue, value],
  );

  const refs = React.useMemo(
    () => [daysStartRef, monthsStartRef, yearsStartRef, daysEndRef, monthsEndRef, yearsEndRef],
    [daysStartRef, monthsStartRef, yearsStartRef, daysEndRef, monthsEndRef, yearsEndRef],
  );

  const onClear = React.useCallback(() => updateValue(null), [updateValue]);

  const {
    rootRef,
    calendarRef,
    open,
    openCalendar,
    closeCalendar,
    toggleCalendar,
    internalValue,
    handleKeyDown,
    setFocusedElement,
    handleFieldEnter,
    clear,
    removeFocusFromField,
  } = useDateInput({
    maxElement: 5,
    refs,
    autoFocus,
    disabled: disabled || readOnly,
    elementsConfig,
    onClear,
    onInternalValueChange,
    getInternalValue,
    value,
    onCalendarOpenChanged,
    accessible,
  });

  const { density = 'none' } = useAdaptivity();

  const handleRootRef = useExternRef(rootRef, getRootRef, refProp);

  const onCalendarChange = React.useCallback(
    (newValue: DateRangeType) => {
      updateValue(newValue);
      if (closeOnChange && newValue?.[1] && newValue[1] !== value?.[1]) {
        removeFocusFromField();
      }
    },
    [updateValue, closeOnChange, value, removeFocusFromField],
  );

  // the calendar height may change when switching months;
  // so the calendar does not jump to the best position every time
  // the month changes, we remember the last good one so the calendar stays
  // there while it fits.
  const [calendarPlacement, setCalendarPlacement] =
    React.useState<PlacementWithAuto>(calendarPlacementProp);

  const locale = useLocale();
  const currentDateLabel = React.useMemo(() => {
    if (!value) {
      return null;
    }
    const [startDate, endDate] = value;
    if (!startDate || !endDate) {
      return null;
    }
    return [
      labelDateTimeFormat(locale, labelDateTimeFormatOptions).format(startDate),
      labelDateTimeFormat(locale, labelDateTimeFormatOptions).format(endDate),
    ].join(' - ');
  }, [locale, value]);

  const currentDateLabelId = React.useId();
  const ariaLabelId = React.useId();

  const showCalendarOnInputAreaClick = React.useCallback(() => {
    handleFieldEnter();
    if (accessible) {
      openCalendar();
    }
  }, [handleFieldEnter, openCalendar, accessible]);

  const showCalendarButton = !disableCalendar && (accessible || !value);
  const showClearButton = value && !readOnly;

  useGlobalEscKeyDown(open && !disableCalendar, closeCalendar, {
    capture: false,
  });

  return (
    <FormField
      style={style}
      className={classNames(
        density !== 'regular' && densityClassNames[density],
        !!before && dateInputStyles.hasBefore,
        (showCalendarButton || showClearButton) && dateInputStyles.hasAfter,
        className,
      )}
      getRootRef={handleRootRef}
      role="group"
      aria-labelledby={`${ariaLabelId} ${currentDateLabelId}`}
      before={before}
      after={
        <>
          {showCalendarButton ? (
            <IconButton
              hoverMode="opacity"
              label={showCalendarLabel}
              onClick={toggleCalendar}
              data-testid={showCalendarButtonTestId}
            >
              <Icon20CalendarOutline />
            </IconButton>
          ) : null}
          {showClearButton ? (
            <IconButton
              hoverMode="opacity"
              label={clearFieldLabel}
              onClick={clear}
              data-testid={clearButtonTestId}
            >
              <Icon16Clear />
            </IconButton>
          ) : null}
        </>
      }
      disabled={disabled}
      {...props}
    >
      <div className={dateInputStyles.wrapper}>
        {ariaLabel && <VisuallyHidden id={ariaLabelId}>{ariaLabel}</VisuallyHidden>}
        {currentDateLabel && (
          <VisuallyHidden id={currentDateLabelId}>{currentDateLabel}</VisuallyHidden>
        )}
        <VisuallyHidden
          id={id}
          Component="input"
          readOnly
          aria-hidden
          name={name}
          tabIndex={readOnly ? 0 : -1}
          value={
            value
              ? `${value[0] ? dateFormatter.format(value[0]) : ''} - ${
                  value[1] ? dateFormatter.format(value[1]) : ''
                }`
              : ''
          }
          onFocus={handleFieldEnter}
        />
        <Text
          className={dateInputStyles.input}
          onClick={showCalendarOnInputAreaClick}
          normalize={false}
        >
          <NumberInputLike
            value={internalValue[0]}
            minValue={1}
            maxValue={31}
            onKeyDown={readOnly ? undefined : handleKeyDown}
            length={2}
            getRootRef={daysStartRef}
            index={0}
            readOnly={readOnly}
            onElementSelect={setFocusedElement}
            label={changeStartDayLabel}
            data-testid={startDateTestsProps?.day}
          />
          <InputLikeDivider>.</InputLikeDivider>
          <NumberInputLike
            value={internalValue[1]}
            minValue={1}
            maxValue={12}
            onKeyDown={handleKeyDown}
            length={2}
            getRootRef={monthsStartRef}
            index={1}
            onElementSelect={setFocusedElement}
            readOnly={readOnly}
            label={changeStartMonthLabel}
            data-testid={startDateTestsProps?.month}
          />
          <InputLikeDivider>.</InputLikeDivider>
          <NumberInputLike
            value={internalValue[2]}
            minValue={1}
            maxValue={275750}
            onKeyDown={handleKeyDown}
            length={4}
            getRootRef={yearsStartRef}
            index={2}
            onElementSelect={setFocusedElement}
            readOnly={readOnly}
            label={changeStartYearLabel}
            data-testid={startDateTestsProps?.year}
          />
          <InputLikeDivider>{' — '}</InputLikeDivider>
          <NumberInputLike
            value={internalValue[3]}
            minValue={1}
            maxValue={31}
            onKeyDown={handleKeyDown}
            length={2}
            getRootRef={daysEndRef}
            index={3}
            onElementSelect={setFocusedElement}
            readOnly={readOnly}
            label={changeEndDayLabel}
            data-testid={endDateTestsProps?.day}
          />
          <InputLikeDivider>.</InputLikeDivider>
          <NumberInputLike
            value={internalValue[4]}
            minValue={1}
            maxValue={12}
            onKeyDown={handleKeyDown}
            length={2}
            getRootRef={monthsEndRef}
            index={4}
            onElementSelect={setFocusedElement}
            readOnly={readOnly}
            label={changeEndMonthLabel}
            data-testid={endDateTestsProps?.month}
          />
          <InputLikeDivider>.</InputLikeDivider>
          <NumberInputLike
            value={internalValue[5]}
            minValue={1}
            maxValue={275750}
            onKeyDown={handleKeyDown}
            length={4}
            getRootRef={yearsEndRef}
            index={5}
            onElementSelect={setFocusedElement}
            readOnly={readOnly}
            label={changeEndYearLabel}
            data-testid={endDateTestsProps?.year}
          />
        </Text>
      </div>
      {open && !disableCalendar && (
        <Popper
          targetRef={rootRef}
          offsetByMainAxis={8}
          placement={calendarPlacement}
          onPlacementChange={setCalendarPlacement}
        >
          <FocusTrap
            rootRef={focusTrapRootRef}
            disabled={disableFocusTrap ?? !accessible}
            restoreFocus={restoreFocus ?? Boolean(accessible)}
          >
            <div ref={focusTrapRootRef}>
              <CalendarRange
                value={value}
                role="dialog"
                onChange={onCalendarChange}
                aria-label={calendarLabel}
                disablePast={disablePast}
                disableFuture={disableFuture}
                shouldDisableDate={shouldDisableDate}
                getRootRef={calendarRef}
                disablePickers={disablePickers}
                prevMonthLabel={prevMonthLabel}
                nextMonthLabel={nextMonthLabel}
                changeMonthLabel={changeMonthLabel}
                changeYearLabel={changeYearLabel}
                prevMonthIcon={prevMonthIcon}
                nextMonthIcon={nextMonthIcon}
                renderDayContent={renderDayContent}
                {...calendarTestsProps}
              />
            </div>
          </FocusTrap>
        </Popper>
      )}
    </FormField>
  );
};
