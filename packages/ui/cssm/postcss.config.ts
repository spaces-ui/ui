import { makePostcssPlugins } from '../scripts/postcss.js';

const plugins = makePostcssPlugins({ isESNext: true, isSpacesUIPackageBuild: true });

// eslint-disable-next-line import/no-default-export -- required by postcss
export default { plugins };
