import type { Meta, StoryFn } from '@storybook/react';
import { CanvasFullLayout, DisableCartesianParam, StringArg } from '../../storybook/constants';
import { createStoryParameters } from '../../testing/storybook/createStoryParameters';
import { Checkbox, type CheckboxProps } from './Checkbox';

const story: Meta<CheckboxProps> = {
  title: 'Forms/Checkbox',
  component: Checkbox,
  parameters: createStoryParameters('Checkbox', CanvasFullLayout, DisableCartesianParam),
  argTypes: {
    description: StringArg,
  },
  tags: ['Forms and inputs'],
};

export default story;

type Story = StoryFn<CheckboxProps>;

export const Playground: Story = (props: CheckboxProps) => <Checkbox {...props} />;

Playground.args = {
  'aria-label': 'I take part in the fundraiser',
};

export const WithText: Story = (props: CheckboxProps) => <Checkbox {...props} />;

WithText.args = {
  ...Playground.args,
  children: 'Pin message',
};

export const WithDescription: Story = (props: CheckboxProps) => <Checkbox {...props} />;

WithDescription.args = {
  ...WithText.args,
  description: 'All users will be notified',
};
