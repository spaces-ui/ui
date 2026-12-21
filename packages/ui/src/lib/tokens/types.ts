import type { PlatformType } from '../platform';

/**
 * `string` is a CSS selector.
 *
 * @example
 * ```ts
 * const tokensClassNames = {
 *  light: 'spaces--spacesBase-light',
 *  dark: 'spaces--spacesBase-dark',
 * }
 * ```
 */
export type TokensClassNamesByAppearances = {
  light?: string | undefined;
  dark?: string | undefined;
};

/**
 * @example
 * ```ts
 * const tokensClassNames = {
 *  android: {
 *   light: 'spaces--spacesBase-light',
 *   dark: 'spaces--spacesBase-dark',
 *  },
 *  // ...
 * };
 * ```
 */
export type TokensClassNamesByPlatforms = {
  [P in PlatformType]?: TokensClassNamesByAppearances;
};

export type TokensClassNames = TokensClassNamesByPlatforms | TokensClassNamesByAppearances;
