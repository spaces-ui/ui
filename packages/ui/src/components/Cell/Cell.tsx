'use client';

import * as React from 'react';
import { classNames } from '@spaces-ui/utils';
import type { SwappedItemRange } from '../../hooks/useDraggableWithDomApi';
import { useExternRef } from '../../hooks/useExternRef';
import { usePlatform } from '../../hooks/usePlatform';
import type { HasRootRef } from '../../types';
import { Removable, type RemovableProps } from '../Removable/Removable';
import { SimpleCell, type SimpleCellProps } from '../SimpleCell/SimpleCell';
import { CellCheckbox, type CellCheckboxProps } from './CellCheckbox/CellCheckbox';
import { CellDragger } from './CellDragger/CellDragger';
import { DEFAULT_DRAGGABLE_LABEL } from './constants';
import styles from './Cell.module.css';
import stylesFormItemGlobal from '../FormItem/FormItem.global.module.css';

export interface CellProps
  extends Omit<SimpleCellProps, 'getRootRef' | 'ref'>,
    RemovableProps,
    HasRootRef<HTMLDivElement> {
  /**
   * Cell display mode:
   *
   * - "removable": adds a remove button
   * - "selectable": adds a checkbox for selection.
   */
  mode?: 'removable' | 'selectable' | undefined;
  /**
   * In drag mode the cell stops reacting to clicks, i.e. The passed `onClick` is not called.
   */
  draggable?: boolean | undefined;
  /**
   * Name of the `input` in `selectable` mode.
   */
  name?: string | undefined;
  /**
   * In `selectable` mode, reacts to incoming `checked` values as a controlled component.
   */
  checked?: boolean | undefined;
  /**
   * In `selectable` mode, reacts to incoming `defaultChecked` values as an uncontrolled component.
   */
  defaultChecked?: boolean | undefined;
  /**
   * Handler called when dragging ends.
   * **Important:** drag mode does not change the order of cells in the DOM. The handler receives an object with `from` and `to` fields.
   * These numbers tell the developer from which index to which the item moved. The sandbox
   * has a working example that handles these numbers and re-renders the list.
   */
  onDragFinish?: ((swappedItemRange: SwappedItemRange) => void) | undefined;
  /**
   * Text of the cell drag button.
   */
  draggerLabel?: string | undefined;
  /**
   * Sets the `data-testid` attribute of the cell drag button.
   */
  draggerTestId?: string | undefined;
}

/**
 * @see https://spaces-ui.github.io/ui/components/cell
 */
export const Cell: React.FC<CellProps> & {
  Checkbox: typeof CellCheckbox;
} = ({
  mode,
  onRemove,
  removePlaceholder = 'Delete',
  onDragFinish,
  before,
  after,
  disabled,
  draggable,
  Component: ComponentProps,
  onChange,
  name,
  value,
  checked,
  defaultChecked,
  getRootRef,
  ref: refProp,
  draggerLabel = DEFAULT_DRAGGABLE_LABEL,
  className,
  style,
  toggleButtonTestId,
  removeButtonTestId,
  draggerTestId,
  href: hrefProp,
  ...restProps
}: CellProps) => {
  const [dragging, setDragging] = React.useState(false);
  const selectable = mode === 'selectable';
  const removable = mode === 'removable';
  const Component = selectable ? 'label' : ComponentProps;
  const href = selectable ? undefined : hrefProp;

  const platform = usePlatform();

  const rootElRef = useExternRef(getRootRef, refProp);

  const dragger = draggable ? (
    <CellDragger
      elRef={rootElRef}
      className={classNames(styles.dragger, !before && !selectable && styles.controlNoBefore)}
      onDragStateChange={setDragging}
      onDragFinish={onDragFinish}
      data-testid={draggerTestId}
    >
      {draggerLabel}
    </CellDragger>
  ) : null;

  let checkbox;
  if (selectable) {
    const checkboxProps: CellCheckboxProps = {
      name,
      value,
      defaultChecked,
      checked,
      disabled,
      onChange,
    };
    checkbox = (
      <CellCheckbox
        className={classNames(styles.checkbox, !before && styles.controlNoBefore)}
        {...checkboxProps}
      />
    );
  }

  const hasActive = !disabled && !dragging;

  const cellClasses = classNames(
    styles.host,
    stylesFormItemGlobal.formItemChildHost,
    dragging && styles.dragging,
    platform === 'ios' && styles.ios,
    removable && styles.removable,
    removable && stylesFormItemGlobal.cellRemovable,
    platform === 'ios' && stylesFormItemGlobal.cellIos,
  );

  const simpleCellProps: SimpleCellProps = {
    hasActive: hasActive,
    hasHover: hasActive && !removable,
    disabled,
    href,
    ...restProps,
    className: styles.content,
    // so that the prop, if undefined, is not present in
    // restProps explicitly as {'Component': undefined} and does not override
    // a possible commonProps.Component = 'a' when merging the two objects, as
    // {...commonProps, ...restProps}
    ...(Component && { Component }),
    before: (
      <React.Fragment>
        {draggable && platform !== 'ios' && dragger}
        {selectable && checkbox}
        {before}
      </React.Fragment>
    ),
    after: (
      <React.Fragment>
        {draggable && platform === 'ios' && dragger}
        {after}
      </React.Fragment>
    ),
  };

  if (removable) {
    return (
      <Removable
        className={classNames(cellClasses, className)}
        style={style}
        getRootRef={rootElRef}
        removePlaceholder={removePlaceholder}
        onRemove={(e) => onRemove?.(e, rootElRef.current)}
        toggleButtonTestId={toggleButtonTestId}
        removeButtonTestId={removeButtonTestId}
        disabled={disabled}
      >
        {platform === 'ios' ? (
          ({ isRemoving }) => {
            return (
              <SimpleCell {...simpleCellProps} {...(isRemoving ? { onClick: undefined } : {})} />
            );
          }
        ) : (
          <SimpleCell {...simpleCellProps} />
        )}
      </Removable>
    );
  }

  return (
    <div className={classNames(cellClasses, className)} style={style} ref={rootElRef}>
      <SimpleCell {...simpleCellProps} />
    </div>
  );
};

Cell.Checkbox = CellCheckbox;
