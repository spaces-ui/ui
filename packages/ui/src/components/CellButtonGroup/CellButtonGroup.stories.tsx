import { noop } from '@spaces-ui/utils';
import type { Meta, StoryFn } from '@storybook/react';
import { CanvasFullLayout, DisableCartesianParam } from '../../storybook/constants';
import { CellButton } from '../CellButton/CellButton';
import { CellButtonGroup, type CellButtonGroupProps } from './CellButtonGroup';

const story: Meta<CellButtonGroupProps> = {
  title: 'Layout/CellButtonGroup',
  component: CellButtonGroup,
  parameters: { ...CanvasFullLayout, ...DisableCartesianParam },
  tags: ['Layout'],
};

export default story;

export const Playground: StoryFn<CellButtonGroupProps> = (args: CellButtonGroupProps) => (
  <CellButtonGroup {...args}>
    <CellButton onClick={noop} appearance="negative" centered>
      Report
    </CellButton>
    <CellButtonGroup.Separator />
    <CellButton onClick={noop} centered>
      Cancel
    </CellButton>
  </CellButtonGroup>
);
