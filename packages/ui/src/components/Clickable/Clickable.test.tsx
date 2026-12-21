import * as React from 'react';
import { noop } from '@spaces-ui/utils';
import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { baselineComponent } from '../../testing/utils';
import { Clickable } from './Clickable';

describe('Clickable', () => {
  baselineComponent(Clickable);

  baselineComponent((props) => (
    <Clickable onClick={noop} {...props}>
      content
    </Clickable>
  ));

  baselineComponent((props) => (
    <Clickable href="" {...props}>
      content
    </Clickable>
  ));
  baselineComponent((props) => (
    <Clickable onClick={noop} disabled {...props}>
      content
    </Clickable>
  ));

  baselineComponent((props) => (
    <Clickable href="" disabled {...props}>
      content
    </Clickable>
  ));

  baselineComponent((props) => (
    <Clickable Component="span" {...props}>
      content
    </Clickable>
  ));

  it('href: should be link', () => {
    const result = render(<Clickable href="https://example.com" />);
    expect(result.getByRole('link')).toBeInTheDocument();
  });

  it('href && disabled: should be link', () => {
    const result = render(<Clickable href="https://example.com" disabled />);
    expect(result.getByRole('link')).toBeInTheDocument();
  });

  // https://github.com/spaces-ui/ui/issues/8738
  it('disabled check re-render', () => {
    const Cmp = () => {
      const [disabled, setDisabled] = React.useState(false);

      return (
        <Clickable onClick={() => setDisabled(true)} disabled={disabled}>
          <div data-testid="inner-element" />
        </Clickable>
      );
    };
    const result = render(<Cmp />);

    const innerElementFirstRender = result.getByTestId('inner-element');
    const enabledElement = result.getByRole('button');
    fireEvent.click(enabledElement);

    const disabledElement = result.getByRole('button');

    expect(disabledElement.ariaDisabled).toBeTruthy();
    expect(disabledElement).toBe(enabledElement);
    expect(result.getByTestId('inner-element')).toBe(innerElementFirstRender);
  });

  it('resets hover state when hasHover becomes false (e.g. loading), so hover is not shown after hasHover is true again', () => {
    const hoverClass = 'test-hover-class';

    const TestWrapper = () => {
      const [loading, setLoading] = React.useState(false);
      return (
        <>
          <Clickable
            onClick={() => setLoading(true)}
            hasHover={!loading}
            hoverClassName={hoverClass}
            data-testid="clickable"
          >
            Load
          </Clickable>
          <button data-testid="done-button" onClick={() => setLoading(false)}>
            Done
          </button>
        </>
      );
    };
    render(<TestWrapper />);
    const clickable = screen.getByTestId('clickable');
    const doneButton = screen.getByTestId('done-button');

    fireEvent.pointerEnter(clickable, { pointerType: 'mouse', pointerId: 1 });
    expect(clickable).toHaveClass(hoverClass);

    fireEvent.click(clickable);
    expect(clickable).not.toHaveClass(hoverClass);

    fireEvent.click(doneButton);
    expect(clickable).not.toHaveClass(hoverClass);
  });

  // Regression: hover "sticks" after disabled
  describe('hover state across disabled toggle', () => {
    const hoverClass = 'test-hover-class';

    function setRect(
      el: Element,
      rect: { left: number; top: number; right: number; bottom: number },
    ) {
      vi.spyOn(el, 'getBoundingClientRect').mockReturnValue({
        ...rect,
        width: rect.right - rect.left,
        height: rect.bottom - rect.top,
        x: rect.left,
        y: rect.top,
        toJSON: () => ({}),
      });
    }

    afterEach(() => {
      vi.restoreAllMocks();
    });

    it('does not show hover after re-enable when cursor has left while disabled', () => {
      const TestWrapper = () => {
        const [disabled, setDisabled] = React.useState(false);
        return (
          <>
            <Clickable
              onClick={() => setDisabled(true)}
              disabled={disabled}
              hoverClassName={hoverClass}
              data-testid="clickable"
            >
              Click
            </Clickable>
            <button data-testid="done-button" onClick={() => setDisabled(false)}>
              Done
            </button>
          </>
        );
      };
      render(<TestWrapper />);
      const clickable = screen.getByTestId('clickable');
      setRect(clickable, { left: 0, top: 0, right: 100, bottom: 40 });

      fireEvent.pointerEnter(clickable, { pointerType: 'mouse', pointerId: 1 });
      expect(clickable).toHaveClass(hoverClass);

      // The click makes the button disabled. A real browser does not fire
      // pointerleave on a native `<button disabled>`, so we intentionally
      // do not send it. Instead we emulate moving the cursor
      // outside the element (fired on the document, as a browser would).
      fireEvent.click(clickable);
      expect(clickable).not.toHaveClass(hoverClass);

      fireEvent.pointerMove(document, { pointerType: 'mouse', clientX: 500, clientY: 500 });

      // Return to the active state: the cursor is no longer on the button, so there must be no hover.
      fireEvent.click(screen.getByTestId('done-button'));
      expect(clickable).not.toHaveClass(hoverClass);
    });
  });
});
