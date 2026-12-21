import { Icon56CameraOutline } from '@spaces-ui/icons';
import type { Meta, StoryFn } from '@storybook/react';
import { CanvasFullLayout, DisableCartesianParam } from '../../storybook/constants';
import { createStoryParameters } from '../../testing/storybook/createStoryParameters';
import { Group } from '../Group/Group';
import { Placeholder } from '../Placeholder/Placeholder';
import { DropZone, type DropZoneProps } from './DropZone';

const story: Meta<DropZoneProps> = {
  title: 'Forms/DropZone',
  component: DropZone,
  parameters: createStoryParameters('DropZone', CanvasFullLayout, DisableCartesianParam),
  tags: ['Forms and inputs'],
};

export default story;

export const Playground: StoryFn<DropZoneProps> = (args: DropZoneProps) => (
  <DropZone {...args}>
    <Placeholder.Container>
      <Placeholder.Icon>
        <Icon56CameraOutline />
      </Placeholder.Icon>
      <Placeholder.Title>Quick send</Placeholder.Title>
      <Placeholder.Description>
        Drop a file here to send it quickly. Images will be compressed in this case.
      </Placeholder.Description>
    </Placeholder.Container>
  </DropZone>
);

Playground.decorators = [
  (Component) => (
    <Group>
      <Component />
    </Group>
  ),
];
