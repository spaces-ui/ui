import { test } from '@spaces-ui-e2e/test';
test.describe('Alert', () => {
  test.use({
    onlyForPlatforms: ['ios', 'android'],
  });
  test('mobile', async ({ mount, expectScreenshotClippedToContent, componentPlaygroundProps }) => {
    await mount('AlertMobilePlayground', componentPlaygroundProps);
    await expectScreenshotClippedToContent();
  });
});

test.describe('Alert', () => {
  test.use({
    onlyForPlatforms: ['web'],
  });
  // The WEB version supports only a horizontal button layout.
  test('desktop', async ({ mount, expectScreenshotClippedToContent, componentPlaygroundProps }) => {
    await mount('AlertDesktopPlayground', componentPlaygroundProps);
    await expectScreenshotClippedToContent();
  });
});

test.describe('Alert', () => {
  test.use({
    onlyForColorSchemes: ['light'],
  });
  test('long word', async ({
    mount,
    expectScreenshotClippedToContent,
    componentPlaygroundProps,
  }) => {
    await mount('AlertLongWordPlayground', componentPlaygroundProps);
    await expectScreenshotClippedToContent();
  });
});
