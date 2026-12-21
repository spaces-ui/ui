'use client';

import * as React from 'react';
import { useColorScheme } from '../../hooks/useColorScheme';
import { createPortal } from '../../lib/createPortal';
import { useDOM } from '../../lib/dom';
import { isRefObject } from '../../lib/isRefObject';
import type { HasChildren } from '../../types';
import { ColorSchemeProvider } from '../ColorSchemeProvider/ColorSchemeProvider';
import { AppRootContext, type AppRootContextInterface } from './AppRootContext';
import { AppRootStyleContainer } from './AppRootStyleContainer/AppRootStyleContainer';

export interface AppRootPortalProps extends HasChildren {
  /**
   * Portal settings for rendering the component.
   *
   * `true` - uses `portalRoot` from the `AppRoot` context (if available) or `document.body`;
   * `false` - disables the portal;
   * `HTMLElement` - a specific DOM element to use as the portal;
   * `React.RefObject<HTMLElement | null>` - a ref to a DOM element to use as the portal;
   * `null` - same as `false`, disables the portal.
   *
   * @default true (uses `document.body` as the portal by default)
   */
  usePortal?: boolean | HTMLElement | React.RefObject<HTMLElement | null> | null | undefined;
  /**
   * `className` of the portal container.
   */
  className?: string | undefined;
}

export const AppRootPortal = ({
  children,
  usePortal,
  className,
}: AppRootPortalProps): React.ReactNode => {
  const { mode, disablePortal: disableCreatePortalInGlobalPortalRoot } =
    React.useContext(AppRootContext);
  const colorScheme = useColorScheme();

  const canUsePortal = shouldUsePortal(
    usePortal,
    mode,
    Boolean(disableCreatePortalInGlobalPortalRoot),
  );

  const portalContainer = usePortalContainer(usePortal);

  if (canUsePortal && portalContainer) {
    return createPortal(
      <ColorSchemeProvider value={colorScheme}>
        <AppRootStyleContainer className={className}>{children}</AppRootStyleContainer>
      </ColorSchemeProvider>,
      portalContainer,
    );
  }

  return children;
};

function shouldUsePortal(
  usePortal: AppRootPortalProps['usePortal'],
  mode: AppRootContextInterface['mode'],
  disableCreatePortalInGlobalPortalRoot: boolean,
) {
  if (usePortal === undefined) {
    return disableCreatePortalInGlobalPortalRoot === false && mode !== 'full';
  }

  if (typeof usePortal !== 'boolean') {
    return true;
  }

  return disableCreatePortalInGlobalPortalRoot === false && usePortal === true;
}

function usePortalContainer(usePortal: AppRootPortalProps['usePortal']): HTMLElement | null {
  const { portalRoot: portalRootFromContext } = React.useContext(AppRootContext);

  const { document } = useDOM();

  if (usePortal && typeof usePortal !== 'boolean') {
    return isRefObject(usePortal) ? usePortal.current : usePortal;
  }

  const resolvedPortalFromContext = isRefObject(portalRootFromContext)
    ? portalRootFromContext.current
    : portalRootFromContext;
  // if portalRoot was not passed through AppRoot, use body
  // we can use body as the portal,
  // because all styles are passed along with AppRootStyleContainer
  const portalRoot = resolvedPortalFromContext || document?.body || null;
  return portalRoot;
}
