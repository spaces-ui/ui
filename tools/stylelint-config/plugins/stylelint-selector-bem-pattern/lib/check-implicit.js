import path from 'path';
import micromatch from 'micromatch';
function minimatchList(path, patternList, options) {
  return patternList.some((pattern) => micromatch.isMatch(path, pattern, options));
}
function checkGlob(filename, globs) {
  filename = path.relative(process.cwd(), filename);
  return minimatchList(filename, globs);
}
export function isImplicitComponent(implicitComponentsConfig, filename) {
  if (Array.isArray(implicitComponentsConfig)) {
    return checkGlob(filename, implicitComponentsConfig);
  }
  return Boolean(implicitComponentsConfig);
}
export function isImplicitUtilities(implicitUtilitiesConfig, filename) {
  if (Array.isArray(implicitUtilitiesConfig)) {
    return checkGlob(filename, implicitUtilitiesConfig);
  }
  return false;
}
