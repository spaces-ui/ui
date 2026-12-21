import { test } from '@spaces-ui-e2e/test';
test('Header', async ({ mount, expectScreenshotClippedToContent, componentPlaygroundProps }) => {
  await mount('HeaderPlayground', componentPlaygroundProps);
  await expectScreenshotClippedToContent();
});
