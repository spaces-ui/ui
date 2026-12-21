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
   * @deprecated Since 8.0.0. Will be removed in **Spaces UI v10** – use `density`.
   */
  sizeX: AdaptiveDensityType; // TODO [>=10]: Remove the prop.
  /**
   * @deprecated Since 8.0.0. Will be removed in **Spaces UI v10** – use `density`.
   */
  sizeY: AdaptiveDensityType; // TODO [>=10]: Remove the prop.
  density: AdaptiveDensityType;
  viewWidth: AdaptiveViewWidth;
  deviceType: AdaptiveDeviceType;
}
