import type { Meta, StoryFn } from '@storybook/react';
import { withSinglePanel, withSpacesUILayout } from '../../storybook/SpacesUIDecorators';
import { CanvasFullLayout, DisableCartesianParam } from '../../storybook/constants';
import { createStoryParameters } from '../../testing/storybook/createStoryParameters';
import { Card } from '../Card/Card';
import { Group } from '../Group/Group';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden';
import { CardScroll, type CardScrollProps } from './CardScroll';

type StoryCardScrollProps = CardScrollProps & { count: number };

const story: Meta<StoryCardScrollProps> = {
  title: 'Layout/CardScroll',
  component: CardScroll,
  parameters: createStoryParameters('CardScroll', CanvasFullLayout, DisableCartesianParam),
  argTypes: {
    count: {
      control: { type: 'number' },
    },
  },
  tags: ['Layout'],
};

export default story;

type Story = StoryFn<StoryCardScrollProps>;

export const Playground: Story = ({ count, ...args }: StoryCardScrollProps) => (
  <CardScroll {...args}>
    {Array(count)
      .fill(null)
      .map((_, index) => (
        <Card key={index}>
          <div
            style={{
              height: 96,
            }}
          >
            <VisuallyHidden>Content for your card (a visual wrapper component)</VisuallyHidden>
          </div>
        </Card>
      ))}
  </CardScroll>
);

Playground.args = {
  count: 3,
};

Playground.decorators = [withSinglePanel, withSpacesUILayout];

export const InsideGroup: Story = ({ count, ...args }: StoryCardScrollProps) => (
  <Group>
    <CardScroll {...args}>
      {Array(count)
        .fill(null)
        .map((_, index) => (
          <Card key={index}>
            <div
              style={{
                height: 96,
              }}
            >
              <VisuallyHidden>Content for your card (a visual wrapper component)</VisuallyHidden>
            </div>
          </Card>
        ))}
    </CardScroll>
  </Group>
);

InsideGroup.args = {
  count: 3,
};

InsideGroup.decorators = [withSinglePanel, withSpacesUILayout];
