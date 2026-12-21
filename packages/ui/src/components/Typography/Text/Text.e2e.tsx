import { test } from '@spaces-ui-e2e/test';
test('Text', async ({ mount, expectScreenshotClippedToContent, componentPlaygroundProps }) => {
  await mount('TextPlayground', componentPlaygroundProps);
  await expectScreenshotClippedToContent();
});
