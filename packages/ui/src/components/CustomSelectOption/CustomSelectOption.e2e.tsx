import { test } from '@spaces-ui-e2e/test';
test.use({
  adaptivityProviderProps: { density: 'regular' },
});

test('CustomSelectOption', async ({
  mount,
  expectScreenshotClippedToContent,
  componentPlaygroundProps,
}) => {
  await mount('CustomSelectOptionPlayground', componentPlaygroundProps);
  await expectScreenshotClippedToContent();
});
