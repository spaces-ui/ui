import type {
  FloatingPositionStrategy,
  Placement,
  UseFloatingData,
  UseFloatingMiddleware,
  UseFloatingRefs,
} from '../types/common';

export type InteractiveTriggerType = 'click' | 'hover' | 'focus';

export type ManualTriggerType = 'manual';

export type TriggerType = ManualTriggerType | InteractiveTriggerType | InteractiveTriggerType[];

export type RestoreFocusType = boolean | 'anchor-element' | HTMLElement;

export type ShownChangeReason =
  | 'click-outside'
  | 'escape-key'
  | 'click'
  | 'hover'
  | 'focus'
  | 'callback';

export type OnShownChange = (shown: boolean, reason?: ShownChangeReason) => void;

export interface UseFloatingWithInteractionsProps {
  placement?: Placement | undefined;
  /** @private */
  ignoreClickOutside?: ((event: MouseEvent) => boolean) | undefined;
  /** @private */
  ignoreIframeClickOutside?: (() => boolean) | undefined;
  /**
   * Positioning strategy of the popup element.
   *
   * - `"fixed"` - positioned with `position: fixed`. The default
   * - `"absolute"` - positioned with `position: absolute`, relative to the nearest element with `position: relative`
   *
   * > `strategy="absolute"` is recommended with `usePortal={false}`. Do not forget to wrap it in an element with `position: relative`
   */
  strategy?: FloatingPositionStrategy | undefined;
  middlewares?: UseFloatingMiddleware[] | undefined;
  hideUntilPositioned?: boolean | undefined;
  /**
   * How the popup element is triggered.
   *
   * - `"click"` – shown/hidden only on click.
   * - `"hover"` – shown/hidden on mouse enter/leave.
   * - `"focus"` – shown/hidden on focus/blur.
   * - `"manual"` – shown/hidden only via the `shown` prop. `onShownChange`
   *    is called on a click outside the target and popup elements, and on the
   *    ESC.
   *
   * > ⚠️ On touch devices `"hover"` works like `"click"`, except that
   * > it does not close on a second click on the target element. To close it, click
   * > outside the target element and the dropdown.
   *
   * **Avoid using `trigger="hover"` as the only activation mechanism, since keyboard or screen reader users will not be able to use the component**
   */
  trigger?: TriggerType | undefined;
  /**
   * Number of milliseconds after which the popup element is shown/hidden
   * on hover.
   *
   * > To set different show and hide times, pass an array `[<show>, <hide>]`.
   *
   * > Used only with `trigger="hover"`.
   */
  hoverDelay?: number | [number, number] | undefined;
  /**
   * With `trigger="hover"`, closes the popup element when the target element is clicked.
   */
  closeAfterClick?: boolean | undefined;
  /**
   * Blocks state changes.
   */
  disabled?: boolean | undefined;
  /**
   * Disables interaction with the popup element.
   */
  disableInteractive?: boolean | undefined;
  /**
   * Disables closing on a click outside the target and popup elements.
   */
  disableCloseOnClickOutside?: boolean | undefined;
  /**
   * Disables closing with the ESC key.
   */
  disableCloseOnEscKey?: boolean | undefined;
  /**
   * Initial state of the popup element.
   */
  defaultShown?: boolean | undefined;
  /**
   * If passed, the popup element is shown/hidden depending on its value.
   */
  shown?: boolean | undefined;
  /**
   * Called on every visibility change of the popup element.
   */
  onShownChange?: OnShownChange | undefined;
  /**
   * Called on every visibility change of the popup element, after the animation ends.
   */
  onShownChanged?: OnShownChange | undefined;
}

export type ReferenceProps<T = HTMLElement> = Omit<
  React.HTMLAttributes<T>,
  keyof React.DOMAttributes<T>
> &
  Pick<React.DOMAttributes<T>, 'onMouseOver' | 'onMouseLeave' | 'onClick' | 'onFocus' | 'onBlur'>;

export type FloatingProps<T = HTMLElement> = Omit<
  React.HTMLAttributes<T>,
  keyof React.DOMAttributes<T> | 'style'
> & { style: React.CSSProperties } & Pick<
    React.DOMAttributes<T>,
    'onMouseOver' | 'onMouseLeave' | 'onClick' | 'onAnimationStart' | 'onAnimationEnd'
  >;

export interface UseFloatingWithInteractionsReturn<T extends HTMLElement = HTMLElement> {
  placement: Placement;
  shown: boolean;
  willBeHide: boolean;
  refs: UseFloatingRefs<T>;
  referenceProps: ReferenceProps<T>;
  floatingProps: FloatingProps<T>;
  middlewareData: UseFloatingData['middlewareData'];
  onClose: (this: void) => void;
  onClickOutside: (this: void) => void;
  onEscapeKeyDown?: ((this: void) => void) | undefined;
  onRestoreFocus: (restoreFocus?: RestoreFocusType) => boolean | HTMLElement;
}
