'use client';

import * as React from 'react';
import { classNames, noop } from '@spaces-ui/utils';
import { useAdaptivityWithJSMediaQueries } from '../../hooks/useAdaptivityWithJSMediaQueries';
import { usePlatform } from '../../hooks/usePlatform';
import { Keys, pressedKey } from '../../lib/accessibility';
import { warnOnce } from '../../lib/warnOnce';
import type { HasDataAttribute } from '../../types';
import { ActionSheetContext, type ActionSheetContextType } from '../ActionSheet/ActionSheetContext';
import { Tappable } from '../Tappable/Tappable';
import { Subhead } from '../Typography/Subhead/Subhead';
import { Text } from '../Typography/Text/Text';
import { Title } from '../Typography/Title/Title';
import { ActionSheetItemContext } from './context';
import { isRealClickEvent } from './helpers';
import { Radio } from './subcomponents/Radio/Radio';
import styles from './ActionSheetItem.module.css';

const warn = warnOnce('ActionSheetItem');

export interface ActionSheetItemProps
  extends React.HTMLAttributes<HTMLElement>,
    React.AnchorHTMLAttributes<HTMLElement>,
    HasDataAttribute,
    Pick<React.InputHTMLAttributes<HTMLInputElement>, 'name' | 'checked' | 'value'> {
  /**
   * Defines the look of the action item.
   *
   * > The `"cancel"` value is deprecated and will be removed in a future major version.
   * > Use the `ActionSheetDefaultIosCloseItem` component or pass props through `slotProps.iosCloseItem` in `ActionSheet`.
   */
  mode?: 'default' | 'destructive' | 'cancel' | undefined;
  /**
   * If set, the item is used as a link.
   */
  href?: string | undefined;
  /**
   * The `target` attribute of the `<a>` tag.
   */
  target?: string | undefined;
  /**
   * Icon or another React element shown before the main content.
   */
  before?: React.ReactNode | undefined;
  /**
   * Icon or another React element shown after the main content.
   */
  after?: React.ReactNode | undefined;
  /**
   * Additional information shown next to the main content.
   */
  meta?: React.ReactNode | undefined;
  /**
   * Slot for a hint or helper text.
   */
  subtitle?: React.ReactNode | undefined;
  /**
   * By default, clicking an option calls the `onClose` function passed to `ActionSheet`; this prop
   * disables that behavior.
   */
  autoCloseDisabled?: boolean | undefined;
  /**
   * Makes the item selectable (shows a radio button).
   */
  selectable?: boolean | undefined;
  /**
   * Disables interaction with the component.
   */
  disabled?: boolean | undefined;
  /**
   * All text elements take several lines if needed.
   */
  multiline?: boolean | undefined;
  /**
   * By default, `onClick` is called after the hide animation ends and after `onClose` is called.
   * As a result, fields like `currentTarget` in the event object are undefined.
   * If you need the event object at the moment of the click, use `onImmediateClick`.
   */
  onClick?: React.MouseEventHandler<HTMLElement> | undefined;
  /**
   * Click handler called at the moment of the click (unlike `onClick`).
   */
  onImmediateClick?: React.MouseEventHandler<HTMLElement> | undefined;
  /**
   * Icon for the `selectable` mode.
   */
  iconChecked?: React.ReactNode | undefined;
  /**
   * Separates `ActionItem` from `CancelItem` to determine
   * what closed `ActionSheet`. Used in `ActionSheet.onClose()`.
   *
   * @deprecated The prop is deprecated and will be removed in a future major version.
   * Use the `ActionSheetDefaultIosCloseItem` component or pass props through `slotProps.iosCloseItem` in `ActionSheet`.
   */
  isCancelItem?: boolean | undefined;
}

/**
 * @see https://spaces-ui.github.io/ui/components/action-sheet#action-sheet-item
 */
export const ActionSheetItem = ({
  children,
  autoCloseDisabled = false,
  mode = 'default',
  meta,
  subtitle,
  before,
  after,
  selectable,
  value,
  name,
  checked,
  defaultChecked,
  onChange,
  onClick,
  onImmediateClick,
  multiline = false,
  iconChecked,
  isCancelItem: isCancelItemProp,
  ...restProps
}: ActionSheetItemProps): React.ReactNode => {
  const platform = usePlatform();
  const {
    onItemClick = () => noop,
    mode: actionSheetMode,
    onClose: onActionSheetClose,
  } = React.useContext<ActionSheetContextType<HTMLElement>>(ActionSheetContext);
  const { isCancelItem: isCancelItemFromContext } = React.useContext(ActionSheetItemContext);
  const { density } = useAdaptivityWithJSMediaQueries();

  if (process.env.NODE_ENV === 'development') {
    if (mode === 'cancel') {
      warn(
        'The `mode="cancel"` prop is deprecated and will be removed in a future major version. Use the `ActionSheetDefaultIosCloseItem` component or pass props through `slotProps.iosCloseItem` in `ActionSheet`.',
      );
    }
    if (isCancelItemProp) {
      warn(
        'The `isCancelItem` prop is deprecated and will be removed in a future major version. Use the `ActionSheetDefaultIosCloseItem` component or pass props through `slotProps.iosCloseItem` in `ActionSheet`.',
      );
    }
  }

  const isCancelItem = isCancelItemFromContext || !!isCancelItemProp;

  const isModeCancel = mode === 'cancel' || isCancelItemFromContext;

  const Component: React.ElementType | undefined = selectable ? 'label' : undefined;

  const isRich = subtitle || meta || selectable;
  const isCentered = !isRich && !before && platform === 'ios';

  const onItemClickHandler = React.useCallback(
    (e: React.MouseEvent) => {
      onItemClick({
        action: onClick,
        immediateAction: onImmediateClick,
        autoClose: !autoCloseDisabled,
        isCancelItem,
      })?.(e);
    },
    [autoCloseDisabled, isCancelItem, onClick, onImmediateClick, onItemClick],
  );

  const onKeyDown: React.KeyboardEventHandler<HTMLElement> = React.useCallback(
    (event) => {
      if (pressedKey(event) === Keys.ENTER) {
        onActionSheetClose?.('keydown-item');
      }
    },
    [onActionSheetClose],
  );

  const onItemClickImpl: React.MouseEventHandler<HTMLElement> = React.useCallback(
    (event) => {
      if (selectable) {
        if (isRealClickEvent(event)) {
          onItemClickHandler(event);
        }
      } else {
        onItemClickHandler(event);
      }
    },
    [onItemClickHandler, selectable],
  );

  return (
    <Tappable
      {...(Component && { Component })}
      {...restProps}
      onClick={onItemClickImpl}
      activeMode={platform === 'ios' ? styles.active : undefined}
      baseClassName={classNames(
        styles.host,
        platform === 'ios' && styles.ios,
        isModeCancel && styles.modeCancel,
        mode === 'destructive' && styles.modeDestructive,
        density === 'compact' && styles.densityCompact,
        isRich && styles.rich,
        actionSheetMode === 'menu' && styles.menu,
        restProps.disabled && styles.disabled,
      )}
      onKeyDown={onKeyDown}
    >
      {before && <div className={styles.before}>{before}</div>}
      <div className={classNames(styles.container, !multiline && styles.ellipsis)}>
        <div className={classNames(styles.content, isCentered && styles.centered)}>
          {platform === 'ios' ? (
            <Title
              className={styles.children}
              weight={isModeCancel ? '2' : '3'}
              level={isCentered ? '2' : '3'}
            >
              {children}
            </Title>
          ) : (
            <Text className={styles.children}>{children}</Text>
          )}
          {meta && <Text className={styles.meta}>{meta}</Text>}
        </div>
        {subtitle && <Subhead className={styles.subtitle}>{subtitle}</Subhead>}
      </div>
      {(selectable || after) && (
        <div className={styles.after}>
          {after}
          {selectable && (
            <Radio
              name={name}
              value={value}
              onChange={onChange}
              defaultChecked={defaultChecked}
              checked={checked}
              disabled={restProps.disabled}
            >
              {iconChecked}
            </Radio>
          )}
        </div>
      )}
    </Tappable>
  );
};
