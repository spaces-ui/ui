import type * as React from 'react';
import type { PlatformType } from '../../lib/platform';
import { TokensClassProvider } from '../../lib/tokens/TokensClassProvider';
import { ConfigProviderOverride } from '../ConfigProvider/ConfigProviderOverride';

export interface PlatformProviderProps {
  /**
   * Platform.
   */
  value: PlatformType;
  /**
   * Content.
   */
  children: React.ReactNode;
}

/**
 * Component that overrides the platform for part of the app.
 *
 * @since 5.1.0
 * @see https://spaces-ui.github.io/ui/components/platform-provider
 */
export function PlatformProvider({ value, children }: PlatformProviderProps): React.ReactNode {
  return (
    <ConfigProviderOverride platform={value}>
      <TokensClassProvider>{children}</TokensClassProvider>
    </ConfigProviderOverride>
  );
}
