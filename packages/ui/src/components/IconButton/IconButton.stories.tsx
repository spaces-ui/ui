import { Icon16Delete } from '@spaces-ui/icons';
import { noop } from '@spaces-ui/utils';
import type { Meta, StoryFn } from '@storybook/react';
import { CanvasFullLayout, DisableCartesianParam } from '../../storybook/constants';
import { createStoryParameters } from '../../testing/storybook/createStoryParameters';
import { IconButton, type IconButtonProps } from './IconButton';

const story: Meta<IconButtonProps> = {
  title: 'Buttons/IconButton',
  component: IconButton,
  parameters: createStoryParameters('IconButton', CanvasFullLayout, DisableCartesianParam),
  tags: ['Buttons'],
};

export default story;

type Story = StoryFn<IconButtonProps>;
export const Playground: Story = (props: IconButtonProps) => <IconButton {...props} />;

Playground.args = {
  label: 'Delete',
  children: <Icon16Delete />,
  onClick: noop,
};
