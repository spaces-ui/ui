# Testing

## Quick start

- `node --run test` runs all unit tests;
- `node --run test:e2e` runs screenshot tests in a Docker container;
- `node --run test:e2e-update` updates screenshot baselines in a Docker container.

> Screenshot baselines are not part of the repository yet. Generate them with `node --run test:e2e-update`
> before relying on screenshot tests in CI.

## Kinds of tests

Manual checks for the modal with the virtual keyboard are described in the
[keyboard and scrolling note](VIRTUAL_KEYBOARD.md).

### Unit tests

We use:

- [vitest](https://vitest.dev/)
- [react-testing-library](https://testing-library.com/docs/react-testing-library/example-intro)
- [vitest-axe](https://github.com/chaance/vitest-axe)

File naming:

- a plain function: `moduleName.test.ts`
  (for example [`packages/ui/src/lib/adaptivity/functions.test.ts`](../packages/ui/src/lib/adaptivity/functions.test.ts));
- a React component: `ComponentName.test.tsx`
  (for example [`Checkbox.test.tsx`](../packages/ui/src/components/Checkbox/Checkbox.test.tsx)).

### Screenshot tests

We use:

- [@playwright/test](https://playwright.dev/docs/test-intro) with Playwright gallery components;
- [git-lfs](https://git-lfs.github.com) to keep baseline screenshots from bloating the repository;
- [Docker](https://www.docker.com/products/docker-desktop) to run tests in the same environment locally and in CI,
  so pages render identically (fonts, for example, render differently on different operating systems).

File naming:

- test cases and Playwright API calls: `ComponentName.e2e.tsx`
  (for example [Accordion.e2e.tsx](../packages/ui/src/components/Accordion/Accordion.e2e.tsx));
- component examples: `ComponentName.e2e-playground.tsx`
  (for example [Accordion.e2e-playground.tsx](../packages/ui/src/components/Accordion/Accordion.e2e-playground.tsx)).

The [gallery](../packages/ui/playwright/gallery/main.tsx) loads `*.e2e-playground.tsx` files in the browser.
A test passes the export name and the component props to `mount()`.

Configuration:

- [packages/ui/src/testing/e2e](../packages/ui/src/testing/e2e) defines custom fixtures and helpers that reduce
  boilerplate. The main ones:
  - [constants.ts](../packages/ui/src/testing/e2e/constants.ts): note `TEST_CLASS_NAMES` (search the code for usages);
  - [ComponentPlayground](../packages/ui/src/testing/e2e/ComponentPlayground.tsx): builds a sandbox with different
    combinations of component props;
  - [screenshotWithClipToContent](../packages/ui/src/testing/e2e/screenshotWithClipToContent.ts): clips a screenshot
    to the content.
    > You will not call it directly. It is used by `expectScreenshotClippedToContent()`, available through `test` arguments.
    >
    > ```ts
    > test('base', async ({ expectScreenshotClippedToContent }) => {
    >   // ...
    >   await expectScreenshotClippedToContent();
    > });
    > ```
- [packages/ui/playwright](../packages/ui/playwright) loads fonts, CSS and the gallery for component tests.
- [packages/ui/playwright-ct.config.ts](../packages/ui/playwright-ct.config.ts) configures Playwright.
- Example variables for local runs are in [packages/ui/.env.development.local](../packages/ui/.env.development.local).

#### How screenshot names are built

[generateCustomScreenshotName](../packages/ui/src/testing/e2e/utils.tsx), used inside
`expectScreenshotClippedToContent()`, builds the names. With these inputs:

- platform: `'android'`
- browserName: `'chromium'`
- colorScheme: `'light'`

```tsx
test('Example', async ({ expectScreenshotClippedToContent }) => {
  // ...
  await expectScreenshotClippedToContent(); // => 'example-android-chromium-light-1-snap.webp'
  await expectScreenshotClippedToContent(); // => 'example-android-chromium-light-2-snap.webp'
});

test.describe('Example', () => {
  test('My AWESOME case description', async ({ expectScreenshotClippedToContent }) => {
    // ...
    await expectScreenshotClippedToContent(); // => 'example-my-awesome-case-description-android-chromium-light-1-snap.webp'
  });
});
```

#### Running tests for specific platforms only

1. List the platforms in `onlyForPlatforms`. For example, `test.use({ onlyForPlatforms: ['web'] })` skips Android and iOS.
2. If the file has other tests, wrap the case in `test.describe`, otherwise `test.use` applies to them too.

```tsx
// Accordion.e2e.tsx
import { test } from '@spaces-ui-e2e/test';

test.describe(() => {
  test.use({ onlyForPlatforms: ['web'] });
  test('Accordion', async ({ mount, expectScreenshotClippedToContent, componentPlaygroundProps }) => {
    await mount('AccordionPlayground', componentPlaygroundProps);
    await expectScreenshotClippedToContent();
  });
});
```

#### Fixing adaptivity parameters

1. Use `test.use({ adaptivityProviderProps: {} })`.
2. If the file has other tests, wrap the case in `test.describe`, otherwise `test.use` applies to them too.

```tsx
// Accordion.e2e.tsx
import { test } from '@spaces-ui-e2e/test';
import { ViewWidth } from '../../lib/adaptivity';

test.describe(() => {
  test.use({ adaptivityProviderProps: { viewWidth: ViewWidth.TABLET } });
  test('Accordion', async ({ mount, expectScreenshotClippedToContent, componentPlaygroundProps }) => {
    await mount('AccordionPlayground', componentPlaygroundProps);
    await expectScreenshotClippedToContent();
  });
});
```

#### Debugging

Download the browsers first:

```sh
node --run playwright:install
```

If `packages/ui/.env` does not exist yet, copy the example settings:

```sh
cp packages/ui/.env.development.local packages/ui/.env
```

To narrow a run, set projects in `PLAYWRIGHT_FORCE_PROJECTS` and test path patterns in `PLAYWRIGHT_TEST_MATCH`.
The value format is shown in `.env.development.local`.

##### Live debugging

1. Run

   ```sh
   node --run test:e2e:ci -- --debug
   ```

2. Playwright Inspector opens together with the selected browser.
   See https://playwright.dev/docs/debug#live-debugging.

#### Troubleshooting

##### `Unknown story` error when calling `mount()`

Check that the name passed to `mount()` matches the export name in the `*.e2e-playground.tsx` file. For example,
the [Accordion](../packages/ui/src/components/Accordion/Accordion.e2e.tsx) test passes `'AccordionPlayground'`.

## Coverage

To generate a unit test coverage report in `coverage/`:

> The coverage map is generated for the `@spaces-ui/ui` package only.

```sh
node --run test:ci && node --run test:coverage
```
