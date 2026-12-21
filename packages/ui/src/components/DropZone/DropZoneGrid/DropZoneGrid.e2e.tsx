import { test } from '@spaces-ui-e2e/test';
test.describe('DropZoneGrid', () => {
  test.use({
    onlyForPlatforms: ['web'],
  });

  test('desktop', async ({ mount, expectScreenshotClippedToContent, componentPlaygroundProps }) => {
    await mount('DropZoneGridPlayground', componentPlaygroundProps);
    await expectScreenshotClippedToContent();
  });
});
