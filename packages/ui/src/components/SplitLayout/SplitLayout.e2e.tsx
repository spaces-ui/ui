import { test } from '@spaces-ui-e2e/test';
test('SplitLayout', async ({
  mount,
  expectScreenshotClippedToContent,
  componentPlaygroundProps,
}) => {
  await mount('SplitLayoutPlayground', componentPlaygroundProps);
  await expectScreenshotClippedToContent();
});
