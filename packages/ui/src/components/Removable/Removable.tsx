'use client';

import type * as React from 'react';
import { Icon24Cancel } from '@spaces-ui/icons';
import { classNames } from '@spaces-ui/utils';
import { usePlatform } from '../../hooks/usePlatform';
import { getTextFromChildren } from '../../lib/children';
import type { HTMLAttributesWithRootRef } from '../../types';
import { IconButton } from '../IconButton/IconButton';
import { RootComponent } from '../RootComponent/RootComponent';
import { RemovableIos } from './RemovableIos';
import styles from './Removable.module.css';
import stylesFormItemGlobal from '../FormItem/FormItem.global.module.css';
import stylesIconButtonGlobal from '../IconButton/IconButton.global.module.css';

export interface RemovableProps {
  /**
   * Text of the cell remove button. Visually hidden everywhere except iOS. On iOS it appears in the sliding remove button.
   */
  removePlaceholder?: React.ReactNode | undefined;
  /**
   * Handler called when the remove control is clicked.
   */
  onRemove?: ((e: React.MouseEvent, rootEl?: HTMLElement | null) => void) | undefined;
  /**
   * Sets the `data-testid` attribute of the button that reveals the remove button (iOS only).
   */
  toggleButtonTestId?: string | undefined;
  /**
   * Sets the `data-testid` attribute of the remove button.
   */
  removeButtonTestId?: string | undefined;
  /**
   * Disables interaction with the component.
   */
  disabled?: boolean | undefined;
}
/* eslint-disable jsdoc/require-jsdoc */
interface RemovableCommonOwnProps
  extends Pick<
    RemovableOwnProps,
    'noPadding' | 'children' | 'removeButtonTestId' | 'disabled' | 'indent'
  > {
  removePlaceholderString?: string | undefined;
  onRemoveClick: (e: React.MouseEvent) => void;
}
/* eslint-enable jsdoc/require-jsdoc */

const RemovableCommon = ({
  noPadding,
  children,
  removePlaceholderString,
  onRemoveClick,
  removeButtonTestId,
  disabled,
  indent,
}: RemovableCommonOwnProps) => {
  return (
    <div
      className={classNames(
        styles.content,
        stylesFormItemGlobal.removableContent,
        stylesIconButtonGlobal.iconButtonRemovableContent,
        !noPadding && styles.withPadding,
      )}
    >
      {typeof children === 'function' ? children({ isRemoving: false }) : children}

      {indent ? (
        <div className={classNames(styles.action, styles.indentation)} />
      ) : (
        <IconButton
          activeMode="opacity"
          hoverMode="opacity"
          className={classNames(styles.action, stylesFormItemGlobal.removableAction)}
          onClick={onRemoveClick}
          label={removePlaceholderString}
          data-testid={removeButtonTestId}
          disabled={disabled}
        >
          <Icon24Cancel role="presentation" />
        </IconButton>
      )}
      <span
        className={classNames(styles.offset, stylesFormItemGlobal.removableOffset)}
        aria-hidden
      />
    </div>
  );
};

export interface RemovableIosRenderProps {
  /**
   * Shows the Removable state on iOS when the remove icon is clicked.
   * To imitate iOS behavior, clicking the remove icon does not remove anything:
   * the content shifts left and the real "Delete" button slides in from the right.
   * When the content is shifted, `isRemoving = true`.
   */
  isRemoving: boolean;
}

interface RemovableOwnProps
  extends Omit<HTMLAttributesWithRootRef<HTMLDivElement>, 'children'>,
    RemovableProps {
  /**
   * Remove button placement.
   */
  align?: 'start' | 'center' | undefined;
  /**
   * Hides the button but keeps the gap.
   * @since 5.4.0
   */
  indent?: boolean | undefined;
  /**
   * Removes the base paddings for the base platform.
   */
  noPadding?: boolean | undefined;
  /**
   * Content. You can pass a render function.
   */
  children?:
    | React.ReactNode
    | ((renderProps: RemovableIosRenderProps) => React.ReactNode)
    | undefined;
}

export const Removable = ({
  children,
  onRemove,
  removePlaceholder = 'Delete',
  align = 'center',
  indent = false,
  toggleButtonTestId,
  removeButtonTestId,
  disabled,
  noPadding,
  ...restProps
}: RemovableOwnProps): React.ReactNode => {
  const platform = usePlatform();

  const onRemoveClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onRemove?.(e);
  };

  const removePlaceholderString: string = getTextFromChildren(removePlaceholder);

  return (
    <RootComponent
      {...restProps}
      baseClassName={classNames(
        platform === 'ios' && styles.ios,
        align === 'start' && styles.alignStart,
        indent && styles.indent,
      )}
    >
      {platform === 'ios' ? (
        <RemovableIos
          onRemove={onRemoveClick}
          removePlaceholder={removePlaceholder}
          removePlaceholderString={removePlaceholderString}
          toggleButtonTestId={toggleButtonTestId}
          removeButtonTestId={removeButtonTestId}
          disabled={disabled}
          indent={indent}
        >
          {children}
        </RemovableIos>
      ) : (
        <RemovableCommon
          onRemoveClick={onRemoveClick}
          noPadding={noPadding}
          removeButtonTestId={removeButtonTestId}
          removePlaceholderString={removePlaceholderString}
          disabled={disabled}
          indent={indent}
        >
          {children}
        </RemovableCommon>
      )}
    </RootComponent>
  );
};
