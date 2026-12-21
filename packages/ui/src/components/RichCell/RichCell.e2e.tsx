import { test } from '@spaces-ui-e2e/test';
test.use({ toMatchSnapshot: { threshold: 0.03 } });

test('RichCell', async ({ mount, expectScreenshotClippedToContent, componentPlaygroundProps }) => {
  await mount('RichCellPlayground', componentPlaygroundProps);
  await expectScreenshotClippedToContent();
});
