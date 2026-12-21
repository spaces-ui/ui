import type * as React from 'react';
import { createCartesianDecorator } from '@project-tools/storybook-addon-cartesian';
import type { Meta, StoryFn } from '@storybook/react';
import { CanvasFullLayout } from '../../storybook/constants';
import {
  IconExampleForBadgeBasedOnImageBaseSize,
  IconExampleForOverlayBasedOnImageBaseSize,
} from '../../testing/icons';
import { getAvatarUrl } from '../../testing/mock';
import { createStoryParameters } from '../../testing/storybook/createStoryParameters';
import { Group } from '../Group/Group';
import { imageBaseSizes } from '../ImageBase/types';
import { Skeleton } from '../Skeleton/Skeleton';
import { Avatar, type AvatarProps } from './Avatar';

type AvatarStoryProps = AvatarProps & { badge: React.ReactNode; overlay: React.ReactNode };

const story: Meta<AvatarStoryProps> = {
  title: 'Data Display/Avatar',
  component: Avatar,
  parameters: createStoryParameters('Avatar', CanvasFullLayout),
  argTypes: {
    size: {
      control: {
        type: 'select',
      },
      options: [...imageBaseSizes],
    },
    children: {
      description: 'Use Badge',
      table: {
        type: {
          summary: 'string',
        },
      },
      options: ['None', 'BadgeOnline', 'BadgeOnlineMobile', 'Icon'],
      mapping: {
        None: null,
        BadgeOnline: <Avatar.BadgeWithPreset preset="online" />,
        BadgeOnlineMobile: <Avatar.BadgeWithPreset preset="online-mobile" />,
        BadgeIcon: (
          <Avatar.Badge>
            <IconExampleForBadgeBasedOnImageBaseSize />
          </Avatar.Badge>
        ),
      },
      control: { type: 'inline-radio' },
    },
    overlay: {
      description: 'Use Overlay',
      table: {
        type: {
          summary: 'string',
        },
      },
      options: ['None', 'OnHover', 'Always'],
      mapping: {
        None: null,
        OnHover: (
          <Avatar.Overlay>
            <IconExampleForOverlayBasedOnImageBaseSize />
          </Avatar.Overlay>
        ),
        Always: (
          <Avatar.Overlay visibility="always">
            <IconExampleForOverlayBasedOnImageBaseSize />
          </Avatar.Overlay>
        ),
      },
      control: { type: 'inline-radio' },
    },
  },
  decorators: [createCartesianDecorator(() => story.argTypes)],
  tags: ['Data display'],
};

export default story;

type Story = StoryFn<AvatarStoryProps>;

export const Playground: Story = (props: AvatarStoryProps) => <Avatar {...props} />;

Playground.args = {
  alt: 'Photo of Tatiana Plutalova',
  size: 48,
  src: getAvatarUrl('user_id34'),
};

export const WithBadge: Story = (props: AvatarStoryProps) => <Avatar {...props} />;

WithBadge.args = {
  alt: 'Photo of Tatiana Plutalova',
  size: 48,
  src: getAvatarUrl('user_id34'),
  children: (
    <Avatar.Badge>
      <IconExampleForBadgeBasedOnImageBaseSize />
    </Avatar.Badge>
  ),
};

export const WithOverlay: Story = (props: AvatarStoryProps) => <Avatar {...props} />;

WithOverlay.args = {
  alt: 'Photo of Tatiana Plutalova',
  size: 48,
  src: getAvatarUrl('user_id34'),
  children: (
    <Avatar.Overlay aria-label="Image button">
      <IconExampleForOverlayBasedOnImageBaseSize />
    </Avatar.Overlay>
  ),
};

export const SkeletonExample: StoryFn = () => (
  <Group layoutMode="card" separator="hide">
    <Skeleton width={48} height={48} borderRadius="50%" aria-label="Avatar is loading" />
  </Group>
);
