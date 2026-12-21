import { createCartesianDecorator } from '@project-tools/storybook-addon-cartesian';
import type { Meta, StoryFn } from '@storybook/react';
import { withSinglePanel, withSpacesUILayout } from '../../storybook/SpacesUIDecorators';
import { CanvasFullLayout } from '../../storybook/constants';
import { getAvatarUrl } from '../../testing/mock';
import { createFieldWithPresets } from '../../testing/presets';
import { createStoryParameters } from '../../testing/storybook/createStoryParameters';
import { Avatar } from '../Avatar/Avatar';
import { Box } from '../Box/Box';
import { Button } from '../Button/Button';
import { ButtonGroup } from '../ButtonGroup/ButtonGroup';
import { Group } from '../Group/Group';
import { Image } from '../Image/Image';
import { Skeleton } from '../Skeleton/Skeleton';
import { Banner, type BannerProps } from './Banner';

const story: Meta<BannerProps> = {
  title: 'Data Display/Banner',
  component: Banner,
  parameters: createStoryParameters('Banner', CanvasFullLayout),
  argTypes: {
    before: createFieldWithPresets({
      iconSizes: ['96'],
      additionalPresets: {
        Image: <Image size={96} src="https://placehold.co/400x400/png" />,
        Avatar96: <Avatar size={96} src={getAvatarUrl('user_xyz')} />,
        Avatar88: <Avatar size={88} src={getAvatarUrl('user_xyz')} />,
        Avatar72: <Avatar size={72} src={getAvatarUrl('user_xyz')} />,
      },
    }),
    after: createFieldWithPresets({
      iconSizes: ['24'],
      sizeIconsCount: 10,
      additionalPresets: {
        dismiss: 'dismiss',
        chevron: 'chevron',
        TextAfter: 'After',
      },
    }),
    actions: createFieldWithPresets({
      additionalPresets: {
        ButtonPrimary: <Button>Learn more</Button>,
        ButtonSecondary: <Button mode="secondary">Cancel</Button>,
        ButtonsGroup: (
          <ButtonGroup gap="m" stretched>
            <Button>Learn more</Button>
            <Button mode="secondary">Cancel</Button>
          </ButtonGroup>
        ),
      },
    }),
    background: createFieldWithPresets({
      additionalPresets: {
        image1: (
          <div
            style={{
              backgroundColor: '#65c063',
              backgroundImage: 'url(https://placehold.co/400x400/png)',
              backgroundPosition: 'right bottom',
              backgroundSize: 320,
              backgroundRepeat: 'no-repeat',
            }}
          />
        ),
        image2: (
          <div
            style={{
              backgroundColor: '#5b9be6',
              backgroundImage: 'url(https://placehold.co/400x400/png)',
              backgroundPosition: 'right bottom',
              backgroundSize: '102%',
              backgroundRepeat: 'no-repeat',
            }}
          />
        ),
        image3: (
          <div
            style={{
              backgroundColor: '#000',
              backgroundImage: 'url(https://placehold.co/400x400/png)',
              backgroundPosition: 'right bottom',
              backgroundSize: 340,
              backgroundRepeat: 'no-repeat',
            }}
          />
        ),
      },
    }),
  },
  tags: ['Data display'],
};

export default story;

const withCartesian = createCartesianDecorator(() => story.argTypes);

type Story = StoryFn<BannerProps>;

export const Playground: Story = (props: BannerProps) => (
  <Group>
    <Box padding="system">
      <Banner {...props} />
    </Box>
  </Group>
);

Playground.args = {
  before: 'Image',
  title: 'Live at the arena',
  subtitle: 'Big concert',
  after: 'dismiss',
  actions: 'ButtonPrimary',
};

Playground.decorators = [withCartesian, withSinglePanel, withSpacesUILayout];

export const SkeletonExample: Story = () => (
  <Group aria-busy>
    <Box padding="system">
      <Banner
        before={<Skeleton width={48} height={48} borderRadius="50%" />}
        title={<Skeleton width={140} />}
        subtitle={<Skeleton width={200} />}
        actions={<Skeleton width={96} height={28} />}
      />
    </Box>
  </Group>
);

SkeletonExample.decorators = [withCartesian, withSinglePanel, withSpacesUILayout];
