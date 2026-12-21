import { test } from '@spaces-ui-e2e/test';
test('FormField', async ({ mount, expectScreenshotClippedToContent, componentPlaygroundProps }) => {
  await mount('FormFieldPlayground', componentPlaygroundProps);
  await expectScreenshotClippedToContent();
});
