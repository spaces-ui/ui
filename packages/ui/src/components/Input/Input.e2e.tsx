import { test } from '@spaces-ui-e2e/test';
test('Input', async ({ mount, expectScreenshotClippedToContent, componentPlaygroundProps }) => {
  await mount('InputPlayground', componentPlaygroundProps);
  await expectScreenshotClippedToContent();
});
