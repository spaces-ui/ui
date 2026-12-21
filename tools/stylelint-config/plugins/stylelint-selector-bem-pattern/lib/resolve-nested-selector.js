export function resolveNestedSelector(selector, node) {
  const parent = node.parent;
  if (!parent) {
    return [selector];
  }
  const parentIsNestAtRule = parent.type === 'atrule' && parent.name === 'nest';
  if (parent.type === 'root') {
    return [selector];
  }
  if (parent.type !== 'rule' && !parentIsNestAtRule) {
    return resolveNestedSelector(selector, parent);
  }
  const parentSelectors = parentIsNestAtRule
    ? parent.params.split(',').map((s) => s.trim())
    : parent.selectors;
  return parentSelectors.reduce((result, parentSelector) => {
    if (selector.indexOf('&') !== -1) {
      const newlyResolvedSelectors = resolveNestedSelector(parentSelector, parent).map(
        function (resolvedParentSelector) {
          return selector.replace(/&/g, resolvedParentSelector);
        },
      );
      return result.concat(newlyResolvedSelectors);
    }
    const combinedSelector = [parentSelector, selector].join(' ');
    return result.concat(resolveNestedSelector(combinedSelector, parent));
  }, []);
}
