import { useEffect, useRef, useState } from 'react';
import { debounce, throttle } from '@spaces-ui/utils';
import {
  getVisualViewport,
  isHTMLContentEditableElement,
  useDOM,
  type VisualViewport,
} from '../lib/dom';

export type VirtualKeyboardState = { opened: boolean };

/**
 * > see [docs/VIRTUAL_KEYBOARD.md](../../../../docs/VIRTUAL_KEYBOARD.md)
 *
 * To implement modals for touch devices, we have to track when the virtual keyboard
 * opens. Based on the `opened` state, components should temporarily block further interaction
 * with them. For example, disable swipe-to-close so it does not get in the way of the user working with
 * inputs.
 *
 * Besides, in **Safari** and **Chrome Android** we need to track the user scrolling
 * the viewport, because in these browsers the virtual keyboard pushes the content up
 * without changing its height. This makes `window` scrollable, which visually
 * looks bad. In the hook we catch focus on an input and then, if this is a touch device,
 * catch scroll events on `window` to keep its current position with `scrollTo(x, y)`.
 *
 * **Troubleshooting**
 *
 * - in **Safari** and **Chrome Android** the header slides up – hacks that set `offsetTop`
 *   from `VisualViewport` cause reflow/repaint and jumping content;
 * - in **Safari**, when the keyboard height changes, for example when switching to emoji, the
 *   `VisualViewport` position may update with a delay, and the keyboard may temporarily cover the input.
 *
 * More on scrolling and keyboard checks: [docs/VIRTUAL_KEYBOARD.md](../../../../docs/VIRTUAL_KEYBOARD.md).
 *
 * **Useful links**
 *
 * - [The Eccentric Ways of iOS Safari with the Keyboard](https://web.archive.org/web/20240920081850/https://blog.opendigerati.com/the-eccentric-ways-of-ios-safari-with-the-keyboard-b5aa3f34228d?gi=5411141a13e0)
 * - [Dealing with the visual viewport](https://web.archive.org/web/20240920082109/https://rdavis.io/articles/dealing-with-the-visual-viewport)
 * - [How to get the document height in iOS Safari when the on-screen keyboard is open](https://web.archive.org/web/20240920082743/https://martijnhols.nl/gists/how-to-get-document-height-ios-safari-osk)
 */
export function useVirtualKeyboardState(enabled = true): VirtualKeyboardState {
  const { window, document } = useDOM();

  const [focusedEl, setFocusedEl] = useState<Element | null>(null);
  const [keyboardOpened, setKeyboardOpened] = useState(false);

  // offsetTop refers to the visual viewport, while scrollTo takes a document coordinate.
  const prevVisualViewportRef = useRef<
    (VisualViewport & { scrollY: number; focusedBottom: number }) | null
  >(null);
  const scrollCorrectionPendingRef = useRef(false);

  useEffect(
    function handleFocusedEl() {
      if (!enabled || !window || !document) {
        return;
      }

      const handleFocus = (event: FocusEvent | true) => {
        const activeElement = event === true ? document.activeElement : (event.target as Element);

        if (isHTMLContentEditableElement(activeElement)) {
          const patchedEvent = event === true ? { type: 'focusin' } : event;
          switch (patchedEvent.type) {
            case 'focusin':
              prevVisualViewportRef.current = {
                ...getVisualViewport(window),
                scrollY: window.scrollY,
                focusedBottom: activeElement.getBoundingClientRect().bottom,
              };
              setFocusedEl(activeElement);
              break;
            case 'focusout':
              prevVisualViewportRef.current = null;
              setKeyboardOpened(false);
              setFocusedEl(null);
              break;
          }
        }
      };

      /**
       * `focus` events are not caught for fields with autoFocus, so we call the handler
       * manually to have at least some idea of what is going on.
       */
      handleFocus(true);

      const eventOptions = { passive: true, capture: false };
      document.addEventListener('focusin', handleFocus, eventOptions);
      document.addEventListener('focusout', handleFocus, eventOptions);

      return () => {
        prevVisualViewportRef.current = null;
        document.removeEventListener('focusin', handleFocus, eventOptions);
        document.removeEventListener('focusout', handleFocus, eventOptions);
      };
    },
    [enabled, window, document],
  );

  useEffect(
    function handleVirtualKeyboardOpened() {
      if (!focusedEl || !window) {
        return;
      }

      const handleResize = debounce(() => {
        /* istanbul ignore if: an unrealistic case, checked for TypeScript's sake */
        if (prevVisualViewportRef.current === null) {
          return;
        }

        const nextVisualViewport = getVisualViewport(window);

        const { offsetTop: prevOffsetTop, height: prevHeight } = prevVisualViewportRef.current;
        const { offsetTop: nextOffsetTop, height: nextHeight } = nextVisualViewport;
        if (prevOffsetTop !== nextOffsetTop || prevHeight !== nextHeight) {
          setKeyboardOpened(true);
          // Do not save temporary scrolling while its cancellation is pending.
          prevVisualViewportRef.current = {
            ...nextVisualViewport,
            scrollY: scrollCorrectionPendingRef.current
              ? prevVisualViewportRef.current.scrollY
              : window.scrollY,
            focusedBottom: scrollCorrectionPendingRef.current
              ? prevVisualViewportRef.current.focusedBottom
              : focusedEl.getBoundingClientRect().bottom,
          };
        }
      }, 100);

      if (window.visualViewport) {
        window.visualViewport.addEventListener('resize', handleResize);
      } else {
        window.addEventListener('resize', handleResize);
      }

      return function dispose() {
        handleResize.cancel();
        if (window.visualViewport) {
          window.visualViewport.removeEventListener('resize', handleResize);
        } else {
          window.removeEventListener('resize', handleResize);
        }
      };
    },
    [focusedEl, window],
  );

  useEffect(
    function preventWindowScrollIfKeyboardOpened() {
      if (!keyboardOpened || !window) {
        return;
      }

      const activeElement = window.document.activeElement;
      if (prevVisualViewportRef.current && isHTMLContentEditableElement(activeElement)) {
        // Opening the keyboard may change the modal offsets after resize.
        prevVisualViewportRef.current.focusedBottom = activeElement.getBoundingClientRect().bottom;
      }

      let lastAttempt: {
        scrollX: number;
        scrollY: number;
        targetY: number;
        scrollHeight: number;
        viewportHeight: number;
      } | null = null;

      const prevent = throttle(() => {
        scrollCorrectionPendingRef.current = false;
        const snapshot = prevVisualViewportRef.current;
        if (!snapshot || (window.scrollX === 0 && window.scrollY === snapshot.scrollY)) {
          lastAttempt = null;
          return;
        }

        const attempt = {
          scrollX: window.scrollX,
          scrollY: window.scrollY,
          targetY: snapshot.scrollY,
          scrollHeight: (window.document.scrollingElement ?? window.document.documentElement)
            .scrollHeight,
          viewportHeight: window.visualViewport?.height ?? window.innerHeight,
        };

        // An unreachable position may trigger scroll after every scrollTo on iOS.
        if (
          lastAttempt &&
          lastAttempt.scrollX === attempt.scrollX &&
          lastAttempt.scrollY === attempt.scrollY &&
          lastAttempt.targetY === attempt.targetY &&
          lastAttempt.scrollHeight === attempt.scrollHeight &&
          lastAttempt.viewportHeight === attempt.viewportHeight
        ) {
          return;
        }
        lastAttempt = attempt;
        window.scrollTo(0, snapshot.scrollY);
      }, 100);

      let nativeScroll: {
        height: number;
        nextHeight: number;
        offsetTop: number;
        scrollY: number;
        bottom: number;
        lastY: number;
        canContinue: boolean;
      } | null = null;
      let lastUserInputHeight: number | undefined;
      let previousHeight = window.visualViewport
        ? Math.round(window.visualViewport.height)
        : undefined;

      const handleViewportResize = () => {
        const height = window.visualViewport ? Math.round(window.visualViewport.height) : undefined;
        if (height !== previousHeight) {
          // Returning to the previous keyboard may happen without a scroll event.
          if (
            nativeScroll &&
            previousHeight !== undefined &&
            height !== undefined &&
            previousHeight > nativeScroll.nextHeight &&
            height < previousHeight
          ) {
            nativeScroll = null;
          }
          if (height !== lastUserInputHeight) {
            lastUserInputHeight = undefined;
          }
          previousHeight = height;
        }
      };

      const handleScroll = () => {
        const snapshot = prevVisualViewportRef.current;
        const viewport = window.visualViewport;
        const active = window.document.activeElement;

        const height = viewport ? Math.round(viewport.height) : undefined;
        const mayRevealField =
          snapshot &&
          height !== undefined &&
          height < snapshot.height &&
          window.scrollY > snapshot.scrollY;
        const bottom =
          (nativeScroll || mayRevealField) && isHTMLContentEditableElement(active)
            ? active.getBoundingClientRect().bottom
            : null;

        // Keep the system scroll only if the field really moves with the document
        // and would be below the visible area without it.
        const revealsField =
          snapshot &&
          viewport &&
          height !== undefined &&
          bottom !== null &&
          mayRevealField &&
          snapshot.focusedBottom > height &&
          Math.abs(window.scrollY - snapshot.scrollY - (viewport.offsetTop - snapshot.offsetTop)) <=
            1 &&
          Math.abs(snapshot.focusedBottom - bottom - (window.scrollY - snapshot.scrollY)) <= 1 &&
          window.scrollY - snapshot.scrollY <= snapshot.focusedBottom - height + 1;

        if (!nativeScroll && revealsField && height !== lastUserInputHeight) {
          nativeScroll = {
            height: snapshot.height,
            nextHeight: height,
            offsetTop: snapshot.offsetTop,
            scrollY: snapshot.scrollY,
            bottom: snapshot.focusedBottom,
            lastY: snapshot.scrollY,
            canContinue: true,
          };
        }

        const returnY =
          nativeScroll && height !== undefined && height > nativeScroll.nextHeight
            ? Math.min(
                nativeScroll.scrollY,
                Math.max(
                  0,
                  (window.document.scrollingElement ?? window.document.documentElement)
                    .scrollHeight - window.innerHeight,
                ),
              )
            : null;
        const continuingNativeScroll =
          nativeScroll &&
          viewport &&
          height !== undefined &&
          bottom !== null &&
          window.scrollX === 0 &&
          Math.abs(
            window.scrollY - nativeScroll.scrollY - (viewport.offsetTop - nativeScroll.offsetTop),
          ) <= 1 &&
          ((height === nativeScroll.nextHeight &&
            nativeScroll.canContinue &&
            window.scrollY >= nativeScroll.lastY &&
            window.scrollY - nativeScroll.scrollY <= nativeScroll.bottom - height + 1 &&
            Math.abs(nativeScroll.bottom - bottom - (window.scrollY - nativeScroll.scrollY)) <=
              1) ||
            (height > nativeScroll.nextHeight &&
              window.scrollY <= nativeScroll.lastY &&
              returnY !== null &&
              window.scrollY >= returnY));

        if (continuingNativeScroll && nativeScroll && bottom !== null) {
          nativeScroll.lastY = window.scrollY;
          if (height !== undefined && height >= nativeScroll.height && window.scrollY === returnY) {
            nativeScroll = null;
          }
          prevVisualViewportRef.current = {
            ...getVisualViewport(window),
            scrollY: window.scrollY,
            focusedBottom: bottom,
          };
          scrollCorrectionPendingRef.current = false;
          prevent.cancel();
          lastAttempt = null;
          return;
        }

        if (nativeScroll && height === nativeScroll.nextHeight) {
          nativeScroll.canContinue = false;
        } else {
          nativeScroll = null;
        }
        scrollCorrectionPendingRef.current = true;
        prevent();
      };

      const handleUserInput = () => {
        lastUserInputHeight = window.visualViewport
          ? Math.round(window.visualViewport.height)
          : undefined;
        if (nativeScroll) {
          nativeScroll.canContinue = false;
        }
      };

      window.addEventListener('scroll', handleScroll, { passive: true });
      window.visualViewport?.addEventListener('resize', handleViewportResize);
      window.addEventListener('touchstart', handleUserInput, { passive: true, capture: true });
      window.addEventListener('wheel', handleUserInput, { passive: true, capture: true });
      window.addEventListener('pointerdown', handleUserInput, { passive: true, capture: true });

      return function dispose() {
        prevent.cancel();
        scrollCorrectionPendingRef.current = false;
        window.removeEventListener('scroll', handleScroll);
        window.visualViewport?.removeEventListener('resize', handleViewportResize);
        window.removeEventListener('touchstart', handleUserInput, true);
        window.removeEventListener('wheel', handleUserInput, true);
        window.removeEventListener('pointerdown', handleUserInput, true);
      };
    },
    [keyboardOpened, window],
  );

  return { opened: keyboardOpened };
}
