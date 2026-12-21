'use client';

import * as React from 'react';
import type { ColorSchemeType } from '../../lib/colorScheme';
import type { Direction } from '../../lib/direction';
import { platform, type PlatformType } from '../../lib/platform';
import { DEFAULT_TOKENS_CLASS_NAMES } from '../../lib/tokens/constants';
import type { TokensClassNames } from '../../lib/tokens/types';

export interface ConfigProviderContextInterface {
  /**
   * Tells the app wrapped in `ConfigProvider` where it is running: inside a webview or in a mobile browser.
   *
   * When:
   * - `isWebView={true}`
   * - platform="ios".
   *
   * Swipe navigation is enabled for the `View` component.
   */
  isWebView: boolean;
  /**
   * With `true`, the `after` slot of `PanelHeader` is ignored to make room for a custom
   * "floating" element (for example, a webview control panel).
   *
   * > Note: the rule does not apply to `PanelHeader` inside modals provided
   * > by the library.
   */
  hasCustomPanelHeaderAfter: boolean;
  /**
   * Sets the minimum width of the `after` slot in `PanelHeader` for a custom
   * "floating" element (for example, the width of a webview control panel).
   *
   * Applies only with `hasCustomPanelHeaderAfter={true}` (see the `hasCustomPanelHeaderAfter` docs).
   *
   * @default 90
   */
  customPanelHeaderAfterMinWidth: number | string;
  /**
   * Color scheme type – `light` or `dark`.
   */
  colorScheme: ColorSchemeType | undefined;
  /**
   * Whether transition animations between screens in `Root` and `View` are enabled.
   */
  transitionMotionEnabled: boolean;
  /**
   * Platform.
   */
  platform: PlatformType;
  /**
   * CSS classes that define the token set.
   *
   * - Use `{ light?: '<css_class>', dark?: '<css_class>' }` to set the same token set for all platforms for the light and/or dark theme.
   * - Use `{ [key in 'android' | 'ios' | 'web']?: '<css_class>' }` to set a token set for one or more platforms.
   *
   * @default
   * {
   *   android: {
   *     light: 'spaces--spacesBase--light',
   *     dark: 'spaces--spacesBase--dark',
   *   },
   *   ios: {
   *     light: 'spaces--spacesIOS--light',
   *     dark: 'spaces--spacesIOS--dark',
   *   },
   *   web: {
   *     light: 'spaces--spacesWeb--light',
   *     dark: 'spaces--spacesWeb--dark',
   *   }
   * }
   */
  tokensClassNames: TokensClassNames;
  /**
   * A BCP 47 language tag string.
   */
  locale: string;
  /**
   * Content direction.
   *
   * When using a specific value, set the `dir` attribute with the same value either on a child element
   * or on the whole page.
   *
   * @default Determined automatically from the `dir` attribute on the page `body`
   */
  direction: Direction | undefined;
}

export const ConfigProviderContext: React.Context<ConfigProviderContextInterface> =
  React.createContext<ConfigProviderContextInterface>({
    hasCustomPanelHeaderAfter: false,
    customPanelHeaderAfterMinWidth: 90,
    isWebView: false,
    transitionMotionEnabled: true,
    platform: platform(),
    colorScheme: undefined, // undefined means the theme is determined automatically
    tokensClassNames: DEFAULT_TOKENS_CLASS_NAMES,
    locale: 'en',
    direction: undefined,
  });

export const useConfigProvider = (): ConfigProviderContextInterface =>
  React.useContext(ConfigProviderContext);

export function useConfigProviderContextMemo(config: ConfigProviderContextInterface) {
  const {
    isWebView,
    hasCustomPanelHeaderAfter,
    customPanelHeaderAfterMinWidth,
    colorScheme,
    transitionMotionEnabled,
    platform,
    tokensClassNames,
    locale,
    direction,
  } = config;

  return React.useMemo<ConfigProviderContextInterface>(() => {
    return {
      isWebView,
      hasCustomPanelHeaderAfter,
      customPanelHeaderAfterMinWidth,
      colorScheme,
      transitionMotionEnabled,
      platform,
      tokensClassNames,
      locale,
      direction,
    };
  }, [
    isWebView,
    hasCustomPanelHeaderAfter,
    customPanelHeaderAfterMinWidth,
    colorScheme,
    transitionMotionEnabled,
    platform,
    tokensClassNames,
    locale,
    direction,
  ]);
}
