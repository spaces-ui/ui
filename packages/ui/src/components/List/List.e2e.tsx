import { test } from '@spaces-ui-e2e/test';
test('List', async ({ mount, expectScreenshotClippedToContent, componentPlaygroundProps }) => {
  await mount('ListPlayground', componentPlaygroundProps);
  await expectScreenshotClippedToContent();
});
