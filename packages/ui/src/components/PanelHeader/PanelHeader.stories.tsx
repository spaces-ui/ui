import * as React from 'react';
import {
  Icon24GearOutline,
  Icon24NotificationOutline,
  Icon24PictureOutline,
  Icon28Notifications,
  Icon28PictureOutline,
  Icon28SettingsOutline,
} from '@spaces-ui/icons';
import { noop } from '@spaces-ui/utils';
import type { Meta, StoryFn } from '@storybook/react';
import { usePlatform } from '../../hooks/usePlatform';
import { withSpacesUILayout } from '../../storybook/SpacesUIDecorators';
import { CanvasFullLayout, DisableCartesianParam } from '../../storybook/constants';
import { createStoryParameters } from '../../testing/storybook/createStoryParameters';
import { AdaptiveIconRenderer } from '../AdaptiveIconRenderer/AdaptiveIconRenderer';
import { Avatar } from '../Avatar/Avatar';
import { Counter } from '../Counter/Counter';
import { Div } from '../Div/Div';
import { Panel } from '../Panel/Panel';
import { PanelHeaderBack } from '../PanelHeaderBack/PanelHeaderBack';
import { PanelHeaderButton } from '../PanelHeaderButton/PanelHeaderButton';
import { PanelHeaderClose } from '../PanelHeaderClose/PanelHeaderClose';
import { Search } from '../Search/Search';
import { Tabs } from '../Tabs/Tabs';
import { TabsItem } from '../TabsItem/TabsItem';
import { View } from '../View/View';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden';
import { PanelHeader, type PanelHeaderProps } from './PanelHeader';

const story: Meta<PanelHeaderProps> = {
  title: 'Navigation/PanelHeader',
  component: PanelHeader,
  parameters: createStoryParameters('PanelHeader', CanvasFullLayout, DisableCartesianParam),
  decorators: [withSpacesUILayout],
  tags: ['Navigation'],
};

export default story;

type Story = StoryFn<PanelHeaderProps>;

export const Playground: Story = () => (
  <View id="main" activePanel="panel1">
    <Panel id="panel1">
      <PanelHeader before={<PanelHeaderClose onClick={noop} />} after={<Avatar size={36} />}>
        Start screen
      </PanelHeader>
      <Div>PanelHeader with PanelHeaderClose before and Avatar after</Div>
    </Panel>
  </View>
);

export const PanelHeaderWithCounter: Story = () => {
  const platform = usePlatform();
  return (
    <View id="main" activePanel="panel1">
      <Panel id="panel1">
        <PanelHeader
          before={
            <PanelHeaderBack onClick={noop} label={platform === 'web' ? 'Back' : undefined} />
          }
          after={
            <PanelHeaderButton
              label={
                <Counter size="s" mode="primary" appearance="accent-red">
                  <VisuallyHidden>New: </VisuallyHidden>
                  21
                </Counter>
              }
              onClick={noop}
            >
              <VisuallyHidden>Images</VisuallyHidden>
              <AdaptiveIconRenderer
                IconCompact={Icon24PictureOutline}
                IconRegular={Icon28PictureOutline}
              />
            </PanelHeaderButton>
          }
        >
          Second panel
        </PanelHeader>
        <Div>PanelHeader with PanelHeaderBack before and PanelHeaderButton after</Div>
      </Panel>
    </View>
  );
};

export const PanelHeaderWithMultipleIcons: Story = () => (
  <View id="main" activePanel="panel1">
    <Panel id="panel1">
      <PanelHeader
        before={<PanelHeaderBack onClick={noop} />}
        after={
          <React.Fragment>
            <PanelHeaderButton
              label={
                <Counter size="s" mode="primary" appearance="accent-red">
                  <VisuallyHidden>New: </VisuallyHidden>3
                </Counter>
              }
              onClick={noop}
            >
              <VisuallyHidden>Settings</VisuallyHidden>
              <AdaptiveIconRenderer
                IconCompact={Icon24GearOutline}
                IconRegular={Icon28SettingsOutline}
              />
            </PanelHeaderButton>
            <PanelHeaderButton
              label={
                <Counter size="s" mode="primary" appearance="accent-red">
                  2
                </Counter>
              }
              onClick={noop}
            >
              <VisuallyHidden>Notifications</VisuallyHidden>
              <AdaptiveIconRenderer
                IconCompact={Icon24NotificationOutline}
                IconRegular={Icon28Notifications}
              />
            </PanelHeaderButton>
          </React.Fragment>
        }
      >
        Two icons
      </PanelHeader>
      <Div>Several icons</Div>
    </Panel>
  </View>
);

export const PanelHeaderWithSearch: Story = () => {
  const platform = usePlatform();
  return (
    <View id="main" activePanel="panel1">
      <Panel id="panel1">
        <PanelHeader before={platform !== 'web' && <PanelHeaderBack onClick={noop} />}>
          <Search />
        </PanelHeader>
        <Div>Search</Div>
      </Panel>
    </View>
  );
};

export const PanelHeaderWithTabs: Story = () => (
  <View id="main" activePanel="panel1">
    <Panel id="panel1">
      <PanelHeader before={<PanelHeaderBack onClick={noop} />}>
        <Tabs>
          <TabsItem selected>News</TabsItem>
          <TabsItem>Featured</TabsItem>
        </Tabs>
      </PanelHeader>
      <Div>Tabs</Div>
    </Panel>
  </View>
);
