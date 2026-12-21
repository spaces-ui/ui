'use client';

import * as React from 'react';
import { classNames, noop } from '@spaces-ui/utils';
import { mergeStyle } from '../../helpers/mergeStyle';
import { useAdaptivityWithJSMediaQueries } from '../../hooks/useAdaptivityWithJSMediaQueries';
import { usePlatform } from '../../hooks/usePlatform';
import { useStableCallback } from '../../hooks/useStableCallback';
import { useCSSKeyframesAnimationController } from '../../lib/animation';
import type { HasRootRef } from '../../types';
import type { ActionSheetItemProps } from '../ActionSheetItem/ActionSheetItem';
import type { AppRootPortalProps } from '../AppRoot/AppRootPortal';
import { AppRootPortal } from '../AppRoot/AppRootPortal';
import { useScrollLock } from '../AppRoot/ScrollContext';
import { PopoutWrapper } from '../PopoutWrapper/PopoutWrapper';
import { Footnote } from '../Typography/Footnote/Footnote';
import {
  ActionSheetContext,
  type ActionSheetContextType,
  type ItemClickHandler,
} from './ActionSheetContext';
import { ActionSheetDefaultIosCloseItem } from './ActionSheetDefaultIosCloseItem';
import { ActionSheetDropdownMenu } from './ActionSheetDropdownMenu';
import { ActionSheetDropdownSheet } from './ActionSheetDropdownSheet';
import type { SharedDropdownProps } from './types';
import styles from './ActionSheet.module.css';

export type ActionSheetOnCloseReason =
  | 'click-action-item'
  | 'click-cancel-item'
  | 'click-overlay'
  | 'keydown-item'
  | 'escape-key';

export type ActionSheetOnClosedReason = 'action-item' | 'cancel-item' | 'other';

/**
 * @deprecated Since 8.0.0 the argument passed to `onClosed` is deprecated and will be removed in **Spaces UI v10**.
 * Use the `onClose` prop to get the reason the popup was closed.
 */
export interface ActionSheetOnCloseOptions {
  /**
   * Reason the popup element was closed.
   *
   * @deprecated Since 8.0.0 the argument passed to `onClosed` is deprecated and will be removed in **Spaces UI v10**.
   * Use the `onClose` prop to get the reason the popup was closed.
   */
  closedBy: ActionSheetOnClosedReason;
}

export interface ActionSheetProps
  extends Pick<
      SharedDropdownProps,
      | 'toggleRef'
      | 'popupOffsetDistance'
      | 'placement'
      | 'allowClickPropagation'
      | 'timeout'
      | 'restoreFocus'
      | 'autoFocus'
    >,
    Pick<AppRootPortalProps, 'usePortal'>,
    Omit<React.HTMLAttributes<HTMLDivElement>, 'autoFocus' | 'title'> {
  /**
   * Popup title.
   */
  title?: React.ReactNode | undefined;
  /**
   * Popup description, below the title.
   */
  description?: React.ReactNode | undefined;
  /**
   * Popup close handler.
   */
  onClose?: ((reason: ActionSheetOnCloseReason) => void) | undefined;
  /**
   * Popup close handler called after the close animation ends.
   *
   * > Since 8.0.0 the argument passed to this function is deprecated and will be removed in **Spaces UI v10**.
   * > Use the `onClose` prop to get the reason the popup was closed.
   */
  onClosed: (options: ActionSheetOnCloseOptions) => void;
  /**
   * Mobile iOS only.
   */
  iosCloseItem?: React.ReactNode | undefined;
  /**
   * Props that can be passed into the component:
   * - `dropdown`: styles and class of the popup panel in `menu` and `sheet` modes.
   * - `iosCloseItem`: props passed to the cancel button on iOS.
   */
  slotProps?:
    | {
        dropdown?: Pick<SharedDropdownProps, 'style' | 'className'> | undefined;
        iosCloseItem?:
          | (Omit<ActionSheetItemProps, 'mode' | 'isCancelItem'> & HasRootRef<HTMLElement>)
          | undefined;
      }
    | undefined;
  /**
   * Display mode of the component:
   *
   * - `sheet` – shown at the bottom of the screen as a popup, suitable for mobile devices
   * - `menu` – shown as a popup element relative to the anchor element.
   */
  mode?: 'sheet' | 'menu' | undefined;
  /**
   * @deprecated Since 7.3.0. Will be removed in **Spaces UI v9**.
   */
  mount?: boolean | undefined; // TODO [>=9]: remove the unused prop
  /**
   * @deprecated Since 7.3.0. Will be removed in **Spaces UI v9**.
   */
  disabled?: boolean | undefined; // TODO [>=9]: remove the unused prop
}

/**
 * @see https://spaces-ui.github.io/ui/components/action-sheet
 */
export const ActionSheet = ({
  children,
  className,
  title,
  description,
  style,
  iosCloseItem,
  slotProps,
  popupOffsetDistance,
  placement,
  mode: modeProp,
  onClose: onCloseProp,
  onClosed,
  usePortal,
  ...restProps
}: ActionSheetProps): React.ReactNode => {
  const platform = usePlatform();
  const [closedReason, setClosedReason] = React.useState<undefined | ActionSheetOnClosedReason>(
    undefined,
  );
  const onCloseStable = useStableCallback(onCloseProp || noop);

  const onClose = React.useCallback(
    (onCloseReason: ActionSheetOnCloseReason, onClosedReason: ActionSheetOnClosedReason) => {
      onCloseStable(onCloseReason);
      setClosedReason(onClosedReason);
    },
    [onCloseStable],
  );

  const onOverlayClick = React.useCallback(() => onClose('click-overlay', 'other'), [onClose]);

  const actionCallbackRef = React.useRef(noop);

  const [animationState, animationHandlers] = useCSSKeyframesAnimationController(
    closedReason !== undefined ? 'exit' : 'enter',
    {
      onExited() {
        onClosed({ closedBy: closedReason || 'other' });
        actionCallbackRef.current();
        actionCallbackRef.current = noop;
      },
    },
  );

  const { isDesktop } = useAdaptivityWithJSMediaQueries();
  const mode = modeProp ?? (isDesktop ? 'menu' : 'sheet');

  useScrollLock(mode === 'sheet');

  const onItemClick = React.useCallback<ItemClickHandler>(
    ({ action, immediateAction, autoClose, isCancelItem }) =>
      (event) => {
        event.persist();
        immediateAction && immediateAction(event);
        if (autoClose) {
          if (action) {
            actionCallbackRef.current = () => action(event);
          }
          onClose(
            isCancelItem ? 'click-cancel-item' : 'click-action-item',
            isCancelItem ? 'cancel-item' : 'action-item',
          );
        } else {
          action && action(event);
        }
      },
    [onClose],
  );
  const contextValue = React.useMemo<ActionSheetContextType>(
    () => ({ onItemClick, mode, onClose: (reason) => onClose(reason, 'other') }),
    [mode, onClose, onItemClick],
  );

  const DropdownComponent = mode === 'menu' ? ActionSheetDropdownMenu : ActionSheetDropdownSheet;

  const dropdownProps =
    mode === 'menu' ? Object.assign(restProps, { popupOffsetDistance, placement }) : restProps;

  const actionSheet = (
    <ActionSheetContext.Provider value={contextValue}>
      <DropdownComponent
        closing={Boolean(closedReason)}
        role="dialog"
        aria-modal="true"
        autoFocus={animationState === 'entered'}
        {...dropdownProps}
        {...animationHandlers}
        className={classNames(mode === 'menu' && className, slotProps?.dropdown?.className)}
        style={mergeStyle(mode === 'menu' ? style : undefined, slotProps?.dropdown?.style)}
      >
        <div className={styles.contentWrapper}>
          {(title || description) && (
            <div className={styles.header}>
              {title && (
                <Footnote weight="2" className={styles.title}>
                  {title}
                </Footnote>
              )}
              {description && <Footnote className={styles.description}>{description}</Footnote>}
            </div>
          )}
          {children}
        </div>
        {platform === 'ios' && mode === 'sheet' && (
          <div className={styles.closeItemWrapperIos}>
            {iosCloseItem ?? <ActionSheetDefaultIosCloseItem {...slotProps?.iosCloseItem} />}
          </div>
        )}
      </DropdownComponent>
    </ActionSheetContext.Provider>
  );

  return (
    <AppRootPortal usePortal={usePortal}>
      <PopoutWrapper
        noBackground={mode === 'menu'}
        closing={Boolean(closedReason)}
        alignY="bottom"
        className={className}
        style={style}
        onClick={onOverlayClick}
      >
        {actionSheet}
      </PopoutWrapper>
    </AppRootPortal>
  );
};
