# Virtual keyboard and modal scrolling

A note for maintainers about document scrolling while the keyboard is used inside `ModalPage`.

## What can go wrong

In Safari on iOS, opening the keyboard and switching to the emoji keyboard change the visible area of the page.
In an installed PWA and in Safari its size and scroll position may change differently. If an unsuitable
coordinate is restored every time, the modal may drift gradually. If the saved position became unreachable
after the document shrank, restore attempts may repeat after every scroll event.

`window.scrollY` is the document scroll position accepted by `window.scrollTo()`.
`visualViewport.offsetTop` is the offset of the visible area relative to the layout viewport.
These values may differ; `offsetTop` must not be used as a document position.

## How the fix works

[`useVirtualKeyboardState`](../packages/ui/src/hooks/useVirtualKeyboardState.ts) stores the document position
on focus and on visual viewport updates. While the keyboard is open, the hook tries to cancel unwanted window
scrolling. If the same ineffective restore attempt repeats while the document and viewport sizes stay the same,
the hook does not repeat it.

The browser may scroll the page itself to reveal the field when the keyboard grows. The hook allows such
scrolling on viewport changes if the movement of the field and the coordinates matches this scenario. While
handling user input, the hook stops treating subsequent events as a continuation of that movement at the same
viewport height.

This is a heuristic: it compares the movement of `scrollY`, `visualViewport.offsetTop` and the field with
a `1px` tolerance. Values and event order may differ between iOS versions and launch modes. The field may still
be briefly covered by the system bar when switching to emoji, including without any `scrollTo()` call from the hook.

## The `interactive-widget` parameter

Starting with Safari 27.3 an application may set `interactive-widget=resizes-content` in the viewport meta tag.
When the keyboard opens, this mode shrinks the layout viewport and affects viewport units. It may help keep the
bottom of the interface above the keyboard, but its effect on `ModalPage` and on an installed PWA has to be
checked separately. See the [WebKit notes](https://webkit.org/blog/18661/webkit-features-for-safari-27-3/#HTML)
and [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta/name/viewport#interactive-widget).

The meta tag is set by the application for the whole page, so switching to this mode may change layout and
scrolling on other screens. Older supported iOS versions will not get the new behavior. The parameter also does
not replace background scroll locking and keyboard state handling in Spaces UI.

Before switching, compare the behavior with and without the parameter in Safari and in an installed PWA: check the
scenarios below, viewport sizes, field availability and scroll restoration. Check viewport-dependent pages of the
application and older supported iOS versions separately.

## Verifying changes

[`useVirtualKeyboardState.test.ts`](../packages/ui/src/hooks/useVirtualKeyboardState.test.ts) checks scroll and
keyboard event handling with mocked coordinates.
[`ModalPage.e2e.tsx`](../packages/ui/src/components/ModalPage/ModalPage.e2e.tsx) checks that an attempt to restore
an unreachable position is not repeated. Playwright simulates viewport changes and scroll events, but it does not
open the iOS system keyboard and does not reproduce an installed PWA.

When changing this logic, also check `ModalPage` in Safari and in an installed PWA on the iOS versions available to you:

1. Scroll the document, open the modal and focus a field. Record `window.scrollY` and `visualViewport.offsetTop`.
2. Switch between the regular and the emoji keyboard several times. Check that the field stays visible, the modal
   stays in place and no offset accumulates.
3. Move between two fields, including while the emoji keyboard is open. Check that the focused field is reachable.
4. In a separate test page, reduce the height of the scrollable document so the saved position becomes
   unreachable. After switching the keyboard, wait a few seconds and check that `scrollTo()` is not called
   continuously. Record the actual coordinates and document height: unreachability has to be confirmed by measurement.

Use the Safari Web Inspector and a test page with diagnostics to observe `scrollTo()` calls and coordinates.
Do not conclude that there is no short jump from the final coordinates alone: record the transition and check it
frame by frame if needed.
