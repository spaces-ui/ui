import { test } from '@spaces-ui-e2e/test';
import { Platform } from '../../lib/platform';
test.describe('ImageBase', () => {
  test.use({
    onlyForPlatforms: [Platform.ANDROID],
    onlyForColorSchemes: ['light'],
  });

  test('Parent with border-radius: Image does not have visible corners from Image background', async ({
    page,
    mount,
    expectScreenshotClippedToContent,
    componentPlaygroundProps,
  }) => {
    // there is an unpleasant effect where the background edge shows in one of the corners clipped by the parent's border-radius and overflow: hidden
    // we now hide the background after the image loads so it does not show through; here we check this no longer happens.
    await mount('ImageWithParentWithBorderRadius', componentPlaygroundProps);
    await page.evaluate(() => new Promise((resolve) => setTimeout(resolve, 500)));
    await expectScreenshotClippedToContent();
  });

  test('Broken src cases', async ({
    mount,
    expectScreenshotClippedToContent,
    componentPlaygroundProps,
  }) => {
    await mount('ImageWithBrokenSrc', componentPlaygroundProps);
    await expectScreenshotClippedToContent();
  });

  test('Image with filter', async ({
    mount,
    expectScreenshotClippedToContent,
    componentPlaygroundProps,
  }) => {
    await mount('ImageWithFilter', componentPlaygroundProps);
    await expectScreenshotClippedToContent();
  });
});
