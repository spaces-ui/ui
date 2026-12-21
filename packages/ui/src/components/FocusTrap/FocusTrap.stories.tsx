import * as React from 'react';
import type { Meta, StoryFn } from '@storybook/react';
import { useGlobalEscKeyDown } from '../../hooks/useGlobalEscKeyDown';
import { CanvasFullLayout, DisableCartesianParam } from '../../storybook/constants';
import { createStoryParameters } from '../../testing/storybook/createStoryParameters';
import { Box } from '../Box/Box';
import { Button } from '../Button/Button';
import { ButtonGroup } from '../ButtonGroup/ButtonGroup';
import { Checkbox } from '../Checkbox/Checkbox';
import { Flex } from '../Flex/Flex';
import { FormItem } from '../FormItem/FormItem';
import { Input } from '../Input/Input';
import { Spacing } from '../Spacing/Spacing';
import { Text } from '../Typography/Text/Text';
import { FocusTrap, type FocusTrapProps } from './FocusTrap';

const containerStyle = {
  padding: 16,
  border: '2px solid var(--spaces--color_accent_blue)',
  borderRadius: 8,
};

const story: Meta<FocusTrapProps> = {
  title: 'Utils/FocusTrap',
  component: FocusTrap,
  parameters: createStoryParameters('FocusTrap', CanvasFullLayout, DisableCartesianParam, {
    liveCodeEditor: {
      scope: { containerStyle },
    },
  }),
  tags: ['Utilities'],
};

export default story;

type Story = StoryFn<FocusTrapProps>;

export const Playground: Story = (args: FocusTrapProps) => {
  const focusTrapRef = React.useRef(null);
  return (
    <FocusTrap {...args} rootRef={focusTrapRef}>
      <div ref={focusTrapRef} tabIndex={-1} style={containerStyle}>
        <Flex direction="column" gap="m">
          <FormItem top="Name">
            <Input placeholder="Enter name" />
          </FormItem>
          <FormItem top="Email">
            <Input placeholder="Enter email" type="email" />
          </FormItem>
          <ButtonGroup>
            <Button>Send</Button>
            <Button mode="secondary">Cancel</Button>
          </ButtonGroup>
        </Flex>
      </div>
    </FocusTrap>
  );
};

Playground.args = {
  autoFocus: true,
  restoreFocus: true,
  disabled: false,
};

export const WithToggle: Story = () => {
  const [open, setOpen] = React.useState(false);
  const focusTrapRef = React.useRef(null);
  return (
    <Flex direction="column" gap="l">
      <Button onClick={() => setOpen((prev) => !prev)}>
        {open ? 'Close area' : 'Open an area with focus trapping'}
      </Button>
      {open && (
        <FocusTrap rootRef={focusTrapRef} autoFocus restoreFocus>
          <div ref={focusTrapRef} tabIndex={-1} style={containerStyle}>
            <Flex direction="column" gap="m">
              <Text>Focus is looped inside this area. Press Tab to navigate.</Text>
              <Spacing />
              <Input placeholder="First input" />
              <Input placeholder="Second input" />
              <ButtonGroup>
                <Button>Action</Button>
                <Button mode="secondary" onClick={() => setOpen(false)}>
                  Close
                </Button>
              </ButtonGroup>
            </Flex>
          </div>
        </FocusTrap>
      )}
    </Flex>
  );
};

export const AutoFocusModes: Story = () => {
  const [mode, setMode] = React.useState<'true' | 'root' | 'false'>('true');
  const [show, setShow] = React.useState(true);
  const focusTrapRef = React.useRef<HTMLDivElement>(null);

  const autoFocusValue = mode === 'true' ? true : mode === 'root' ? 'root' : false;
  return (
    <Flex direction="column" gap="l">
      <Flex gap="m" align="center">
        <Box>
          <Text weight="2">autoFocus mode:</Text>
          <Spacing size={8} />
          <ButtonGroup>
            <Button
              mode={mode === 'true' ? 'primary' : 'secondary'}
              onClick={() => setMode('true')}
            >
              true
            </Button>
            <Button
              mode={mode === 'root' ? 'primary' : 'secondary'}
              onClick={() => setMode('root')}
            >
              root
            </Button>
            <Button
              mode={mode === 'false' ? 'primary' : 'secondary'}
              onClick={() => setMode('false')}
            >
              false
            </Button>
          </ButtonGroup>
        </Box>
      </Flex>
      <Button mode="secondary" onClick={() => setShow((prev) => !prev)}>
        {show ? 'Hide' : 'Show'}
      </Button>
      {show && (
        <FocusTrap key={mode} rootRef={focusTrapRef} autoFocus={autoFocusValue}>
          <div ref={focusTrapRef} tabIndex={-1} style={containerStyle}>
            <Flex direction="column" gap="m">
              <Text>
                {mode === 'true' && 'Focus is set on the first interactive element automatically'}
                {mode === 'root' && 'Focus is set on the container root element'}
                {mode === 'false' && 'Autofocus is off'}
              </Text>
              <Input placeholder="First input" />
              <Input placeholder="Second input" />
              <Button>Button</Button>
            </Flex>
          </div>
        </FocusTrap>
      )}
    </Flex>
  );
};

export const RestoreFocusExample: Story = () => {
  const [open, setOpen] = React.useState(false);
  const focusTrapRef = React.useRef<HTMLDivElement>(null);
  const alternativeRef = React.useRef<HTMLButtonElement>(null);

  return (
    <Flex direction="column" gap="l">
      <Flex gap="m">
        <Button onClick={() => setOpen(true)}>Open</Button>
        <Button mode="secondary" getRootRef={alternativeRef}>
          Alternative focus
        </Button>
      </Flex>
      {open && (
        <FocusTrap
          rootRef={focusTrapRef}
          autoFocus
          restoreFocus={() => alternativeRef.current || true}
        >
          <div ref={focusTrapRef} tabIndex={-1} style={containerStyle}>
            <Flex direction="column" gap="m">
              <Text>On close, focus returns to the “Alternative focus” button, not to “Open”.</Text>
              <Button onClick={() => setOpen(false)}>Close</Button>
            </Flex>
          </div>
        </FocusTrap>
      )}
    </Flex>
  );
};

export const DisabledExample: Story = () => {
  const [disabled, setDisabled] = React.useState(false);
  const focusTrapRef = React.useRef<HTMLDivElement>(null);

  return (
    <Flex direction="column" gap="l">
      <Checkbox checked={disabled} onChange={(e) => setDisabled(e.target.checked)}>
        Disable focus trapping
      </Checkbox>
      <FocusTrap rootRef={focusTrapRef} disabled={disabled}>
        <div
          ref={focusTrapRef}
          tabIndex={-1}
          style={{
            ...containerStyle,
            borderColor: disabled
              ? 'var(--spaces--color_icon_secondary)'
              : 'var(--spaces--color_accent_blue)',
          }}
        >
          <Flex direction="column" gap="m">
            <Text>
              {disabled
                ? 'Focus trapping is off: Tab can move focus out of the area'
                : 'Focus trapping is on: focus is looped inside the area'}
            </Text>
            <Input placeholder="Input" />
            <Button>Button inside FocusTrap</Button>
          </Flex>
        </div>
      </FocusTrap>
      <Button mode="outline">Button outside FocusTrap</Button>
    </Flex>
  );
};

export const NestedFocusTraps: Story = () => {
  const [showSecond, setShowSecond] = React.useState(false);
  const firstRef = React.useRef<HTMLDivElement>(null);
  const secondRef = React.useRef<HTMLDivElement>(null);
  return (
    <Flex direction="column" gap="l">
      <Text>When a nested FocusTrap opens, the first one must be disabled to avoid conflicts.</Text>
      <FocusTrap rootRef={firstRef} disabled={showSecond}>
        <div
          ref={firstRef}
          tabIndex={-1}
          style={{
            ...containerStyle,
            borderColor: showSecond
              ? 'var(--spaces--color_icon_secondary)'
              : 'var(--spaces--color_accent_blue)',
          }}
        >
          <Flex direction="column" gap="m">
            <Text weight="2">First FocusTrap {showSecond ? '(off)' : '(active)'}</Text>
            <Input placeholder="Input in the first FocusTrap" />
            <Button onClick={() => setShowSecond(true)}>Open nested</Button>
          </Flex>
          {showSecond && (
            <Spacing size={16}>
              <FocusTrap rootRef={secondRef} autoFocus restoreFocus>
                <div
                  ref={secondRef}
                  tabIndex={-1}
                  style={{
                    ...containerStyle,
                    borderColor: 'var(--spaces--color_accent_green)',
                    marginTop: 16,
                  }}
                >
                  <Flex direction="column" gap="m">
                    <Text weight="2">Nested FocusTrap (active)</Text>
                    <Input placeholder="Input in the nested FocusTrap" />
                    <Button onClick={() => setShowSecond(false)}>Close</Button>
                  </Flex>
                </div>
              </FocusTrap>
            </Spacing>
          )}
        </div>
      </FocusTrap>
    </Flex>
  );
};

export const ModalLikeUsage: Story = () => {
  const [open, setOpen] = React.useState(false);
  const focusTrapRef = React.useRef<HTMLDivElement>(null);
  useGlobalEscKeyDown(open, () => setOpen(false));
  return (
    <Flex direction="column" gap="l">
      <Button onClick={() => setOpen(true)}>Open modal</Button>
      {open && (
        <>
          <div
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0, 0, 0, 0.5)',
              zIndex: 100,
            }}
            onClick={() => setOpen(false)}
          />
          <FocusTrap rootRef={focusTrapRef} autoFocus restoreFocus>
            <div
              ref={focusTrapRef}
              tabIndex={-1}
              role="dialog"
              aria-modal="true"
              aria-label="Modal example"
              style={{
                position: 'fixed',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                background: 'var(--spaces--color_background_content)',
                padding: 24,
                borderRadius: 12,
                zIndex: 101,
                minWidth: 300,
              }}
            >
              <Flex direction="column" gap="m">
                <Text weight="2">Modal</Text>
                <Text>Press Escape or the button to close</Text>
                <Spacing />
                <FormItem top="Name">
                  <Input placeholder="Enter name" />
                </FormItem>
                <ButtonGroup stretched>
                  <Button onClick={() => setOpen(false)}>Save</Button>
                  <Button mode="secondary" onClick={() => setOpen(false)}>
                    Cancel
                  </Button>
                </ButtonGroup>
              </Flex>
            </div>
          </FocusTrap>
        </>
      )}
    </Flex>
  );
};

ModalLikeUsage.parameters = {
  liveCodeEditor: { scope: { useGlobalEscKeyDown } },
};
