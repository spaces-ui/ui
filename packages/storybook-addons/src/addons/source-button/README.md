# Source Button

A Storybook addon that adds a toolbar button linking to the source code of the current story. The GitHub icon is used by default.

## Installation

### Option 1: With the preset (auto-registration)

Add the preset to `.storybook/main.ts`:

```ts
addons: [
  '@spaces-ui/storybook-addons/source-button',
];
```

The addon registers itself with default values. The button is hidden until `baseUrl` is set.

### Option 2: Programmatic registration

Register the addon in `.storybook/manager.ts` with a configuration:

```ts
import { registerSourceButtonAddon } from '@spaces-ui/storybook-addons';
import { GithubIcon } from '@storybook/icons';

registerSourceButtonAddon({
  baseUrl: 'https://github.com/spaces-ui/ui',
  getUrl: (baseUrl, importPath) => `${baseUrl}/blob/master/${importPath}`,
  label: 'Source code',
  title: 'Open the source code on GitHub',
  icon: GithubIcon,
});
```

### Option 3: Combined (preset + customization)

Add the preset to `.storybook/main.ts` for auto-registration and set the configuration in `.storybook/manager.ts`:

**.storybook/main.ts:**
```ts
addons: [
  '@spaces-ui/storybook-addons/source-button',
];
```

**.storybook/manager.ts:**
```ts
import { setSourceButtonConfig } from '@spaces-ui/storybook-addons';

setSourceButtonConfig({
  baseUrl: 'https://github.com/spaces-ui/ui',
  label: 'Source code',
  title: 'Open the source code on GitHub',
});
```

## Configuration

```ts
interface SourceButtonConfig {
  /** Function that builds a URL from baseUrl and the story importPath */
  getUrl: (baseUrl: string, importPath: string) => string;
  /** Repository base URL */
  baseUrl: string;
  /** Custom icon (a React component). Default: GithubIcon */
  icon?: ComponentType;
  /** Button text (aria-label) */
  label: string;
  /** Tooltip text (title) */
  title: string;
}
```

## Exports

```ts
import {
  registerSourceButtonAddon,
  sourceButtonAddonId,
  type SourceButtonConfig,
} from '@spaces-ui/storybook-addons';
```
