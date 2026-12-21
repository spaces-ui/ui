'use client';

import { createContext, type RefObject } from 'react';
import type { ModalRootContextInterface } from './types';

/**
 * Store the `ref` of the `ModalOverlay` component from `ModalRoot` in context so it can be passed
 * down to `ModalPage` and `ModalCard`.
 *
 * @private
 */
export const ModalRootOverlayContext = createContext<RefObject<HTMLDivElement | null>>({
  current: null,
});

export const ModalRootContext = createContext<ModalRootContextInterface>({
  isInsideModal: false,
});
