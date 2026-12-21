import path from 'node:path';
import postcssGlobalData from '@csstools/postcss-global-data';
import marginTrim from '@project-tools/postcss-margin-trim';
import restructureVariable from '@project-tools/postcss-restructure-variable';
import autoprefixer from 'autoprefixer';
import postcssCustomMedia from 'postcss-custom-media';
import cssImport from 'postcss-import';
import type { InlineConfig } from 'vite';
import tsconfig from './tsconfig.test.json' with { type: 'json' };

const rootDirectory = path.join(import.meta.dirname, '../..');

const TS_CONFIG_ALIASES = Object.entries(tsconfig.compilerOptions.paths).reduce<
  Record<string, string>
>((aliases, [name, paths]) => {
  aliases[name] = path.join(import.meta.dirname, paths[0]);
  return aliases;
}, {});

// eslint-disable-next-line import/no-default-export -- required by vitest
export default {
  build: {
    outDir: 'playwright/.cache',
    rolldownOptions: {
      input: path.join(import.meta.dirname, 'playwright/gallery/index.html'),
      // The Playwright gallery runs in the browser and does not use React Server Components.
      checks: { moduleLevelDirective: false },
    },
    // Minification rounds CSS calculations and changes the reference screenshots.
    cssMinify: false,
    commonjsOptions: { include: [/node_modules/, /\.js/] },
    sourcemap: process.env.PLAYWRIGHT_COVERAGE === '1',
  },

  resolve: { alias: TS_CONFIG_ALIASES },

  css: {
    devSourcemap: process.env.PLAYWRIGHT_COVERAGE === '1',
    postcss: {
      plugins: [
        // Process css imports
        cssImport(),

        restructureVariable(
          [
            './node_modules/@spaces-ui/tokens/themes/spacesBase/cssVars/declarations/onlyVariables.css',
            './node_modules/@spaces-ui/tokens/themes/spacesBase/cssVars/declarations/onlyVariablesLocal.css',
            './node_modules/@spaces-ui/tokens/themes/spacesBaseDark/cssVars/declarations/onlyVariablesLocal.css',
            './node_modules/@spaces-ui/tokens/themes/spacesIOS/cssVars/declarations/onlyVariablesLocal.css',
            './node_modules/@spaces-ui/tokens/themes/spacesIOSDark/cssVars/declarations/onlyVariablesLocal.css',
            './node_modules/@spaces-ui/tokens/themes/spacesWeb/cssVars/declarations/onlyVariablesLocal.css',
            './node_modules/@spaces-ui/tokens/themes/spacesWebDark/cssVars/declarations/onlyVariablesLocal.css',
          ].map((pathSegment) => path.join(rootDirectory, pathSegment)),
        ),

        // Collect data for some postcss plugins
        postcssGlobalData({
          files: [
            './node_modules/@spaces-ui/tokens/themes/spacesBase/cssVars/declarations/onlyVariables.css',
            'packages/ui/src/styles/dynamicTokens.css',
            'packages/ui/src/styles/constants.css',
            'packages/ui/src/styles/customMedias.generated.css',
          ].map((pathSegment) => path.join(rootDirectory, pathSegment)),
        }),

        marginTrim(),

        // Autoprefixer
        autoprefixer(),

        // Process CustomMedia
        postcssCustomMedia(),
      ],
    },
  },
} satisfies InlineConfig;
