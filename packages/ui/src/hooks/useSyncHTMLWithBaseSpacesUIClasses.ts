import type * as React from 'react';
import type { AppRootLayout, AppRootMode } from '../components/AppRoot/types';
import { useIsomorphicLayoutEffect } from '../lib/useIsomorphicLayoutEffect';

const layoutClassNames = { card: 'spaces--layout-card', plain: 'spaces--layout-plain' };

export function useSyncHTMLWithBaseSpacesUIClasses({
  appRootRef,
  mode,
  enable,
  layoutMode,
}: {
  appRootRef: React.RefObject<HTMLElement | null>;
  mode: AppRootMode;
  layoutMode?: AppRootLayout | undefined;
  enable: boolean;
}) {
  useIsomorphicLayoutEffect(() => {
    if (!enable) {
      return;
    }

    const htmlElement = appRootRef.current?.ownerDocument.documentElement;
    const parentElement = appRootRef.current?.parentElement ?? null;

    const htmlElementClasses = ['spaces'];
    const parentElementClasses = ['spaces__root'];

    if (mode === 'embedded') {
      parentElementClasses.push('spaces__root--embedded');
    }

    if (mode === 'full') {
      if (layoutMode) {
        htmlElementClasses.push(layoutClassNames[layoutMode]);
      }
      /* eslint-disable-next-line no-restricted-properties */
      htmlElement?.classList.add(...htmlElementClasses);
    }

    /* eslint-disable-next-line no-restricted-properties */
    parentElement?.classList.add(...parentElementClasses);

    return () => {
      if (mode === 'full') {
        /* eslint-disable-next-line no-restricted-properties */
        htmlElement?.classList.remove(...htmlElementClasses);
      }
      /* eslint-disable-next-line no-restricted-properties */
      parentElement?.classList.remove(...parentElementClasses);
    };
  }, [mode, enable, layoutMode, appRootRef]);
}
