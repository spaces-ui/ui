import type * as React from 'react';
import { classNames } from '@spaces-ui/utils';
import type { HasComponent, HasRender, HasRootRef } from '../../../types';
import { Subhead } from '../../Typography/Subhead/Subhead';
import styles from '../FormItem.module.css';

export interface FormItemTopAsideProps
  extends React.AllHTMLAttributes<HTMLElement>,
    HasRootRef<HTMLElement>,
    HasComponent,
    HasRender<HTMLElement> {}

/**
 * Renders extra content to the right of the field title.
 *
 * @since 6.1.0
 *
 */
export const FormItemTopAside = ({ children, className, ...restProps }: FormItemTopAsideProps) => {
  return (
    <Subhead className={classNames(className, styles.aside)} {...restProps}>
      {children}
    </Subhead>
  );
};
