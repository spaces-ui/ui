import type { CSSProperties, ReactNode, Ref, UIEvent } from 'react';
import type { NavIdProps } from '../../lib/getNavId';
import type { HTMLAttributesWithRootRef, LiteralUnion } from '../../types';

export type ModalPageCloseReason =
  | 'click-overlay'
  | 'click-close-button'
  | 'escape-key'
  | 'swipe-down';

type OmittedStyleAttribute = {
  /**
   * Extra styles.
   */
  style?: Omit<CSSProperties, 'height' | 'maxWidth' | 'maxHeight'> | undefined;
};

export interface ModalPageProps
  extends NavIdProps,
    Omit<HTMLAttributesWithRootRef<HTMLDivElement>, 'id' | 'style'>,
    OmittedStyleAttribute {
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
   * Modal page header, `<ModalPageHeader />`.
   */
  header?: ReactNode | undefined;
  /**
   * Modal page footer.
   *
   * ```tsx
   * <>
   *   <Separator />
   *   <Box padding="system">
   *     <Button>Button</Button>
   *   </Box>
   * </>
   * ```
   */
  footer?: ReactNode | undefined;
  /**
   * Sets the maximum content width on desktop.
   */
  size?: LiteralUnion<
    's' | 'm' | 'l' | 'auto' | 'fit-content' | 'max-content' | 'min-content',
    string | number
  >;
  /**
   * Sets a fixed modal height.
   * Accepts a number in pixels or a string, including percentages like "50%".
   * On mobile, 'settlingHeight' is calculated relative to the given height.
   */
  height?: string | number | undefined;
  /**
   * Percentage to which the modal page initially opens.
   *
   * > ⚠️ Use the following values: `25`, `50`, `75`, `100`.
   * > Values `< 25` are clamped to `25`, values `> 75` are clamped to `75`.
   *
   * Ignored when `dynamicContentHeight` is on.
   */
  settlingHeight?: number | undefined;
  /**
   * Set this prop if the content height of the modal page may change.
   */
  dynamicContentHeight?: boolean | undefined;
  /**
   * Disables focusing an interactive element after the modal opens.
   *
   * > Make sure to set focus somewhere in the modal after it opens with the `onOpened` event, otherwise closing with `Esc` will not work.
   */
  noFocusToDialog?: boolean | undefined;
  /**
   * Hides the close button (useful on iOS, where a close button can be drawn inside the modal).
   */
  hideCloseButton?: boolean | undefined;
  /**
   * `data-testid` for the modal content.
   */
  modalContentTestId?: string | undefined;
  /**
   * Returns the DOM element of the modal content.
   */
  getModalContentRef?: Ref<HTMLDivElement> | undefined;
  /**
   * `data-testid` for the overlay.
   */
  modalOverlayTestId?: string | undefined;
  /**
   * `data-testid` for the close button.
   */
  modalDismissButtonTestId?: string | undefined;
  /**
   * Text for screen readers.
   */
  modalDismissButtonLabel?: string | undefined;
  /**
   * Disables closing the modal page (swipe, the `ESC` key, clicking the backdrop).
   *
   * ⚠️ WARNING: this option hurts the user experience.
   */
  preventClose?: boolean | undefined;
  /**
   * Disables expanding and closing the panel on mobile.
   */
  disableContentPanningGesture?: boolean | undefined;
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
  onClose?: ((reason: ModalPageCloseReason, event?: UIEvent<HTMLElement>) => void) | undefined;
  /**
   * Called when the modal has fully closed.
   */
  onClosed?: VoidFunction | undefined;
  /**
   * Controls below the close button.
   *
   * Available only in `compact` mode. Size 20 icons wrapped in ModalOutsideButton are recommended.
   *
   */
  outsideButtons?: React.ReactNode | undefined;
  /**
   * Controls returning focus when the popup closes.
   * @default true
   */
  restoreFocus?: boolean | (() => boolean | HTMLElement) | undefined;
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
}
