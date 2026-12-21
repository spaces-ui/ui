import { test } from '@spaces-ui-e2e/test';
test('DateInput', async ({ mount, expectScreenshotClippedToContent, componentPlaygroundProps }) => {
  await mount('DateInputPlayground', componentPlaygroundProps);
  await expectScreenshotClippedToContent();
});
