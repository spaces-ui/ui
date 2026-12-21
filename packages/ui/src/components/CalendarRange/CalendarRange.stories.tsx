import type { Meta, StoryFn } from '@storybook/react';
import { CanvasFullLayout, DisableCartesianParam } from '../../storybook/constants';
import { createCalendarDayRenderField } from '../../testing/presets/createCalendarDayRenderField';
import { createStoryParameters } from '../../testing/storybook/createStoryParameters';
import { CalendarRange, type CalendarRangeProps } from './CalendarRange';

type StoryCalendarRangeProps = CalendarRangeProps & { startDate: number; endDate: number };

const story: Meta<StoryCalendarRangeProps> = {
  title: 'Dates/CalendarRange',
  component: CalendarRange,
  parameters: createStoryParameters('CalendarRange', CanvasFullLayout, DisableCartesianParam),
  argTypes: {
    value: {
      description: 'Use startDate and endDate to set a period',
      control: false,
    },
    startDate: {
      description: 'Period start date',
      table: {
        type: {
          summary: 'string',
        },
      },
      control: { type: 'date' },
    },
    endDate: {
      description: 'Period end date',
      table: {
        type: {
          summary: 'string',
        },
      },
      control: { type: 'date' },
    },
    renderDayContent: createCalendarDayRenderField(),
  },
  tags: ['Working with dates'],
};

export default story;

export const Playground: StoryFn<StoryCalendarRangeProps> = ({
  startDate,
  endDate,
  value,
  ...args
}: StoryCalendarRangeProps) => {
  const parsedStartDate = startDate ? new Date(startDate) : null;
  const parsedEndDate = endDate ? new Date(endDate) : null;
  return <CalendarRange {...args} defaultValue={[parsedStartDate, parsedEndDate]} />;
};
