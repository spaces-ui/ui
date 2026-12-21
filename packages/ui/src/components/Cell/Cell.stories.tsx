import { noop } from '@spaces-ui/utils';
import type { Meta, StoryFn } from '@storybook/react';
import { withSinglePanel, withSpacesUILayout } from '../../storybook/SpacesUIDecorators';
import { CanvasFullLayout, DisableCartesianParam } from '../../storybook/constants';
import { getAvatarUrl } from '../../testing/mock';
import { createFieldWithPresets } from '../../testing/presets';
import { createStoryParameters } from '../../testing/storybook/createStoryParameters';
import { Avatar } from '../Avatar/Avatar';
import { Group } from '../Group/Group';
import { Skeleton } from '../Skeleton/Skeleton';
import { Switch } from '../Switch/Switch';
import { Cell, type CellProps } from './Cell';

const story: Meta<CellProps> = {
  title: 'Buttons/Cell',
  component: Cell,
  parameters: createStoryParameters('Cell', CanvasFullLayout, DisableCartesianParam),
  argTypes: {
    before: createFieldWithPresets({
      iconSizes: ['28'],
      additionalPresets: {
        AvatarWithUrl: <Avatar src={getAvatarUrl('user_xyz')} />,
        Avatar: <Avatar />,
      },
    }),
    after: createFieldWithPresets({
      iconSizes: ['24', '28'],
      additionalPresets: {
        Switch: <Switch />,
      },
    }),
    badgeBeforeTitle: createFieldWithPresets({
      iconSizes: ['12'],
    }),
    badgeAfterTitle: createFieldWithPresets({
      iconSizes: ['12'],
    }),
    badgeBeforeSubtitle: createFieldWithPresets({
      iconSizes: ['12'],
    }),
    badgeAfterSubtitle: createFieldWithPresets({
      iconSizes: ['12'],
    }),
  },
  decorators: [withSinglePanel, withSpacesUILayout],
  args: {
    onClick: noop,
  },
  tags: ['Buttons'],
};

export default story;

type Story = StoryFn<CellProps>;

export const Playground: Story = (props: CellProps) => (
  <Group>
    <Cell {...props} />
  </Group>
);

Playground.args = {
  children: 'Igor Fedorov',
  before: 'AvatarWithUrl',
};

export const Multiple: Story = (props: CellProps) => (
  <Group>
    <Cell {...props}>Igor Fedorov</Cell>
    <Cell {...props}>Vadim Dorokhov</Cell>
    <Cell {...props}>Evgenia Polozova</Cell>
    <Cell {...props}>Vladimir Klepov</Cell>
  </Group>
);

Multiple.args = {
  before: 'Avatar',
};

export const SkeletonExample: Story = () => (
  <Group layoutMode="card" separator="hide" aria-busy>
    <Cell
      before={<Skeleton width={48} height={48} borderRadius="50%" />}
      subtitle={<Skeleton width={90} />}
    >
      <Skeleton width={140} />
    </Cell>
  </Group>
);
