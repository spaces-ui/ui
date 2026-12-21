import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { baselineComponent, userEvent, withFakeTimers } from '../../testing/utils';
import { ConfigProvider } from '../ConfigProvider/ConfigProvider';
import { Removable } from './Removable';
import styles from './Removable.module.css';

describe('Removable', () => {
  baselineComponent(Removable);

  it(
    '[iOS] does not propagate toggle button click',
    withFakeTimers(async () => {
      const onClick = vi.fn();
      const eventListener = vi.fn();

      window.addEventListener('click', eventListener);

      render(
        <ConfigProvider platform="ios">
          <Removable
            onClick={onClick}
            toggleButtonTestId="toggleButtonTestId"
            removeButtonTestId="removeButtonTestId"
          >
            <div data-testid="content">Content to remove</div>
          </Removable>
        </ConfigProvider>,
      );

      await userEvent.click(screen.getByTestId('toggleButtonTestId'));
      expect(eventListener).not.toHaveBeenCalled();

      await userEvent.click(screen.getByTestId('content'));
      expect(eventListener).toHaveBeenCalled();
    }),
  );

  it(
    '[iOS] opens and closes the remove action with reduced motion',
    withFakeTimers(async () => {
      render(
        <ConfigProvider platform="ios">
          <Removable
            toggleButtonTestId="toggleButtonTestId"
            removeButtonTestId="removeButtonTestId"
          >
            {({ isRemoving }) => (
              <div data-testid="content">Content to remove {isRemoving && 'shifted'}</div>
            )}
          </Removable>
        </ConfigProvider>,
      );

      const removeActionButton = screen.getByTestId('removeButtonTestId');
      // set width of the removeButton which is used in the Removable state to
      // move content.
      Object.defineProperty(removeActionButton, 'offsetWidth', { value: 12 });

      expect(screen.queryByText(/shifted/)).toBeFalsy();
      expect(removeActionButton).toBeDisabled();

      await userEvent.click(screen.getByTestId('toggleButtonTestId'));

      await screen.findByText(/shifted/);
      expect(removeActionButton).toHaveFocus();

      await userEvent.click(screen.getByTestId('content'));
      expect(screen.queryByText(/shifted/)).toBeFalsy();
      expect(removeActionButton).toBeDisabled();
    }),
  );

  it('should not render remove button when indent mode', () => {
    const { container } = render(
      <Removable indent removeButtonTestId="removeButtonTestId">
        <div>Content to remove</div>
      </Removable>,
    );
    expect(screen.queryByTestId('removeButtonTestId')).toBeNull();
    expect(container.getElementsByClassName(styles.indentation)).toHaveLength(1);
  });

  it('[IOS] should not render remove button when indent mode', () => {
    const { container } = render(
      <ConfigProvider platform="ios">
        <Removable
          indent
          removeButtonTestId="removeButtonTestId"
          toggleButtonTestId="toggleButtonTestId"
        >
          <div>Content to remove</div>
        </Removable>
      </ConfigProvider>,
    );
    expect(screen.queryByTestId('removeButtonTestId')).toBeNull();
    expect(screen.queryByTestId('toggleButtonTestId')).toBeNull();
    expect(container.getElementsByClassName(styles.indentation)).toHaveLength(1);
  });
});
