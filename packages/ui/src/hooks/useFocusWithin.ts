import * as React from 'react';
import { useIsomorphicLayoutEffect } from '../lib/useIsomorphicLayoutEffect';

const isFocusWithin = <T extends Element>(ref: T, document: Document) =>
  ref.contains(document.activeElement);

export function useFocusWithin(ref: React.RefObject<HTMLElement | null>): boolean {
  const [focusWithin, setFocusWithin] = React.useState<boolean>(false);

  useIsomorphicLayoutEffect(
    function handleAutoFocus() {
      /* istanbul ignore if: an impossible case, since effects are not called during SSR. A future-proof check in case the effect ever runs. */
      if (!ref.current) {
        return;
      }

      const document = ref.current.ownerDocument;

      const handleFocusOrBlurEvents = () => {
        if (ref.current) {
          setFocusWithin(isFocusWithin(ref.current, document));
        }
      };

      // Call at the start to check autoFocus
      void handleFocusOrBlurEvents();

      document.addEventListener('focus', handleFocusOrBlurEvents, { capture: true });
      document.addEventListener('blur', handleFocusOrBlurEvents, { capture: true });
      return () => {
        document.removeEventListener('focus', handleFocusOrBlurEvents, { capture: true });
        document.removeEventListener('blur', handleFocusOrBlurEvents, { capture: true });
      };
    },
    [ref],
  );

  return focusWithin;
}
