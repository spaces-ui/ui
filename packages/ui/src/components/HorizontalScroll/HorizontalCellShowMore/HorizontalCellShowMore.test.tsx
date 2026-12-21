import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { baselineComponent } from '../../../testing/utils';
import { HorizontalCellShowMore } from './HorizontalCellShowMore';
import styles from './HorizontalCellShowMore.module.css';

describe('HorizontalCellShowMore', () => {
  baselineComponent(HorizontalCellShowMore);

  it('properly renders default and custom text in different sizes', async () => {
    const component = render(<HorizontalCellShowMore size="s" />);

    // renders All by default in size "s"
    await screen.findByText('All');
    expect(screen.queryByText('Show all')).toBeFalsy();

    component.rerender(<HorizontalCellShowMore size="m" />);
    // renders Show all by default in size "m"
    await screen.findByText('Show all');
    expect(screen.queryByText('All')).toBeFalsy();

    component.rerender(<HorizontalCellShowMore size="m">Show more</HorizontalCellShowMore>);
    // renders custom text
    await screen.findByText('Show more');
    expect(screen.queryByText('All')).toBeFalsy();
    expect(screen.queryByText('Show all')).toBeFalsy();
  });

  it('should have specific className when centered=true', () => {
    const component = render(<HorizontalCellShowMore data-testid="show-more" centered={true} />);
    expect(component.getByTestId('show-more').parentElement).toHaveClass(styles.centered);
  });
});
