import * as React from 'react';
import {
  Icon28CopyOutline,
  Icon28DeleteOutline,
  Icon28EditOutline,
  Icon28ListPlayOutline,
  Icon28PlaySpeedOutline,
  Icon28SettingsOutline,
  Icon28ShareOutline,
  Icon28SubtitlesOutline,
} from '@spaces-ui/icons';
import type { Meta, StoryFn } from '@storybook/react';
import { CanvasFullLayout, DisableCartesianParam, StringArg } from '../../storybook/constants';
import { createStoryParameters } from '../../testing/storybook/createStoryParameters';
import { ActionSheetItem } from '../ActionSheetItem/ActionSheetItem';
import { Button } from '../Button/Button';
import { Placeholder } from '../Placeholder/Placeholder';
import { ActionSheet, type ActionSheetProps } from './ActionSheet';

const story: Meta<ActionSheetProps> = {
  title: 'Modals/ActionSheet',
  component: ActionSheet,
  parameters: createStoryParameters('ActionSheet', CanvasFullLayout, DisableCartesianParam),
  argTypes: {
    title: StringArg,
    description: StringArg,
  },
  tags: ['Modals'],
};

export default story;

type Story = StoryFn<ActionSheetProps>;

export const Playground: Story = (args: ActionSheetProps) => {
  const baseToggleRef = React.useRef(null);
  const [visible, setVisible] = React.useState(true);
  return (
    <React.Fragment>
      <Placeholder stretched>
        <Button getRootRef={baseToggleRef} onClick={() => setVisible(true)} aria-expanded={visible}>
          Open
        </Button>
      </Placeholder>

      {visible ? (
        <ActionSheet {...args} onClosed={() => setVisible(false)} toggleRef={baseToggleRef} />
      ) : null}
    </React.Fragment>
  );
};

Playground.args = {
  children: (
    <>
      <ActionSheetItem>Save to bookmarks</ActionSheetItem>
      <ActionSheetItem>Pin post</ActionSheetItem>
      <ActionSheetItem>Turn off comments</ActionSheetItem>
      <ActionSheetItem>Pin post</ActionSheetItem>
      <ActionSheetItem mode="destructive">Delete post</ActionSheetItem>
    </>
  ),
};

export const WithIcon: Story = Playground.bind({});

WithIcon.args = {
  children: (
    <>
      <ActionSheetItem before={<Icon28EditOutline />}>Edit profile</ActionSheetItem>
      <ActionSheetItem before={<Icon28ListPlayOutline />}>Play next</ActionSheetItem>
      <ActionSheetItem before={<Icon28ShareOutline />}>Share</ActionSheetItem>
      <ActionSheetItem before={<Icon28CopyOutline />}>Copy link</ActionSheetItem>
      <ActionSheetItem before={<Icon28DeleteOutline />} mode="destructive">
        Delete playlist
      </ActionSheetItem>
    </>
  ),
};

export const WithSubtitle: Story = Playground.bind({});

WithSubtitle.args = {
  children: (
    <>
      <ActionSheetItem before={<Icon28SettingsOutline />} subtitle="Auto">
        Quality
      </ActionSheetItem>
      <ActionSheetItem before={<Icon28SubtitlesOutline />} subtitle="None" disabled>
        Subtitles
      </ActionSheetItem>
      <ActionSheetItem before={<Icon28PlaySpeedOutline />} subtitle="Regular">
        Playback speed
      </ActionSheetItem>
    </>
  ),
};

export const WithTitle: Story = Playground.bind({});

WithTitle.args = {
  title: 'Do you really want to delete this video from your videos?',
  children: <ActionSheetItem mode="destructive">Delete video</ActionSheetItem>,
};

export const WithSelectable: Story = Playground.bind({});

WithSelectable.args = {
  children: (
    <>
      <ActionSheetItem name="menu" selectable defaultChecked>
        Best friends
      </ActionSheetItem>
      <ActionSheetItem name="menu" selectable>
        Relatives
      </ActionSheetItem>
      <ActionSheetItem name="menu" selectable>
        Colleagues
      </ActionSheetItem>
      <ActionSheetItem name="menu" selectable>
        School friends
      </ActionSheetItem>
      <ActionSheetItem name="menu" selectable>
        University friends
      </ActionSheetItem>
    </>
  ),
};
