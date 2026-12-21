import type { Meta, StoryFn } from '@storybook/react';
import { CanvasFullLayout, DisableCartesianParam } from '../../storybook/constants';
import { ColorSchemeProvider, type ColorSchemeProviderProps } from './ColorSchemeProvider';

const story: Meta<ColorSchemeProviderProps> = {
  title: 'Configuration/ColorSchemeProvider',
  component: ColorSchemeProvider,
  parameters: { ...CanvasFullLayout, ...DisableCartesianParam },
  tags: ['Configuration'],
};

export default story;

export const Playground: StoryFn<ColorSchemeProviderProps> = (args: ColorSchemeProviderProps) => (
  <ColorSchemeProvider {...args}>
    <div
      style={{
        padding: 5,
        background: 'var(--spaces--color_background)',
        color: 'var(--spaces--color_text_primary)',
      }}
    >
      ColorSchemeProvider
    </div>
  </ColorSchemeProvider>
);
