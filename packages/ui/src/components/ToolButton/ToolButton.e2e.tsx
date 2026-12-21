import { test } from '@spaces-ui-e2e/test';
test('ToolButton', async ({
  mount,
  expectScreenshotClippedToContent,
  componentPlaygroundProps,
}) => {
  await mount('ToolButtonPlayground', componentPlaygroundProps);
  await expectScreenshotClippedToContent();
});
