import { test } from '@spaces-ui-e2e/test';
test('WriteBar', async ({ mount, expectScreenshotClippedToContent, componentPlaygroundProps }) => {
  await mount('WriteBarPlayground', componentPlaygroundProps);
  await expectScreenshotClippedToContent();
});

test.describe('WriteBar', () => {
  test.use({
    onlyForPlatforms: ['ios'],
  });
  // Check that icons on iOS do not shift when value changes
  test('icons', async ({ mount, expectScreenshotClippedToContent, componentPlaygroundProps }) => {
    await mount('WriteBarIosIconsPlayground', componentPlaygroundProps);
    await expectScreenshotClippedToContent();
  });
});
