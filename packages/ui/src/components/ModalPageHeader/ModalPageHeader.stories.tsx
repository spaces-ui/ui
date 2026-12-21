import * as React from 'react';
import { Icon24Cancel, Icon24Done } from '@spaces-ui/icons';
import type { Meta, StoryFn } from '@storybook/react';
import type { CustomModalProps, OpenModalPageProps } from '../../hooks/useModalManager';
import { usePlatform } from '../../hooks/usePlatform';
import { ModalWrapper } from '../../storybook/ModalWrapper';
import { withSpacesUILayout } from '../../storybook/SpacesUIDecorators';
import { CanvasFullLayout, DisableCartesianParam } from '../../storybook/constants';
import { Div } from '../Div/Div';
import { ModalPage } from '../ModalPage/ModalPage';
import { ModalRootContext } from '../ModalRoot/ModalRootContext';
import { PanelHeaderButton } from '../PanelHeaderButton/PanelHeaderButton';
import { ModalPageHeader, type ModalPageHeaderProps } from './ModalPageHeader';

const MODAL_ID = 'MODAL_ID';

const story: Meta<ModalPageHeaderProps> = {
  title: 'Modals/ModalPageHeader',
  component: ModalPageHeader,
  parameters: {
    ...CanvasFullLayout,
    ...DisableCartesianParam,
    liveCodeEditor: {
      scope: {
        MODAL_ID,
        HeaderButton,
        ModalWrapper,
      },
    },
  },
  decorators: [withSpacesUILayout],
  tags: ['Modals'],
};

export default story;

type Story = StoryFn<ModalPageHeaderProps>;

function HeaderButton({ children }: { children: React.ReactNode }) {
  const { onClose } = React.useContext(ModalRootContext);
  return <PanelHeaderButton onClick={() => onClose?.(MODAL_ID)}>{children}</PanelHeaderButton>;
}

export const Playground: Story = (args: ModalPageHeaderProps) => {
  const platform = usePlatform();
  const CustomModal = React.useCallback(
    ({ modalProps }: CustomModalProps<OpenModalPageProps>) => {
      return (
        <ModalPage
          id={MODAL_ID}
          header={
            <ModalPageHeader
              before={
                <React.Fragment>
                  {(platform === 'android' || platform === 'web') && (
                    <HeaderButton>
                      <Icon24Cancel />
                    </HeaderButton>
                  )}
                </React.Fragment>
              }
              after={
                <React.Fragment>
                  {(platform === 'android' || platform === 'web') && (
                    <HeaderButton>
                      <Icon24Done />
                    </HeaderButton>
                  )}
                  {platform === 'ios' && <HeaderButton>Done</HeaderButton>}
                </React.Fragment>
              }
              {...args}
            >
              Modal page title
            </ModalPageHeader>
          }
          {...modalProps}
        >
          <Div
            style={{
              height: 1000,
            }}
          >
            Example
          </Div>
        </ModalPage>
      );
    },
    [args, platform],
  );
  return <ModalWrapper type="page" customModal={CustomModal} />;
};
