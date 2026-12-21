/**
 * Checks whether the value is not `undefined`
 *
 * ## Example
 *
 * ```ts
 * import { strict as assert } from 'node:assert';
 *
 * assert.equal(isNotUndefined("Some string"), true);
 * assert.equal(isNotUndefined(undefined), false);
 * ```
 */
function isNotUndefined<T>(value: T | undefined): value is T {
  return value !== undefined;
}

/**
 * Filters out `undefined` values and returns the result of `fn`. If
 * there are no values, the default `defaultValue` is returned.
 */
function fnArgsOr<T, U>(fn: (...args: T[]) => U, args: Array<T | undefined>, defaultValue: U): U {
  const definedArgs = args.filter(isNotUndefined);
  if (definedArgs.length) {
    return fn(...definedArgs);
  }

  return defaultValue;
}

/**
 * Finds the minimum number. If there are no numbers,
 * the default `defaultValue` is returned.
 *
 * ## Example
 *
 * ```js
 * import { strict as assert } from 'node:assert';
 *
 * const defaultValue = 24;
 * assert.equal(minOr([48, 10, 12], defaultValue), 10);
 * assert.equal(minOr([undefined], defaultValue), 24);
 * ```
 */
export function minOr(args: Array<number | undefined>, defaultValue: number): number {
  return fnArgsOr(Math.min, args, defaultValue);
}
