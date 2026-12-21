import * as React from 'react';
import { hasMouse as hasPointerLib } from '@spaces-ui/utils';
import { useAdaptivity } from '../../../hooks/useAdaptivity';
import { useFocusWithin } from '../../../hooks/useFocusWithin';
import { useIsClient } from '../../../hooks/useIsClient';
import { useIsomorphicLayoutEffect } from '../../../lib/useIsomorphicLayoutEffect';

export function useNonInteractiveOverlayProps(rootRef: React.RefObject<HTMLElement | null>) {
  const focusWithin = useFocusWithin(rootRef);
  const [nonInteractiveFocusShown, setNonInteractiveFocusShown] = React.useState(false);

  function onClick(event: React.MouseEvent) {
    if (event.detail > 0) {
      // If we reached an element nested in the overlay via focus,
      // a mouse click must start reacting to the hover state,
      // even if focus is still on the nested element (it was clicked)
      setNonInteractiveFocusShown(false);
    }
  }

  useIsomorphicLayoutEffect(() => {
    setNonInteractiveFocusShown(focusWithin);
  }, [focusWithin]);

  return {
    shown: nonInteractiveFocusShown && focusWithin,
    onClick,
  };
}

/*
 * Determines the default value of the visibility prop.
 *
 * The goal is to render the Overlay correctly.
 * For devices with a mouse we can show it on hover,
 * and for other devices it must always be visible.
 *
 * The point is to avoid hydration problems
 * and postpone using `always` until we are sure the user really has no mouse.
 * Otherwise the Overlay may appear on the first render and then disappear.
 *
 * Based on the `useAdaptivityHasPointer` hook, but if hasPointer is unknown on the first render, returns `on-hover`.
 * */
export function useCalculatedDefaultVisibility() {
  const { hasPointer: hasPointerContext } = useAdaptivity();

  const needTwoPassRendering = hasPointerContext === undefined;
  const isClient = useIsClient(!needTwoPassRendering);

  if (!isClient && hasPointerContext === undefined) {
    return 'on-hover';
  }

  const hasPointer = hasPointerContext ?? hasPointerLib;

  return hasPointer ? 'on-hover' : 'always';
}
