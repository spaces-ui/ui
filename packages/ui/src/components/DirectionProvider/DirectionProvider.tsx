import type * as React from 'react';
import type { ConfigProviderContextInterface } from '../ConfigProvider/ConfigProviderContext';
import { ConfigProviderOverride } from '../ConfigProvider/ConfigProviderOverride';

export interface DirectionProviderProps {
  /**
   * Content direction.
   */
  value: ConfigProviderContextInterface['direction'];
  /**
   * Content.
   */
  children: React.ReactNode;
}

/**
 * Component that passes down the content direction.
 * @see https://spaces-ui.github.io/ui/components/direction-provider
 * @since 7.2.0
 */
export function DirectionProvider({ value, children }: DirectionProviderProps): React.ReactNode {
  return <ConfigProviderOverride direction={value}>{children}</ConfigProviderOverride>;
}
