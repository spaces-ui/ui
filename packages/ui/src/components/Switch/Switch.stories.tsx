import type { Meta, StoryFn } from '@storybook/react';
import { SimpleCell } from '../../components/SimpleCell/SimpleCell';
import { CanvasFullLayout, DisableCartesianParam } from '../../storybook/constants';
import { createStoryParameters } from '../../testing/storybook/createStoryParameters';
import { Switch, type SwitchProps } from './Switch';

const story: Meta<SwitchProps> = {
  title: 'Forms/Switch',
  component: Switch,
  parameters: createStoryParameters('Switch', CanvasFullLayout, DisableCartesianParam),
  args: {
    name: 'switch',
  },
  argTypes: {
    disabled: {
      control: 'boolean',
    },
  },
  tags: ['Forms and inputs'],
};

export default story;

type Story = StoryFn<SwitchProps>;

export const Playground: Story = (props: SwitchProps) => <Switch {...props} />;

Playground.args = {
  'aria-label': 'Post comments',
};

export const WithSimpleCellLabel: Story = (args: SwitchProps) => {
  return (
    <SimpleCell Component="label" after={<Switch {...args} />}>
      Comments on posts
    </SimpleCell>
  );
};
WithSimpleCellLabel.args = Playground.args;
