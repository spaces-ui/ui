import { Icon24FavoriteOutline } from '@spaces-ui/icons';
import type { Meta, StoryFn } from '@storybook/react';
import { withSinglePanel, withSpacesUILayout } from '../../storybook/SpacesUIDecorators';
import { CanvasFullLayout, DisableCartesianParam } from '../../storybook/constants';
import { createStoryParameters } from '../../testing/storybook/createStoryParameters';
import { Counter } from '../Counter/Counter';
import { Group } from '../Group/Group';
import { SubnavigationButton } from '../SubnavigationButton/SubnavigationButton';
import { SubnavigationBar, type SubnavigationBarProps } from './SubnavigationBar';

type StorySubnavigationBarProps = SubnavigationBarProps & { selected: string };

const story: Meta<StorySubnavigationBarProps> = {
  title: 'Navigation/SubnavigationBar',
  component: SubnavigationBar,
  parameters: createStoryParameters('SubnavigationBar', CanvasFullLayout, DisableCartesianParam),
  argTypes: {
    selected: {
      control: 'select',
      options: ['size', 'favorite', 'filters'],
    },
  },
  tags: ['Navigation'],
};

export default story;

type Story = StoryFn<StorySubnavigationBarProps>;

export const Playground: Story = (args: StorySubnavigationBarProps) => {
  const selected = args.selected;
  return (
    <Group>
      <SubnavigationBar {...args}>
        <SubnavigationButton selected={selected === 'size'}>Size</SubnavigationButton>
        <SubnavigationButton before={<Icon24FavoriteOutline />} selected={selected === 'favorite'}>
          Favorites
        </SubnavigationButton>
        <SubnavigationButton
          after={<Counter size="s">3</Counter>}
          selected={selected === 'filters'}
        >
          Filters
        </SubnavigationButton>
      </SubnavigationBar>
    </Group>
  );
};

Playground.args = {
  selected: 'size',
};

Playground.decorators = [withSinglePanel, withSpacesUILayout];
