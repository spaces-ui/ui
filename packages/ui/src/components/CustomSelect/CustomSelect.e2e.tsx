import { test } from '@spaces-ui-e2e/test';
import { ColorScheme } from '../../lib/colorScheme';
test('CustomSelect', async ({
  mount,
  expectScreenshotClippedToContent,
  componentPlaygroundProps,
}) => {
  await mount('CustomSelectPlayground', componentPlaygroundProps);
  await expectScreenshotClippedToContent();
});

test.describe('CustomSelect', () => {
  test.use({
    onlyForColorSchemes: [ColorScheme.LIGHT],
  });
  test('no max height', async ({
    mount,
    page,
    expectScreenshotClippedToContent,
    componentPlaygroundProps,
  }) => {
    await mount('CustomSelectNoMaxHeightPlayground', componentPlaygroundProps);

    await page
      .getByTestId('target-select')
      /*
       * Use force, because on ios in regular (non-searchable) mode the select
       * hides the input so that the iOS autosuggestion tooltip does not appear when the input is clicked.
       **/
      .click({ force: componentPlaygroundProps.platform === 'ios' });

    await expectScreenshotClippedToContent();
  });
});

test.describe('CustomSelect', () => {
  test.use({
    onlyForColorSchemes: [ColorScheme.LIGHT],
    onlyForPlatforms: ['android'],
    onlyForBrowsers: ['chromium'],
  });
  test('scroll to option', async ({
    mount,
    page,
    expectScreenshotClippedToContent,
    componentPlaygroundProps,
  }) => {
    await mount('CustomSelectOptionScrollPlayground', componentPlaygroundProps);

    await page.getByTestId('target-select').click();

    await expectScreenshotClippedToContent();
  });
});
