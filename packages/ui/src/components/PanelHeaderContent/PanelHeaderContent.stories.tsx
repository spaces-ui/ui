import { noop } from '@spaces-ui/utils';
import type { Meta, StoryFn } from '@storybook/react';
import { usePlatform } from '../../hooks/usePlatform';
import { withSpacesUILayout } from '../../storybook/SpacesUIDecorators';
import { CanvasFullLayout, DisableCartesianParam } from '../../storybook/constants';
import { createStoryParameters } from '../../testing/storybook/createStoryParameters';
import { Avatar } from '../Avatar/Avatar';
import { Div } from '../Div/Div';
import { Panel } from '../Panel/Panel';
import { PanelHeader } from '../PanelHeader/PanelHeader';
import { PanelHeaderBack } from '../PanelHeaderBack/PanelHeaderBack';
import { View } from '../View/View';
import { PanelHeaderContent, type PanelHeaderContentProps } from './PanelHeaderContent';

const PANEL_ID = 'panel1';

const story: Meta<PanelHeaderContentProps> = {
  title: 'Navigation/PanelHeader/PanelHeaderContent',
  component: PanelHeaderContent,
  parameters: createStoryParameters('PanelHeaderContent', CanvasFullLayout, DisableCartesianParam, {
    liveCodeEditor: {
      scope: {
        PANEL_ID,
      },
    },
  }),
  decorators: [withSpacesUILayout],
};

export default story;

export const Playground: StoryFn<PanelHeaderContentProps> = () => {
  const platform = usePlatform();
  return (
    <View id="main" activePanel={PANEL_ID}>
      <Panel id={PANEL_ID}>
        <PanelHeader
          before={
            <PanelHeaderBack onClick={noop} label={platform === 'web' ? 'Back' : undefined} />
          }
        >
          <PanelHeaderContent before={<Avatar size={36} />} subtitle="Last seen yesterday">
            Vlad Anesov
          </PanelHeaderContent>
        </PanelHeader>
        <Div>PanelHeaderContent</Div>
      </Panel>
    </View>
  );
};
