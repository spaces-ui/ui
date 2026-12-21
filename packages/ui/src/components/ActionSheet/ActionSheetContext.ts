import * as React from 'react';
import type { ActionSheetOnCloseReason } from './ActionSheet';

export type ActionType<T> = (event: React.MouseEvent<T>) => void;

export type ItemClickHandler<T extends Element = Element> = (options: {
  /**
   * Action run after the hide animation ends and after onClose is called.
   * As a result, fields like `currentTarget` in the event object are undefined.
   * If you need the event object at the moment of the click, use `immediateAction`.
   */
  action: ActionType<T> | undefined;
  /**
   * Action run at the moment of the click (unlike `action`).
   */
  immediateAction: ActionType<T> | undefined;
  /**
   * Whether to close `ActionSheet` automatically.
   */
  autoClose: boolean;
  /**
   * Whether the item is a cancel button.
   */
  isCancelItem: boolean;
}) => (event: React.MouseEvent) => void;

export type ActionSheetContextType<T extends Element = Element> = {
  /**
   * Item click handler.
   */
  onItemClick?: ItemClickHandler<T> | undefined;
  /**
   * `ActionSheet` close handler.
   */
  onClose?: ((onCloseReason: ActionSheetOnCloseReason) => void) | undefined;
  /**
   * `ActionSheet` display mode.
   */
  mode?: 'sheet' | 'menu' | undefined;
};

export const ActionSheetContext: React.Context<ActionSheetContextType<any>> = React.createContext(
  {},
);
