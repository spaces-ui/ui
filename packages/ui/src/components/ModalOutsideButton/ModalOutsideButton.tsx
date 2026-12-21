import type * as React from 'react';
import { Tappable, type TappableOmitProps } from '../Tappable/Tappable';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden';
import styles from './ModalOutsideButton.module.css';

export interface ModalOutsideButtonProps extends TappableOmitProps {
  /**
   * Text for screen readers.
   */
  'aria-label'?: string | undefined;
  /**
   * `20px` icons are recommended.
   */
  'children': React.ReactNode;
}

/**
 * @see https://spaces-ui.github.io/ui/components/modal-outside-button
 */
export const ModalOutsideButton = ({
  children,
  'aria-label': ariaLabel,
  ...restProps
}: ModalOutsideButtonProps) => {
  return (
    <Tappable
      baseClassName={styles.host}
      activeMode={styles.active}
      hoverMode={styles.hover}
      {...restProps}
    >
      {ariaLabel && <VisuallyHidden>{ariaLabel}</VisuallyHidden>}
      {children}
    </Tappable>
  );
};
