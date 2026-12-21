import type * as React from 'react';
import type { ConfigProviderContextInterface } from '../ConfigProvider/ConfigProviderContext';
import { ConfigProviderOverride } from '../ConfigProvider/ConfigProviderOverride';

export interface LocaleProviderProps {
  /**
   * A BCP 47 language tag string.
   */
  value: ConfigProviderContextInterface['locale'];
  /**
   * Content.
   */
  children: React.ReactNode;
}

/**
 * Component that passes down the locale. The list can be found in the
 * [IANA language subtag registry](https://www.iana.org/assignments/language-subtag-registry/language-subtag-registry).
 *
 * @since 5.0.0
 * @see https://spaces-ui.github.io/ui/components/locale-provider
 */
export function LocaleProvider({ value, children }: LocaleProviderProps): React.ReactNode {
  return <ConfigProviderOverride locale={value}>{children}</ConfigProviderOverride>;
}
