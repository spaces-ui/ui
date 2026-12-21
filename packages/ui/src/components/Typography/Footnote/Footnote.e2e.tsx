import { test } from '@spaces-ui-e2e/test';
test('Footnote', async ({ mount, expectScreenshotClippedToContent, componentPlaygroundProps }) => {
  await mount('FootnotePlayground', componentPlaygroundProps);
  await expectScreenshotClippedToContent();
});
