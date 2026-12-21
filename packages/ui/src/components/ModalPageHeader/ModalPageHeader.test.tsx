import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { baselineComponent } from '../../testing/utils';
import { ModalPageHeader } from './ModalPageHeader';

describe('ModalPageHeader', () => {
  baselineComponent((props) => <ModalPageHeader {...props}>ModalPageHeader</ModalPageHeader>);

  test('typographyProps can be partially overriden', () => {
    const { rerender } = render(<ModalPageHeader>Start screen</ModalPageHeader>);

    expect(screen.queryByRole('heading', { level: 2, name: 'Start screen' })).toBeTruthy();
    expect(screen.queryByTestId('header-text-id')).toBeFalsy();

    rerender(
      <ModalPageHeader typographyProps={{ 'data-testid': 'header-text-id' }}>
        Start screen
      </ModalPageHeader>,
    );

    // default props were not reset
    expect(screen.queryByRole('heading', { level: 2, name: 'Start screen' })).toBeTruthy();
    expect(screen.queryByTestId('header-text-id')).toBeTruthy();

    rerender(
      <ModalPageHeader typographyProps={{ 'Component': 'h3', 'data-testid': 'header-text-id' }}>
        Start screen
      </ModalPageHeader>,
    );

    expect(screen.queryByRole('heading', { level: 2, name: 'Start screen' })).toBeFalsy();
    expect(screen.queryByRole('heading', { level: 3, name: 'Start screen' })).toBeTruthy();
    expect(screen.queryByTestId('header-text-id')).toBeTruthy();
  });
});
