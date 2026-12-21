import type { Meta, StoryFn } from '@storybook/react';
import { withSinglePanel, withSpacesUILayout } from '../../storybook/SpacesUIDecorators';
import { CanvasFullLayout, DisableCartesianParam } from '../../storybook/constants';
import { createStoryParameters } from '../../testing/storybook/createStoryParameters';
import { Group } from '../Group/Group';
import { Radio } from '../Radio/Radio';
import { RadioGroup, type RadioGroupProps } from './RadioGroup';

const story: Meta<RadioGroupProps> = {
  title: 'Layout/RadioGroup',
  component: RadioGroup,
  parameters: createStoryParameters('RadioGroup', CanvasFullLayout, DisableCartesianParam),
  tags: ['Layout'],
};

export default story;

export const Playground: StoryFn<RadioGroupProps> = (args: RadioGroupProps) => {
  return (
    <Group>
      <RadioGroup {...args}>
        <Radio name="payment">Sber Pay</Radio>
        <Radio name="payment" description="Balance $7,320">
          Online payment
        </Radio>
      </RadioGroup>
    </Group>
  );
};

Playground.decorators = [withSinglePanel, withSpacesUILayout];
