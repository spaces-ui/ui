import {
  Icon28FilmStripOutline,
  Icon28MessageOutline,
  Icon28NewsfeedOutline,
  Icon28ServicesOutline,
  Icon28UserCircleOutline,
  Icon56NewsfeedOutline,
} from '@spaces-ui/icons';
import { noop } from '@spaces-ui/utils';
import {
  AppDefaultWrapper,
  type AppDefaultWrapperProps,
  ComponentPlayground,
  type ComponentPlaygroundProps,
} from '@spaces-ui-e2e/playground-helpers';
import { Platform } from '../../lib/platform';
import { Badge } from '../Badge/Badge';
import { Counter } from '../Counter/Counter';
import { Group } from '../Group/Group';
import { Panel } from '../Panel/Panel';
import { PanelHeader } from '../PanelHeader/PanelHeader';
import { PanelHeaderBack } from '../PanelHeaderBack/PanelHeaderBack';
import { Placeholder } from '../Placeholder/Placeholder';
import { Tabbar } from '../Tabbar/Tabbar';
import { TabbarItem } from '../TabbarItem/TabbarItem';
import { View } from '../View/View';
import { Epic } from './Epic';

const EpicTabbar = () => {
  return (
    <Tabbar style={{ position: 'relative' }}>
      <TabbarItem onClick={noop} selected={true} data-story="feed" label="News">
        <Icon28NewsfeedOutline />
      </TabbarItem>
      <TabbarItem onClick={noop} selected={false} data-story="services" label="Services">
        <Icon28ServicesOutline />
      </TabbarItem>
      <TabbarItem
        onClick={noop}
        selected={false}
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
      <TabbarItem onClick={noop} selected={false} data-story="clips" label="Clips">
        <Icon28FilmStripOutline />
      </TabbarItem>
      <TabbarItem
        onClick={noop}
        selected={false}
        data-story="profile"
        indicator={<Badge mode="prominent">Updates available</Badge>}
        label="Profile"
      >
        <Icon28UserCircleOutline />
      </TabbarItem>
    </Tabbar>
  );
};

const AppWrapper = ({ children, ...restProps }: AppDefaultWrapperProps) => (
  <AppDefaultWrapper disableDecorations {...restProps}>
    {children}
  </AppDefaultWrapper>
);

export const EpicPlayground = (props: ComponentPlaygroundProps) => (
  <ComponentPlayground AppWrapper={AppWrapper} {...props}>
    {() => (
      <Epic
        activeStory="feed"
        tabbar={props.platform !== Platform.WEB ? <EpicTabbar /> : undefined}
      >
        <View id="feed" activePanel="feed">
          <Panel id="feed">
            <PanelHeader before={<PanelHeaderBack onClick={noop} hideLabelOnIOS hideLabelOnWeb />}>
              News
            </PanelHeader>
            <Group>
              <Placeholder icon={<Icon56NewsfeedOutline width={56} height={56} />} />
            </Group>
          </Panel>
        </View>
      </Epic>
    )}
  </ComponentPlayground>
);
