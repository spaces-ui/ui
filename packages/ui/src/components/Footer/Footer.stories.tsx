import { noop } from '@spaces-ui/utils';
import type { Meta, StoryFn } from '@storybook/react';
import { withSinglePanel, withSpacesUILayout } from '../../storybook/SpacesUIDecorators';
import { CanvasFullLayout, DisableCartesianParam } from '../../storybook/constants';
import { createStoryParameters } from '../../testing/storybook/createStoryParameters';
import { Avatar } from '../Avatar/Avatar';
import { Cell } from '../Cell/Cell';
import { Group } from '../Group/Group';
import { Panel } from '../Panel/Panel';
import { PanelHeader } from '../PanelHeader/PanelHeader';
import { Footer, type FooterProps } from './Footer';

const story: Meta<FooterProps> = {
  title: 'Layout/Footer',
  component: Footer,
  parameters: createStoryParameters('Footer', CanvasFullLayout, DisableCartesianParam),
  tags: ['Layout'],
};

export default story;

type Story = StoryFn<FooterProps>;

export const Playground: Story = (props: FooterProps) => <Footer {...props} />;

Playground.args = {
  children: 'Copyright Spaces UI',
};

export const Example: Story = (props: FooterProps) => (
  <Panel>
    <PanelHeader>Footer</PanelHeader>
    <Group>
      <Cell before={<Avatar />} subtitle="Website" onClick={noop}>
        Spaces UI team
      </Cell>
      <Cell before={<Avatar />} subtitle="Musician" onClick={noop}>
        Robbie Williams
      </Cell>
      <Cell before={<Avatar />} subtitle="Publishing house" onClick={noop}>
        Science Weekly
      </Cell>
    </Group>
    <Footer {...props} />
  </Panel>
);

Example.args = Playground.args;

Example.decorators = [withSinglePanel, withSpacesUILayout];
