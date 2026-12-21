import { useMediaQueryMatches } from '../../hooks/useMediaQueryMatch';

export const REDUCE_MOTION_MEDIA_QUERY = 'screen and (prefers-reduced-motion: reduce)';

/**
 * Hook that tracks the user's reduced motion preference.
 *
 * @returns {boolean | undefined} Returns `true` if the user prefers reduced motion,
 * `false` if not, and `undefined` during server rendering or the first client render.
 */
export const useReducedMotion = (): boolean | undefined => {
  return useMediaQueryMatches(REDUCE_MOTION_MEDIA_QUERY);
};
