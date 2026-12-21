import { Icon28UserCircleOutline } from '@spaces-ui/icons';
import {
  ComponentPlayground,
  type ComponentPlaygroundProps,
} from '@spaces-ui-e2e/playground-helpers';
import { TabbarItem } from '../TabbarItem/TabbarItem';
import { Tabbar, type TabbarProps } from './Tabbar';

const tabs2 = [
  <TabbarItem key="0" label="News">
    <Icon28UserCircleOutline />
  </TabbarItem>,
  <TabbarItem key="1" label="Services">
    <Icon28UserCircleOutline />
  </TabbarItem>,
];
const tabs3 = [
  ...tabs2,
  <TabbarItem key="2" label="Profile">
    <Icon28UserCircleOutline />
  </TabbarItem>,
];
const longTabs = [
  <TabbarItem key="2" label="Deconstructivism">
    <Icon28UserCircleOutline />
  </TabbarItem>,
  <TabbarItem key="2" label="Post-deconstructivism">
    <Icon28UserCircleOutline />
  </TabbarItem>,
  <TabbarItem key="2" label="Pies and other sweets">
    <Icon28UserCircleOutline />
  </TabbarItem>,
];

export const TabbarPlayground = (props: ComponentPlaygroundProps) => {
  return (
    <ComponentPlayground
      {...props}
      propSets={[
        {
          children: [tabs2, tabs3],
        },
        {
          children: [tabs2],
          plain: [true],
        },
        {
          children: [longTabs],
          mode: ['horizontal', 'vertical', 'auto'],
        },
      ]}
    >
      {(props: TabbarProps) => <Tabbar {...props} style={{ position: 'relative' }} />}
    </ComponentPlayground>
  );
};
