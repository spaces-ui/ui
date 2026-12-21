import { Icon24SmileOutline, Icon28SmileOutline } from '@spaces-ui/icons';
import type { Meta, StoryFn } from '@storybook/react';
import { CanvasFullLayout, DisableCartesianParam } from '../../storybook/constants';
import { createStoryParameters } from '../../testing/storybook/createStoryParameters';
import { AdaptiveIconRenderer, type AdaptiveIconRendererProps } from './AdaptiveIconRenderer';

const story: Meta<AdaptiveIconRendererProps> = {
  title: 'Utils/AdaptiveIconRenderer',
  component: AdaptiveIconRenderer,
  parameters: createStoryParameters(
    'AdaptiveIconRenderer',
    CanvasFullLayout,
    DisableCartesianParam,
  ),
  tags: ['Utilities'],
};

export default story;

type Story = StoryFn<AdaptiveIconRendererProps>;

export const Playground: Story = () => (
  <AdaptiveIconRenderer IconCompact={Icon24SmileOutline} IconRegular={Icon28SmileOutline} />
);
