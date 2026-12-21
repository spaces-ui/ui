'use client';

import type * as React from 'react';
import { Icon20Cancel, Icon24Dismiss } from '@spaces-ui/icons';
import { classNames, hasReactNode } from '@spaces-ui/utils';
import { useAdaptivityWithJSMediaQueries } from '../../hooks/useAdaptivityWithJSMediaQueries';
import { usePlatform } from '../../hooks/usePlatform';
import type { HTMLAttributesWithRootRef } from '../../types';
import { AdaptivityContext } from '../AdaptivityProvider/AdaptivityContext';
import { ModalOutsideButton } from '../ModalOutsideButton/ModalOutsideButton';
import { ModalOutsideButtons } from '../ModalOutsideButtons/ModalOutsideButtons';
import { RootComponent } from '../RootComponent/RootComponent';
import { Spacing } from '../Spacing/Spacing';
import { Tappable } from '../Tappable/Tappable';
import { Subhead } from '../Typography/Subhead/Subhead';
import { Title } from '../Typography/Title/Title';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden';
import styles from './ModalCardBase.module.css';

export interface ModalCardBaseProps
  extends Omit<HTMLAttributesWithRootRef<HTMLDivElement>, 'title'> {
  /**
   * Icon.
   *
   * Can be an icon component, for example `<Icon56MoneyTransferOutline />`, or `<Avatar size={72} src="" />`.
   */
  icon?: React.ReactNode | undefined;

  /**
   * Card title.
   */
  title?: React.ReactNode | undefined;
  /**
   * Changes the tag used for the title.
   */
  titleComponent?: React.ElementType | undefined;
  /**
   * Sets an id for the title. Used to link the modal and the title via aria-labelledby, giving the modal its name from the title.
   */
  titleId?: string | undefined;

  /**
   * Description.
   */
  description?: React.ReactNode | undefined;
  /**
   * Changes the tag used for the description.
   */
  descriptionComponent?: React.ElementType | undefined;

  /**
   * Action buttons. Takes [`Button`](https://spaces-ui.github.io/ui/components/button) with:
   *
   * - `size="l" mode="primary" stretched`
   * - `size="l" mode="secondary" stretched`.
   *
   * For a set of buttons, use [`ButtonGroup`](https://spaces-ui.github.io/ui/components/button-group) with:
   *
   * - `gap="s" mode="horizontal" stretched`
   * - `gap="m" mode="vertical" stretched`.
   */
  actions?: React.ReactNode | undefined;
  /**
   * Modal close handler.
   */
  onClose?: VoidFunction | undefined;

  /**
   * Close button text. Makes the button accessible to assistive technologies.
   */
  dismissLabel?: string | undefined;

  /**
   * Sets the maximum content width for the desktop version.
   */
  size?: number | undefined;

  /**
   * Sets the `data-testid` attribute of the close button.
   */
  modalDismissButtonTestId?: string | undefined;
  /**
   * Close button placement (inside or outside the popout).
   *
   * Available only in `compact` mode.
   *
   * On `iOS` in `regular` mode `inside` is always on.
   *
   * ⚠️ WARNING: `none` hides the close cross, which hurts the user experience.
   */
  dismissButtonMode?: 'inside' | 'outside' | 'none' | undefined;
  /**
   * Disables closing the modal page (swipe, the `ESC` key, clicking the backdrop).
   *
   * ⚠️ WARNING: this option hurts the user experience.
   */
  preventClose?: boolean | undefined;
  /**
   * Controls below the close button.
   *
   * Available only in `compact` mode. Size 20 icons wrapped in ModalOutsideButton are recommended.
   *
   */
  outsideButtons?: React.ReactNode | undefined;
}

/**
 * @see https://spaces-ui.github.io/ui/components/modal-card-base
 */
export const ModalCardBase = ({
  icon,
  title,
  titleComponent = 'span',
  description,
  descriptionComponent = 'span',
  children,
  actions,
  onClose,
  dismissLabel = 'Close',
  size: sizeProp,
  modalDismissButtonTestId,
  dismissButtonMode = 'outside',
  preventClose,
  outsideButtons,
  titleId,
  ...restProps
}: ModalCardBaseProps): React.ReactNode => {
  const platform = usePlatform();
  const { isDesktop } = useAdaptivityWithJSMediaQueries();

  const size = isDesktop ? sizeProp : undefined;
  const withSafeZone =
    !icon &&
    (dismissButtonMode === 'inside' ||
      (platform === 'ios' && !isDesktop && dismissButtonMode !== 'none'));

  const hasTitle = hasReactNode(title);
  const hasDescription = hasReactNode(description);
  return (
    <RootComponent
      {...restProps}
      baseClassName={classNames(
        platform === 'ios' && styles.ios,
        isDesktop && styles.desktop,
        withSafeZone && styles.withSafeZone,
      )}
      baseStyle={{
        maxWidth: size,
      }}
    >
      <div className={styles.container}>
        {hasReactNode(icon) && <div className={styles.icon}>{icon}</div>}
        {hasReactNode(title) && (
          <Title
            id={titleId}
            level="2"
            weight="2"
            className={styles.title}
            Component={titleComponent}
          >
            {title}
          </Title>
        )}
        {hasTitle && hasDescription && <Spacing size={8} />}
        {hasDescription && (
          <AdaptivityContext.Provider value={{ density: 'regular' }}>
            <Subhead className={styles.description} Component={descriptionComponent}>
              {description}
            </Subhead>
          </AdaptivityContext.Provider>
        )}

        {children}

        {hasReactNode(actions) && <div className={styles.actions}>{actions}</div>}

        {isDesktop && (dismissButtonMode === 'outside' || outsideButtons) && (
          <ModalOutsideButtons>
            {dismissButtonMode === 'outside' && (
              <ModalOutsideButton
                aria-label={dismissLabel}
                data-testid={modalDismissButtonTestId}
                onClick={onClose}
              >
                <Icon20Cancel />
              </ModalOutsideButton>
            )}
            {outsideButtons}
          </ModalOutsideButtons>
        )}

        {(dismissButtonMode === 'inside' ||
          (platform === 'ios' && !isDesktop && dismissButtonMode !== 'none')) && (
          <Tappable
            className={styles.dismiss}
            onClick={onClose}
            hoverMode="opacity"
            activeMode="opacity"
            data-testid={modalDismissButtonTestId}
          >
            <VisuallyHidden>{dismissLabel}</VisuallyHidden>
            {platform === 'ios' ? <Icon24Dismiss /> : <Icon20Cancel />}
          </Tappable>
        )}
      </div>
    </RootComponent>
  );
};
