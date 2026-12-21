import type { ValuesOfObject } from '../../types';
import type { DensityType } from './constants';

export type CSSBreakpoints =
  | 'desktopPlus'
  | 'tabletPlus'
  | 'tablet'
  | 'tabletMinus'
  | 'smallTabletPlus'
  | 'smallTablet'
  | 'smallTabletMinus'
  | 'mobilePlus'
  | 'mobile'
  | 'smallMobileMinus';

export type CSSBreakpointsClassNames = Record<CSSBreakpoints | 'none', string>;

/**
 * JS breakpoints are a separate type, since currently not all breakpoints used in
 * CSS adaptivity are needed, and there are quirks such as `mobileLandscapeHeight`.
 */
export type JSBreakpoints =
  | 'desktopPlus'
  | 'tablet'
  | 'smallTabletPlus'
  | 'smallTablet'
  | 'mobile'
  | 'mediumHeight'
  | 'mobileLandscapeHeight';

export type MediaQueries = Record<JSBreakpoints, MediaQueryList>;

type DensityTypeValue = ValuesOfObject<typeof DensityType>;

/**
 * Used in `packages/ui/scripts/generateCSSCustomMedias.mjs`, which generates
 * `packages/ui/styles/customMedias.generated.css`.
 */
export type CSSCustomMedias = Record<
  | `--density-${DensityTypeValue}`
  | `--viewWidth-${CSSBreakpoints}`
  | '--hover-has'
  | '--hover-has-not'
  | '--pointer-has'
  | '--pointer-has-not'
  | '--reduce-motion'
  | '--desktop'
  | '--mobile',
  string
>;
