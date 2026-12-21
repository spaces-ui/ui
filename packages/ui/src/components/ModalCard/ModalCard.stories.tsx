import * as React from 'react';
import { Icon20More } from '@spaces-ui/icons';
import { noop } from '@spaces-ui/utils';
import type { Meta, StoryFn } from '@storybook/react';
import { CanvasFullLayout, DisableCartesianParam } from '../../storybook/constants';
import { getAvatarUrl } from '../../testing/mock';
import { createFieldWithPresets } from '../../testing/presets';
import { createStoryParameters } from '../../testing/storybook/createStoryParameters';
import { Avatar } from '../Avatar/Avatar';
import { Button } from '../Button/Button';
import { ButtonGroup } from '../ButtonGroup/ButtonGroup';
import { Image } from '../Image/Image';
import { ModalOutsideButton } from '../ModalOutsideButton/ModalOutsideButton';
import { Spacing } from '../Spacing/Spacing';
import { Textarea } from '../Textarea/Textarea';
import { UsersStack } from '../UsersStack/UsersStack';
import { ModalCard } from './ModalCard';
import type { ModalCardProps } from './types';

const story: Meta<ModalCardProps> = {
  title: 'Modals/ModalCard',
  component: ModalCard,
  parameters: createStoryParameters('ModalCard', CanvasFullLayout, DisableCartesianParam, {
    background: 'linear-gradient(blue, pink)',
  }),
  argTypes: {
    icon: createFieldWithPresets({
      iconSizes: ['56'],
      additionalPresets: {
        Image: <Image borderRadius="l" src={getAvatarUrl('app_zagadki', 200)} size={72} />,
        Avatar: <Avatar src={getAvatarUrl('chat_basketball', 200)} size={72} />,
      },
      requiredIcons: ['Icon56MoneyTransferOutline', 'Icon56NotificationOutline'],
    }),
  },
  tags: ['Modals'],
};
export default story;

type Story = StoryFn<ModalCardProps>;

export const Playground: Story = (props: ModalCardProps) => {
  const [open, setOpen] = React.useState(true);
  return (
    <>
      <Button appearance="overlay" onClick={() => setOpen(true)}>
        Open
      </Button>
      <ModalCard {...props} open={open} onClose={() => setOpen(false)} />
    </>
  );
};

Playground.args = {
  id: 'modal-card',
  icon: 'Icon56MoneyTransferOutline',
  title: 'Send money to friends with a bank card',
  description:
    "You do not need the recipient's card number: they will choose where to receive the money.",
  actions: (
    <Button size="l" mode="primary" stretched onClick={noop}>
      Try it
    </Button>
  ),
};

export const CardWithAvatar: Story = (props: ModalCardProps) => {
  const [open, setOpen] = React.useState(true);
  return (
    <>
      <Button appearance="overlay" onClick={() => setOpen(true)}>
        Open
      </Button>
      <ModalCard {...props} open={open} onClose={() => setOpen(false)} />
    </>
  );
};

CardWithAvatar.args = {
  id: 'modal-card',
  open: true,
  icon: 'Image',
  title: 'Add the game “Childhood Riddles” to the menu?',
  description:
    'The game will appear below the section list on the menu screen and will always be at hand.',
  actions: (
    <Button size="l" mode="primary" stretched onClick={noop}>
      Add to menu
    </Button>
  ),
};

export const CardWithTextArea: Story = (props: ModalCardProps) => {
  const [open, setOpen] = React.useState(true);
  return (
    <>
      <Button appearance="overlay" onClick={() => setOpen(true)}>
        Open
      </Button>
      <ModalCard {...props} open={open} onClose={() => setOpen(false)} />
    </>
  );
};

CardWithTextArea.args = {
  id: 'modal-card',
  open: true,
  title: 'Tell us about yourself',
  description:
    'The game will appear below the section list on the menu screen and will always be at hand.',
  actions: (
    <Button size="l" mode="primary" stretched onClick={noop}>
      Save
    </Button>
  ),
  children: (
    <>
      <Spacing size="m" />
      <Textarea defaultValue="In Georgia" />
    </>
  ),
};

export const CardWithMultipleButtons: Story = (props: ModalCardProps) => {
  const [open, setOpen] = React.useState(true);
  return (
    <>
      <Button appearance="overlay" onClick={() => setOpen(true)}>
        Open
      </Button>
      <ModalCard {...props} open={open} onClose={() => setOpen(false)} />
    </>
  );
};

CardWithMultipleButtons.args = {
  id: 'modal-card',
  open: true,
  icon: 'Icon56NotificationOutline',
  title: 'The app asks for permission to send you notifications',
  actions: (
    <ButtonGroup stretched>
      <Button key="deny" size="l" mode="secondary" stretched onClick={noop}>
        Deny
      </Button>
      <Button key="allow" size="l" mode="primary" stretched onClick={noop}>
        Allow
      </Button>
    </ButtonGroup>
  ),
};
export const CardWithComplexContent: Story = (props: ModalCardProps) => {
  const [open, setOpen] = React.useState(true);
  return (
    <>
      <Button appearance="overlay" onClick={() => setOpen(true)}>
        Open
      </Button>
      <ModalCard {...props} open={open} onClose={() => setOpen(false)} />
    </>
  );
};

CardWithComplexContent.args = {
  id: 'modal-card',
  open: true,
  icon: 'Avatar',
  title: 'Basketball on the weekend',
  titleComponent: 'h2',
  description: 'Chat invitation',
  descriptionComponent: 'span',
  actions: (
    <React.Fragment>
      <Spacing size={8} />
      <ButtonGroup gap="s" mode="vertical" stretched>
        <Button key="join" size="l" mode="primary" stretched onClick={noop}>
          Join
        </Button>
        <Button key="copy" size="l" mode="secondary" stretched onClick={noop}>
          Copy the invitation
        </Button>
      </ButtonGroup>
    </React.Fragment>
  ),
  outsideButtons: (
    <ModalOutsideButton aria-label="More" onClick={noop}>
      <Icon20More />
    </ModalOutsideButton>
  ),
  children: (
    <>
      <Spacing size={20} />
      <UsersStack
        photos={[
          getAvatarUrl('user_mm'),
          getAvatarUrl('user_ilyagrshn'),
          getAvatarUrl('user_lihachyov'),
          getAvatarUrl('user_wayshev'),
          getAvatarUrl('user_arthurstam'),
          getAvatarUrl('user_xyz'),
        ]}
        size="l"
        visibleCount={3}
        avatarsPosition="block-start"
      >
        Oleksii, Illia, Mykhailo
        <br />
        and 3 more people
      </UsersStack>
    </>
  ),
};
