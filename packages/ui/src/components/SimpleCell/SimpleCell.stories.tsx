import { Icon28MessageOutline } from '@spaces-ui/icons';
import { noop } from '@spaces-ui/utils';
import type { Meta, StoryFn } from '@storybook/react';
import { withSinglePanel, withSpacesUILayout } from '../../storybook/SpacesUIDecorators';
import { CanvasFullLayout, DisableCartesianParam, StringArg } from '../../storybook/constants';
import { createFieldWithPresets } from '../../testing/presets';
import { createStoryParameters } from '../../testing/storybook/createStoryParameters';
import { Avatar } from '../Avatar/Avatar';
import { Badge } from '../Badge/Badge';
import { Group } from '../Group/Group';
import { IconButton } from '../IconButton/IconButton';
import { Skeleton } from '../Skeleton/Skeleton';
import { Switch } from '../Switch/Switch';
import { SimpleCell, type SimpleCellProps } from './SimpleCell';

const story: Meta<SimpleCellProps> = {
  title: 'Buttons/SimpleCell',
  component: SimpleCell,
  parameters: createStoryParameters('SimpleCell', CanvasFullLayout, DisableCartesianParam),
  argTypes: {
    overTitle: StringArg,
    extraSubtitle: StringArg,
    before: createFieldWithPresets({
      iconSizes: ['28'],
      sizeIconsCount: 10,
      additionalPresets: {
        Avatar48: <Avatar size={48} src="https://placehold.co/400x400/png" />,
      },
    }),
    after: createFieldWithPresets({
      iconSizes: ['24', '28'],
      sizeIconsCount: 10,
      additionalPresets: {
        Switch: <Switch />,
        MessageButton: (
          <IconButton label="Write a message" onClick={noop}>
            <Icon28MessageOutline />
          </IconButton>
        ),
      },
    }),
    badgeAfterTitle: createFieldWithPresets({
      iconSizes: ['12'],
      sizeIconsCount: 10,
      requiredIcons: ['Icon12Verified'],
      additionalPresets: {
        Badge: <Badge>Badge</Badge>,
      },
    }),
    badgeBeforeTitle: createFieldWithPresets({
      iconSizes: ['12'],
      sizeIconsCount: 10,
      additionalPresets: {
        Badge: <Badge>Badge</Badge>,
      },
    }),
    badgeBeforeSubtitle: createFieldWithPresets({
      iconSizes: ['12'],
      sizeIconsCount: 10,
      additionalPresets: {
        Badge: <Badge>Badge</Badge>,
      },
    }),
    badgeAfterSubtitle: createFieldWithPresets({
      iconSizes: ['12'],
      sizeIconsCount: 10,
      additionalPresets: {
        Badge: <Badge>Badge</Badge>,
      },
    }),
  },
  tags: ['Buttons'],
};

export default story;

export const Playground: StoryFn<SimpleCellProps> = (props: SimpleCellProps) => (
  <Group>
    <SimpleCell {...props} />
  </Group>
);

Playground.args = {
  children: 'Igor Fedorov',
  before: 'Avatar48',
  badgeAfterTitle: 'Icon12Verified',
  after: 'MessageButton',
  subtitle: 'Spaces UI team',
  onClick: noop,
};

Playground.decorators = [withSinglePanel, withSpacesUILayout];

export const SkeletonExample: StoryFn = () => (
  <Group layoutMode="card" separator="hide" aria-busy>
    <SimpleCell
      before={<Skeleton width={48} height={48} borderRadius="50%" />}
      subtitle={<Skeleton width={90} />}
    >
      <Skeleton width={140} />
    </SimpleCell>
  </Group>
);

SkeletonExample.decorators = [withSinglePanel, withSpacesUILayout];
