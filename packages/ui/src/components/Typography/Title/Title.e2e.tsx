import { test } from '@spaces-ui-e2e/test';
test('Title', async ({ mount, expectScreenshotClippedToContent, componentPlaygroundProps }) => {
  await mount('TitlePlayground', componentPlaygroundProps);
  await expectScreenshotClippedToContent();
});
