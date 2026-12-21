import { test } from '@spaces-ui-e2e/test';
test('Avatar', async ({ mount, expectScreenshotClippedToContent, componentPlaygroundProps }) => {
  await mount('AvatarPlayground', componentPlaygroundProps);
  await expectScreenshotClippedToContent();
});
