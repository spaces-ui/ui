import type * as React from 'react';
import type { PlacementWithAuto } from '../../lib/floating/types/common';
import type { HasComponent, HasRender, HasRootRef } from '../../types';

export type ToggleRef = Element | null | undefined | React.RefObject<Element | null>;

type UseFocusTrapProps = {
  /**
   * Forcibly disables focus trapping.
   *
   * @default false
   */
  disabled?: boolean | undefined;
  /**
   * Controls autofocus when the popup appears.
   * With `true`, focus moves to the first item.
   * With `root`, focus moves to the root.
   * @default true
   */
  autoFocus?: boolean | 'root' | undefined;
  /**
   * Controls returning focus when the popup closes.
   * @default true
   */
  restoreFocus?: boolean | (() => boolean | HTMLElement) | undefined;
  /**
   * Delay in milliseconds before autofocus when the popup appears.
   * @default 0
   */
  timeout?: number | undefined;
};

export interface SharedDropdownProps
  extends UseFocusTrapProps,
    Omit<React.AllHTMLAttributes<HTMLElement>, keyof UseFocusTrapProps>,
    HasRootRef<HTMLElement>,
    HasComponent,
    HasRender<HTMLElement> {
  /**
   * Popup closing state.
   */
  closing: boolean;
  /**
   * Element next to which the popup appears on desktop.
   * Prefer passing a `RefObject` with current.
   */
  toggleRef: ToggleRef;
  /**
   * Popup placement on desktop.
   * The component picks the best placement itself, but this prop sets the preferred direction.
   */
  placement?: PlacementWithAuto | undefined;
  /**
   * Offset where the given number of units equals pixels.
   * */
  popupOffsetDistance?: number | undefined;
  /**
   * By default, the `onClick` event does not bubble.
   */
  allowClickPropagation?: boolean | undefined;
  /**
   * Called when `Escape` is pressed.
   */
  onClose?: VoidFunction | undefined;
}
