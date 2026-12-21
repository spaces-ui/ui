import * as React from 'react';
import { Icon28SettingsOutline } from '@spaces-ui/icons';
import { noop } from '@spaces-ui/utils';
import {
  AppDefaultWrapper,
  type AppDefaultWrapperProps,
  ComponentPlayground,
  type ComponentPlaygroundProps,
  TEST_CLASS_NAMES,
} from '@spaces-ui-e2e/playground-helpers';
import { usePlatform } from '../../hooks/usePlatform';
import { ActionSheetItem } from '../ActionSheetItem/ActionSheetItem';
import { ConfigProvider } from '../ConfigProvider/ConfigProvider';
import { ActionSheet, type ActionSheetProps } from './ActionSheet';

const AppWrapper = ({ children, ...restProps }: AppDefaultWrapperProps) => (
  <AppDefaultWrapper disablePortal scroll="contain" {...restProps}>
    {children}
  </AppDefaultWrapper>
);

const ActionSheetWrapper = (props: ActionSheetProps) => {
  const platform = usePlatform();
  const toggleRef = React.useRef<HTMLButtonElement>(null);

  return (
    <div style={platform === 'web' ? { height: 900 } : {}}>
      <button ref={toggleRef} className={TEST_CLASS_NAMES.CONTENT}>
        target
      </button>
      <ActionSheet
        {...props}
        style={
          platform === 'web'
            ? undefined
            : {
                // Override "absolute" to avoid setting a fixed
                // height for iOS and Android tests
                position: 'relative',
              }
        }
        toggleRef={toggleRef}
        onClosed={noop}
      />
    </div>
  );
};

const propSets = [
  {
    children: [
      [
        <ActionSheetItem key="1">Item</ActionSheetItem>,
        <ActionSheetItem key="2" disabled>
          Second item
        </ActionSheetItem>,
        <ActionSheetItem key="3" before={<Icon28SettingsOutline />}>
          Third item
        </ActionSheetItem>,
        <ActionSheetItem key="4" before={<Icon28SettingsOutline />} subtitle="Has a subtitle">
          Fourth item
        </ActionSheetItem>,
        <ActionSheetItem key="5" selectable checked>
          Fifth item
        </ActionSheetItem>,
        <ActionSheetItem
          key="6"
          before={<Icon28SettingsOutline />}
          subtitle="Has a subtitle that does not end either"
        >
          Sixth item with a long title
        </ActionSheetItem>,
        <ActionSheetItem
          key="7"
          before={<Icon28SettingsOutline />}
          subtitle="Has a subtitle that is not truncated (multiline)"
          multiline
        >
          Seventh item with a very long title that must not be truncated (multiline)
        </ActionSheetItem>,
        <ActionSheetItem key="8" subtitle="Has a subtitle" meta="Meta">
          Eighth item
        </ActionSheetItem>,
        <ActionSheetItem
          key="9"
          subtitle="Meta aligned to the right"
          meta="Meta"
          multiline
          data-testid="last-item-test-id"
        >
          Ninth item
        </ActionSheetItem>,
      ],
    ],
    title: ['Title'],
  },
];

export const ActionSheetPlayground = (props: ComponentPlaygroundProps) => {
  return (
    <ComponentPlayground {...props} propSets={propSets} AppWrapper={AppWrapper}>
      {(props: ActionSheetProps) => <ActionSheetWrapper {...props} />}
    </ComponentPlayground>
  );
};

export const ActionSheetDropdownStyleTest = ({ mode }: Pick<ActionSheetProps, 'mode'>) => {
  const toggleRef = React.useRef<HTMLButtonElement>(null);
  const [open, setOpen] = React.useState(true);

  return (
    <ConfigProvider platform="web">
      <AppDefaultWrapper>
        <button ref={toggleRef}>Open menu</button>
        {open && (
          <ActionSheet
            mode={mode}
            toggleRef={toggleRef}
            onClose={() => setOpen(false)}
            onClosed={noop}
            title="Menu title with a limited popup width"
            slotProps={{ dropdown: { className: 'dropdown', style: { maxWidth: 350 } } }}
          >
            <ActionSheetItem autoCloseDisabled>Action</ActionSheetItem>
          </ActionSheet>
        )}
      </AppDefaultWrapper>
    </ConfigProvider>
  );
};
