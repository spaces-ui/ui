# Storybook Theme

A Storybook addon that adds a Storybook UI theme switcher (light/dark) to the toolbar. It lets you customize the look of Storybook itself with your own themes.

## Installation

### Option 1: With the preset (auto-registration)

Add the preset to `.storybook/main.ts`:

```ts
addons: [
  '@spaces-ui/storybook-addons/storybook-theme',
];
```

The addon registers itself with the standard Storybook themes.

### Option 2: Programmatic registration (recommended for customization)

Register the addon in `.storybook/manager.ts` with custom themes:

```ts
import { registerStorybookThemeAddon } from '@spaces-ui/storybook-addons';
import { spacesDarkTheme, spacesLightTheme } from './spacesThemes';

registerStorybookThemeAddon({
  lightTheme: spacesLightTheme,
  darkTheme: spacesDarkTheme,
});
```

### Option 3: Combined (preset + customization)

Add the preset to `.storybook/main.ts` for auto-registration and set the configuration in `.storybook/manager.ts`:

**.storybook/main.ts:**
```ts
addons: [
  '@spaces-ui/storybook-addons/storybook-theme',
];
```

**.storybook/manager.ts:**
```ts
import { setStorybookThemeConfig } from '@spaces-ui/storybook-addons';
import { spacesDarkTheme, spacesLightTheme } from './spacesThemes';

setStorybookThemeConfig({
  lightTheme: spacesLightTheme,
  darkTheme: spacesDarkTheme,
});
```

## Configuration

```ts
interface StorybookThemeConfig {
  /** Storybook light theme (a ThemeVars object from storybook/theming) */
  lightTheme: ThemeVars;
  /** Storybook dark theme (a ThemeVars object from storybook/theming) */
  darkTheme: ThemeVars;
  /** Parameter name. Default: 'storybookTheme' */
  parameterName: string;
  /** Value on first launch. Default: 'system' */
  defaultValue?: 'light' | 'dark' | 'system'
}
```

## Creating custom themes

Themes are created with `create` from `storybook/theming`:

```ts
import { create } from 'storybook/theming';
import darkLogo from './logo-dark.svg';
import lightLogo from './logo-light.svg';

export const myLightTheme = create({
  base: 'light',
  brandTitle: 'My Project Storybook',
  brandUrl: 'https://example.com/',
  brandTarget: '_blank',
  brandImage: darkLogo,
});

export const myDarkTheme = create({
  base: 'dark',
  brandTitle: 'My Project Storybook',
  brandUrl: 'https://example.com/',
  brandTarget: '_blank',
  brandImage: lightLogo,
  appPreviewBg: '#000',
});
```

## Exports

```ts
import {
  registerStorybookThemeAddon,
  storybookThemeAddonId,
  SET_STORYBOOK_THEME,
  type StorybookThemeConfig,
} from '@spaces-ui/storybook-addons';
```
