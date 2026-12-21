import { test } from '@spaces-ui-e2e/test';
test('FormStatus', async ({
  mount,
  expectScreenshotClippedToContent,
  componentPlaygroundProps,
}) => {
  await mount('FormStatusPlayground', componentPlaygroundProps);
  await expectScreenshotClippedToContent();
});
