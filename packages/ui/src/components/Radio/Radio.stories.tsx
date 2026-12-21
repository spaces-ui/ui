import type { Meta, StoryFn } from '@storybook/react';
import { CanvasFullLayout, DisableCartesianParam, StringArg } from '../../storybook/constants';
import { createStoryParameters } from '../../testing/storybook/createStoryParameters';
import { Radio, type RadioProps } from './Radio';

const story: Meta<RadioProps> = {
  title: 'Forms/Radio',
  component: Radio,
  parameters: createStoryParameters('Radio', CanvasFullLayout, DisableCartesianParam),
  argTypes: {
    titleAfter: StringArg,
    description: StringArg,
  },
  tags: ['Forms and inputs'],
};

export default story;

type Story = StoryFn<RadioProps>;
export const Playground: Story = (props: RadioProps) => <Radio {...props} />;

Playground.args = {
  name: 'payment',
  children: 'Online payment',
};

export const WithDescription: Story = (props: RadioProps) => <Radio {...props} />;

WithDescription.args = {
  name: 'payment',
  children: 'Online payment',
  description: 'Balance $7,320',
};
