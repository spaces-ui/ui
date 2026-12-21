import type { Meta, StoryFn } from '@storybook/react';
import { withSinglePanel, withSpacesUILayout } from '../../storybook/SpacesUIDecorators';
import { CanvasFullLayout, DisableCartesianParam } from '../../storybook/constants';
import { createStoryParameters } from '../../testing/storybook/createStoryParameters';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden';
import { Card, type CardProps } from './Card';

const story: Meta<CardProps> = {
  title: 'Data Display/Card',
  component: Card,
  parameters: createStoryParameters('Card', CanvasFullLayout, DisableCartesianParam),
  decorators: [withSinglePanel, withSpacesUILayout],
  excludeStories: ['playgroundArgs'],
  tags: ['Data display'],
};

export default story;

export const Playground: StoryFn<CardProps> = (props: CardProps) => (
  <Card {...props}>
    <div
      style={{
        height: 96,
      }}
    >
      <VisuallyHidden>Content for your card (a visual wrapper component)</VisuallyHidden>
    </div>
  </Card>
);

Playground.args = {
  // override the default `li`, since the example has no `ul`.
  Component: 'div',
};
