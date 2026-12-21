import type { Meta, StoryFn } from '@storybook/react';
import { fn } from 'storybook/test';
import { CanvasFullLayout, DisableCartesianParam } from '../../storybook/constants';
import { createStoryParameters } from '../../testing/storybook/createStoryParameters';
import { SegmentedControl, type SegmentedControlProps } from './SegmentedControl';

const story: Meta<SegmentedControlProps> = {
  title: 'Forms/SegmentedControl',
  component: SegmentedControl,
  parameters: createStoryParameters('SegmentedControl', CanvasFullLayout, DisableCartesianParam),
  args: { onChange: fn() },
  argTypes: {
    role: {
      control: 'select',
      options: ['radiogroup', 'tablist'],
    },
  },
  tags: ['Forms and inputs'],
};

export default story;

export const Playground: StoryFn<SegmentedControlProps> = (props: SegmentedControlProps) => (
  <div
    style={{
      width: '100%',
    }}
  >
    <SegmentedControl {...props} />
  </div>
);

Playground.args = {
  options: [
    {
      label: 'Bug',
      value: 'bug',
    },
    {
      label: 'Idea',
      value: 'idea',
    },
    {
      label: 'Other',
      value: 'other',
    },
  ],
  role: 'radiogroup',
};
