import type { Meta, StoryFn } from '@storybook/react';
import { CanvasFullLayout, DisableCartesianParam } from '../../storybook/constants';
import { getFormFieldIconsPresets } from '../../testing/presets/getFormFieldIconsPresets';
import { createStoryParameters } from '../../testing/storybook/createStoryParameters';
import { Skeleton } from '../Skeleton/Skeleton';
import { SelectMimicry, type SelectMimicryProps } from './SelectMimicry';

const iconsPresets = getFormFieldIconsPresets();

type StorySelectMimicryProps = SelectMimicryProps & { selectValue: string };

const story: Meta<StorySelectMimicryProps> = {
  title: 'Forms/SelectMimicry',
  component: SelectMimicry,
  parameters: createStoryParameters('SelectMimicry', CanvasFullLayout, DisableCartesianParam),
  argTypes: {
    children: {
      description: 'To show the selected value',
      table: {
        type: {
          summary: 'string',
        },
      },
      control: { type: 'select' },
      options: ['Poland', 'Italy', 'England'],
    },
    after: iconsPresets,
    before: iconsPresets,
  },
  tags: ['Forms and inputs'],
};

export default story;

export const Playground: StoryFn<StorySelectMimicryProps> = (args: StorySelectMimicryProps) => (
  <SelectMimicry {...args} />
);

export const SkeletonExample: StoryFn = () => (
  <SelectMimicry style={{ width: 300 }} after={<Skeleton width={16} />} aria-busy>
    <Skeleton width={120} />
  </SelectMimicry>
);
