import { classNames } from '@spaces-ui/utils';
import type { LiteralUnion } from '../types';
import styles from '../styles/focusVisible.module.css';

export const focusVisiblePresetModeClassNames: Record<'inside' | 'outside', string> = {
  inside: styles.focusVisibleModeInside,
  outside: styles.focusVisibleModeOutside,
};

type FocusVisiblePresetMode = keyof typeof focusVisiblePresetModeClassNames;

export type FocusVisibleMode = LiteralUnion<FocusVisiblePresetMode, string>;

const isPresetMode = (mode: FocusVisibleMode): mode is FocusVisiblePresetMode =>
  mode === 'inside' || mode === 'outside';

export interface FocusVisibleModeProps {
  /**
   * Focus visible outline style. An arbitrary string is added as a css class on :focus-visible
   */
  focusVisibleMode?: FocusVisibleMode | undefined;
}

export interface UseFocusVisibleClassNameProps {
  focusVisible?: boolean | undefined;
  mode?: FocusVisibleMode | undefined;
}

/**
 * Used to pass :focus-visible state classes into a component.
 *
 * Handles classes only. To detect whether there is a focus state,
 * use the `useFocusVisible()` and `useFocusWithin()` hooks.
 */
export function useFocusVisibleClassName({
  focusVisible = false,
  mode = 'inside',
}: UseFocusVisibleClassNameProps): string {
  const modeClassName = isPresetMode(mode) ? focusVisiblePresetModeClassNames[mode] : mode;

  const focusVisibleClassNames = classNames(
    styles.focusVisible,
    focusVisible && styles.focusVisibleFocused,
    focusVisible && modeClassName,
  );

  return focusVisibleClassNames;
}
