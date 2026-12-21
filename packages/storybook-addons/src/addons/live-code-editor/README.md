# Live Code Editor

A Storybook addon that adds a panel with a live code editor based on Monaco Editor. It lets you edit story source code in real time and see the result immediately.

## Installation

### Option 1: With the preset (auto-registration)

Add the addon preset to `.storybook/main.ts`:

```ts
import { fileURLToPath } from 'node:url';

const addons = [
  // Other addons...
  fileURLToPath(import.meta.resolve('@spaces-ui/storybook-addons/live-code-editor')),
];
```

The addon registers itself with default formatting (the built-in Monaco formatter).

### Option 2: Programmatic registration

Register the addon in `.storybook/manager.ts` with a custom configuration:

```ts
import { registerLiveCodeEditorAddon } from '@spaces-ui/storybook-addons';

registerLiveCodeEditorAddon({
  format: async (code) => {
    const prettier = await import('prettier/standalone');
    const prettierPluginTS = await import('prettier/plugins/typescript');
    const prettierPluginEstree = await import('prettier/plugins/estree');
    return prettier.format(code, {
      parser: 'typescript',
      plugins: [prettierPluginTS, prettierPluginEstree],
      singleQuote: true,
      trailingComma: 'all',
      printWidth: 110,
      bracketSpacing: true,
      semi: true,
    });
  },
});
```

### Option 3: Combined (preset + customization)

Add the preset to `.storybook/main.ts` for auto-registration and set the configuration in `.storybook/manager.ts`:

**.storybook/main.ts:**
```ts
const addons = [
  '@spaces-ui/storybook-addons/live-code-editor',
];
```

**.storybook/manager.ts:**
```ts
import { setLiveCodeEditorConfig } from '@spaces-ui/storybook-addons';

setLiveCodeEditorConfig({
  format: async (code) => {
    const prettier = await import('prettier/standalone');
    const prettierPluginTS = await import('prettier/plugins/typescript');
    const prettierPluginEstree = await import('prettier/plugins/estree');
    return prettier.format(code, {
      parser: 'typescript',
      plugins: [prettierPluginTS, prettierPluginEstree],
      singleQuote: true,
      trailingComma: 'all',
      printWidth: 110,
      bracketSpacing: true,
      semi: true,
    });
  },
});
```

## Configuration

```ts
interface LiveCodeEditorConfig {
  /** Custom code formatting function. If not set, the built-in Monaco formatter is used */
  format?: (code: string) => Promise<string>;
}
```

## Static files

Monaco Editor and React types have to be served as static files. Add to `.storybook/main.ts`:

```ts
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

staticDirs: [
  { from: path.resolve(__dirname, '../../../node_modules/monaco-editor/esm'), to: 'monaco-editor/esm' },
  { from: path.resolve(__dirname, '../../../node_modules/@types/react'), to: '@types/react' },
];
```

## Adding the decorator

Add `withLiveCodeEditor` to the global decorators in `.storybook/preview.ts`:

```ts
import { withLiveCodeEditor } from '@spaces-ui/storybook-addons';

export const decorators = [
  withLiveCodeEditor,
  // Other decorators...
];
```

> The `withLiveCodeEditor` decorator must come first in the list

## Global parameters

Define `getGlobals` in the global parameters to choose which modules are available in the editor by default for all stories:

```ts
export const parameters = {
  liveCodeEditor: {
    getGlobals: () => [
      import('react'),
      import('../src/index'),          // Spaces UI components
      import('../src/testing/mock'),    // Testing mocks
    ],
  },
};
```

These modules are available in the editor without an explicit import.

## Parameters

Parameters are set through `parameters.liveCodeEditor` at the story or component level:

```ts
interface LiveCodeEditorParameters {
  /** Custom source code for the editor. If not set, it is taken from docs.source.originalSource */
  code?: string;
  /** Function returning an array of imports (or Promise<imports>) available in the editor */
  getGlobals?: () => Array<NamedImports | Promise<NamedImports>>;
  /** Variables available in the editor scope */
  scope?: NamedImports;
  /** Extra TypeScript definitions for Monaco Editor autocompletion */
  extraLibs?: ExtraLibs;
  /** Disable live editing for a specific story */
  disabled?: boolean;
}
```

### Types

```ts
type NamedImports = Record<string, unknown>;
type ExtraLibs = Record<string, string | (() => Promise<string>)>;
```

## Supported story format

The editor supports stories whose source code has one of the following forms:

### Arrow function (the most common form)

```tsx
(props: ComponentProps) => <Button {...props} />
```

The addon adds `export const StoryName = ...` automatically.

### Function declaration

```tsx
function Story(props: ComponentProps) {
  return <Button {...props} />;
}
```

The addon adds `export` automatically.

### Important

- The story code **must** export a component whose name matches the story name (after normalization, i.e. removing special characters).
- Props arguments are inlined automatically: `{...props}` is replaced with inline attributes (`appearance="accent" size="m"`) based on the current story args.
- The source code comes from `docs.source.originalSource` (generated by Storybook automatically), or it can be set manually with the `code` parameter.

## Usage

### Passing scope

If a story uses variables that are not global imports, pass them through `scope`:

```tsx
export const Playground: StoryFn = {
  args: { /* ... */ },
  parameters: {
    liveCodeEditor: {
      scope: {
        commonStyles,
        customHelper,
      },
    },
  },
};
```

Now `commonStyles` and `customHelper` are available in the editor without an import.

### Passing extraLibs

To add TypeScript definitions to Monaco Editor autocompletion:

```tsx
parameters: {
  liveCodeEditor: {
    extraLibs: {
      'my-lib': 'declare module "my-lib" { export function hello(): void; }',
      'async-types': async () => {
        const res = await fetch('/types/my-component.d.ts');
        return res.text();
      },
    },
  },
},
```

### Disabling for a specific story

```tsx
export const ComplexStory: StoryFn = {
  parameters: {
    liveCodeEditor: {
      disabled: true,
    },
  },
};
```

### Custom source code

```tsx
export const CustomCode: StoryFn = {
  parameters: {
    liveCodeEditor: {
      code: '(props) => <Button {...props} appearance="accent" />',
    },
  },
};
```

## Editor features

- **Monaco Editor**: a full code editor with TypeScript/JSX syntax highlighting
- **Autocompletion**: React types load automatically; extra types can be added through `extraLibs`
- **Formatting**: code is formatted automatically on load and when the story changes; the built-in Monaco formatter is used by default, a custom function (for example, Prettier) can be set with `registerLiveCodeEditorAddon({ format })`; manual formatting is available from the context menu
- **Live preview**: editor changes are compiled on the fly with Babel and shown in the preview area
- **Export by link**: you can copy a link with the encoded code (context menu → “Export By Link” or the `live_code_editor` URL parameter)
- **Reset changes**: context menu → “Reset all changes”
- **Adaptive theme**: the editor follows the Storybook theme (dark/light)

## Exports

```ts
import {
  registerLiveCodeEditorAddon,
  withLiveCodeEditor,
} from '@spaces-ui/storybook-addons';

import type {
  LiveCodeEditorConfig,
  LiveCodeEditorParameters,
  ExtraLibs,
  NamedImports,
} from '@spaces-ui/storybook-addons';
```
