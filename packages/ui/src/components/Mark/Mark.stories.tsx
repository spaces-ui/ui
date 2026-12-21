import type { Meta, StoryFn } from '@storybook/react';
import { CanvasFullLayout, DisableCartesianParam } from '../../storybook/constants';
import { createStoryParameters } from '../../testing/storybook/createStoryParameters';
import { Group } from '../Group/Group';
import { Mark, type MarkProps } from './Mark';

const story: Meta<MarkProps> = {
  title: 'Typography/Mark',
  component: Mark,
  parameters: createStoryParameters('Mark', CanvasFullLayout, DisableCartesianParam),
  tags: ['Typography'],
};

export default story;

export const Playground: StoryFn<MarkProps> = (args: MarkProps) => (
  <Group>
    <p>
      This is <Mark {...args}>highlighted</Mark> text
    </p>
  </Group>
);
