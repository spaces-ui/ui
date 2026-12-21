import { test } from '@spaces-ui-e2e/test';
test('DropZone', async ({ mount, expectScreenshotClippedToContent, componentPlaygroundProps }) => {
  await mount('DropZonePlayground', componentPlaygroundProps);
  await expectScreenshotClippedToContent();
});
