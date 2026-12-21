'use client';

import * as React from 'react';
import { classNames } from '@spaces-ui/utils';
import type { HTMLAttributesWithRootRef } from '../../../types';
import { RootComponent } from '../../RootComponent/RootComponent';
import { ImageBaseContext } from '../context';
import type { ImageBaseExpectedIconProps } from '../types';
import { validateBadgeIcon } from '../validators';
import styles from './ImageBaseBadge.module.css';

function DevelopmentCheck({ children }: Pick<ImageBaseBadgeProps, 'children'>) {
  const { size } = React.useContext(ImageBaseContext);

  if (children) {
    validateBadgeIcon(size, { name: 'children', value: children });
  }

  return null;
}

const backgroundStyles = {
  stroke: styles.backgroundStroke,
  shadow: styles.backgroundShadow,
};

export interface ImageBaseBadgeProps extends HTMLAttributesWithRootRef<HTMLDivElement> {
  /**
   * Style of the backing under the icon.
   *
   * - `"stroke"` – imitates a cutout (⚠️ expect a bug if the background under the component is dynamic).
   * - `"shadow"` – adds a small shadow (⚠️ expect a bug if the background under the component is dynamic).
   */
  background?: 'stroke' | 'shadow' | undefined;
  /**
   * Takes an icon.
   *
   * > 📝 The size needed for `<ImageBase size={...} />` can be found with `getBadgeIconSizeByImageBaseSize()`.
   *
   * > Prefer icons from `@spaces-ui/icons`.
   *
   * > 📊️ If you pass a custom icon, name it with the `Icon<size><name>` pattern, or
   * > make sure it receives the `width` parameter. Then we can log a hint to the console about whether you
   * > used the right icon size.
   */
  children: React.ReactElement<ImageBaseExpectedIconProps>;
}

/**
 * Badge in the bottom right corner of the component.
 *
 * > Do not use with `size < 24`.
 */
export const ImageBaseBadge = ({ background = 'shadow', ...restProps }: ImageBaseBadgeProps) => {
  return (
    <>
      <RootComponent
        {...restProps}
        baseClassName={classNames(styles.host, backgroundStyles[background])}
      />
      {process.env.NODE_ENV === 'development' && (
        <DevelopmentCheck>{restProps.children}</DevelopmentCheck>
      )}
    </>
  );
};
