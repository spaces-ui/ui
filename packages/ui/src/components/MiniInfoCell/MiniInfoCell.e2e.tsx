import { test } from '@spaces-ui-e2e/test';
test('MiniInfoCell', async ({
  mount,
  expectScreenshotClippedToContent,
  componentPlaygroundProps,
}) => {
  await mount('MiniInfoCellPlayground', componentPlaygroundProps);
  await expectScreenshotClippedToContent();
});
