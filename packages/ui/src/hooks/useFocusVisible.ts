'use client';

import { type FocusEvent, useCallback, useState } from 'react';
import { useKeyboardInputTracker } from './useKeyboardInputTracker';

/**
 * Detects element focus when it needs to be indicated visually.
 *
 * This hook is useful for indicating focus when the keyboard
 * is used for navigation
 *
 * @since 7.2.0
 */
export function useFocusVisible(): {
  focusVisible: boolean;
  onFocus: (event: FocusEvent<HTMLElement>) => void;
  onBlur: (event: FocusEvent<HTMLElement>) => void;
} {
  const [focusVisible, setFocusVisible] = useState(false);
  const keyboardInputRef = useKeyboardInputTracker();

  const onFocus = useCallback(
    (event: FocusEvent<HTMLElement>) => {
      event.stopPropagation();
      setFocusVisible(Boolean(keyboardInputRef.current));
    },
    [keyboardInputRef],
  );

  const onBlur = useCallback((event: FocusEvent<HTMLElement>) => {
    event.stopPropagation();
    setFocusVisible(false);
  }, []);

  return {
    focusVisible,
    onFocus,
    onBlur,
  };
}
