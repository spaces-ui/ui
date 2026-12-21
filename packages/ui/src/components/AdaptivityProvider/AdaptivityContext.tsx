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
   * @deprecated Will be removed in a future major version – use `sizeX="compact"` → `viewWidth={ViewWidth.MOBILE}` or `sizeX="compact"` → `viewWidth={ViewWidth.SMALL_TABLET}`.
   */
  sizeX?: SizeTypeValues | undefined; // TODO (next major): remove the prop
  /**
   * Vertical screen size type.
   * @deprecated Will be removed in a future major version – use `density`.
   */
  sizeY?: SizeTypeValues | undefined; // TODO (next major): remove the prop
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
   * @deprecated Will be removed in a future major version.
   */
  hasHover?: boolean | undefined; // TODO (next major): remove the unused prop
}

export const AdaptivityContext: React.Context<AdaptivityProps> =
  React.createContext<AdaptivityProps>({});
