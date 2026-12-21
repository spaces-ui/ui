import * as React from 'react';
import { Icon56MentionOutline, Icon56UsersOutline } from '@spaces-ui/icons';
import type { Meta, StoryFn } from '@storybook/react';
import { CanvasFullLayout, DisableCartesianParam } from '../../storybook/constants';
import { createStoryParameters } from '../../testing/storybook/createStoryParameters';
import { Button } from '../Button/Button';
import { Group } from '../Group/Group';
import { Panel } from '../Panel/Panel';
import { Placeholder } from '../Placeholder/Placeholder';
import { Separator } from '../Separator/Separator';
import { SplitLayout } from '../SplitLayout/SplitLayout';
import { View } from '../View/View';
import { SplitCol, type SplitColProps } from './SplitCol';

const panels = ['panel 1', 'panel 2'];

const story: Meta<SplitColProps> = {
  title: 'Layout/SplitLayout/SplitCol',
  component: SplitCol,
  parameters: createStoryParameters('SplitCol', CanvasFullLayout, DisableCartesianParam, {
    liveCodeEditor: {
      scope: { panels },
    },
  }),
  tags: ['Layout'],
};

export default story;

export const Playground: StoryFn<SplitColProps> = (args: SplitColProps) => {
  const [panel, setPanel] = React.useState(panels[0]);
  return (
    <SplitLayout center>
      <SplitCol {...args}>
        <View activePanel={panel}>
          <Panel id={panels[0]}>
            <Group>
              <Placeholder
                icon={<Icon56UsersOutline />}
                title="Community notifications"
                action={
                  <Button size="m" onClick={() => setPanel(panels[1])}>
                    Connect communities
                  </Button>
                }
              >
                Connect the communities you want to get notifications from
              </Placeholder>
              <Separator />
              <Placeholder icon={<Icon56MentionOutline />}>
                Enter the page address in the search field
              </Placeholder>
            </Group>
          </Panel>
          <Panel id={panels[1]}>
            <Group>
              <Placeholder>Access denied</Placeholder>
              <Separator />
              <Placeholder
                title="Find friends"
                action={
                  <Button size="m" onClick={() => setPanel(panels[0])}>
                    Find friends
                  </Button>
                }
              >
                People you add as friends will appear here
              </Placeholder>
            </Group>
          </Panel>
        </View>
      </SplitCol>
    </SplitLayout>
  );
};

Playground.args = {
  width: '100%',
  maxWidth: 560,
};
