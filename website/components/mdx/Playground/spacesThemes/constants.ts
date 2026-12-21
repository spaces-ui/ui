import { Platform } from '@spaces-ui/ui';

export const SPACES_UI_TOKENS_THEMES_BASE_URL = 'https://spaces-ui.github.io/tokens/themes';
export const SPACES_UI_TOKENS_THEMES_META_URL = 'https://spaces-ui.github.io/tokens/themes.json';

export const DEFAULT_THEME_NAMES = ['spacesBase', 'spacesIOS', 'spacesWeb'] as const;

export const DEFAULT_THEME_FOR_PLATFORM = {
  [Platform.ANDROID]: 'spacesBase',
  [Platform.IOS]: 'spacesIOS',
  [Platform.WEB]: 'spacesWeb',
} as const;
