/*
 * Used in *.e2e.ts* files.
 *
 * ⚠️ WARNING ⚠️
 *
 * NOT used in *.e2e-playground.ts*, since re-exporting '@playwright/test' causes an error in Rollup.
 *
 * ```sh
 * RollupError: Unexpected character 'U+FFFD' (Note that you need plugins to import files that are not JavaScript)
 * ```
 *
 * The error is in /node_modules/@playwright/test/index.js:1:0
 */

// 1. Extend Playwright for our needs.
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { gzipSync } from 'node:zlib';
import { expect, test as testBase } from '@playwright/test';
import type { devices, PlaywrightTestConfig } from '@playwright/test';
import { screenshotWithClipToContent } from './screenshotWithClipToContent';
import type {
  InternalSpacesUITestOptions,
  ScreenshotWithClipToContentOptions,
  SpacesUITestHelpers,
  SpacesUITestOptions,
} from './types';
import { generateCustomScreenshotName } from './utils';

export type { SpacesUITestOptions } from './types';

export const test = testBase.extend<
  SpacesUITestOptions & InternalSpacesUITestOptions & SpacesUITestHelpers
>({
  page: async function initialMouseSetup({ page, browserName }, use, testInfo) {
    const collectCoverage = process.env.PLAYWRIGHT_COVERAGE === '1' && browserName === 'chromium';
    if (collectCoverage) {
      await Promise.all([
        page.coverage.startJSCoverage({ resetOnNavigation: false }),
        page.coverage.startCSSCoverage({ resetOnNavigation: false }),
      ]);
    }
    await page.mouse.move(0, 0);
    try {
      // eslint-disable-next-line react-hooks/rules-of-hooks
      await use(page);
    } finally {
      if (collectCoverage) {
        const [js, css] = await Promise.all([
          page.coverage.stopJSCoverage(),
          page.coverage.stopCSSCoverage(),
        ]);
        const isProjectResource = ({ url }: { url: string }) => {
          const pathname = new URL(url).pathname;
          return pathname.includes('/assets/');
        };
        const outputPath = testInfo.outputPath('coverage.json.gz');
        await mkdir(dirname(outputPath), { recursive: true });
        await writeFile(
          outputPath,
          gzipSync(
            JSON.stringify({
              js: js.filter(isProjectResource),
              css: css.filter(isProjectResource),
            }),
          ),
        );
      }
    }
  },
  platform: ['android', { option: true }],
  colorSchemeType: ['light', { option: true }],

  adaptivityProviderProps: [null, { option: true }],
  onlyForBrowsers: [null, { option: true }],
  onlyForPlatforms: [null, { option: true }],
  onlyForColorSchemes: [null, { option: true }],

  toMatchSnapshot: [{ threshold: 0.02 }, { option: true }],

  expectScreenshotClippedToContent: async (
    { page, platform, browserName, colorSchemeType, toMatchSnapshot },
    use,
    testInfo,
  ) => {
    // To allow several screenshots within one test case, the screenshot name includes
    // a counter of `expect` calls.
    let expectCallCount = 1;
    const result = async (options?: ScreenshotWithClipToContentOptions) => {
      const customScreenshotName = generateCustomScreenshotName(
        testInfo.titlePath,
        {
          platform,
          browserName,
          colorSchemeType,
        },
        expectCallCount,
      );
      expect(await screenshotWithClipToContent(page, options)).toMatchSnapshot(
        customScreenshotName,
        toMatchSnapshot,
      );
      expectCallCount += 1;
    };
    // eslint-disable-next-line react-hooks/rules-of-hooks
    await use(result);
  },

  componentPlaygroundProps: async ({ platform, colorSchemeType, adaptivityProviderProps }, use) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    await use({
      platform,
      colorScheme: colorSchemeType,
      adaptivityProviderProps: adaptivityProviderProps ? adaptivityProviderProps : undefined,
    });
  },

  /**
   * @private
   */
  _skipByOnlyForProps: [
    async (
      {
        platform,
        colorSchemeType,
        defaultBrowserType,
        onlyForBrowsers,
        onlyForPlatforms,
        onlyForColorSchemes,
      },
      use,
      testInfo,
    ) => {
      const skipReasons = [
        { type: 'browser', matchList: onlyForBrowsers || [], value: defaultBrowserType },
        { type: 'platform', matchList: onlyForPlatforms || [], value: platform },
        { type: 'colorScheme', matchList: onlyForColorSchemes || [], value: colorSchemeType },
      ]
        .filter(
          ({ matchList, value }) => matchList.length > 0 && matchList.every((i) => i !== value),
        )
        .map(({ type, matchList }) => `${matchList.join(', ')} ${type}`);

      testInfo.skip(skipReasons.length > 0, `Because test only for ${skipReasons.join(' and ')}`);
      await use();
    },
    { auto: true },
  ],
});

// 2. Re-export the needed modules, types and constants.
export { expect, defineConfig, devices } from '@playwright/test';
export type { PlaywrightTestConfig, ReporterDescription } from '@playwright/test';
export { ColorScheme } from '../../lib/colorScheme';
export { Platform } from '../../lib/platform';

// 3. Extract the types that Playwright does not export itself.
export type TestProject = Exclude<PlaywrightTestConfig<SpacesUITestOptions>['projects'], undefined>;
export type Devices = typeof devices;
export type DeviceKey = keyof Devices;
