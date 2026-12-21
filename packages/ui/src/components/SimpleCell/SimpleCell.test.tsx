import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Platform } from '../../lib/platform';
import { baselineComponent } from '../../testing/utils';
import { AdaptivityProvider } from '../AdaptivityProvider/AdaptivityProvider';
import { ConfigProvider } from '../ConfigProvider/ConfigProvider';
import { SimpleCell } from './SimpleCell';
import styles from './SimpleCell.module.css';

describe('SimpleCell', () => {
  baselineComponent((props) => <SimpleCell {...props}>SimpleCell</SimpleCell>);

  it('[typography] indicator is a span regardless of density', () => {
    const { rerender } = render(
      <AdaptivityProvider density="regular">
        <SimpleCell indicator="Українська">Language</SimpleCell>
      </AdaptivityProvider>,
    );
    expect(screen.getByText('Українська').tagName.toLowerCase()).toMatch('span');

    rerender(
      <AdaptivityProvider density="compact">
        <SimpleCell indicator="English">Language</SimpleCell>
      </AdaptivityProvider>,
    );
    expect(screen.getByText('English').tagName.toLowerCase()).toMatch('span');
  });

  it('check chevron showed', () => {
    const { container } = render(
      <ConfigProvider platform={Platform.IOS}>
        <SimpleCell chevron="auto">Language</SimpleCell>
      </ConfigProvider>,
    );
    expect(container.getElementsByClassName(styles.chevronIcon)[0]).toBeInTheDocument();
  });

  it('handles disabled', () => {
    const clickStub = vi.fn();
    render(
      <SimpleCell data-testid="test" onClick={clickStub} disabled>
        Language
      </SimpleCell>,
    );

    fireEvent.click(screen.getByText('Language'));
    expect(clickStub).not.toHaveBeenCalled();

    expect(screen.getByTestId('test')).toHaveClass(styles.disabled);
  });
});
