import type { Meta, StoryFn } from '@storybook/react';
import { CanvasFullLayout, DisableCartesianParam } from '../../storybook/constants';
import { getAvatarUrl } from '../../testing/mock';
import { createFieldWithPresets } from '../../testing/presets';
import { createStoryParameters } from '../../testing/storybook/createStoryParameters';
import { Avatar } from '../Avatar/Avatar';
import { Button } from '../Button/Button';
import { ButtonGroup } from '../ButtonGroup/ButtonGroup';
import { ModalCardBase, type ModalCardBaseProps } from './ModalCardBase';

const story: Meta<ModalCardBaseProps> = {
  title: 'Modals/ModalCardBase',
  component: ModalCardBase,
  parameters: createStoryParameters('ModalCardBase', CanvasFullLayout, DisableCartesianParam),
  argTypes: {
    icon: createFieldWithPresets({
      iconSizes: ['56'],
      requiredIcons: ['Icon56MoneyTransferOutline'],
      sizeIconsCount: 10,
      additionalPresets: {
        Avatar: <Avatar size={72} src={getAvatarUrl()} />,
      },
    }),
    actions: createFieldWithPresets({
      additionalPresets: {
        PrimaryButton: (
          <Button size="l" mode="primary" stretched>
            Try it
          </Button>
        ),
        SecondaryButton: (
          <Button size="l" mode="secondary" stretched>
            Cancel
          </Button>
        ),
        ButtonsGroupHorizontal: (
          <ButtonGroup gap="s" mode="horizontal" stretched>
            <Button size="l" mode="primary" stretched>
              Try it
            </Button>
            <Button size="l" mode="secondary" stretched>
              Cancel
            </Button>
          </ButtonGroup>
        ),
        ButtonsGroupVertical: (
          <ButtonGroup gap="m" mode="vertical" stretched>
            <Button size="l" mode="primary" stretched>
              Try it
            </Button>
            <Button size="l" mode="secondary" stretched>
              Cancel
            </Button>
          </ButtonGroup>
        ),
      },
    }),
  },
  tags: ['Modals'],
};

export default story;

type Story = StoryFn<ModalCardBaseProps>;

export const Playground: Story = (props: ModalCardBaseProps) => <ModalCardBase {...props} />;

Playground.args = {
  style: {
    width: 450,
    marginBottom: 20,
  },
  title: 'Send money to friends with a bank card',
  titleComponent: 'h2',
  description:
    "You do not need the recipient's card number: they will choose where to receive the money.",
  descriptionComponent: 'span',
  actions: 'PrimaryButton',
  icon: 'Icon56MoneyTransferOutline',
};
