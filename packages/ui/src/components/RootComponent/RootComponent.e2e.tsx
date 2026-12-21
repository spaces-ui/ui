import { test } from '@spaces-ui-e2e/test';
test('RootComponent', async ({
  mount,
  expectScreenshotClippedToContent,
  componentPlaygroundProps,
}) => {
  await mount('RootComponentPlayground', componentPlaygroundProps);
  await expectScreenshotClippedToContent();
});
