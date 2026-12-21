import { test } from '@spaces-ui-e2e/test';
test('ContentBadge', async ({
  mount,
  componentPlaygroundProps,
  expectScreenshotClippedToContent,
}) => {
  await mount('ContentBadgePlayground', componentPlaygroundProps);
  await expectScreenshotClippedToContent();
});
