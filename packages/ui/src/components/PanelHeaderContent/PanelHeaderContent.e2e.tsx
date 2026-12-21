import { test } from '@spaces-ui-e2e/test';
test('PanelHeaderContent', async ({
  mount,
  expectScreenshotClippedToContent,
  componentPlaygroundProps,
}) => {
  await mount('PanelHeaderContentPlayground', componentPlaygroundProps);
  await expectScreenshotClippedToContent();
});
