import type * as React from 'react';
import type { Meta, StoryFn } from '@storybook/react';
import { CanvasFullLayout, DisableCartesianParam } from '../../storybook/constants';
import { createStoryParameters } from '../../testing/storybook/createStoryParameters';
import type { HasComponent, HasRootRef } from '../../types';
import { VisuallyHidden } from './VisuallyHidden';

interface VisuallyHiddenProps
  extends React.AllHTMLAttributes<HTMLElement>,
    HasRootRef<HTMLElement>,
    HasComponent {}

const story: Meta<VisuallyHiddenProps> = {
  title: 'Utils/VisuallyHidden',
  component: VisuallyHidden,
  parameters: createStoryParameters('VisuallyHidden', CanvasFullLayout, DisableCartesianParam),
  tags: ['Utilities'],
};

export default story;

export const Playground: StoryFn<VisuallyHiddenProps> = (props: VisuallyHiddenProps) => (
  <VisuallyHidden {...props} />
);

Playground.args = {
  children: 'This text is visually hidden but available to assistive technologies!',
};
