import { resolveNestedSelector } from './resolve-nested-selector.js';
function isNestedRule(node) {
  return node.parent ? /(?:at)?rule/.test(node.parent.type) : false;
}
function hasChildNodes(node) {
  return node.nodes && node.nodes.length;
}
function hasNoDeclarations(node) {
  return hasChildNodes(node) && node.every((child) => child.type !== 'decl');
}
function hasOnlyAllowedAtRules(node) {
  let containsAllowed = false;
  let containsNotAllowed = false;
  if (hasChildNodes(node)) {
    node.each((child) => {
      if (child.type === 'atrule' && (child.name === 'extend' || child.name === 'media')) {
        containsAllowed = true;
      } else if (child.type !== 'comment') {
        containsNotAllowed = true;
      }
    });
  }
  return containsAllowed && !containsNotAllowed;
}
function unWrapSelectors(rule) {
  let selectors = [];
  rule.selectors.forEach((selector) => {
    selectors.push(selector);
    selectors = selectors.concat(resolveNestedSelector(selector, rule));
  });
  return selectors;
}
export function getSelectors(rule) {
  if (hasNoDeclarations(rule) && !hasOnlyAllowedAtRules(rule)) {
    return [];
  }
  if (isNestedRule(rule)) {
    return unWrapSelectors(rule);
  }
  return rule.selectors;
}
