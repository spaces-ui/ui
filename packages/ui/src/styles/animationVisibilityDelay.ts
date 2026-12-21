import type { CSSCustomProperties } from '../types';

export function animationVisibilityDelayStyles(
  delay: number | undefined,
): CSSCustomProperties | undefined {
  if (delay === undefined) {
    return undefined;
  }

  return {
    '--spaces_internal--animation_delay_visibility': `${delay}ms`,
  };
}
