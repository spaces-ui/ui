import type { CSSCustomProperties } from '../types';

type CSSPropertiesTypes =
  | React.CSSProperties
  | (React.CSSProperties & CSSCustomProperties<any>)
  | undefined;

/**
 * Merges styles while trying to reduce the number of copies
 *
 * ## Example
 *
 * ```ts
 * const style = mergeStyle(arrowStyles, styleProp)
 * ```
 */
export function mergeStyle(a: CSSPropertiesTypes, b: CSSPropertiesTypes): CSSPropertiesTypes {
  return a && b ? { ...a, ...b } : a || b;
}
