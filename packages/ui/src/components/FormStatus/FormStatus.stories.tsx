import { withCartesian } from '@project-tools/storybook-addon-cartesian';
import type { Meta, StoryFn } from '@storybook/react';
import { CanvasFullLayout } from '../../storybook/constants';
import { createStoryParameters } from '../../testing/storybook/createStoryParameters';
import { FormStatus, type FormStatusProps } from './FormStatus';

const story: Meta<FormStatusProps> = {
  title: 'Forms/FormStatus',
  component: FormStatus,
  parameters: createStoryParameters('FormStatus', CanvasFullLayout),
  decorators: [withCartesian],
  tags: ['Forms and inputs'],
};

export default story;

export const Playground: StoryFn<FormStatusProps> = (props: FormStatusProps) => (
  <FormStatus {...props} />
);

Playground.args = {
  mode: 'error',
  title: 'Invalid mobile number',
  children: 'Enter the number in the international format',
};
