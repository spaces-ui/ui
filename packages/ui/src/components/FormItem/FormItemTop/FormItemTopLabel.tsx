'use client';

import * as React from 'react';
import { classNames } from '@spaces-ui/utils';
import type { HasComponent, HasRender, HasRootRef } from '../../../types';
import { Subhead } from '../../Typography/Subhead/Subhead';
import { FormItemContext } from '../context';
import styles from '../FormItem.module.css';

export interface FormItemTopLabelProps
  extends React.AllHTMLAttributes<HTMLElement>,
    HasRootRef<HTMLElement>,
    HasComponent,
    HasRender<HTMLElement> {}

/**
 * Renders the field title. By default the component is a `label` tag if `htmlFor` is passed.
 * Can be overridden with the `Component` prop.
 *
 * @since 6.1.0
 *
 */
export const FormItemTopLabel = ({
  children,
  Component: componentProp,
  htmlFor,
  className,
  ...restProps
}: FormItemTopLabelProps) => {
  const component = componentProp || (htmlFor && 'label') || 'span';
  const { required, topMultiline } = React.useContext(FormItemContext);

  return (
    <Subhead
      className={classNames(className, styles.label, topMultiline && styles.labelMultiline)}
      Component={component}
      htmlFor={htmlFor}
      {...restProps}
    >
      {children}
      {required && (
        <span className={styles.labelRequired} aria-hidden>
          *
        </span>
      )}
    </Subhead>
  );
};
