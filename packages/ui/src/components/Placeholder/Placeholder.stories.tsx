import { Icon56UsersOutline } from '@spaces-ui/icons';
import type { Meta, StoryFn } from '@storybook/react';
import { CanvasFullLayout, DisableCartesianParam } from '../../storybook/constants';
import { createStoryParameters } from '../../testing/storybook/createStoryParameters';
import { Placeholder, type PlaceholderProps } from './Placeholder';

const story: Meta<PlaceholderProps> = {
  title: 'Data Display/Placeholder',
  component: Placeholder,
  parameters: createStoryParameters('Placeholder', CanvasFullLayout, DisableCartesianParam),
  tags: ['Data display'],
};

export default story;

export const Playground: StoryFn<PlaceholderProps> = (props: PlaceholderProps) => (
  <Placeholder {...props} />
);

Playground.args = {
  children: 'Connect the communities you want to get notifications from',
  title: 'Community notifications',
  icon: <Icon56UsersOutline />,
};
