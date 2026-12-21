'use client';

import * as React from 'react';
import { useRootRef } from '../../hooks/useExternRef';
import { warnOnce } from '../../lib/warnOnce';
import type {
  AlignType,
  AnchorHTMLAttributesOnly,
  HasDataAttribute,
  HasRootRef,
} from '../../types';
import type { AppRootPortalProps } from '../AppRoot/AppRootPortal';
import { AppRootPortal } from '../AppRoot/AppRootPortal';
import { useScrollLock } from '../AppRoot/ScrollContext';
import type { ButtonProps } from '../Button/Button';
import { PopoutWrapper } from '../PopoutWrapper/PopoutWrapper';
import type { AlertActionProps } from './AlertAction';
import { AlertBase } from './AlertBase';

type AlertActionMode = 'cancel' | 'destructive' | 'default';

export type { AlertActionProps };

export type AlertCloseReason = 'click-overlay' | 'click-item' | 'escape-key' | 'click-close-button';

export interface AlertActionInterface
  extends Pick<ButtonProps, 'Component'>,
    AnchorHTMLAttributesOnly,
    HasDataAttribute {
  /**
   * Option text.
   */
  title: string;
  /**
   * Option click handler. If `autoCloseDisabled` is on,
   * `action` receives an object with a close function
   * that closes it manually.
   */
  action?: ((args?: { close?: VoidFunction }) => void) | undefined;
  /**
   * By default, clicking an option calls the `onClose` function passed to `Alert`; this prop
   * disables that behavior.
   */
  autoCloseDisabled?: boolean | undefined;
  /**
   * Option display mode.
   */
  mode: AlertActionMode;
}

export interface AlertProps
  extends Omit<React.HTMLAttributes<HTMLElement>, 'title' | 'autoFocus'>,
    Pick<AppRootPortalProps, 'usePortal'>,
    HasRootRef<HTMLDivElement> {
  /**
   * Actions layout: vertical or horizontal.
   */
  actionsLayout?: 'vertical' | 'horizontal' | undefined;
  /**
   * Actions alignment.
   */
  actionsAlign?: AlignType | undefined;
  /**
   * List of actions.
   */
  actions?: AlertActionInterface[] | undefined;
  /**
   * Function that renders an action.
   */
  renderAction?: ((props: AlertActionProps) => React.ReactNode) | undefined;
  /**
   * Modal title.
   */
  title?: React.ReactNode | undefined;
  /**
   * Modal description.
   */
  description?: React.ReactNode | undefined;
  /**
   * Modal close handler.
   */
  onClose?: ((reason: AlertCloseReason) => void) | undefined;
  /**
   * Modal close handler called after the animation ends.
   */
  onClosed: VoidFunction;
  /**
   * Close button text. Makes the button accessible to assistive technologies.
   */
  dismissLabel?: string | undefined;
  /**
   * Close button placement (inside or outside the popout)
   * Available only in `compact` mode, not shown on `iOS`.
   *
   * ⚠️ WARNING: `none` hides the close cross, which hurts the user experience.
   */
  dismissButtonMode?: 'inside' | 'outside' | 'none' | undefined;
  /**
   * Sets the `data-testid` attribute of the close button.
   */
  dismissButtonTestId?: string | undefined;
  /**
   * Sets the `data-testid` attribute of the title.
   */
  titleTestId?: string | undefined;
  /**
   * Sets the `data-testid` attribute of the description.
   */
  descriptionTestId?: string | undefined;
  /**
   * By default, the onClick event does not bubble.
   */
  allowClickPropagation?: boolean | undefined;
  /**
   * Controls returning focus when the popup closes.
   * @default true
   */
  restoreFocus?: boolean | (() => boolean | HTMLElement) | undefined;
  /**
   * Controls autofocus when the popup appears.
   * With `true`, focus moves to the first item.
   * With `root`, focus moves to the root.
   * @default true
   */
  autoFocus?: boolean | 'root' | undefined;
}

const warn = warnOnce('Alert');

/**
 * @see https://spaces-ui.github.io/ui/components/alert
 */
export const Alert = ({
  usePortal,
  style,
  className,
  getRootRef: getRootRefProp,
  ref: refProp,
  onClose,
  ...restProps
}: AlertProps): React.ReactNode => {
  const getRootRef = useRootRef(getRootRefProp, refProp);
  const [closing, setClosing] = React.useState(false);

  const close = React.useCallback(() => {
    onClose?.('click-overlay');
    setClosing(true);
  }, [onClose]);

  useScrollLock();

  if (
    process.env.NODE_ENV === 'development' &&
    !restProps.title &&
    !restProps['aria-label'] &&
    !restProps['aria-labelledby']
  ) {
    warn(
      'If "title" is not used, either "aria-label" or "aria-labelledby" must be set (see the axe rule aria-dialog-name)',
    );
  }

  return (
    <AppRootPortal usePortal={usePortal}>
      <PopoutWrapper
        className={className}
        closing={closing}
        style={style}
        onClick={close}
        getRootRef={getRootRef}
      >
        <AlertBase {...restProps} onClose={onClose} closing={closing} setClosing={setClosing} />
      </PopoutWrapper>
    </AppRootPortal>
  );
};
