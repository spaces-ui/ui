import { test } from '@spaces-ui-e2e/test';
test('UsersStack', async ({
  mount,
  expectScreenshotClippedToContent,
  componentPlaygroundProps,
}) => {
  await mount('UsersStackPlayground', componentPlaygroundProps);
  await expectScreenshotClippedToContent();
});
