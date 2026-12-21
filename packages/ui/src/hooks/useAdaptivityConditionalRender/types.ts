import type { CSSBreakpoints, DensityTypeValues } from '../../lib/adaptivity';

export type ForcedHiddenByAdaptivityProviderType = false; // means the value is hard-coded, for example <AdaptivityProvider density="regular" />

export type ElementProps = { className: string };

/* ================================================================================================================== */

export type AdaptiveDensityType = Record<
  DensityTypeValues,
  ForcedHiddenByAdaptivityProviderType | ElementProps
>;

/* ================================================================================================================== */

export type ViewWidthCSSBreakpoints = Extract<
  CSSBreakpoints,
  'smallTabletMinus' | 'smallTabletPlus' | 'tabletMinus' | 'tabletPlus'
>;

export type AdaptiveViewWidth = Record<
  ViewWidthCSSBreakpoints,
  ForcedHiddenByAdaptivityProviderType | ElementProps
>;

/* ================================================================================================================== */

export type DeviceTypeCSSBreakpoints = 'mobile' | 'desktop';

export type AdaptiveDeviceType = Record<
  DeviceTypeCSSBreakpoints,
  ForcedHiddenByAdaptivityProviderType | ElementProps
>;

/* ================================================================================================================== */

export interface UseAdaptivityConditionalRender {
  /**
   * @deprecated Will be removed in a future major version – use `density`.
   */
  sizeX: AdaptiveDensityType; // TODO (next major): Remove the prop.
  /**
   * @deprecated Will be removed in a future major version – use `density`.
   */
  sizeY: AdaptiveDensityType; // TODO (next major): Remove the prop.
  density: AdaptiveDensityType;
  viewWidth: AdaptiveViewWidth;
  deviceType: AdaptiveDeviceType;
}
