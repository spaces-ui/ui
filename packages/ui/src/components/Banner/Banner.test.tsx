import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { baselineComponent } from '../../testing/utils';
import { ColorSchemeProvider } from '../ColorSchemeProvider/ColorSchemeProvider';
import { Banner } from './Banner';
import styles from './Banner.module.css';

describe('Banner', () => {
  baselineComponent(Banner);

  it('imageTheme=auto', () => {
    render(
      <ColorSchemeProvider value="dark">
        <Banner
          title="Live at the arena"
          subtitle="Big concert"
          mode="image"
          imageTheme="auto"
          data-testid="banner"
        />
      </ColorSchemeProvider>,
    );
    expect(screen.getByTestId('banner')).toHaveClass(styles.inverted);
  });

  it('string after', () => {
    render(<Banner title="Live at the arena" data-testid="banner" after="After" />);
    expect(screen.getByText('After')).toBeInTheDocument();
  });
});
