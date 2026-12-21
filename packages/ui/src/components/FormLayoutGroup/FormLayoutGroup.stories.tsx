import type { Meta, StoryFn } from '@storybook/react';
import { CanvasFullLayout, DisableCartesianParam } from '../../storybook/constants';
import { createStoryParameters } from '../../testing/storybook/createStoryParameters';
import { DateInput } from '../DateInput/DateInput';
import { FormItem } from '../FormItem/FormItem';
import { Input } from '../Input/Input';
import { Select } from '../Select/Select';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden';
import { FormLayoutGroup, type FormLayoutGroupProps } from './FormLayoutGroup';

const story: Meta<FormLayoutGroupProps> = {
  title: 'Layout/FormLayoutGroup',
  component: FormLayoutGroup,
  parameters: createStoryParameters('FormLayoutGroup', CanvasFullLayout, DisableCartesianParam),
  tags: ['Layout'],
};

export default story;

type Story = StoryFn<FormLayoutGroupProps>;
export const Playground: Story = (args: FormLayoutGroupProps) => (
  <FormLayoutGroup {...args}>
    <FormItem htmlFor="name" top="Mailbox name">
      <Input id="name" />
    </FormItem>
    <FormItem>
      <Select
        options={['@gmail.com', '@outlook.com', '@icloud.com', '@proton.me', '@example.com'].map(
          (i) => ({
            label: i,
            value: i,
          }),
        )}
        defaultValue="@gmail.com"
      />
    </FormItem>
  </FormLayoutGroup>
);

export const AccessibleHorizontalSegmented: Story = (args: FormLayoutGroupProps) => (
  <FormLayoutGroup mode="horizontal" segmented {...args}>
    <FormItem>
      <VisuallyHidden Component="label" htmlFor="nikname-id">
        Nickname or name
      </VisuallyHidden>
      <Input id="nickname-id" placeholder="Nickname or name" />
    </FormItem>
    <FormItem>
      <VisuallyHidden Component="label" htmlFor="link-or-id-input-id">
        Link to ID
      </VisuallyHidden>
      <Input id="link-or-id-input-id" placeholder="ID link" />
    </FormItem>
    <FormItem>
      <VisuallyHidden Component="label" htmlFor="date-id">
        Date or range
      </VisuallyHidden>
      <DateInput
        id="date-id"
        renderCustomValue={(date: Date | undefined) =>
          date ? undefined : (
            <span aria-hidden style={{ color: 'var(--spaces--color_text_secondary)' }}>
              Date or range
            </span>
          )
        }
      />
    </FormItem>
  </FormLayoutGroup>
);
