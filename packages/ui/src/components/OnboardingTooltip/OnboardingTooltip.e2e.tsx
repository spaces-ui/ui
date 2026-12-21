import { test } from '@spaces-ui-e2e/test';
test('OnboardingTooltip', async ({
  mount,
  expectScreenshotClippedToContent,
  componentPlaygroundProps,
}) => {
  await mount('OnboardingTooltipPlayground', componentPlaygroundProps);
  await expectScreenshotClippedToContent();
});
