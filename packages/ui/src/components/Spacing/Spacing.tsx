import type * as React from 'react';
import { classNames } from '@spaces-ui/utils';
import { resolveSpacingSize, type SpacingSizeProp } from '../../lib/spacings/sizes';
import type { HTMLAttributesWithRootRef } from '../../types';
import { RootComponent } from '../RootComponent/RootComponent';
import styles from './Spacing.module.css';

export const CUSTOM_CSS_TOKEN_FOR_USER_GAP = '--spaces_internal--spacing_size';

export interface SpacingProps extends HTMLAttributesWithRootRef<HTMLDivElement> {
  /**
   * Spacing height.
   *
   * Accepts design system values, numbers and css variables.
   */
  size?: SpacingSizeProp | undefined;
  /**
   * @deprecated Will be removed in a future major version.
   */
  children?: React.ReactNode | undefined; // TODO (next major): remove the unused prop
}
/**
 * @see https://spaces-ui.github.io/ui/components/spacing
 */
export const Spacing = ({ size = 'm', ...restProps }: SpacingProps): React.ReactNode => {
  const [spacingSizeClassName, spacingSizeStyle] = resolveSpacingSize(
    CUSTOM_CSS_TOKEN_FOR_USER_GAP,
    size,
  );
  return (
    <RootComponent
      {...restProps}
      baseStyle={spacingSizeStyle}
      baseClassName={classNames(styles.host, spacingSizeClassName)}
    />
  );
};
