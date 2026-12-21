import * as React from 'react';
import type { PlatformType } from '@spaces-ui/ui';
import useSWR, { preload } from 'swr';
import {
  DEFAULT_THEME_FOR_PLATFORM,
  DEFAULT_THEME_NAMES,
  SPACES_UI_TOKENS_THEMES_META_URL,
} from './constants';
import { getThemeCSSUrl } from './helpers';
import type { ColorSchemeOptionProps, ThemeValues } from './types';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export function preloadThemeNames() {
  void preload(SPACES_UI_TOKENS_THEMES_META_URL, fetcher);
}

export const useLoadThemeNames = () => {
  const { data, error } = useSWR<string[], Error>(SPACES_UI_TOKENS_THEMES_META_URL, fetcher);

  return React.useMemo(() => {
    if (!data) {
      return { isLoading: true, themeNames: [], error };
    }

    const themeNames = [
      ...DEFAULT_THEME_NAMES,
      ...data.filter((name) => !DEFAULT_THEME_NAMES.some((defaultName) => defaultName === name)),
    ];

    const parsedData = themeNames.reduce((data, themeName) => {
      const currentAppearance = themeName.endsWith('Dark') ? 'dark' : 'light';

      const key = themeName.replace('Dark', '');
      const values: ThemeValues = data.get(key) || {
        colorSchemeOptions: [
          { value: 'light', title: 'light', url: '', disabled: true },
          { value: 'dark', title: 'dark', url: '', disabled: true },
        ],
        baseForPlatform: null,
      };

      values.colorSchemeOptions = values.colorSchemeOptions.map((appearanceData) => {
        if (appearanceData.value === currentAppearance && appearanceData.disabled) {
          return {
            ...appearanceData,
            url: getThemeCSSUrl(themeName),
            disabled: false,
          };
        }
        return appearanceData;
      }) as [ColorSchemeOptionProps, ColorSchemeOptionProps];

      for (const [platform, defaultThemeName] of Object.entries(DEFAULT_THEME_FOR_PLATFORM)) {
        if (defaultThemeName === themeName) {
          values.baseForPlatform = platform as PlatformType;
        }
      }

      data.set(key, values);

      return data;
    }, new Map<string, ThemeValues>());
    return { isLoading: false, themeNames: Array.from(parsedData), error };
  }, [data, error]);
};
