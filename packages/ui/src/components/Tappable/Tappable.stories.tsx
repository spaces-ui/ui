import { noop } from '@spaces-ui/utils';
import type { Meta, StoryFn } from '@storybook/react';
import { CanvasFullLayout, DisableCartesianParam } from '../../storybook/constants';
import { createStoryParameters } from '../../testing/storybook/createStoryParameters';
import { Tappable, type TappableProps } from './Tappable';

const story: Meta<TappableProps> = {
  title: 'Utils/Tappable',
  component: Tappable,
  parameters: createStoryParameters('Tappable', CanvasFullLayout, DisableCartesianParam),
  tags: ['Utilities'],
};

export default story;

export const Playground: StoryFn<TappableProps> = (args: TappableProps) => (
  <Tappable {...args} onClick={noop}>
    <div
      style={{
        padding: 16,
      }}
    >
      Button
    </div>
  </Tappable>
);
