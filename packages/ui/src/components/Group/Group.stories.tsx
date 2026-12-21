import {
  Icon28AddOutline,
  Icon28CheckShieldDeviceOutline,
  Icon28DevicesOutline,
  Icon28KeyOutline,
  Icon28MailOutline,
  Icon28PhoneOutline,
} from '@spaces-ui/icons';
import { noop } from '@spaces-ui/utils';
import type { Meta, StoryFn } from '@storybook/react';
import { withSinglePanel, withSpacesUILayout } from '../../storybook/SpacesUIDecorators';
import { CanvasFullLayout, DisableCartesianParam } from '../../storybook/constants';
import { createStoryParameters } from '../../testing/storybook/createStoryParameters';
import { CellButton } from '../CellButton/CellButton';
import { Playground as BasicCellButton } from '../CellButton/CellButton.stories';
import { Header } from '../Header/Header';
import { SimpleCell } from '../SimpleCell/SimpleCell';
import { Group, type GroupProps } from './Group';

const story: Meta<GroupProps> = {
  title: 'Layout/Group',
  component: Group,
  parameters: createStoryParameters('Group', CanvasFullLayout, DisableCartesianParam),
  tags: ['Layout'],
};

export default story;

type Story = StoryFn<GroupProps>;

export const Playground: Story = (props: GroupProps) => <Group {...props} />;

Playground.args = {
  header: <Header>Header</Header>,
  description: 'Description',
  children: <CellButton {...BasicCellButton.args} before={<Icon28AddOutline />} />,
};

export const Example: Story = () => (
  <>
    <Group>
      <Group layoutMode="plain">
        <SimpleCell indicator="+7 ••• •• •• 96" before={<Icon28PhoneOutline />}>
          Phone number
        </SimpleCell>
        <SimpleCell indicator="g•••@gmail.com" before={<Icon28MailOutline />}>
          Email
        </SimpleCell>
      </Group>
      <Group layoutMode="plain">
        <SimpleCell indicator="Updated 3 years ago" before={<Icon28KeyOutline />}>
          Password
        </SimpleCell>
        <SimpleCell indicator="On" before={<Icon28CheckShieldDeviceOutline />}>
          Sign-in confirmation
        </SimpleCell>
        <SimpleCell indicator="2" before={<Icon28DevicesOutline />}>
          Linked devices
        </SimpleCell>
      </Group>
    </Group>
    <Group
      header={<Header>Addresses</Header>}
      description="For use in apps and services you have connected. Only you can see these addresses."
    >
      <CellButton onClick={noop}>Add a home address</CellButton>
      <CellButton onClick={noop}>Add a work address</CellButton>
    </Group>
    <Group.Container>
      <Group.Header>
        <Header>Subcomponent approach: Addresses</Header>
      </Group.Header>
      <CellButton onClick={noop}>Add a home address</CellButton>
      <CellButton onClick={noop}>Add a work address</CellButton>
      <Group.Description>
        For use in the apps and services you have connected. Only you can see these addresses.
      </Group.Description>
    </Group.Container>
    <Group>
      <Header>The content ignores Group side paddings</Header>
      <Group.ExpandedContent>
        <CellButton onClick={noop}>Add a home address</CellButton>
        <CellButton onClick={noop}>Add a work address</CellButton>
      </Group.ExpandedContent>
    </Group>
  </>
);

Example.decorators = [withSinglePanel, withSpacesUILayout];
