import * as React from 'react';
import { Icon16Dropdown, Icon20PictureOutline, Icon24PictureOutline } from '@spaces-ui/icons';
import { noop } from '@spaces-ui/utils';
import {
  ComponentPlayground,
  type ComponentPlaygroundProps,
} from '@spaces-ui-e2e/playground-helpers';
import type { HasChildren } from '../../types';
import { Badge } from '../Badge/Badge';
import { Counter } from '../Counter/Counter';
import { HorizontalScroll } from '../HorizontalScroll/HorizontalScroll';
import { TabsItem, type TabsItemProps } from '../TabsItem/TabsItem';
import { Tabs, type TabsProps } from './Tabs';
import { TabsModeContext } from './TabsModeContext';

function useIconByMode() {
  const { mode } = React.useContext(TabsModeContext);
  return mode === 'default' ? <Icon24PictureOutline /> : <Icon20PictureOutline />;
}

const Unscrollable = ({
  status,
  children,
}: HasChildren & {
  status?: TabsItemProps['status'] | undefined;
}) => {
  const beforeIconByMode = useIconByMode();

  return (
    <React.Fragment>
      <TabsItem
        onClick={noop}
        before={beforeIconByMode}
        status={status}
        after={<Icon16Dropdown />}
        selected
      >
        News
      </TabsItem>
      <TabsItem onClick={noop} before={beforeIconByMode} status={status} after={<Icon16Dropdown />}>
        Discover
      </TabsItem>
      {children}
    </React.Fragment>
  );
};

// TODO: Remove HorizontalScroll together with the Tabs marker for paddings
const Scrollable = ({ disabled }: { disabled?: boolean }) => {
  const beforeIconByMode = useIconByMode();

  return (
    <React.Fragment>
      <HorizontalScroll arrowSize="m">
        <TabsItem onClick={noop} disabled={disabled}>
          Communities
        </TabsItem>
        <TabsItem
          onClick={noop}
          before={beforeIconByMode}
          after={<Icon16Dropdown />}
          selected
          disabled={disabled}
        >
          Feed
        </TabsItem>
        <TabsItem
          onClick={noop}
          before={beforeIconByMode}
          status={<Badge mode="prominent">New items</Badge>}
          after={<Icon16Dropdown />}
          disabled={disabled}
        >
          Recommendations
        </TabsItem>
        <TabsItem
          onClick={noop}
          before={beforeIconByMode}
          status={
            <Counter mode="primary" appearance="accent-red" size="s">
              3
            </Counter>
          }
          after={<Icon16Dropdown />}
          disabled={disabled}
        >
          Friends
        </TabsItem>
        <TabsItem
          onClick={noop}
          before={beforeIconByMode}
          status={23}
          after={<Icon16Dropdown />}
          disabled={disabled}
        >
          Photos
        </TabsItem>
      </HorizontalScroll>
    </React.Fragment>
  );
};

export const TabsPlayground = (props: ComponentPlaygroundProps) => {
  return (
    <ComponentPlayground
      {...props}
      propSets={[
        {
          mode: ['default', 'accent', 'secondary'],
          children: [
            <Unscrollable key="tabs" />,
            <Unscrollable key="tabs">
              <TabsItem onClick={noop}>Feed</TabsItem>
            </Unscrollable>,
            <Unscrollable key="tabs" status={<Badge mode="prominent">Updates available</Badge>} />,
            <Unscrollable key="tabs" status={<Badge mode="prominent">Updates available</Badge>}>
              <TabsItem onClick={noop}>Feed</TabsItem>
            </Unscrollable>,
            <Unscrollable
              key="tabs"
              status={
                <Counter mode="primary" appearance="accent-red" size="s">
                  3
                </Counter>
              }
            />,
            <Unscrollable
              key="tabs"
              status={
                <Counter mode="primary" appearance="accent-red" size="s">
                  3
                </Counter>
              }
            >
              <TabsItem onClick={noop}>Feed</TabsItem>
            </Unscrollable>,
            <Unscrollable key="tabs" status={0} />,
            <Unscrollable key="tabs" status={23}>
              <TabsItem onClick={noop}>Feed</TabsItem>
            </Unscrollable>,
            <Scrollable key="tabs" />,
            <Scrollable key="tabs" disabled />,
          ],
        },
      ]}
    >
      {(props: TabsProps) => <Tabs {...props} />}
    </ComponentPlayground>
  );
};

export const TabsItemsFlexModePlayground = (props: ComponentPlaygroundProps) => {
  return (
    <ComponentPlayground
      {...props}
      propSets={[
        {
          mode: ['default', 'accent', 'secondary'],
          layoutFillMode: ['auto', 'shrinked', 'stretched'],
        },
      ]}
    >
      {(props: TabsProps) => (
        <>
          <Tabs {...props}>
            <TabsItem onClick={noop}>Unscrollable</TabsItem>
            <TabsItem onClick={noop} selected>
              Unscrollable
            </TabsItem>
          </Tabs>
          <HorizontalScroll key="scrolled" arrowSize="m" withPadding={props.mode !== 'default'}>
            <Tabs {...props}>
              <TabsItem onClick={noop} key="groups">
                Scrollable
              </TabsItem>
              <TabsItem onClick={noop} key="news" selected>
                Scrollable
              </TabsItem>
            </Tabs>
          </HorizontalScroll>
        </>
      )}
    </ComponentPlayground>
  );
};
