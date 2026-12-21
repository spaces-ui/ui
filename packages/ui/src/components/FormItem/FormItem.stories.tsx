import type { Meta, StoryFn } from '@storybook/react';
import { CanvasFullLayout, DisableCartesianParam } from '../../storybook/constants';
import { createStoryParameters } from '../../testing/storybook/createStoryParameters';
import { Input } from '../Input/Input';
import { Textarea } from '../Textarea/Textarea';
import { FormItem, type FormItemProps } from './FormItem';

const story: Meta<FormItemProps> = {
  title: 'Forms/FormItem',
  component: FormItem,
  parameters: createStoryParameters('FormItem', CanvasFullLayout, DisableCartesianParam),
  tags: ['Forms and inputs'],
};

export default story;

type Story = StoryFn<FormItemProps>;

export const Playground: Story = (props: FormItemProps) => (
  <div
    style={{
      maxWidth: '300px',
    }}
  >
    <FormItem {...props} />
  </div>
);

Playground.args = {
  top: 'Top form item',
  bottom: 'Bottom form item',
  children: 'Form Item',
};

export const WithInputField: Story = (props: FormItemProps) => (
  <div
    style={{
      maxWidth: '300px',
    }}
  >
    <FormItem {...props} />
  </div>
);

WithInputField.args = {
  top: 'Password',
  htmlFor: 'password',
  children: <Input id="password" type="password" placeholder="Enter password" />,
};

export const WithInputFieldWithError: Story = (props: FormItemProps) => (
  <div
    style={{
      maxWidth: '300px',
    }}
  >
    <FormItem {...props} />
  </div>
);

WithInputFieldWithError.args = {
  top: 'Password',
  htmlFor: 'password',
  children: (
    <Input id="password" type="password" placeholder="Enter password" aria-describedby="errorId" />
  ),
  bottom: 'The password must be at least 8 characters long.',
  bottomId: 'errorId',
  status: 'error',
};

export const WithTopAside: Story = (props: FormItemProps) => (
  <div
    style={{
      maxWidth: '300px',
    }}
  >
    <FormItem {...props} />
  </div>
);

WithTopAside.args = {
  top: (
    <FormItem.Top>
      <FormItem.TopLabel htmlFor="about">Additional information</FormItem.TopLabel>
      <FormItem.TopAside id="counter">0/100</FormItem.TopAside>
    </FormItem.Top>
  ),
  children: <Textarea id="about" name="about" />,
};
