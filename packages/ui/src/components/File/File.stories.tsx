import { createCartesianDecorator } from '@project-tools/storybook-addon-cartesian';
import { Icon16Delete } from '@spaces-ui/icons';
import { noop } from '@spaces-ui/utils';
import type { Meta, StoryFn } from '@storybook/react';
import { CanvasFullLayout } from '../../storybook/constants';
import { createFieldWithPresets } from '../../testing/presets';
import { createStoryParameters } from '../../testing/storybook/createStoryParameters';
import { IconButton } from '../IconButton/IconButton';
import { File, type FileProps } from './File';

const iconsPresets = createFieldWithPresets({
  iconSizes: ['12', '16', '20', '24', '28'],
  additionalPresets: {
    DeleteIconButton: (
      <IconButton onClick={noop}>
        <Icon16Delete />
      </IconButton>
    ),
  },
});

const story: Meta<FileProps> = {
  title: 'Forms/File',
  component: File,
  parameters: createStoryParameters('File', CanvasFullLayout),
  decorators: [createCartesianDecorator(() => story.argTypes)],
  argTypes: {
    before: iconsPresets,
    after: iconsPresets,
  },
  tags: ['Forms and inputs'],
};

export default story;

export const Playground: StoryFn<FileProps> = (props: FileProps) => <File {...props} />;
