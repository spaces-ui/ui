export function shouldIgnoreSelector(selector, patterns) {
  if (!patterns) {
    return false;
  }
  return [].concat(patterns).some((p) => p.test(selector));
}
