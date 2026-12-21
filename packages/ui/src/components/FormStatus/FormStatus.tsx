import type * as React from 'react';
import { classNames } from '@spaces-ui/utils';
import type { HTMLAttributesWithRootRef } from '../../types';
import { Banner } from '../Banner/Banner';
import stylesGlobal from './FormStatus.global.module.css';
import styles from './FormStatus.module.css';

export interface FormStatusProps extends Omit<HTMLAttributesWithRootRef<HTMLDivElement>, 'title'> {
  /**
   * Display mode of the component.
   */
  mode?: 'default' | 'error' | undefined;
  /**
   * Main text.
   */
  title?: React.ReactNode | undefined;
}

/**
 * @see https://spaces-ui.github.io/ui/components/form-status
 */
export const FormStatus = ({
  mode,
  children,
  className,
  role = mode === 'error' ? 'alert' : 'status',
  title,
  ...restProps
}: FormStatusProps): React.ReactNode => {
  return (
    <Banner
      {...restProps}
      title={title}
      role={role}
      subtitle={children}
      className={classNames(
        stylesGlobal.spacesInternalFormStatus,
        mode === 'error' &&
          classNames(styles.modeError, stylesGlobal.spacesInternalFormStatusModeError),
        className,
      )}
    />
  );
};
