import { test } from '@spaces-ui-e2e/test';
test('CalendarRange', async ({
  mount,
  expectScreenshotClippedToContent,
  componentPlaygroundProps,
}) => {
  await mount('CalendarRangePlayground', componentPlaygroundProps);
  await expectScreenshotClippedToContent();
});
