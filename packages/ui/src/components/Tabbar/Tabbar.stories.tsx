import * as React from 'react';
import {
  Icon28FilmStripOutline,
  Icon28MessageOutline,
  Icon28NewsfeedOutline,
  Icon28ServicesOutline,
  Icon28UserCircleOutline,
} from '@spaces-ui/icons';
import type { Meta, StoryFn } from '@storybook/react';
import { withSpacesUILayout } from '../../storybook/SpacesUIDecorators';
import { CanvasFullLayout, DisableCartesianParam } from '../../storybook/constants';
import { createStoryParameters } from '../../testing/storybook/createStoryParameters';
import { Badge } from '../Badge/Badge';
import { Counter } from '../Counter/Counter';
import { TabbarItem } from '../TabbarItem/TabbarItem';
import { Tabbar, type TabbarProps } from './Tabbar';

const story: Meta<TabbarProps> = {
  title: 'Navigation/Epic/Tabbar',
  component: Tabbar,
  parameters: createStoryParameters('Tabbar', CanvasFullLayout, DisableCartesianParam),
  decorators: [withSpacesUILayout],
};

export default story;

export const Playground: StoryFn<TabbarProps> = (args: TabbarProps) => {
  const [activeStory, setActiveStory] = React.useState<string>('profile');
  const onStoryChange = (e: React.MouseEvent<HTMLElement>) =>
    setActiveStory(e.currentTarget.dataset.story!);
  return (
    <Tabbar {...args}>
      <TabbarItem
        onClick={onStoryChange}
        selected={activeStory === 'feed'}
        data-story="feed"
        label="News"
      >
        <Icon28NewsfeedOutline />
      </TabbarItem>
      <TabbarItem
        onClick={onStoryChange}
        selected={activeStory === 'services'}
        data-story="services"
        label="Services"
      >
        <Icon28ServicesOutline />
      </TabbarItem>
      <TabbarItem
        onClick={onStoryChange}
        selected={activeStory === 'messages'}
        data-story="messages"
        indicator={
          <Counter size="s" mode="primary" appearance="accent-red">
            12
          </Counter>
        }
        label="Messages"
      >
        <Icon28MessageOutline />
      </TabbarItem>
      <TabbarItem
        onClick={onStoryChange}
        selected={activeStory === 'clips'}
        data-story="clips"
        label="Clips"
      >
        <Icon28FilmStripOutline />
      </TabbarItem>
      <TabbarItem
        onClick={onStoryChange}
        selected={activeStory === 'profile'}
        data-story="profile"
        indicator={<Badge mode="prominent">Updates available</Badge>}
        label="Profile"
      >
        <Icon28UserCircleOutline />
      </TabbarItem>
    </Tabbar>
  );
};
