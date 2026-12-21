import * as path from 'node:path';
import postcssGlobalData from '@csstools/postcss-global-data';
import marginTrim from '@project-tools/postcss-margin-trim';
import restructureVariable from '@project-tools/postcss-restructure-variable';
import autoprefixer from 'autoprefixer';
import cssnano from 'cssnano';
import defaultPreset from 'cssnano/presets/default';
import type { AcceptedPlugin } from 'postcss';
import postcssCustomMedia from 'postcss-custom-media';
import cssImport from 'postcss-import';
import postcssLogical from 'postcss-logical';
import cssModules from 'postcss-modules';

const rootDirectory = path.join(import.meta.dirname, '../../..');

interface MinimizerOptions {
  preset: typeof defaultPreset;
  disable: Array<'calc' | 'discardEmpty'>;
}

function getMinimizerOptions(isSpacesUIPackageBuild = false): MinimizerOptions {
  return {
    preset: defaultPreset,
    // Disabled because `postcss-calc` reorders operands when multiplying -1 by a variable.
    // It breaks negative values of CSS variables.
    // `discardEmpty` is needed only when building the @spaces-ui/ui package:
    // otherwise `css-loader` handles it with CSS Modules settings.
    // Details: https://github.com/webpack-contrib/css-loader/issues/266
    disable: isSpacesUIPackageBuild ? ['calc'] : ['calc', 'discardEmpty'],
  };
}

interface MakePostcssPluginsConfig {
  isSpacesUIPackageBuild?: boolean;
  isProduction?: boolean;
  isCssModulesFile?: boolean;
  isESNext?: boolean;
  isStorybook?: boolean;
  disableMinimizer?: boolean;
}

/**
 * postcss plugin configuration
 */
function makePostcssPlugins({
  isSpacesUIPackageBuild = false,
  isProduction = process.env.NODE_ENV === 'production',
  isCssModulesFile = false,
  isESNext = false,
  isStorybook = process.env.SANDBOX === '.storybook',
  disableMinimizer = false,
}: MakePostcssPluginsConfig = {}): AcceptedPlugin[] {
  const plugins: AcceptedPlugin[] = [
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
  ];

  // Process CSS Logical
  //
  // https://caniuse.com/css-logical-props
  if (!isESNext && !isStorybook) {
    plugins.push(postcssLogical());
  }

  // Process css modules. Adds the spaces prefix
  if (isSpacesUIPackageBuild && isCssModulesFile && !isESNext) {
    plugins.push(
      cssModules({
        generateScopedName: 'spaces[folder]__[local]',
        getJSON: () => void 0,
      }),
    );
  }

  // Reduce size for the production build
  if (!disableMinimizer && isProduction && !isESNext) {
    plugins.push(cssnano(getMinimizerOptions(isSpacesUIPackageBuild)));
  }

  return plugins;
}

export { getMinimizerOptions, makePostcssPlugins };
export type { MinimizerOptions, MakePostcssPluginsConfig };
