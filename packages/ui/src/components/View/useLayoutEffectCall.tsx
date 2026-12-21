import * as React from 'react';
import { useIsomorphicLayoutEffect } from '../../lib/useIsomorphicLayoutEffect';

/**
 * Returns a function that calls the callback after the DOM changes but before
 * the user sees the changes.
 */
export function useLayoutEffectCall() {
  const [fns] = React.useState<Array<() => void>>(() => []);

  useIsomorphicLayoutEffect(() => {
    while (fns.length > 0) {
      fns.pop()!();
    }
  });

  const add = React.useCallback((fn: () => void) => fns.push(fn), [fns]);

  return add;
}
