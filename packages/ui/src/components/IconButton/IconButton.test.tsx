import { Icon28VoiceOutline } from '@spaces-ui/icons';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { baselineComponent } from '../../testing/utils';
import { IconButton, type IconButtonProps } from './IconButton';

const IconButtonTest = (props: IconButtonProps) => (
  <IconButton data-testid="button" label="Test button" {...props}>
    <Icon28VoiceOutline />
  </IconButton>
);
const button = () => screen.getByTestId('button');

describe('IconButton', () => {
  baselineComponent((props) => <IconButton {...props} label="IconButton" />);

  it('Component: default IconButton is a button', () => {
    render(<IconButtonTest />);
    expect(button().tagName.toLowerCase()).toMatch('button');
  });

  it('Component: IconButton w/ href is a link', () => {
    render(<IconButtonTest href="https://example.com" />);
    expect(button().tagName.toLowerCase()).toMatch('a');
  });
});
