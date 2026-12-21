import type { ValuesOfObject } from '../../types';

/**
 * Public API.
 * Width breakpoints.
 *
 * > Note: an ordinal number is used instead of pixel values... ¯\_(ツ)_/¯
 */
export const ViewWidth = {
  SMALL_MOBILE: 1,
  MOBILE: 2,
  SMALL_TABLET: 3,
  TABLET: 4,
  DESKTOP: 5,
} as const;

export type ViewWidthType = ValuesOfObject<typeof ViewWidth>;

/**
 * Public API.
 * Height breakpoint.
 *
 * > Note: an ordinal number is used instead of pixel values... ¯\_(ツ)_/¯
 */
export const ViewHeight = {
  EXTRA_SMALL: 1,
  SMALL: 2,
  MEDIUM: 3,
};

export type ViewHeightType = ValuesOfObject<typeof ViewHeight>;

/**
 * Public API.
 * Size classes. Borrowed from the Apple guidelines.
 *
 * Links
 * - {@link https://www.figma.com/community | Figma Spaces UI – Adaptivity}
 * - {@link https://developer.apple.com/design/human-interface-guidelines/foundations/layout/ | Layout - Foundations - Human Interface Guidelines - Design}
 *
 * @deprecated Will be removed in a future major version – use `DensityType`.
 */
export const SizeType = {
  COMPACT: 'compact',
  REGULAR: 'regular',
} as const; // TODO (next major): remove the constant

/**
 * Public API.
 * Size classes. Borrowed from the Apple guidelines.
 *
 * Links
 * - {@link https://www.figma.com/community | Figma Spaces UI – Adaptivity}
 * - {@link https://developer.apple.com/design/human-interface-guidelines/foundations/layout/ | Layout - Foundations - Human Interface Guidelines - Design}

 */
export const DensityType = SizeType;

/**
 * @deprecated Remove in a future major version – use `DensityType`.
 * TODO (next major): remove the type
 */
export type SizeTypeValues = ValuesOfObject<typeof SizeType>;

export type DensityTypeValues = ValuesOfObject<typeof DensityType>;

export const VIEW_WIDTH_TO_CSS_BREAKPOINT_MAP: Record<
  ViewWidthType,
  'smallMobileMinus' | 'mobile' | 'smallTablet' | 'tablet' | 'desktopPlus'
> = {
  [ViewWidth.SMALL_MOBILE]: 'smallMobileMinus',
  [ViewWidth.MOBILE]: 'mobile',
  [ViewWidth.SMALL_TABLET]: 'smallTablet',
  [ViewWidth.TABLET]: 'tablet',
  [ViewWidth.DESKTOP]: 'desktopPlus',
} as const;
