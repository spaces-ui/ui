export const BREAKPOINTS = {
  DESKTOP: 1280,
  TABLET: 1024,
  SMALL_TABLET: 768,
  MOBILE: 320,
  MOBILE_LANDSCAPE_HEIGHT: 415,
  MEDIUM_HEIGHT: 720,
} as const;

/**
 * Ray [a;+∞)
 */
export function widthPlus(a: number): string {
  return `(min-width: ${a}px)`;
}

/**
 * Open ray (-∞;b)
 */
export function widthMinus(b: number): string {
  // NOTE: `not` is poorly supported, so we use max-width and subtract
  // 0.1 from the number
  return `(max-width: ${b - 0.1}px)`;
}

/**
 * Half-open interval [a;b)
 */
export function widthHalfInterval(a: number, b: number): string {
  return `${widthPlus(a)} and ${widthMinus(b)}`;
}

/**
 * Ray [a;+∞)
 */
export function heightPlus(a: number): string {
  return `(min-height: ${a}px)`;
}

/**
 * Open ray (-∞;b)
 */
export function heightMinus(b: number): string {
  // NOTE: `not` is poorly supported, so we use max-width and subtract
  // 0.1 from the number
  return `(max-height: ${b - 0.1}px)`;
}

/**
 * Half-open interval [a;b)
 */
export function heightHalfInterval(a: number, b: number): string {
  return `${heightPlus(a)} and ${heightMinus(b)}`;
}

export const MEDIA_QUERIES = {
  DESKTOP_PLUS: widthPlus(BREAKPOINTS.DESKTOP),

  TABLET: widthHalfInterval(BREAKPOINTS.TABLET, BREAKPOINTS.DESKTOP),

  SMALL_TABLET_PLUS: widthPlus(BREAKPOINTS.SMALL_TABLET),
  SMALL_TABLET: widthHalfInterval(BREAKPOINTS.SMALL_TABLET, BREAKPOINTS.TABLET),

  MOBILE: widthHalfInterval(BREAKPOINTS.MOBILE, BREAKPOINTS.SMALL_TABLET),

  MEDIUM_HEIGHT: heightPlus(BREAKPOINTS.MEDIUM_HEIGHT),

  MOBILE_LANDSCAPE_HEIGHT: heightPlus(BREAKPOINTS.MOBILE_LANDSCAPE_HEIGHT),
} as const;
