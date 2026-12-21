'use client';

import * as React from 'react';
import { classNames } from '@spaces-ui/utils';
import { useAdaptivity } from '../../../hooks/useAdaptivity';
import { useTokensClassName } from '../../../lib/tokens/useTokenClassName';
import { useConfigProvider } from '../../ConfigProvider/ConfigProviderContext';
import { RootComponent, type RootComponentProps } from '../../RootComponent/RootComponent';
import { AppRootContext } from '../AppRootContext';
import { getSafeAreaInsetsAsCssVariables, getUserSelectModeClassName } from '../helpers';
import styles from './AppRootStyleContainer.module.css';

const densityClassNames = {
  none: styles.densityNone,
  compact: styles.densityCompact,
};

export function useAppRootStyles() {
  const { safeAreaInsets, mode, userSelectMode } = React.useContext(AppRootContext);
  const { density = 'none', hasPointer } = useAdaptivity();
  const { isWebView } = useConfigProvider();
  const userSelectModeClassName = getUserSelectModeClassName({
    userSelectMode,
    isWebView,
    hasPointer,
  });
  const tokensClassName = useTokensClassName();

  return {
    style: safeAreaInsets ? getSafeAreaInsetsAsCssVariables(safeAreaInsets) : undefined,
    className: classNames(
      styles.host,
      mode === 'embedded' && styles.embedded,
      density !== 'regular' && densityClassNames[density],
      userSelectModeClassName,
      tokensClassName,
    ),
  };
}

type AppRootStyleContainerProps = RootComponentProps<HTMLDivElement>;

/**
 * A special container for reusing styles, tokens and safe-area-inset in:
 * - the app mount point – `AppRoot`;
 * - the portal mount point for modals – `AppRootPortal`.
 *
 * @private
 */
export function AppRootStyleContainer(props: AppRootStyleContainerProps) {
  const { style: appRootStyle, className: appRootClassName } = useAppRootStyles();

  return <RootComponent baseClassName={appRootClassName} baseStyle={appRootStyle} {...props} />;
}
