import type { Meta, StoryFn } from '@storybook/react';
import { withSinglePanel, withSpacesUILayout } from '../../storybook/SpacesUIDecorators';
import { CanvasFullLayout, DisableCartesianParam } from '../../storybook/constants';
import { createStoryParameters } from '../../testing/storybook/createStoryParameters';
import { Group } from '../Group/Group';
import { Header } from '../Header/Header';
import { SimpleCell } from '../SimpleCell/SimpleCell';
import { Skeleton } from '../Skeleton/Skeleton';
import { InfoRow, type InfoRowProps } from './InfoRow';

const story: Meta<InfoRowProps> = {
  title: 'Data Display/InfoRow',
  component: InfoRow,
  parameters: createStoryParameters('InfoRow', CanvasFullLayout, DisableCartesianParam),
  tags: ['Data display'],
};

export default story;

type Story = StoryFn<InfoRowProps>;

export const Playground: Story = (props: InfoRowProps) => <InfoRow {...props} />;

Playground.args = {
  children: '$3,000',
  header: 'Total budget',
};

export const Example: Story = (props: InfoRowProps) => (
  <Group header={<Header size="s">User information</Header>}>
    <SimpleCell multiline>
      <InfoRow {...props} header="Date of birth">
        30 January 1993
      </InfoRow>
    </SimpleCell>
    <SimpleCell>
      <InfoRow {...props} header="Hometown">
        Lviv
      </InfoRow>
    </SimpleCell>
    <SimpleCell>
      <InfoRow {...props} header="Workplace">
        Spaces UI team
      </InfoRow>
    </SimpleCell>
  </Group>
);

Example.decorators = [withSinglePanel, withSpacesUILayout];

export const SkeletonExample: Story = () => (
  <Group layoutMode="card" separator="hide">
    <InfoRow header={<Skeleton width={80} />} aria-busy>
      <Skeleton width={120} />
    </InfoRow>
  </Group>
);
