import { test } from '@spaces-ui-e2e/test';
test('CardGrid', async ({ mount, expectScreenshotClippedToContent, componentPlaygroundProps }) => {
  await mount('CardGridPlayground', componentPlaygroundProps);
  await expectScreenshotClippedToContent();
});
