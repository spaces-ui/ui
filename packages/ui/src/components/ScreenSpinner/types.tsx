import type * as React from 'react';
import type { AppRootPortalProps } from '../AppRoot/AppRootPortal';
import type { SpinnerProps } from '../Spinner/Spinner';

export type ScreenSpinnerProps = Omit<SpinnerProps, 'size'> &
  Pick<AppRootPortalProps, 'usePortal'> & {
    /**
     * Spinner display type.
     */
    state?: 'loading' | 'cancelable' | 'done' | 'error' | 'custom' | undefined;
    /**
     * Custom icon, works together with `state="custom"`.
     */
    customIcon?: React.ReactNode | undefined;
    /**
     * Spinner appearance.
     */
    mode?: 'shadow' | 'overlay' | undefined;
    /**
     * Text below the icon.
     */
    label?: React.ReactNode | undefined;
    /**
     * Used with `state='cancelable'`. Makes it accessible to assistive technologies.
     */
    cancelLabel?: string | undefined;
  };
