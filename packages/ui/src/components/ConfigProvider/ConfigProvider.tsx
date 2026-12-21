'use client';

import type * as React from 'react';
import { IconAppearanceProvider } from '@spaces-ui/icons';
import { useAutoDetectColorScheme } from '../../hooks/useAutoDetectColorScheme';
import { useAutoDetectDirection } from '../../hooks/useAutoDetectDirection';
import { TokensClassProvider } from '../../lib/tokens/TokensClassProvider';
import { excludeKeysWithUndefined } from '../../lib/utils';
import type { PartialWithUndefined } from '../../types';
import {
  ConfigProviderContext,
  type ConfigProviderContextInterface,
  useConfigProvider,
  useConfigProviderContextMemo,
} from './ConfigProviderContext';
import { ConfigProviderSubContexts } from './ConfigProviderSubContexts';

export interface ConfigProviderProps extends PartialWithUndefined<ConfigProviderContextInterface> {
  /**
   * Content.
   */
  children: React.ReactNode;
}

/**
 * @see https://spaces-ui.github.io/ui/components/config-provider
 */
export const ConfigProvider = (propsRaw: ConfigProviderProps): React.ReactNode => {
  const props = excludeKeysWithUndefined(propsRaw);
  const parentConfig = useConfigProvider();

  const mergeProps = {
    ...parentConfig,
    ...props,
  };

  const colorScheme = useAutoDetectColorScheme(mergeProps.colorScheme);
  const direction = useAutoDetectDirection(mergeProps.direction);

  const configContext = useConfigProviderContextMemo({
    ...mergeProps,
    colorScheme,
    direction,
  });

  return (
    <ConfigProviderContext.Provider value={configContext}>
      <ConfigProviderSubContexts value={configContext}>
        <IconAppearanceProvider value={colorScheme}>
          <TokensClassProvider>{mergeProps.children}</TokensClassProvider>
        </IconAppearanceProvider>
      </ConfigProviderSubContexts>
    </ConfigProviderContext.Provider>
  );
};
