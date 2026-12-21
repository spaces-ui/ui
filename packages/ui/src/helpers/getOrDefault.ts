/**
 * Returns the first argument if it exists, otherwise the default value.
 */
export function getOrDefault<T>(value: T | undefined, defaultValue: T): T {
  return value ?? defaultValue;
}
