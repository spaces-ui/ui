'use client';

import * as React from 'react';
import { Icon16Clear, Icon20CalendarOutline } from '@spaces-ui/icons';
import { classNames } from '@spaces-ui/utils';
import { useAdaptivity } from '../../hooks/useAdaptivity';
import { useDateInput } from '../../hooks/useDateInput';
import { useExternRef } from '../../hooks/useExternRef';
import { useGlobalEscKeyDown } from '../../hooks/useGlobalEscKeyDown';
import { useLocale } from '../../hooks/useLocale';
import {
  convertDateToTimeZone,
  createDateInTimeZone,
  dateFormatter,
  dateTimeFormatter,
  isMatch,
  parse,
  startOfDay,
  startOfMinute,
} from '../../lib/date';
import type { PlacementWithAuto } from '../../lib/floating';
import { cacheDateTimeFormat } from '../../lib/intlCache';
import { useIsomorphicLayoutEffect } from '../../lib/useIsomorphicLayoutEffect';
import type { HasRootRef } from '../../types';
import { Calendar, type CalendarProps, type CalendarTestsProps } from '../Calendar/Calendar';
import { FocusTrap } from '../FocusTrap/FocusTrap';
import { FormField, type FormFieldProps } from '../FormField/FormField';
import { IconButton } from '../IconButton/IconButton';
import { InputLikeDivider } from '../InputLike/InputLikeDivider';
import { NumberInputLike } from '../NumberInputLike/NumberInputLike';
import { Popper } from '../Popper/Popper';
import { Text } from '../Typography/Text/Text';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden';
import { useDateInputValue } from './hooks';
import '../InputLike/InputLike.module.css'; // Reorder css
import styles from './DateInput.module.css';

const labelDateTimeFormatOptions = {
  weekday: 'long',
  year: 'numeric',
  month: 'long',
  day: 'numeric',
} as const;

const labelDateTimeFormat = /*#__PURE__*/ cacheDateTimeFormat();

const densityClassNames = {
  none: styles.densityNone,
  compact: styles.densityCompact,
};

export type DateInputPropsTestsProps = {
  /**
   * Sets the `data-testid` attribute of the day input.
   */
  dayFieldTestId?: string | undefined;
  /**
   * Sets the `data-testid` attribute of the month input.
   */
  monthFieldTestId?: string | undefined;
  /**
   * Sets the `data-testid` attribute of the year input.
   */
  yearFieldTestId?: string | undefined;
  /**
   * Sets the `data-testid` attribute of the hour input.
   */
  hourFieldTestId?: string | undefined;
  /**
   * Sets the `data-testid` attribute of the minute input.
   */
  minuteFieldTestId?: string | undefined;
  /**
   * Sets the `data-testid` attribute of the show calendar button.
   */
  showCalendarButtonTestId?: string | undefined;
  /**
   * Sets the `data-testid` attribute of the clear date button.
   */
  clearButtonTestId?: string | undefined;
};

export interface DateInputProps
  extends Omit<
      React.InputHTMLAttributes<HTMLDivElement>,
      'value' | 'defaultValue' | 'onChange' | 'size'
    >,
    Pick<
      CalendarProps,
      | 'disablePast'
      | 'disableFuture'
      | 'enableTime'
      | 'shouldDisableDate'
      | 'value'
      | 'defaultValue'
      | 'doneButtonText'
      | 'DoneButton'
      | 'weekStartsOn'
      | 'disablePickers'
      | 'changeHoursLabel'
      | 'changeMinutesLabel'
      | 'prevMonthLabel'
      | 'nextMonthLabel'
      | 'changeMonthLabel'
      | 'changeYearLabel'
      | 'showNeighboringMonth'
      | 'size'
      | 'viewDate'
      | 'onHeaderChange'
      | 'onNextMonth'
      | 'onPrevMonth'
      | 'prevMonthIcon'
      | 'nextMonthIcon'
      | 'minDateTime'
      | 'maxDateTime'
      | 'renderDayContent'
    >,
    HasRootRef<HTMLDivElement>,
    Omit<FormFieldProps, 'maxHeight'>,
    DateInputPropsTestsProps {
  /**
   * Selected date change handler.
   */
  onChange?: ((value: Date | null) => void) | undefined;
  /**
   * Sets `data-testid` attributes of the interactive elements in the calendar.
   */
  calendarTestsProps?: CalendarTestsProps | undefined;
  /**
   * Calendar placement relative to the input.
   */
  calendarPlacement?: PlacementWithAuto | undefined;
  /**
   * Close the calendar automatically on changes.
   */
  closeOnChange?: boolean | undefined;
  /**
   * `aria-label` for the calendar.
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
   * Disables opening the calendar.
   */
  disableCalendar?: boolean | undefined;
  /**
   * Calendar open state change handler.
   */
  onCalendarOpenChanged?: ((opened: boolean) => void) | undefined;
  /**
   * `aria-label` for the day field.
   */
  changeDayLabel?: string | undefined;
  /**
   * `"Done"` button click handler. Used together with the `enableTime` flag.
   */
  onApply?: ((value?: Date) => void) | undefined;
  /**
   * Function for custom formatting of the displayed date value.
   * Lets you override the default date display and return your own representation.
   */
  renderCustomValue?: ((date: Date | undefined) => React.ReactNode) | undefined;
  /**
   * Time zone for displaying the date.
   */
  timezone?: string | undefined;
  /**
   * @deprecated Will be removed in a future major version.
   *
   * Enables the mode in which DateInput is accessible
   * to assistive technologies.
   * In this mode:
   * - the calendar no longer opens on DateInput focus;
   * - the calendar icon is always visible so users
   * of assistive technologies can open the calendar by clicking the icon;
   * - the calendar gets focus when opened; keyboard
   * focus is trapped and does not leave the calendar until it is closed.
   */
  accessible?: boolean | undefined /* TODO (next major): remove the prop */;
  /**
   * Disables focus trapping when the calendar appears.
   */
  disableFocusTrap?: boolean | undefined;
  /**
   * Controls returning focus when the popup closes.
   * @default true
   */
  restoreFocus?: boolean | (() => boolean | HTMLElement) | undefined;
}

const elementsConfig = (index: number) => {
  let length = 2;
  let min = 1;
  let max = 0;

  switch (index) {
    case 0:
      max = 31;
      break;
    case 1:
      max = 12;
      break;
    case 2:
      max = 2100;
      min = 1900;
      length = 4;
      break;
    case 3:
      max = 23;
      break;
    case 4:
      max = 59;
      break;
  }

  return { length, min, max };
};

const getInternalValue = (value: CalendarProps['value']) => {
  const newValue = ['', '', '', '', ''];
  if (value) {
    newValue[0] = String(value.getDate()).padStart(2, '0');
    newValue[1] = String(value.getMonth() + 1).padStart(2, '0');
    newValue[2] = String(value.getFullYear()).padStart(4, '0');
    newValue[3] = String(value.getHours()).padStart(2, '0');
    newValue[4] = String(value.getMinutes()).padStart(2, '0');
  }
  return newValue;
};

/**
 * @see https://spaces-ui.github.io/ui/components/date-input
 */
export const DateInput = ({
  enableTime,
  shouldDisableDate,
  disableFuture,
  disablePast,
  minDateTime,
  maxDateTime,
  'value': valueProp,
  defaultValue,
  onChange,
  'calendarPlacement': calendarPlacementProp = 'bottom-start',
  style,
  className,
  doneButtonText,
  DoneButton,
  closeOnChange = true,
  disablePickers,
  getRootRef,
  ref: refProp,
  name,
  autoFocus,
  disabled,
  accessible = true,
  calendarLabel = 'Calendar',
  prevMonthLabel = 'Previous month',
  nextMonthLabel = 'Next month',
  changeDayLabel = 'Day',
  changeMonthLabel = 'Month',
  changeYearLabel = 'Year',
  changeHoursLabel = 'Hour',
  changeMinutesLabel = 'Minute',
  clearFieldLabel = 'Clear field',
  showCalendarLabel = 'Show calendar',
  showNeighboringMonth,
  size,
  viewDate,
  onHeaderChange,
  onNextMonth,
  onPrevMonth,
  prevMonthIcon,
  nextMonthIcon,
  renderDayContent,
  onCalendarOpenChanged,
  calendarTestsProps,
  dayFieldTestId,
  monthFieldTestId,
  yearFieldTestId,
  hourFieldTestId,
  minuteFieldTestId,
  showCalendarButtonTestId,
  clearButtonTestId,
  id,
  onApply,
  renderCustomValue,
  timezone,
  restoreFocus,
  disableFocusTrap,
  readOnly,
  'disableCalendar': disableCalendarProp = false,
  'aria-label': ariaLabel = '',
  before,
  ...props
}: DateInputProps): React.ReactNode => {
  const daysRef = React.useRef<HTMLSpanElement>(null);
  const monthsRef = React.useRef<HTMLSpanElement>(null);
  const yearsRef = React.useRef<HTMLSpanElement>(null);
  const hoursRef = React.useRef<HTMLSpanElement>(null);
  const minutesRef = React.useRef<HTMLSpanElement>(null);
  const focusTrapRootRef = React.useRef<HTMLDivElement | null>(null);

  const disableCalendar = readOnly ? true : disableCalendarProp;

  const { value, updateValue, setInternalValue, getLastUpdatedValue, clearValue } =
    useDateInputValue({
      value: valueProp,
      defaultValue,
      onChange,
      timezone,
    });

  const maxElement = enableTime ? 4 : 2;

  const onInternalValueChange = React.useCallback(
    (internalValue: string[]) => {
      for (let i = 0; i <= maxElement; i += 1) {
        if (internalValue[i].length < elementsConfig(i).length) {
          return;
        }
      }

      let formattedValue = `${internalValue[0]}.${internalValue[1]}.${internalValue[2]}`;
      let mask = 'dd.MM.yyyy';
      if (enableTime) {
        formattedValue += ` ${internalValue[3]}:${internalValue[4]}`;
        mask += ' HH:mm';
      }

      if (isMatch(formattedValue, mask)) {
        const now = new Date();
        const referenceDate = value ?? (enableTime ? startOfMinute(now) : startOfDay(now));
        const parsed = parse(formattedValue, mask, referenceDate);
        const toUpdate = createDateInTimeZone(parsed, timezone);
        updateValue(toUpdate);
      }
    },
    [enableTime, maxElement, timezone, updateValue, value],
  );

  const refs = React.useMemo(
    () => [daysRef, monthsRef, yearsRef, hoursRef, minutesRef],
    [daysRef, monthsRef, yearsRef, hoursRef, minutesRef],
  );

  const {
    rootRef,
    calendarRef,
    open,
    internalValue,
    handleKeyDown,
    setFocusedElement,
    handleFieldEnter,
    clear,
    removeFocusFromField,
    closeCalendar,
    toggleCalendar,
    openCalendar,
    handleRestoreFocus,
  } = useDateInput({
    maxElement,
    refs,
    autoFocus,
    disabled: disabled || readOnly,
    elementsConfig,
    onClear: clearValue,
    onInternalValueChange,
    getInternalValue,
    value,
    onCalendarOpenChanged,
    accessible,
  });

  const { density = 'none' } = useAdaptivity();

  const handleRootRef = useExternRef(rootRef, getRootRef, refProp);

  useIsomorphicLayoutEffect(
    function resetValueOnCloseCalendar() {
      if (!open) {
        setInternalValue(getLastUpdatedValue());
      }
    },
    [open, getLastUpdatedValue, setInternalValue],
  );

  const onCalendarChange = React.useCallback(
    (value: Date) => {
      if (enableTime) {
        const valueForDisplay = convertDateToTimeZone(value, timezone) as Date;
        setInternalValue(valueForDisplay);
        return;
      }
      updateValue(value);
      if (closeOnChange) {
        removeFocusFromField();
      }
    },
    [enableTime, timezone, updateValue, closeOnChange, setInternalValue, removeFocusFromField],
  );

  const onDoneButtonClick = React.useCallback(() => {
    if (!value) {
      return;
    }
    const newValue = updateValue(value);
    onApply?.(newValue);
    removeFocusFromField();
  }, [onApply, removeFocusFromField, updateValue, value]);

  const customValue = React.useMemo(
    () => !open && renderCustomValue?.(value || undefined),
    [open, renderCustomValue, value],
  );

  // the calendar height may change when switching months;
  // so the calendar does not jump to the best position every time
  // the month changes, we remember the last good one so the calendar stays
  // there while it fits.
  const [calendarPlacement, setCalendarPlacement] =
    React.useState<PlacementWithAuto>(calendarPlacementProp);

  const locale = useLocale();
  const currentDateLabel = value
    ? labelDateTimeFormat(locale, labelDateTimeFormatOptions).format(value)
    : null;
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
        !!before && styles.hasBefore,
        (showCalendarButton || showClearButton) && styles.hasAfter,
        className,
      )}
      getRootRef={handleRootRef}
      role="group"
      aria-labelledby={`${ariaLabelId} ${currentDateLabelId}`}
      before={before}
      after={
        <React.Fragment>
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
        </React.Fragment>
      }
      disabled={disabled}
      {...props}
    >
      <div className={styles.wrapper}>
        {ariaLabel && <VisuallyHidden id={ariaLabelId}>{ariaLabel}</VisuallyHidden>}
        {currentDateLabel && (
          <VisuallyHidden id={currentDateLabelId}>{currentDateLabel}</VisuallyHidden>
        )}
        <VisuallyHidden
          id={id}
          Component="input"
          readOnly
          aria-hidden
          tabIndex={readOnly ? 0 : -1}
          name={name}
          value={
            value
              ? enableTime
                ? dateTimeFormatter.format(value)
                : dateFormatter.format(value)
              : ''
          }
          onFocus={handleFieldEnter}
        />
        <Text
          className={classNames(styles.input, customValue && styles.hidden)}
          // Incident: in one PR the style order consistently broke,
          // so `.Typography--normalize` overrode the styles.
          normalize={false}
          Component="span" // <span> needs no normalization
          onClick={showCalendarOnInputAreaClick}
        >
          <NumberInputLike
            value={internalValue[0]}
            minValue={1}
            maxValue={31}
            length={2}
            getRootRef={daysRef}
            index={0}
            onKeyDown={handleKeyDown}
            onElementSelect={setFocusedElement}
            label={changeDayLabel}
            readOnly={readOnly}
            data-testid={dayFieldTestId}
          />
          <InputLikeDivider>.</InputLikeDivider>
          <NumberInputLike
            value={internalValue[1]}
            minValue={1}
            maxValue={12}
            length={2}
            getRootRef={monthsRef}
            index={1}
            onElementSelect={setFocusedElement}
            onKeyDown={handleKeyDown}
            readOnly={readOnly}
            label={changeMonthLabel}
            data-testid={monthFieldTestId}
          />
          <InputLikeDivider>.</InputLikeDivider>
          <NumberInputLike
            value={internalValue[2]}
            minValue={1}
            maxValue={275750}
            length={4}
            getRootRef={yearsRef}
            index={2}
            onElementSelect={setFocusedElement}
            readOnly={readOnly}
            label={changeYearLabel}
            onKeyDown={handleKeyDown}
            data-testid={yearFieldTestId}
          />
          {enableTime && (
            <React.Fragment>
              <InputLikeDivider className={styles.inputTimeDivider}> </InputLikeDivider>
              <NumberInputLike
                value={internalValue[3]}
                minValue={1}
                maxValue={24}
                length={2}
                getRootRef={hoursRef}
                index={3}
                onElementSelect={setFocusedElement}
                readOnly={readOnly}
                label={changeHoursLabel}
                onKeyDown={handleKeyDown}
                data-testid={hourFieldTestId}
              />
              <InputLikeDivider>:</InputLikeDivider>
              <NumberInputLike
                value={internalValue[4]}
                minValue={1}
                maxValue={59}
                length={2}
                getRootRef={minutesRef}
                index={4}
                onElementSelect={setFocusedElement}
                readOnly={readOnly}
                label={changeMinutesLabel}
                onKeyDown={handleKeyDown}
                data-testid={minuteFieldTestId}
              />
            </React.Fragment>
          )}
        </Text>
        {customValue && (
          <Text className={styles.customValue} aria-hidden normalize={false}>
            {customValue}
          </Text>
        )}
      </div>
      {open && !disableCalendar && (
        <Popper
          targetRef={rootRef}
          offsetByMainAxis={8}
          placement={calendarPlacement}
          onPlacementChange={setCalendarPlacement}
          autoUpdateOnTargetResize
        >
          <FocusTrap
            rootRef={focusTrapRootRef}
            disabled={disableFocusTrap ?? !accessible}
            restoreFocus={restoreFocus ?? (Boolean(accessible) && handleRestoreFocus)}
          >
            <div ref={focusTrapRootRef}>
              <Calendar
                aria-label={calendarLabel}
                role="dialog"
                value={value}
                onChange={onCalendarChange}
                enableTime={enableTime}
                disablePast={disablePast}
                disableFuture={disableFuture}
                shouldDisableDate={shouldDisableDate}
                onDoneButtonClick={onDoneButtonClick}
                getRootRef={calendarRef}
                doneButtonText={doneButtonText}
                DoneButton={DoneButton}
                disablePickers={disablePickers}
                changeHoursLabel={changeHoursLabel}
                changeMinutesLabel={changeMinutesLabel}
                prevMonthLabel={prevMonthLabel}
                nextMonthLabel={nextMonthLabel}
                changeMonthLabel={changeMonthLabel}
                changeYearLabel={changeYearLabel}
                showNeighboringMonth={showNeighboringMonth}
                renderDayContent={renderDayContent}
                size={size}
                viewDate={viewDate}
                onHeaderChange={onHeaderChange}
                onNextMonth={onNextMonth}
                onPrevMonth={onPrevMonth}
                prevMonthIcon={prevMonthIcon}
                nextMonthIcon={nextMonthIcon}
                minDateTime={minDateTime}
                maxDateTime={maxDateTime}
                timezone={timezone}
                {...(calendarTestsProps ?? {})}
              />
            </div>
          </FocusTrap>
        </Popper>
      )}
    </FormField>
  );
};
