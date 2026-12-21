import { useEffect, useState } from 'react';
import { useDOM } from '../lib/dom';

export type Orientation = 'portrait' | 'landscape';

/**
 * Returns the current screen orientation in human terms.
 * Accounts for API differences across platforms.
 */
function getOrientation(window: Window): Orientation {
  const angle = Math.abs(
    // eslint-disable-next-line compat/compat
    window.screen?.orientation?.angle ?? Number(window.orientation),
  );

  return angle === 90 ? 'landscape' : 'portrait';
}

/**
 * Returns the current screen orientation in human terms.
 * Updates when the orientation changes.
 */
export function useOrientationChange(): Orientation {
  const { window } = useDOM();

  const [orientation, setOrientation] = useState<Orientation>('portrait');

  useEffect(
    function mount() {
      /* istanbul ignore if: impossible case (this function is never called during SSR) */
      if (!window) {
        return;
      }

      const handleChange = () => {
        setOrientation(getOrientation(window));
      };

      handleChange();

      window.addEventListener('orientationchange', handleChange);
      return function unmount() {
        window.removeEventListener('orientationchange', handleChange);
      };
    },
    [window],
  );

  return orientation;
}
