export function listSequences(selector) {
  const withoutPseudos = selector.split(':')[0];
  return withoutPseudos.split(/[\s>+~]/).filter((s) => s !== '');
}
