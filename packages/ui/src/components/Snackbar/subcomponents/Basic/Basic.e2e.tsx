import { test } from '@spaces-ui-e2e/test';
test('SnackbarBasic', async ({
  mount,
  expectScreenshotClippedToContent,
  componentPlaygroundProps,
}) => {
  await mount('BasicPlayground', componentPlaygroundProps);
  await expectScreenshotClippedToContent();
});
