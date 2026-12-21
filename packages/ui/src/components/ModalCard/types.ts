import type { UIEvent } from 'react';
import type { NavIdProps } from '../../lib/getNavId';
import type { UseBottomSheetHandlers } from '../../lib/sheet';
import type { ModalCardBaseProps } from '../ModalCardBase/ModalCardBase';

export type ModalCardCloseReason =
  | 'click-overlay'
  | 'click-close-button'
  | 'escape-key'
  | 'swipe-down';

export interface ModalCardProps
  extends NavIdProps,
    Omit<ModalCardBaseProps, 'id' | 'onClose' | 'onTransitionEnd' | keyof UseBottomSheetHandlers> {
  /**
   * Visibility state.
   *
   * @default false
   */
  open?: boolean | undefined;
  /**
   * Whether to keep the component in the DOM with `open={false}`.
   *
   * @default false
   */
  keepMounted?: boolean | undefined;
  /**
   * Disables focusing an interactive element after the modal opens.
   *
   * > Make sure to set focus somewhere in the modal after it opens with the `onOpened` event, otherwise closing with `Esc` will not work.
   */
  noFocusToDialog?: boolean | undefined;
  /**
   * `data-testid` for the overlay.
   */
  modalOverlayTestId?: string | undefined;
  /**
   * Called when the modal starts opening.
   */
  onOpen?: VoidFunction | undefined;
  /**
   * Called when the modal has fully opened.
   */
  onOpened?: VoidFunction | undefined;
  /**
   * Called when the modal starts closing.
   */
  onClose?: ((reason: ModalCardCloseReason, event?: UIEvent<HTMLElement>) => void) | undefined;
  /**
   * Called when the modal has fully closed.
   */
  onClosed?: VoidFunction | undefined;
  /**
   * Disables focus trapping.
   *
   * Use it when one modal opens on top of another, so the two `FocusTrap`s do not conflict.
   */
  disableFocusTrap?: boolean | undefined;
  /**
   * Disables showing and interacting with the modal backdrop.
   */
  disableModalOverlay?: boolean | undefined;
  /**
   * Disables the modal open animation.
   */
  disableOpenAnimation?: boolean | undefined;
  /**
   * Disables the modal close animation.
   */
  disableCloseAnimation?: boolean | undefined;
  /**
   * Controls returning focus when the popup closes.
   * @default true
   */
  restoreFocus?: boolean | (() => boolean | HTMLElement) | undefined;
}
