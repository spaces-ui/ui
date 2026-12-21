import { test } from '@spaces-ui-e2e/test';
test('AspectRatio', async ({
  mount,
  expectScreenshotClippedToContent,
  componentPlaygroundProps,
}) => {
  await mount('AspectRatioPlayground', componentPlaygroundProps);
  await expectScreenshotClippedToContent();
});
