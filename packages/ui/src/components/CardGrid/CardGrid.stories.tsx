import type { Meta, StoryFn } from '@storybook/react';
import { withSinglePanel, withSpacesUILayout } from '../../storybook/SpacesUIDecorators';
import { CanvasFullLayout, DisableCartesianParam } from '../../storybook/constants';
import { createStoryParameters } from '../../testing/storybook/createStoryParameters';
import { Card } from '../Card/Card';
import { Group } from '../Group/Group';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden';
import { CardGrid, type CardGridProps } from './CardGrid';

type StoryCardGridProps = CardGridProps & { count: number };

const story: Meta<StoryCardGridProps> = {
  title: 'Layout/CardGrid',
  component: CardGrid,
  parameters: createStoryParameters('CardGrid', CanvasFullLayout, DisableCartesianParam),
  argTypes: {
    count: {
      control: { type: 'number' },
    },
  },
  tags: ['Layout'],
};

export default story;

type Story = StoryFn<StoryCardGridProps>;

export const Playground: Story = ({ count, ...args }: StoryCardGridProps) => (
  <CardGrid {...args}>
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
  </CardGrid>
);

Playground.args = {
  count: 3,
};

Playground.decorators = [withSinglePanel, withSpacesUILayout];

export const InsideGroup: Story = ({ count, ...args }: StoryCardGridProps) => (
  <Group>
    <CardGrid {...args}>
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
    </CardGrid>
  </Group>
);

InsideGroup.args = {
  count: 3,
};

InsideGroup.decorators = [withSinglePanel, withSpacesUILayout];
