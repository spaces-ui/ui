'use client';

import type * as React from 'react';
import { classNames } from '@spaces-ui/utils';
import { useAdaptivity } from '../../../../hooks/useAdaptivity';
import type { HTMLAttributesWithRootRef } from '../../../../types';
import { ColorSchemeProvider } from '../../../ColorSchemeProvider/ColorSchemeProvider';
import { RootComponent } from '../../../RootComponent/RootComponent';
import { Paragraph } from '../../../Typography/Paragraph/Paragraph';
import { Subhead } from '../../../Typography/Subhead/Subhead';
import styles from './Basic.module.css';

const stylesLayout = {
  none: styles.layoutNone,
  vertical: styles.layoutVertical,
  horizontal: styles.layoutHorizontal,
};

const densityClassNames = {
  none: styles.densityNone,
  regular: styles.densityRegular,
};

export interface BasicProps {
  /**
   * Action element.
   * Cannot be used together with `subtitle`.
   */
  action?: React.ReactNode | undefined;

  /**
   * Content on the right; can be a 24x24 icon.
   */
  after?: React.ReactNode | undefined;

  /**
   * Action button layout options
   * By default on desktops, or when `after` or `subtitle` is present,
   * it is `vertical`, otherwise `horizontal`.
   */
  layout?: 'vertical' | 'horizontal' | undefined;

  /**
   * Can be one of the following components:
   *  - a colored 24x24 or 28x28 pixel icon
   *  - `<Avatar size={32} />`
   *  - `<Image size={40} />`.
   */
  before?: React.ReactNode | undefined;

  /**
   * Sets the snackbar style.
   */
  mode?: 'default' | 'dark' | undefined;

  /**
   * Extra line of text below `children`.
   * Cannot be used together with `action`.
   */
  subtitle?: React.ReactNode | undefined;
}

export interface SnackbarBasicProps extends HTMLAttributesWithRootRef<HTMLDivElement>, BasicProps {}

export function Basic({
  layout: layoutProps,
  action,
  after,
  before,
  mode,
  subtitle,
  children,
  ...restProps
}: SnackbarBasicProps): React.ReactNode {
  const { density = 'none' } = useAdaptivity();
  const layout = after || subtitle ? 'vertical' : 'none';

  const snackbar = (
    <RootComponent
      {...restProps}
      baseClassName={classNames(
        styles.body,
        stylesLayout[layoutProps || layout],
        density !== 'compact' && densityClassNames[density],
      )}
    >
      {before && <div className={styles.before}>{before}</div>}

      <div className={styles.content}>
        <Paragraph className={styles.contentText}>{children}</Paragraph>
        {subtitle && !action && <Subhead className={styles.contentSubtitle}>{subtitle}</Subhead>}

        {action && !subtitle && <div className={styles.action}>{action}</div>}
      </div>

      {after && <div className={styles.after}>{after}</div>}
    </RootComponent>
  );

  if (mode === 'dark') {
    return <ColorSchemeProvider value="dark">{snackbar}</ColorSchemeProvider>;
  }

  return snackbar;
}
