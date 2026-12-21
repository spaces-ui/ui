import { IGNORE_COMMENT } from './constants.js';
export function shouldIgnoreCustomProperty(customProperty, declaration, patterns) {
  const previousNode = declaration.prev();
  if (previousNode && previousNode.type === 'comment' && previousNode.text === IGNORE_COMMENT) {
    return true;
  }
  if (!patterns) {
    return false;
  }
  return [].concat(patterns).some((p) => p.test(customProperty));
}
