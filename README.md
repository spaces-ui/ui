<h1 align="center">
  <a href="https://spaces-ui.github.io/ui/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="docs/assets/spaces-ui-logo-dark.svg">
      <img src="docs/assets/spaces-ui-logo-light.svg" width="180" alt="Spaces UI logo" />
    </picture>
  </a>
</h1>
<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-4f46e5" alt="license MIT"></a>
  <a href="https://github.com/spaces-ui/ui/releases/latest"><img src="https://img.shields.io/github/v/release/spaces-ui/ui?color=4f46e5" alt="latest version"></a>
</p>
<p align="center">
Spaces UI is a library of adaptive React components for building web applications<br>
for Android, iOS and desktop web.
</p>
<p align="center">
<a href="README.uk.md">Українська версія</a>
</p>

## Packages

| Package | Description |
| --- | --- |
| [`@spaces-ui/ui`](packages/ui) | The component library |
| [`@spaces-ui/floating-ui`](packages/floating-ui) | Positioning engine for popovers, tooltips and dropdowns |
| [`@spaces-ui/date-fns-tz`](packages/date-fns-tz) | Time-zone helpers for date components |
| [`@spaces-ui/docs-theme`](packages/docs-theme) | Theme of the documentation website |

Related repositories: [`@spaces-ui/icons`](https://github.com/spaces-ui/icons),
[`@spaces-ui/tokens`](https://github.com/spaces-ui/tokens),
[`@spaces-ui/utils`](https://github.com/spaces-ui/utils).

## Install

```sh
npm i @spaces-ui/ui
# or
yarn add @spaces-ui/ui
# or
pnpm add @spaces-ui/ui
```

React and React DOM `^18.2.0 || ^19.0.0` are required as peer dependencies.

## Hello World

```jsx
import * as React from 'react';
import { createRoot } from 'react-dom/client';
import {
  AdaptivityProvider,
  ConfigProvider,
  AppRoot,
  SplitLayout,
  SplitCol,
  View,
  Panel,
  PanelHeader,
  Header,
  Group,
  SimpleCell,
  usePlatform,
} from '@spaces-ui/ui';
import '@spaces-ui/ui/dist/spaces-ui.css';

const Example = () => {
  const platform = usePlatform();

  return (
    <AppRoot>
      <SplitLayout header={platform !== 'web' && <PanelHeader delimiter="none" />}>
        <SplitCol autoSpaced>
          <View activePanel="main">
            <Panel id="main">
              <PanelHeader>Spaces UI</PanelHeader>
              <Group header={<Header size="s">Items</Header>}>
                <SimpleCell>Hello</SimpleCell>
                <SimpleCell>World</SimpleCell>
              </Group>
            </Panel>
          </View>
        </SplitCol>
      </SplitLayout>
    </AppRoot>
  );
};

const root = createRoot(document.getElementById('root'));
root.render(
  <ConfigProvider>
    <AdaptivityProvider>
      <Example />
    </AdaptivityProvider>
  </ConfigProvider>,
);
```

## Platforms and themes

Components adapt to three platforms: `android`, `ios` and `web` (desktop web).
Each platform has a light and a dark theme, provided by
[`@spaces-ui/tokens`](https://github.com/spaces-ui/tokens):
`spacesBase`, `spacesIOS` and `spacesWeb`.

## Browsers

See [.browserslistrc](.browserslistrc) for the supported browsers.

## Development

```sh
corepack enable
yarn install
yarn build      # build every package
yarn test       # unit tests
yarn lint       # types, ESLint, Stylelint, formatting
yarn docs:storybook   # Storybook with all components
yarn docs:website     # documentation website
```

Screenshot (e2e) tests and accessibility checks are described in [docs/TESTING.md](docs/TESTING.md).

## Documentation

- Website: https://spaces-ui.github.io/ui/
- [Contributing](docs/CONTRIBUTING.md), [principles](docs/MANIFESTO.md)
- [CSS guide](docs/CSS_GUIDE.md), [adaptivity guide](docs/ADAPTIVITY_GUIDE.md),
  [virtual keyboard](docs/VIRTUAL_KEYBOARD.md), [testing](docs/TESTING.md)

## Reporting issues

Open an [issue](https://github.com/spaces-ui/ui/issues/new) if you found a bug or have an idea.

## License

MIT, see [LICENSE](LICENSE).
