import { test } from '@spaces-ui-e2e/test';
test('Banner', async ({ mount, expectScreenshotClippedToContent, componentPlaygroundProps }) => {
  await mount('BannerPlayground', componentPlaygroundProps);
  await expectScreenshotClippedToContent();
});
