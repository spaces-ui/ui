import { presetPatterns } from './preset-patterns.js';
export function generateConfig(primaryOptions) {
  let patterns = presetPatterns[primaryOptions.preset ?? 'suit'] ?? presetPatterns['suit'];
  const allPatterns = {
    ...patterns,
    ...{
      utilitySelectors: primaryOptions.utilitySelectors,
      componentName: primaryOptions.componentName,
      componentSelectors: primaryOptions.componentSelectors,
      ignoreSelectors: primaryOptions.ignoreSelectors,
      ignoreCustomProperties: primaryOptions.ignoreCustomProperties,
    },
  };
  return {
    patterns: allPatterns,
    presetOptions: primaryOptions.presetOptions || {},
    componentNamePattern: allPatterns.componentName || /^[-_a-zA-Z0-9]+$/,
    implicitComponents: getImplicitDefineValue(primaryOptions.implicitComponents),
    implicitUtilities: getImplicitDefineValue(primaryOptions.implicitUtilities),
  };
}
function getImplicitDefineValue(value) {
  if (typeof value === 'string') {
    return [value];
  }
  return value;
}
