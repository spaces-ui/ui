import { test } from '@spaces-ui-e2e/test';
test('DisplayTitle', async ({
  mount,
  expectScreenshotClippedToContent,
  componentPlaygroundProps,
}) => {
  await mount('DisplayTitlePlayground', componentPlaygroundProps);
  await expectScreenshotClippedToContent();
});
