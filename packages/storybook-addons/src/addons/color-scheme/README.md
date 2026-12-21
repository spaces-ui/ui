# Color Scheme

A Storybook addon that adds a color scheme switcher (light/dark) to the toolbar.

## Installation

### Option 1: With the preset (auto-registration)

Add the preset to `.storybook/main.ts`:

```ts
addons: [
  '@spaces-ui/storybook-addons/color-scheme',
];
```

The addon registers itself with the default parameter `colorScheme`.

### Option 2: Programmatic registration

Register the addon in `.storybook/manager.ts` with a custom configuration:

```ts
import { registerColorSchemeAddon } from '@spaces-ui/storybook-addons';

registerColorSchemeAddon({
  parameterName: 'myColorScheme',
});
```

### Option 3: Combined (preset + customization)

Add the preset to `.storybook/main.ts` for auto-registration and set the configuration in `.storybook/manager.ts`:

**.storybook/main.ts:**
```ts
addons: [
  '@spaces-ui/storybook-addons/color-scheme',
];
```

**.storybook/manager.ts:**
```ts
import { setColorSchemeConfig } from '@spaces-ui/storybook-addons';

setColorSchemeConfig({
  parameterName: 'myColorScheme',
});
```

## Configuration

```ts
interface ColorSchemeConfig {
  /** Name of the parameter used to read/write the color scheme in globals. Default: 'colorScheme' */
  parameterName: string;
}
```

## Usage

### Global value

The color scheme is set through globals in `.storybook/preview.ts`:

```ts
export const initialGlobals = {
  colorScheme: 'light',
};
```

### Local value for a specific story

You can fix the color scheme for a story with a parameter; the switcher is then disabled:

```tsx
export const DarkOnly: StoryFn = {
  parameters: {
    colorScheme: 'dark',
  },
};
```

## Exports

```ts
import {
  registerColorSchemeAddon,
  colorSchemeAddonId,
} from '@spaces-ui/storybook-addons';
```
