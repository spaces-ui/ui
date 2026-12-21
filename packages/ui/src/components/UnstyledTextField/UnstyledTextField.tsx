import type * as React from 'react';
import { classNames } from '@spaces-ui/utils';
import type { HasRootRef } from '../../types';
import { Text } from '../Typography/Text/Text';
import styles from './UnstyledTextField.module.css';

export interface UnstyledTextFieldBaseProps {
  /**
   * Sets which DOM element to use for text input.
   */
  as: 'input' | 'textarea';
  /**
   * Off by default to avoid problems with the style loading order.
   */
  noPadding?: boolean | undefined;
}

export interface UnstyledTextFieldAsInputProps
  extends UnstyledTextFieldBaseProps,
    React.InputHTMLAttributes<HTMLInputElement>,
    HasRootRef<HTMLInputElement> {
  /**
   * Tag used in the component.
   */
  as: 'input';
}

export interface UnstyledTextFieldAsTextareaProps
  extends UnstyledTextFieldBaseProps,
    React.TextareaHTMLAttributes<HTMLTextAreaElement>,
    HasRootRef<HTMLTextAreaElement> {
  /**
   * Tag used in the component.
   */
  as: 'textarea';
}

export type UnstyledTextFieldProps =
  | UnstyledTextFieldAsInputProps
  | UnstyledTextFieldAsTextareaProps;

/**
 * The component resets the [User-agent stylesheets](https://www.geeksforgeeks.org/what-is-a-user-agent-stylesheet/)
 * of input fields.
 *
 * Used in <a href="?path=/story/forms-input--playground" data-prod-href="https://spaces-ui.github.io/ui/playground/?path=/story/forms-input--playground">Input</a> and <a href="?path=/story/forms-textarea--playground" data-prod-href="https://spaces-ui.github.io/ui/playground/?path=/story/forms-textarea--playground">Textarea</a>.
 *
 * @since 6.1.0
 *
 * @see https://spaces-ui.github.io/ui/components/unstyled-text-field
 *
 */
export const UnstyledTextField = ({
  as,
  noPadding = false,
  className,
  ...restProps
}: UnstyledTextFieldProps): React.ReactNode => (
  <Text
    Component={as}
    normalize={false}
    className={classNames(styles.host, noPadding && styles.noPadding, className)}
    {...restProps}
  />
);
