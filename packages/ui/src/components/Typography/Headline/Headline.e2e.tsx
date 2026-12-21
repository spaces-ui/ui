import { test } from '@spaces-ui-e2e/test';
test('Headline', async ({ mount, expectScreenshotClippedToContent, componentPlaygroundProps }) => {
  await mount('HeadlinePlayground', componentPlaygroundProps);
  await expectScreenshotClippedToContent();
});
