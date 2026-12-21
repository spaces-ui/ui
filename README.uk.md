<h1 align="center">
  <a href="https://spaces-ui.github.io/ui/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="docs/assets/spaces-ui-logo-dark.svg">
      <img src="docs/assets/spaces-ui-logo-light.svg" width="180" alt="Логотип Spaces UI" />
    </picture>
  </a>
</h1>
<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-4f46e5" alt="ліцензія MIT"></a>
  <a href="https://github.com/spaces-ui/ui/releases/latest"><img src="https://img.shields.io/github/v/release/spaces-ui/ui?color=4f46e5" alt="остання версія"></a>
</p>
<p align="center">
Spaces UI — бібліотека адаптивних React-компонентів для створення вебзастосунків<br>
під Android, iOS і десктопний веб.
</p>
<p align="center">
<a href="README.md">English version</a>
</p>

## Пакети

| Пакет | Опис |
| --- | --- |
| [`@spaces-ui/ui`](packages/ui) | Бібліотека компонентів |
| [`@spaces-ui/floating-ui`](packages/floating-ui) | Позиціювання поповерів, тултипів і випадних списків |
| [`@spaces-ui/date-fns-tz`](packages/date-fns-tz) | Робота з часовими поясами для компонентів дат |
| [`@spaces-ui/docs-theme`](packages/docs-theme) | Тема сайту документації |

Пов'язані репозиторії: [`@spaces-ui/icons`](https://github.com/spaces-ui/icons),
[`@spaces-ui/tokens`](https://github.com/spaces-ui/tokens),
[`@spaces-ui/utils`](https://github.com/spaces-ui/utils).

## Встановлення

```sh
npm i @spaces-ui/ui
# або
yarn add @spaces-ui/ui
# або
pnpm add @spaces-ui/ui
```

Потрібні React і React DOM версії `^18.2.0 || ^19.0.0` (peer-залежності).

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
              <Group header={<Header size="s">Елементи</Header>}>
                <SimpleCell>Привіт</SimpleCell>
                <SimpleCell>Світе</SimpleCell>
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

## Платформи й теми

Компоненти підлаштовуються під три платформи: `android`, `ios` і `web` (десктопний веб).
Для кожної є світла й темна тема з пакета
[`@spaces-ui/tokens`](https://github.com/spaces-ui/tokens):
`spacesBase`, `spacesIOS` і `spacesWeb`.

## Браузери

Список підтримуваних браузерів — у [.browserslistrc](.browserslistrc).

## Розробка

```sh
corepack enable
yarn install
yarn build      # зібрати всі пакети
yarn test       # юніт-тести
yarn lint       # типи, ESLint, Stylelint, форматування
yarn docs:storybook   # Storybook з усіма компонентами
yarn docs:website     # сайт документації
```

Скриншотні (e2e) тести й перевірки доступності описано в [docs/TESTING.md](docs/TESTING.md).

## Документація

- Сайт: https://spaces-ui.github.io/ui/
- [Як долучитися](docs/CONTRIBUTING.md), [принципи](docs/MANIFESTO.md)
- [CSS-гайд](docs/CSS_GUIDE.md), [адаптивність](docs/ADAPTIVITY_GUIDE.md),
  [віртуальна клавіатура](docs/VIRTUAL_KEYBOARD.md), [тестування](docs/TESTING.md)

## Повідомити про проблему

Створіть [issue](https://github.com/spaces-ui/ui/issues/new), якщо знайшли баг або маєте ідею.

## Ліцензія

MIT, див. [LICENSE](LICENSE).
