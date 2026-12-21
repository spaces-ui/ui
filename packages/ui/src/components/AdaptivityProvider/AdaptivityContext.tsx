'use client';

import * as React from 'react';
import type {
  DensityTypeValues,
  SizeTypeValues,
  ViewHeightType,
  ViewWidthType,
} from '../../lib/adaptivity';

export interface DensityProps {
  /**
   * Horizontal screen size type.
   * @deprecated Since 8.0.0. Will be removed in **Spaces UI v10** – use `sizeX="compact"` → `viewWidth={ViewWidth.MOBILE}` or `sizeX="compact"` → `viewWidth={ViewWidth.SMALL_TABLET}`.
   */
  sizeX?: SizeTypeValues | undefined; // TODO [>=10]: remove the prop
  /**
   * Vertical screen size type.
   * @deprecated Since 8.0.0. Will be removed in **Spaces UI v10** – use `density`.
   */
  sizeY?: SizeTypeValues | undefined; // TODO [>=10]: remove the prop
  /**
   * Screen size type.
   */
  density?: DensityTypeValues | undefined;
}

export interface AdaptivityProps extends DensityProps {
  /**
   * Screen width type for adaptive display.
   */
  viewWidth?: ViewWidthType | undefined;
  /**
   * Screen height type for adaptive display.
   */
  viewHeight?: ViewHeightType | undefined;
  /**
   * Whether the device has a pointer (for example, a mouse).
   */
  hasPointer?: boolean | undefined;
  /**
   * @deprecated Since 7.3.0. Will be removed in **Spaces UI v9**.
   */
  hasHover?: boolean | undefined; // TODO [>=9]: remove the unused prop
}

export const AdaptivityContext: React.Context<AdaptivityProps> =
  React.createContext<AdaptivityProps>({});
