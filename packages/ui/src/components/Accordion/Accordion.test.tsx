import { fireEvent, render, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { a11yTest, baselineComponent, waitCSSKeyframesAnimation } from '../../testing/utils';
import { Accordion } from './Accordion';
import { useAccordionContext } from './AccordionContext';

describe(Accordion, () => {
  a11yTest(() => (
    <Accordion>
      <Accordion.Summary iconPosition="before" data-testid="summary">
        Title
      </Accordion.Summary>
      <Accordion.Content data-testid="content">Content</Accordion.Content>
    </Accordion>
  ));

  baselineComponent(Accordion.Content);
  baselineComponent((props) => <Accordion.Summary {...props}>Title</Accordion.Summary>);

  it('toggles on click', async () => {
    const result = render(
      <Accordion>
        <Accordion.Summary iconPosition="before" data-testid="summary">
          Title
        </Accordion.Summary>
        <Accordion.Content data-testid="content">Content</Accordion.Content>
      </Accordion>,
    );
    const content = result.getByTestId('content');
    const contentIn = content.firstElementChild as HTMLElement;
    const summary = result.getByTestId('summary');
    expect(content.getAttribute('aria-hidden')).toBe('true');

    fireEvent.click(summary);
    await waitCSSKeyframesAnimation(contentIn);
    expect(content.getAttribute('aria-hidden')).toBe('false');

    fireEvent.click(summary);
    await waitCSSKeyframesAnimation(contentIn);
    expect(content.getAttribute('aria-hidden')).toBe('true');
  });

  it('should unmountOnCollapsed', async () => {
    const result = render(
      <Accordion unmountOnCollapsed>
        <Accordion.Summary data-testid="summary">Title</Accordion.Summary>
        <Accordion.Content data-testid="content">Content</Accordion.Content>
      </Accordion>,
    );

    const summary = result.getByTestId('summary');

    // Content is not shown initially
    expect(result.queryByTestId('content')).toBeNull();

    // Click to expand
    fireEvent.click(summary);

    // Content shows immediately without waiting for the animation
    expect(result.queryByTestId('content')).not.toBeNull();

    // Click to collapse
    fireEvent.click(summary);

    // content stays in the DOM until the collapse animation ends

    expect(result.queryByTestId('content')).not.toBeNull();

    // Wait for the collapse animation to end
    const contentIn = result.getByTestId('content').firstElementChild as HTMLElement;
    await waitCSSKeyframesAnimation(contentIn);

    // content is removed from the DOM after the collapse animation ends
    expect(result.queryByTestId('content')).toBeNull();
  });

  it('useAccordionContext', () => {
    const h = renderHook(useAccordionContext, {
      wrapper: ({ children }) => (
        <Accordion defaultExpanded>
          <Accordion.Summary data-testid="summary">Title</Accordion.Summary>
          <Accordion.Content data-testid="content">{children}</Accordion.Content>
        </Accordion>
      ),
    });

    expect(h.result.current.expanded).toBeTruthy();
  });
});
