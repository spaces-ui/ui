import { test } from '@spaces-ui-e2e/test';
test.use({ onlyForPlatforms: ['web'], onlyForColorSchemes: ['light'] });

test('Spacing', async ({ mount, expectScreenshotClippedToContent, componentPlaygroundProps }) => {
  await mount('SpacingPlayground', componentPlaygroundProps);
  await expectScreenshotClippedToContent();
});
