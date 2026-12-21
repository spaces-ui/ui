import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { baselineComponent } from '../../testing/utils';
import { Footer } from './Footer';

describe('Footer', () => {
  baselineComponent(Footer);

  it('checks that contentinfo role is set by default', () => {
    const { rerender } = render(<Footer>Copyright @company</Footer>);

    // by default Component=`footer` and role=`contentinfo`;
    const footer = screen.getByRole('contentinfo');
    expect(footer.nodeName).toBe('FOOTER');

    // role can be overridden with the role prop
    rerender(<Footer role="generic">Copyright @company</Footer>);
    expect(screen.queryByRole('contentinfo')).toBeFalsy();

    // role is not set by default if Component is not `footer`
    rerender(<Footer Component="div">Copyright @company</Footer>);
    expect(screen.queryByRole('contentinfo')).toBeFalsy();
  });
});
