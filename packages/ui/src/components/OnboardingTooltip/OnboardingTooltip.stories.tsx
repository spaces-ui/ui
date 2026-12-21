import * as React from 'react';
import type { Meta, StoryFn } from '@storybook/react';
import { withSpacesUILayout } from '../../storybook/SpacesUIDecorators';
import { CanvasFullLayout, DisableCartesianParam } from '../../storybook/constants';
import { createStoryParameters } from '../../testing/storybook/createStoryParameters';
import { Avatar } from '../Avatar/Avatar';
import { Flex } from '../Flex/Flex';
import { Group } from '../Group/Group';
import { List } from '../List/List';
import { Panel } from '../Panel/Panel';
import { PanelHeader } from '../PanelHeader/PanelHeader';
import { PanelHeaderBack } from '../PanelHeaderBack/PanelHeaderBack';
import { SimpleCell } from '../SimpleCell/SimpleCell';
import { View } from '../View/View';
import { OnboardingTooltip, type OnboardingTooltipProps } from './OnboardingTooltip';
import { OnboardingTooltipContainer } from './OnboardingTooltipContainer';

const story: Meta<OnboardingTooltipProps> = {
  title: 'Utils/OnboardingTooltip',
  component: OnboardingTooltip,
  parameters: createStoryParameters('OnboardingTooltip', DisableCartesianParam),
  tags: ['Utilities'],
};

export default story;

type Story = StoryFn<OnboardingTooltipProps>;
export const Playground: Story = (args: OnboardingTooltipProps) => (
  <OnboardingTooltipContainer
    style={{
      minHeight: '100%',
    }}
  >
    <Flex
      justify="center"
      align="center"
      style={{
        height: '200px',
      }}
    >
      <OnboardingTooltip {...args}>
        <Avatar />
      </OnboardingTooltip>
    </Flex>
  </OnboardingTooltipContainer>
);

Playground.args = {
  description: 'OnboardingTooltip',
};

export const ShowCase: Story = () => {
  const [tooltip, setTooltip] = React.useState(true);
  const [tooltip2, setTooltip2] = React.useState(true);
  const [tooltip3, setTooltip3] = React.useState(false);
  const [activePanel, setActivePanel] = React.useState('tooltip');
  return (
    <View activePanel={activePanel}>
      <Panel id="tooltip">
        <PanelHeader>Onboarding tooltip</PanelHeader>
        <Group>
          <List>
            <SimpleCell>Music</SimpleCell>
            <SimpleCell>Video</SimpleCell>
            <SimpleCell>Games</SimpleCell>
            <SimpleCell>Bookmarks</SimpleCell>
            <SimpleCell>Documents</SimpleCell>
            <SimpleCell>Money transfers</SimpleCell>
          </List>
        </Group>
        <Group>
          <OnboardingTooltip
            description="We've shipped a brand new feature. Check it out!"
            shown={tooltip}
            onClose={() => setTooltip(false)}
            offsetByMainAxis={10}
          >
            <SimpleCell onClick={() => setActivePanel('tooltip2')}>Online payment</SimpleCell>
          </OnboardingTooltip>
        </Group>
      </Panel>

      <Panel id="tooltip2">
        <PanelHeader
          before={
            <OnboardingTooltip
              shown={tooltip2}
              onClose={() => {
                setTooltip2(false);
                setTooltip3(true);
              }}
              description="Press the button if you want to go back"
              title="Back"
            >
              <PanelHeaderBack onClick={() => setActivePanel('tooltip')} />
            </OnboardingTooltip>
          }
        >
          OnboardingTooltip
        </PanelHeader>
        <Group>
          <List>
            <SimpleCell
              before={
                <OnboardingTooltip
                  description="Lists now have avatars. Cool, right?"
                  shown={tooltip3}
                  onClose={() => setTooltip3(false)}
                  arrowOffset={-6}
                >
                  <Avatar />
                </OnboardingTooltip>
              }
              subtitle="Website"
            >
              Spaces UI team
            </SimpleCell>
            <SimpleCell before={<Avatar />} subtitle="Musician">
              Robbie Williams
            </SimpleCell>
            <SimpleCell before={<Avatar />} subtitle="Publishing house">
              Science Weekly
            </SimpleCell>
            <SimpleCell before={<Avatar />} subtitle="Publishing house">
              Science Weekly
            </SimpleCell>
            <SimpleCell before={<Avatar />} subtitle="Publishing house">
              Science Weekly
            </SimpleCell>
            <SimpleCell before={<Avatar />} subtitle="Publishing house">
              Science Weekly
            </SimpleCell>
            <SimpleCell before={<Avatar />} subtitle="Publishing house">
              Science Weekly
            </SimpleCell>
          </List>
        </Group>
      </Panel>
    </View>
  );
};

ShowCase.decorators = [withSpacesUILayout];
ShowCase.parameters = CanvasFullLayout;

export const WithOnboardingTooltipContainer: Story = () => (
  <>
    <OnboardingTooltipContainer
      style={{
        minHeight: '120vh',
      }}
    >
      <OnboardingTooltip description="I scroll">
        <div
          style={{
            display: 'inline-block',
          }}
        >
          <Avatar />
        </div>
      </OnboardingTooltip>
      <OnboardingTooltip description="Moving the arrow" arrowOffset={20}>
        <div
          style={{
            display: 'inline-block',
            marginLeft: 100,
          }}
        >
          <Avatar />
        </div>
      </OnboardingTooltip>
    </OnboardingTooltipContainer>
    <OnboardingTooltipContainer
      fixed
      style={{
        minHeight: '30px',
        border: '1px solid',
        margin: '100px 100px 0',
        position: 'relative',
        background: 'var(--spaces--color_background_content)',
        zIndex: 1,
      }}
    >
      <OnboardingTooltip description="I stick out (fixed)">
        <div
          style={{
            display: 'inline-block',
          }}
        >
          <Avatar />
        </div>
      </OnboardingTooltip>
    </OnboardingTooltipContainer>
    <OnboardingTooltipContainer
      style={{
        minHeight: '100vh',
        border: '1px solid',
        margin: '64px 100px 100px',
        position: 'relative',
        background: 'var(--spaces--color_background_content)',
        zIndex: 1,
      }}
    >
      <OnboardingTooltip description="I stick to the left">
        <div
          style={{
            display: 'inline-block',
            position: 'absolute',
            right: 0,
          }}
        >
          <Avatar />
        </div>
      </OnboardingTooltip>
      <OnboardingTooltip description="I stick to the right">
        <div
          style={{
            display: 'inline-block',
          }}
        >
          <Avatar />
        </div>
      </OnboardingTooltip>
      <OnboardingTooltip description="I stick to the left">
        <div
          style={{
            display: 'inline-block',
            position: 'absolute',
            left: 0,
            bottom: 0,
          }}
        >
          <Avatar />
        </div>
      </OnboardingTooltip>
      <OnboardingTooltip description="I stick to the right">
        <div
          style={{
            display: 'inline-block',
            position: 'absolute',
            right: 0,
            bottom: 0,
          }}
        >
          <Avatar />
        </div>
      </OnboardingTooltip>
      <OnboardingTooltip description="I am in the center 😎">
        <div
          style={{
            display: 'inline-block',
            position: 'absolute',
            left: '50%',
            top: '50%',
            transform: 'translate(50%, 50%)',
          }}
        >
          <Avatar />
        </div>
      </OnboardingTooltip>
    </OnboardingTooltipContainer>
    <div
      style={{
        height: '100vh',
      }}
    ></div>
    <OnboardingTooltipContainer
      fixed
      style={{
        position: 'fixed',
        bottom: 0,
        width: '100%',
      }}
    >
      <OnboardingTooltip description="I am pinned to the bottom">
        <div
          style={{
            display: 'inline-block',
          }}
        >
          <Avatar />
        </div>
      </OnboardingTooltip>
    </OnboardingTooltipContainer>
  </>
);

export const CustomArrowIcon: Story = () => {
  const ARROW_HEIGHT = 11;
  const CustomIcon = (props: React.SVGAttributes<SVGSVGElement>) => {
    return (
      <svg
        width="80"
        height={ARROW_HEIGHT}
        viewBox={`0 0 80 ${ARROW_HEIGHT}`}
        xmlns="http://www.w3.org/2000/svg"
        {...props}
      >
        <path d="M40 0C33 5.5 20 10 0 10v1h80v-1C60 10 47 5.5 40 0Z" fill="currentColor" />
      </svg>
    );
  };

  return (
    <OnboardingTooltipContainer>
      <OnboardingTooltip
        description="This tooltip has a custom arrow"
        offsetByCrossAxis={ARROW_HEIGHT}
        arrowPadding={6}
        ArrowIcon={CustomIcon}
      >
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        >
          Anchor
        </div>
      </OnboardingTooltip>
    </OnboardingTooltipContainer>
  );
};
