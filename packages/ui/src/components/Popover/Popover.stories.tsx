import * as React from 'react';
import { Icon16Clear, Icon28AddOutline, Icon28DeleteOutline } from '@spaces-ui/icons';
import type { Meta, StoryFn } from '@storybook/react';
import { DisableCartesianParam } from '../../storybook/constants';
import { getAvatarUrl } from '../../testing/mock';
import { createStoryParameters } from '../../testing/storybook/createStoryParameters';
import { Avatar } from '../Avatar/Avatar';
import { Box } from '../Box/Box';
import { Button } from '../Button/Button';
import { CellButton } from '../CellButton/CellButton';
import { Checkbox } from '../Checkbox/Checkbox';
import { Div } from '../Div/Div';
import { Flex } from '../Flex/Flex';
import { FormItem } from '../FormItem/FormItem';
import { FormLayoutGroup } from '../FormLayoutGroup/FormLayoutGroup';
import { Group } from '../Group/Group';
import { IconButton } from '../IconButton/IconButton';
import { Input } from '../Input/Input';
import { Text } from '../Typography/Text/Text';
import { Popover, type PopoverOnShownChange, type PopoverProps } from './Popover';
import { usePopover } from './usePopover';

const story: Meta<PopoverProps> = {
  title: 'Modals/Popover',
  component: Popover,
  parameters: createStoryParameters('Popover', DisableCartesianParam),
  tags: ['Modals'],
};

export default story;

type Story = StoryFn<PopoverProps>;

export const Playground: Story = (args: PopoverProps) => (
  <Popover
    trigger="hover"
    placement="bottom"
    role="tooltip"
    aria-describedby="tooltip-1"
    content={
      <Div>
        <Text>Hello</Text>
      </Div>
    }
    {...args}
  >
    <Button id="tooltip-1" mode="outline">
      Hover over me
    </Button>
  </Popover>
);

export const Modal: Story = (args: PopoverProps) => (
  <Popover
    {...args}
    modal
    trigger="click"
    placement="bottom"
    role="dialog"
    aria-labelledby="popover-with-backdrop-trigger"
    content={<Box padding="m">Popover content</Box>}
  >
    <Button id="popover-with-backdrop-trigger">Open Popover with a backdrop</Button>
  </Popover>
);

export const NestedModal: Story = () => (
  <Popover
    modal
    placement="bottom"
    role="dialog"
    aria-labelledby="parent-popover-trigger"
    content={
      <Box padding="m">
        <Popover
          modal
          placement="bottom"
          role="dialog"
          aria-labelledby="nested-popover-trigger"
          content={<Box padding="m">Nested Popover content</Box>}
        >
          <Button id="nested-popover-trigger">Open nested Popover</Button>
        </Popover>
      </Box>
    }
  >
    <Button id="parent-popover-trigger">Open Popover</Button>
  </Popover>
);

export const ModalWithUsePopover: Story = () => {
  const { anchorRef, anchorProps, popover } = usePopover<HTMLButtonElement>({
    'modal': true,
    'placement': 'bottom',
    'role': 'dialog',
    'aria-labelledby': 'hook-modal-trigger',
    'content': <Box padding="m">Popover content</Box>,
  });

  return (
    <>
      <Button id="hook-modal-trigger" getRootRef={anchorRef} {...anchorProps}>
        Open a Popover with a backdrop
      </Button>
      {popover}
    </>
  );
};

export const NestedModalWithUsePopover: Story = () => {
  const nested = usePopover<HTMLButtonElement>({
    'modal': true,
    'placement': 'bottom',
    'role': 'dialog',
    'aria-labelledby': 'hook-nested-trigger',
    'content': <Box padding="m">Nested Popover content</Box>,
  });
  const parent = usePopover<HTMLButtonElement>({
    'modal': true,
    'placement': 'bottom',
    'role': 'dialog',
    'aria-labelledby': 'hook-parent-trigger',
    'content': (
      <Box padding="m">
        <Button id="hook-nested-trigger" getRootRef={nested.anchorRef} {...nested.anchorProps}>
          Open a nested Popover
        </Button>
        {nested.popover}
      </Box>
    ),
  });

  return (
    <>
      <Button id="hook-parent-trigger" getRootRef={parent.anchorRef} {...parent.anchorProps}>
        Open Popover
      </Button>
      {parent.popover}
    </>
  );
};

function PopoverWithTriggerHover() {
  return (
    <Popover
      trigger="hover"
      placement="bottom"
      role="tooltip"
      aria-describedby="tooltip-1"
      content={
        <Div>
          <Text>Hello</Text>
        </Div>
      }
    >
      <Button id="tooltip-1" mode="outline">
        Hover over me
      </Button>
    </Popover>
  );
}

function PopoverWithTriggerClick() {
  return (
    <Popover
      noStyling
      trigger="click"
      id="menupopup"
      role="dialog"
      aria-labelledby="menubutton"
      content={({ onClose }) => (
        <Group mode="card">
          <CellButton role="menuitem" before={<Icon28AddOutline />} onClick={onClose}>
            Add
          </CellButton>
          <CellButton
            role="menuitem"
            before={<Icon28DeleteOutline />}
            appearance="negative"
            onClick={onClose}
          >
            Delete
          </CellButton>
        </Group>
      )}
    >
      <Button id="menubutton" aria-controls="menupopup" mode="outline">
        Click me
      </Button>
    </Popover>
  );
}

function PopoverWithTriggerFocus() {
  return (
    <Popover
      trigger="focus"
      role="dialog"
      aria-describedby="dialog-2"
      content={({ onClose }) => (
        <FormLayoutGroup>
          <FormItem top="Name">
            <Input />
          </FormItem>
          <FormItem top="Last name">
            <Input />
          </FormItem>
          <FormItem top="Agreement">
            <Checkbox name="agreement">I agree</Checkbox>
          </FormItem>
          <FormItem>
            <Button onClick={onClose}>Send</Button>
          </FormItem>
        </FormLayoutGroup>
      )}
    >
      <Button id="dialog-2" mode="outline">
        Focus me with Tab (or click)
      </Button>
    </Popover>
  );
}

function PopoverWithAllTriggers() {
  return (
    <Popover
      trigger={['click', 'hover', 'focus']}
      placement="right"
      role="tooltip"
      aria-describedby="tooltip-3"
      content={
        <Div>
          <Avatar src={getAvatarUrl('app_promokot')} alt="Cat" />
        </Div>
      }
    >
      <Button id="tooltip-3" mode="outline">
        Click, hover or focus me
      </Button>
    </Popover>
  );
}

function PopoverWithTriggerManual() {
  const [shown, setShown] = React.useState(false);

  const handleShownChange: PopoverOnShownChange = React.useCallback((value, reason) => {
    if (!value) {
      switch (reason) {
        case 'callback':
        case 'escape-key':
        case 'click-outside':
          setShown(false);
          break;
        default:
          break;
      }
    }
  }, []);

  return (
    <Popover
      trigger="manual"
      shown={shown}
      role="dialog"
      aria-describedby="dialog-3"
      content={({ onClose }) => (
        <Flex style={{ position: 'relative', width: 180, height: 100 }}>
          <div style={{ position: 'absolute', top: 0, right: 0 }}>
            <IconButton aria-label="Close dialog" onClick={onClose}>
              <Icon16Clear />
            </IconButton>
          </div>
          <div style={{ margin: 'auto', textAlign: 'center' }}>
            The cake
            <br />
            is
            <br />a lie
          </div>
        </Flex>
      )}
      onShownChange={handleShownChange}
    >
      <Button id="dialog-3" onClick={() => setShown((prev) => !prev)}>
        I toggle the state with useState
      </Button>
    </Popover>
  );
}

export const Example: Story = () => {
  return (
    <Flex margin="auto" direction="column" align="start" gap="2xl">
      <PopoverWithTriggerHover />
      <PopoverWithTriggerClick />
      <PopoverWithTriggerFocus />
      <PopoverWithAllTriggers />
      <PopoverWithTriggerManual />
    </Flex>
  );
};

Example.parameters = {
  liveCodeEditor: {
    scope: {
      PopoverWithTriggerHover,
      PopoverWithAllTriggers,
      PopoverWithTriggerManual,
      PopoverWithTriggerClick,
      PopoverWithTriggerFocus,
    },
  },
};
