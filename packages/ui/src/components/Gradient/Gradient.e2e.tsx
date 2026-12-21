import { test } from '@spaces-ui-e2e/test';
test('Gradient', async ({ mount, expectScreenshotClippedToContent, componentPlaygroundProps }) => {
  await mount('GradientPlayground', componentPlaygroundProps);
  await expectScreenshotClippedToContent();
});
