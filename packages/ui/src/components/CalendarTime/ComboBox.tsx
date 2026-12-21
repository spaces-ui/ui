'use client';

import * as React from 'react';
import { type Placement } from '@spaces-ui/floating-ui/core';
import { classNames } from '@spaces-ui/utils';
import { useBooleanState } from '../../hooks/useBooleanState';
import { useExternRef } from '../../hooks/useExternRef';
import { callMultiple } from '../../lib/callMultiple';
import { CustomScrollView } from '../CustomScrollView/CustomScrollView';
import { CustomSelectOption } from '../CustomSelectOption/CustomSelectOption';
import { DropdownIcon } from '../DropdownIcon/DropdownIcon';
import { Input, type InputProps } from '../Input/Input';
import { Popper } from '../Popper/Popper';
import styles from './CalendarTime.module.css';

type Label = {
  /**
   * Value.
   */
  value: string;
  /**
   * Label.
   */
  label: string;
  /**
   * Disabled state.
   */
  disabled?: boolean;
};

type OptionProps = {
  /**
   * Selected value.
   */
  selectedValue: string | number | readonly string[] | undefined;
  /**
   * Option.
   */
  option: Label;
  /**
   * Item click.
   */
  onClickOption?: ((value: string) => void) | undefined;
};

function getScrollParent(node: Node | null): HTMLElement | null {
  if (!(node instanceof HTMLElement)) {
    return null;
  }

  if (node.scrollHeight > node.clientHeight) {
    return node;
  } else {
    return getScrollParent(node.parentNode);
  }
}

function Option({ option, onClickOption, selectedValue }: OptionProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const selected = selectedValue === option.value;

  React.useEffect(() => {
    if (!selected) {
      return;
    }

    const element = ref.current;
    const scrollElement = getScrollParent(ref.current);

    if (!element || !scrollElement) {
      return;
    }

    scrollElement.scrollTo({
      top: element.offsetTop - scrollElement.offsetHeight / 2 + element.offsetHeight / 2,
    });
  }, [selected]);

  return (
    <CustomSelectOption
      getRootRef={ref}
      key={option.value}
      onClick={() => {
        onClickOption?.(option.value);
      }}
      selected={selected}
      disabled={option.disabled}
      textNoWrap
    >
      {option.label}
    </CustomSelectOption>
  );
}

type ComboBoxProps = InputProps & {
  // eslint-disable-next-line jsdoc/require-jsdoc
  readonly labels?: readonly Label[] | undefined;

  /**
   * Item click.
   */
  onClickOption?: ((value: string) => void) | undefined;
};

export function ComboBox({
  getRootRef,
  ref: refProp,
  onBlur,
  onFocus,
  after,
  labels = [],
  defaultValue,
  slotProps,
  onClickOption,
  ...restProps
}: ComboBoxProps) {
  const ref = useExternRef(getRootRef, refProp);
  const inputRef = useExternRef(slotProps?.input?.getRootRef);

  const [focus, setFocus, setBlur] = useBooleanState(false);

  const [popperPlacement, setPopperPlacement] = React.useState<Placement>('bottom');

  const labelsElements = focus
    ? labels.map((option) => {
        return (
          <Option
            key={option.value}
            onClickOption={onClickOption}
            selectedValue={restProps.value}
            option={option}
          />
        );
      })
    : undefined;

  /**
   * Arrow navigation requires the correct order of items in the list.
   */
  if (popperPlacement.includes('top')) {
    labelsElements?.reverse();
  }

  const preventPopperCloseOnClick = (event: React.MouseEvent<HTMLDivElement>) => {
    event.preventDefault();
  };

  return (
    <>
      <Input
        getRootRef={ref}
        className={
          focus ? (popperPlacement.includes('top') ? styles.inputPopUp : styles.inputPopDown) : ''
        }
        type="text"
        onFocus={callMultiple(setFocus, onFocus)}
        onBlur={callMultiple(setBlur, onBlur)}
        onClick={() => inputRef.current?.focus()}
        after={after || (labels && <DropdownIcon opened={focus} />)}
        slotProps={{
          ...slotProps,
          input: {
            ...slotProps?.input,
            getRootRef: inputRef,
          },
        }}
        {...restProps}
      />

      {focus && labels && (
        <Popper
          targetRef={ref}
          placement={popperPlacement}
          onPlacementChange={setPopperPlacement}
          onMouseDown={preventPopperCloseOnClick}
          className={classNames(
            styles.popper,
            popperPlacement.includes('top') ? styles.popperTop : styles.popperBottom,
          )}
          sameWidth
          autoUpdateOnTargetResize
          flipMiddlewareFallbackAxisSideDirection="none"
          offsetByMainAxis={0}
          usePortal={false}
        >
          <CustomScrollView tabIndex={-1} className={styles.customScroll}>
            {labelsElements}
          </CustomScrollView>
        </Popper>
      )}
    </>
  );
}
