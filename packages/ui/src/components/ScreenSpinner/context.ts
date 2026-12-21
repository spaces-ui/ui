'use client';

import * as React from 'react';
import type { ScreenSpinnerProps } from './types';

export interface ScreenSpinnerContextProps {
  /**
   * Spinner display type.
   */
  state: NonNullable<ScreenSpinnerProps['state']>;
  /**
   * Text below the icon.
   */
  label?: ScreenSpinnerProps['label'] | undefined;
  /**
   * Custom icon, works together with `state="custom"`.
   */
  customIcon?: ScreenSpinnerProps['customIcon'] | undefined;
}

export const ScreenSpinnerContext: React.Context<ScreenSpinnerContextProps> =
  React.createContext<ScreenSpinnerContextProps>({
    state: 'loading',
    label: undefined,
    customIcon: undefined,
  });
