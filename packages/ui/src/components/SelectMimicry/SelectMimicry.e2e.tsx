import { test } from '@spaces-ui-e2e/test';
test('SelectMimicry', async ({
  mount,
  expectScreenshotClippedToContent,
  componentPlaygroundProps,
}) => {
  await mount('SelectMimicryPlayground', componentPlaygroundProps);
  await expectScreenshotClippedToContent();
});
