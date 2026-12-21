import { test } from '@spaces-ui-e2e/test';
test('Mark', async ({ mount, expectScreenshotClippedToContent, componentPlaygroundProps }) => {
  await mount('MarkPlayground', componentPlaygroundProps);
  await expectScreenshotClippedToContent();
});
