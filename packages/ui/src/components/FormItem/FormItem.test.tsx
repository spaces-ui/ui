import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { baselineComponent } from '../../testing/utils';
import { FormItem } from './FormItem';

describe('FormItem', () => {
  baselineComponent(FormItem);

  it('controls top prop text wrapper', () => {
    const { rerender } = render(<FormItem top="Name" />);

    // span by default
    expect(screen.getByText('Name').tagName.toLowerCase()).toMatch('span');

    rerender(<FormItem top="Name" topComponent="p" />);
    expect(screen.getByText('Name').tagName.toLowerCase()).toMatch('p');

    rerender(
      <FormItem top="Name" htmlFor="name">
        <input id="name" />
      </FormItem>,
    );
    // "label" is used with htmlFor and without topComponent
    expect(screen.getByText('Name').tagName.toLowerCase()).toMatch('label');
  });

  it('check render top node', () => {
    render(
      <FormItem
        top={
          <FormItem.Top data-testid="top">
            <FormItem.TopLabel htmlFor="about">Additional information</FormItem.TopLabel>
            <FormItem.TopAside>0/100</FormItem.TopAside>
          </FormItem.Top>
        }
      />,
    );
    expect(screen.queryByTestId('top')).toBeTruthy();
  });
});
