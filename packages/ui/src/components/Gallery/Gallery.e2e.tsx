import { test } from '@spaces-ui-e2e/test';
test('Gallery', async ({ mount, expectScreenshotClippedToContent, componentPlaygroundProps }) => {
  await mount('GalleryPlayground', componentPlaygroundProps);
  await expectScreenshotClippedToContent();
});

test.describe('Gallery', () => {
  test.use({
    onlyForPlatforms: ['web'],
  });
  test('show arrows', async ({
    mount,
    page,
    expectScreenshotClippedToContent,
    componentPlaygroundProps,
  }) => {
    await mount('GalleryWithArrowsPlayground', componentPlaygroundProps);
    const gallery = page.getByTestId('gallery');

    await gallery.hover();
    await page.waitForTimeout(300);

    await expectScreenshotClippedToContent();
  });
});
