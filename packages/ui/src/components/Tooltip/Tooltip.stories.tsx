import type { Meta, StoryFn } from '@storybook/react';
import { DisableCartesianParam } from '../../storybook/constants';
import { createStoryParameters } from '../../testing/storybook/createStoryParameters';
import { Button } from '../Button/Button';
import { Tooltip, type TooltipProps } from './Tooltip';

const story: Meta<TooltipProps> = {
  title: 'Modals/Tooltip',
  component: Tooltip,
  parameters: createStoryParameters('Tooltip', DisableCartesianParam),
  tags: ['Modals'],
};

export default story;

type Story = StoryFn<TooltipProps>;

export const Playground: Story = (args: TooltipProps) => (
  <Tooltip {...args}>
    <Button
      style={{
        margin: 20,
      }}
    >
      Hover
    </Button>
  </Tooltip>
);

Playground.args = {
  description: 'Hello',
};

export const InteractiveTooltipWithCloseAction: Story = (args: TooltipProps) => (
  <Tooltip
    {...args}
    action={
      <Button size="s" href="https://spaces-ui.github.io/ui/components/tooltip">
        Learn more
      </Button>
    }
  >
    <Button
      style={{
        margin: 20,
      }}
    >
      Hover
    </Button>
  </Tooltip>
);

InteractiveTooltipWithCloseAction.args = {
  title: 'How tooltips work',
  description: 'Learn more about the Tooltip component and its features.',
  enableInteractive: true,
  closable: true,
};
