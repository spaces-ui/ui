import { test } from '@spaces-ui-e2e/test';
test('ScrollArrow', async ({
  mount,
  expectScreenshotClippedToContent,
  componentPlaygroundProps,
}) => {
  await mount('ScrollArrowPlayground', componentPlaygroundProps);
  await expectScreenshotClippedToContent();
});
