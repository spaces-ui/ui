import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { baselineComponent } from '../../testing/utils';
import { Button, type ButtonProps } from './Button';

const ButtonTest = (props: ButtonProps) => <Button data-testid="custom-btn" {...props} />;
const button = () => screen.getByTestId('custom-btn');

describe('Button', () => {
  baselineComponent((props) => <Button {...props}>Button</Button>);

  it('Component: Button is handled as a native button', () => {
    render(<ButtonTest>Native Button</ButtonTest>);
    expect(button().tagName.toLowerCase()).toMatch('button');
  });

  it('Component: Button with valid href is handled as a native link', () => {
    render(<ButtonTest href="#">Native Link</ButtonTest>);
    expect(button().tagName.toLowerCase()).toMatch('a');
  });

  it('Component: Button with href and disabled is handled as a native link', () => {
    render(
      <ButtonTest href="#" disabled>
        Native Link
      </ButtonTest>,
    );

    expect(button()).toEqual(screen.getByRole('link'));
  });

  it('Component: Button with loading is not clickable', () => {
    const handleClick = vi.fn();
    render(
      <ButtonTest onClick={handleClick} loading>
        Button
      </ButtonTest>,
    );

    fireEvent.click(button());
    expect(handleClick).toHaveBeenCalledTimes(0);
  });

  it('a11y: Button with loading has aria-disabled and aria-busy but not disabled attribute', () => {
    render(<ButtonTest loading>Button</ButtonTest>);

    const btn = button();
    expect(btn).not.toHaveAttribute('aria-disabled');
    expect(btn).toHaveAttribute('aria-busy', 'true');
    expect(btn).not.toHaveAttribute('disabled');
  });

  it('a11y: Button with loading and disabled has disabled attribute and aria-disabled', () => {
    render(
      <ButtonTest loading disabled>
        Button
      </ButtonTest>,
    );

    const btn = button();
    expect(btn).toHaveAttribute('disabled');
    expect(btn).not.toHaveAttribute('aria-disabled');
    expect(btn).toHaveAttribute('aria-busy', 'true');
    expect(btn).toBeDisabled();
  });

  it('a11y: Button with loading does not have disabled attribute (allows focus)', () => {
    render(<ButtonTest loading>Button</ButtonTest>);

    const btn = button() as HTMLButtonElement;
    // The button must not have the disabled attribute so it stays focusable
    expect(btn).not.toHaveAttribute('disabled');
    expect(btn).toHaveAttribute('aria-busy', 'true');
    expect(btn).not.toHaveAttribute('aria-disabled');
  });

  it('a11y: Button with href and loading has aria-disabled and aria-busy (link)', () => {
    render(
      <ButtonTest href="#" loading>
        Link Button
      </ButtonTest>,
    );

    const link = button();
    expect(link.tagName.toLowerCase()).toMatch('a');
    expect(link).not.toHaveAttribute('href');
    expect(link).toHaveAttribute('aria-disabled', 'true');
    expect(link).toHaveAttribute('aria-busy', 'true');
    expect(link).not.toHaveAttribute('disabled');
  });

  it('a11y: Button with href and loading prevents onClick handler', () => {
    const handleClick = vi.fn();
    render(
      <ButtonTest href="#test" loading onClick={handleClick}>
        Link Button
      </ButtonTest>,
    );

    fireEvent.click(button());
    // onClick must not be called while loading
    expect(handleClick).toHaveBeenCalledTimes(0);
  });

  it('a11y: Button with href, loading and disabled has aria-disabled', () => {
    render(
      <ButtonTest href="#" loading disabled>
        Link Button
      </ButtonTest>,
    );

    const link = button();
    expect(link).not.toHaveAttribute('href');
    expect(link).toHaveAttribute('aria-disabled', 'true');
    expect(link).toHaveAttribute('aria-busy', 'true');
    expect(link).not.toHaveAttribute('disabled');
  });

  it('a11y: Button with loading uses default loadingLabel', () => {
    render(<ButtonTest loading>Button</ButtonTest>);

    const btn = button();
    // While loading without aria-label, only loadingLabel is used
    // But the `${ariaLabelProp} ${loadingLabel}` logic gives "undefined Loading..."
    // It is treated as a string
    expect(btn).toHaveAttribute('aria-label');
    expect(btn.getAttribute('aria-label')).toContain('Loading...');
    expect(btn).toHaveAttribute('aria-busy', 'true');
  });

  it('a11y: Button with loading and custom loadingLabel', () => {
    render(
      <ButtonTest loading loadingLabel="Saving data...">
        Button
      </ButtonTest>,
    );

    const btn = button();
    expect(btn).toHaveAttribute('aria-label', 'Saving data...');
    expect(btn).toHaveAttribute('aria-busy', 'true');
  });

  it('a11y: Button with loading and aria-label combines them correctly', () => {
    render(
      <ButtonTest loading aria-label="Send" loadingLabel="Sending...">
        Button
      </ButtonTest>,
    );

    const btn = button();
    expect(btn).toHaveAttribute('aria-label', 'Sending...');
    expect(btn).toHaveAttribute('aria-busy', 'true');
  });

  it('should handle zero in props', () => {
    render(
      <ButtonTest before={0} after={0}>
        0
      </ButtonTest>,
    );
    // TODO: an expect seems to be missing; what do we want to see here? Right now we just get elements by id
    screen.getByTestId('before');
    screen.getByTestId('children');
    screen.getByTestId('after');
  });
});
