import { Platform } from '@spaces-ui/ui';

export const SPACES_UI_TOKENS_THEMES_BASE_URL = 'https://esm.sh/@spaces-ui/tokens@4/themes';
export const SPACES_UI_TOKENS_THEMES_META_URL =
  'https://data.jsdelivr.com/v1/packages/npm/@spaces-ui/tokens';

/**
 * Ці теми підтримують лише colorScheme="dark", але не мають постфікса `Dark`.
 */
export const INVERTED_THEME_NAME = new Map([
  ['workspaceLandings', 'workspaceLandingsDark'],
  ['calls', 'callsDark'],
  ['mycom', 'mycomDark'],
]);

export const IGNORE_TOKENS_WITH_PREFIX = ['octavius'];

export const DEFAULT_THEME_NAMES = ['spacesBase', 'spacesIOS', 'spacesWeb'] as const;

export const DEFAULT_THEME_FOR_PLATFORM = {
  [Platform.ANDROID]: 'spacesBase',
  [Platform.IOS]: 'spacesIOS',
  [Platform.WEB]: 'spacesWeb',
} as const;
