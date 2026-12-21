import { Icon24Play } from '@spaces-ui/icons';
import { noop } from '@spaces-ui/utils';
import type { Meta, StoryFn } from '@storybook/react';
import { CanvasFullLayout, DisableCartesianParam } from '../../storybook/constants';
import { createStoryParameters } from '../../testing/storybook/createStoryParameters';
import { Banner } from '../Banner/Banner';
import { Button } from '../Button/Button';
import { Image } from '../Image/Image';
import { Flex, type FlexProps } from './Flex';

type StoryProps = FlexProps & {
  /**
   * Gap between rows.
   */
  rowGap?: number | undefined;
  /**
   * Gap between columns.
   */
  columnGap?: number | undefined;
  /**
   * Number of items.
   */
  itemsCount?: number | undefined;
};

const story: Meta<StoryProps> = {
  title: 'Layout/Flex',
  component: Flex,
  parameters: createStoryParameters('Flex', CanvasFullLayout, DisableCartesianParam),
  argTypes: {
    rowGap: {
      control: 'number',
    },
    columnGap: {
      control: 'number',
    },
    itemsCount: {
      control: 'number',
    },
  },
  tags: ['Layout'],
};

export default story;

type Story = StoryFn<StoryProps>;
export const Playground: Story = ({
  itemsCount = 2,
  rowGap,
  columnGap,
  gap,
  ...args
}: StoryProps) => (
  <Flex
    gap={rowGap !== undefined || columnGap !== undefined ? [rowGap || 0, columnGap || 0] : gap}
    {...args}
  >
    {Array.from({ length: itemsCount }, (_, index) => {
      return (
        <Banner
          key={index}
          before={<Image size={96} src="https://placehold.co/400x400/png" />}
          title="For you"
          subtitle="Updated today"
          actions={
            <Button before={<Icon24Play />} onClick={noop}>
              Listen
            </Button>
          }
        />
      );
    })}
  </Flex>
);
Playground.args = {
  gap: 'm',
  itemsCount: 2,
};
Playground.decorators = [
  (Component) => (
    <div
      style={{
        width: '80%',
        height: 500,
        border: '1px dotted red',
      }}
    >
      <Component />
    </div>
  ),
];
