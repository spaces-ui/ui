import { act, useState } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { baselineComponent } from '../../testing/utils';
import { DirectionProvider } from '../DirectionProvider/DirectionProvider';
import {
  SegmentedControl,
  type SegmentedControlOptionInterface,
  type SegmentedControlProps,
  type SegmentedControlValue,
} from './SegmentedControl';
import styles from './SegmentedControl.module.css';

const ctrl = () => screen.getByTestId('ctrl');
const option = (idx = 0) => ctrl().querySelectorAll("input[type='radio']")[idx];

describe('SegmentedControl', () => {
  describe('radio mode', () => {
    const options: SegmentedControlOptionInterface[] = [
      { label: 'web', value: 'web' },
      { label: 'mail', value: 'mail' },
      { label: 'fb', value: 'fb' },
    ];

    const SegmentedControlTest = (props: Omit<SegmentedControlProps, 'name' | 'options'>) => (
      <SegmentedControl data-testid="ctrl" {...props} name="test" options={options} />
    );
    baselineComponent((props) => <SegmentedControl options={[]} name="" {...props} />);

    it('names the radiogroup with aria-label', () => {
      render(<SegmentedControlTest aria-label="Gender" />);

      expect(screen.getByRole('radiogroup', { name: 'Gender' })).toBeInTheDocument();
      expect(ctrl()).not.toHaveAttribute('aria-label');
    });

    it('moves group state attributes to the radiogroup', () => {
      render(
        <SegmentedControlTest
          aria-required
          aria-invalid
          aria-errormessage="error"
          aria-details="details"
          aria-disabled
          aria-readonly
          aria-orientation="horizontal"
          aria-roledescription="switch"
        />,
      );

      const radiogroup = screen.getByRole('radiogroup');
      const attributes = {
        'aria-required': 'true',
        'aria-invalid': 'true',
        'aria-errormessage': 'error',
        'aria-details': 'details',
        'aria-disabled': 'true',
        'aria-readonly': 'true',
        'aria-orientation': 'horizontal',
        'aria-roledescription': 'switch',
      };

      for (const [name, value] of Object.entries(attributes)) {
        expect(radiogroup).toHaveAttribute(name, value);
        expect(ctrl()).not.toHaveAttribute(name);
      }
    });

    it('names the radiogroup with aria-labelledby and describes it with aria-describedby', () => {
      render(
        <>
          <span id="label">Gender</span>
          <span id="description">Show people of the selected gender</span>
          <SegmentedControlTest aria-labelledby="label" aria-describedby="description" />
        </>,
      );

      const radiogroup = screen.getByRole('radiogroup', { name: 'Gender' });

      expect(radiogroup).toHaveAccessibleDescription('Show people of the selected gender');
      expect(ctrl()).not.toHaveAttribute('aria-labelledby');
      expect(ctrl()).not.toHaveAttribute('aria-describedby');
    });

    it('uses the first option value as initial', () => {
      render(<SegmentedControlTest />);
      expect(option(0)).toBeChecked();
    });

    it('sets initial value if value is passed', () => {
      const initialValue = 'fb';
      const optionIdx = options.findIndex((option) => option.value === initialValue);

      render(<SegmentedControlTest value={initialValue} />);
      expect(option(optionIdx)).toBeChecked();
    });

    it('uses passed onChange', () => {
      const onChange = vi.fn();

      render(<SegmentedControlTest onChange={onChange} defaultValue="fb" />);

      fireEvent.click(option(0));

      expect(onChange).toHaveBeenCalled();
      expect(option(0)).toBeChecked();
    });

    it('uses passed onChange with value', () => {
      const SegmentedControlTest = () => {
        const [value, setValue] = useState<SegmentedControlValue>('fb');

        return (
          <SegmentedControl
            data-testid="ctrl"
            onChange={setValue}
            value={value}
            name="test"
            options={options}
          />
        );
      };

      render(<SegmentedControlTest />);

      expect(option(2)).toBeChecked();
      fireEvent.click(option(0));
      expect(option(0)).toBeChecked();
    });
  });

  describe('tabs mode', () => {
    const options: SegmentedControlOptionInterface[] = [
      { 'label': 'web', 'value': 'web', 'id': 'web', 'aria-controls': 'web-content' },
      { 'label': 'mail', 'value': 'mail', 'id': 'mail', 'aria-controls': 'ok-content' },
      { 'label': 'fb', 'value': 'fb', 'id': 'fb', 'aria-controls': 'fb-content' },
    ];

    const SegmentedControlTabsTest = (props: Omit<SegmentedControlProps, 'options' | 'role'>) => (
      <SegmentedControl data-testid="ctrl" {...props} role="tablist" options={options} />
    );

    const getTab = (idx = 0) => ctrl().querySelectorAll<HTMLLabelElement>('[role="tab"]')[idx];

    it('renders elements as tabs', () => {
      render(<SegmentedControlTabsTest />);
      expect(screen.queryByRole('tablist')).toBeTruthy();
      expect(getTab(0)).toHaveAttribute('role', 'tab');
    });

    it('names the tablist with aria-label', () => {
      render(<SegmentedControlTabsTest aria-label="Sections" />);
      expect(screen.getByRole('tablist', { name: 'Sections' })).toBeInTheDocument();
      expect(ctrl()).not.toHaveAttribute('aria-label');
    });

    it('names the tablist with aria-labelledby and describes it with aria-describedby', () => {
      render(
        <>
          <span id="label">Sections</span>
          <span id="description">Switches the network</span>
          <SegmentedControlTabsTest aria-labelledby="label" aria-describedby="description" />
        </>,
      );

      const tablist = screen.getByRole('tablist', { name: 'Sections' });

      expect(tablist).toHaveAccessibleDescription('Switches the network');
      expect(ctrl()).not.toHaveAttribute('aria-labelledby');
      expect(ctrl()).not.toHaveAttribute('aria-describedby');
    });

    it('sets aria-selected correctly', () => {
      render(<SegmentedControlTabsTest defaultValue="fb" />);
      expect(getTab(2)).toHaveAttribute('aria-selected', 'true');
      expect(getTab(0)).toHaveAttribute('aria-selected', 'false');
    });

    it('switches on click', () => {
      const onChange = vi.fn();
      render(<SegmentedControlTabsTest onChange={onChange} defaultValue="fb" />);

      fireEvent.click(getTab(0));

      expect(onChange).toHaveBeenCalledExactlyOnceWith('web');
      expect(getTab(0)).toHaveAttribute('aria-selected', 'true');
      expect(getTab(2)).toHaveAttribute('aria-selected', 'false');
    });

    it('supports keyboard navigation', () => {
      render(<SegmentedControlTabsTest defaultValue="web" />);

      act(() => {
        getTab(0).focus();
      });
      fireEvent.keyDown(getTab(0), { key: 'ArrowRight' });
      expect(document.activeElement).toBe(getTab(1));

      fireEvent.keyDown(getTab(1), { key: 'ArrowLeft' });
      expect(document.activeElement).toBe(getTab(0));
    });

    it('sets correct aria attributes', () => {
      render(<SegmentedControlTabsTest defaultValue="web" />);

      options.forEach((_, idx) => {
        const tab = getTab(idx);
        expect(tab).toHaveAttribute('id');
        expect(tab).toHaveAttribute('aria-controls', expect.any(String));
      });
    });

    it('generates unique ids for each tab', () => {
      render(<SegmentedControlTabsTest />);

      const ids = new Set(
        Array.from(ctrl().querySelectorAll('[role="tab"]')).map((tab) => tab.getAttribute('id')),
      );

      expect(ids.size).toBe(options.length);
    });

    it('matches tab id with its panel via aria-controls', () => {
      render(<SegmentedControlTabsTest />);

      options.forEach((_, idx) => {
        const tab = getTab(idx);
        const tabId = tab.getAttribute('id');
        const panelId = tab.getAttribute('aria-controls');

        expect(tabId).toBeTruthy();
        expect(panelId).toBeTruthy();
        expect(tabId).not.toBe(panelId);
      });
    });
  });

  describe('check slide rendering', () => {
    const options: SegmentedControlOptionInterface[] = [
      { label: 'web', value: 'web', id: 'web' },
      { label: 'mail', value: 'mail', id: 'mail' },
      { label: 'fb', value: 'fb', id: 'fb' },
    ];

    const SegmentedControlTabsTest = (props: Omit<SegmentedControlProps, 'options' | 'role'>) => (
      <SegmentedControl data-testid="ctrl" {...props} role="radiogroup" options={options} />
    );

    it('should use correct css variables', () => {
      const { container } = render(<SegmentedControlTabsTest defaultValue="mail" />);
      const slider = container.getElementsByClassName(styles.slider)[0];
      expect(
        getComputedStyle(slider).getPropertyValue(
          '--spaces_internal--SegmentedControl_actual_index',
        ),
      ).toBe('1');
      expect(
        getComputedStyle(slider).getPropertyValue('--spaces_internal--SegmentedControl_options'),
      ).toBe('3');
    });
  });

  describe('check rtl', () => {
    it('check rtl', () => {
      const options: SegmentedControlOptionInterface[] = [
        { label: 'web', value: 'web', id: 'web' },
        { label: 'mail', value: 'mail', id: 'mail' },
        { label: 'fb', value: 'fb', id: 'fb' },
      ];

      const SegmentedControlTabsTest = (props: Omit<SegmentedControlProps, 'options' | 'role'>) => (
        <DirectionProvider value="rtl">
          <SegmentedControl data-testid="ctrl" {...props} role="radiogroup" options={options} />
        </DirectionProvider>
      );
      render(<SegmentedControlTabsTest />);
      expect(ctrl()).toHaveClass(styles.rtl);
    });
  });
});
