/* eslint-disable jsdoc/require-jsdoc */

import type { AppRootPortalProps } from '../AppRoot/AppRootPortal';

export type ModalRootActiveModal = string | null;

export type ModalRootCallbackFunction = (modalId: string) => void;

type ModalRootBaseProps = {
  /**
   * Opens the modal with the given id.
   */
  activeModal?: ModalRootActiveModal | undefined;

  /**
   * `data-testid` for the mask.
   */
  modalOverlayTestId?: string | undefined;

  /**
   * Disables focusing the dialog container on open.
   *
   * > Make sure to set focus somewhere in the modal after it opens with the `onOpened` event, otherwise closing with `Esc` will not work.
   */
  noFocusToDialog?: boolean | undefined;

  usePortal?: AppRootPortalProps['usePortal'] | undefined;
  /**
   * Called with its id when the active modal starts opening.
   */
  onOpen?: ModalRootCallbackFunction | undefined;

  /**
   * Called with its id when the active modal has fully opened.
   */
  onOpened?: ModalRootCallbackFunction | undefined;

  /**
   * Called with its id when the active modal starts closing.
   */
  onClose?: ModalRootCallbackFunction | undefined;

  /**
   * Called with its id when the active modal has fully closed.
   */
  onClosed?: ModalRootCallbackFunction | undefined;

  /**
   * Disables showing and interacting with the modal backdrop.
   */
  disableModalOverlay?: boolean | undefined;

  /**
   * Disables the appear animation.
   */
  disableOpenAnimation?: boolean | undefined;
  /**
   * Disables the modal close animation.
   */
  disableCloseAnimation?: boolean | undefined;
};

export interface ModalRootProps extends ModalRootBaseProps {
  children: React.ReactElement | Iterable<React.ReactElement>;
  onOverlayClosed?: (() => void) | undefined;
  onOverlayShowed?: (() => void) | undefined;
}

type ModalRootContextBaseInterface = {
  /**
   * Indicates whether we are in a modal context.
   */
  isInsideModal: boolean;
};

export interface ModalRootContextInterface
  extends ModalRootContextBaseInterface,
    ModalRootBaseProps {}

export interface UseModalRootContext extends ModalRootContextBaseInterface {
  activeModal?: string | null | undefined;
  onClose?: VoidFunction | undefined;
}
