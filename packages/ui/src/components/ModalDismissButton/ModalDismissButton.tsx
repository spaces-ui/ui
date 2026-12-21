import type * as React from 'react';
import { Icon20Cancel } from '@spaces-ui/icons';
import { classNames } from '@spaces-ui/utils';
import {
  ModalOutsideButton,
  type ModalOutsideButtonProps,
} from '../ModalOutsideButton/ModalOutsideButton';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden';
import styles from './ModalDismissButton.module.css';

export interface ModalDismissButtonProps extends Omit<ModalOutsideButtonProps, 'children'> {
  /**
   * Button content.
   */
  children?: React.ReactNode | undefined;
}

/**
 * @see https://spaces-ui.github.io/ui/components/modal-dismiss-button
 */
export const ModalDismissButton = ({
  children = 'Close',
  className,
  ...restProps
}: ModalDismissButtonProps): React.ReactNode => {
  return (
    <ModalOutsideButton className={classNames(styles.host, className)} {...restProps}>
      {children && <VisuallyHidden>{children}</VisuallyHidden>}
      <Icon20Cancel />
    </ModalOutsideButton>
  );
};
