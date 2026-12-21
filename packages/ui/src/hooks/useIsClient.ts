import * as React from 'react';
import { useIsomorphicLayoutEffect } from '../lib/useIsomorphicLayoutEffect';

/**
 * Hook for two-pass rendering.
 *
 * WARNING: this approach makes your components slower, because they
 * must render twice, so use the hook with care.
 *
 * @see {@link https://react.dev/reference/react-dom/hydrate#handling-different-client-and-server-content React Docs}
 */
export function useIsClient(initial = false): boolean {
  const [isClient, setIsClient] = React.useState(initial);

  useIsomorphicLayoutEffect(() => {
    setIsClient(true);
  }, []);

  return isClient;
}
