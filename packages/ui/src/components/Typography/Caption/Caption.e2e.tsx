import { test } from '@spaces-ui-e2e/test';
test('Caption', async ({ mount, expectScreenshotClippedToContent, componentPlaygroundProps }) => {
  await mount('CaptionPlayground', componentPlaygroundProps);
  await expectScreenshotClippedToContent();
});
