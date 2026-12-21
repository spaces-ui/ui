import { test } from '@spaces-ui-e2e/test';
test.use({ onlyForPlatforms: ['android', 'ios'] });

test('Tabbar', async ({ mount, expectScreenshotClippedToContent, componentPlaygroundProps }) => {
  await mount('TabbarPlayground', componentPlaygroundProps);
  await expectScreenshotClippedToContent();
});
