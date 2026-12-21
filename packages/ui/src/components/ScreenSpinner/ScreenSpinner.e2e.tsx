import { test } from '@spaces-ui-e2e/test';
test('ScreenSpinner', async ({
  mount,
  expectScreenshotClippedToContent,
  componentPlaygroundProps,
}) => {
  await mount('ScreenSpinnerLoadingPlayground', componentPlaygroundProps);
  await expectScreenshotClippedToContent();
});
