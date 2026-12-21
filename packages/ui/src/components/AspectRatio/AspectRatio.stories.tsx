import type { Meta, StoryFn } from '@storybook/react';
import { withSinglePanel, withSpacesUILayout } from '../../storybook/SpacesUIDecorators';
import { CanvasFullLayout } from '../../storybook/constants';
import { createStoryParameters } from '../../testing/storybook/createStoryParameters';
import { Box } from '../Box/Box';
import { Group } from '../Group/Group';
import { AspectRatio, type AspectRatioProps } from './AspectRatio';

const story: Meta<AspectRatioProps> = {
  title: 'Utils/AspectRatio',
  component: AspectRatio,
  parameters: createStoryParameters('AspectRatio', CanvasFullLayout),
  argTypes: {
    ratio: {
      control: { type: 'select' },
      options: ['16/9', '1/1', '3/4', 'None'],
      mapping: {
        'None': 16 / 9,
        '1/1': 1 / 1,
        '3/4': 3 / 4,
        '16/9': 16 / 9,
      },
    },
  },
  tags: ['Utilities'],
};

export default story;

type Story = StoryFn<Omit<AspectRatioProps, 'ratio'> & { ratio: '16/9' | '1/1' | '3/4' | 'None' }>;

export const Playground: Story = (props: AspectRatioProps) => (
  <Group>
    <Box padding="system">
      <AspectRatio {...props}>
        <img loading="lazy" alt="Lounge area in pink neon" src="https://placehold.co/400x400/png" />
      </AspectRatio>
    </Box>
  </Group>
);
Playground.args = {
  ratio: '16/9',
};
Playground.decorators = [withSinglePanel, withSpacesUILayout];

export const WithModeNone: Story = (props: AspectRatioProps) => (
  <Group>
    <Box padding="system">
      <AspectRatio {...props}>
        <img
          loading="lazy"
          style={{
            height: '100%',
          }}
          alt="Lounge area in pink neon"
          src="https://placehold.co/400x400/png"
        />
      </AspectRatio>
    </Box>
  </Group>
);
WithModeNone.args = {
  ratio: '16/9',
  mode: 'none',
};
WithModeNone.decorators = Playground.decorators;
