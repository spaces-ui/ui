import type * as React from 'react';
import { IconAppearanceProvider } from '@spaces-ui/icons';
import type { ColorSchemeType } from '../../lib/colorScheme';
import { TokensClassProvider } from '../../lib/tokens/TokensClassProvider';
import { ConfigProviderOverride } from '../ConfigProvider/ConfigProviderOverride';

export interface ColorSchemeProviderProps {
  /**
   * Color scheme.
   */
  value: ColorSchemeType;
  /**
   * Content.
   */
  children: React.ReactNode;
}

/**
 * @see https://spaces-ui.github.io/ui/components/color-scheme-provider
 */
export const ColorSchemeProvider = ({
  value,
  children,
}: ColorSchemeProviderProps): React.ReactNode => {
  return (
    <ConfigProviderOverride colorScheme={value}>
      <IconAppearanceProvider value={value}>
        <TokensClassProvider>{children}</TokensClassProvider>
      </IconAppearanceProvider>
    </ConfigProviderOverride>
  );
};
