import * as React from 'react';
import { Icon20More, Icon56MoneyTransferOutline } from '@spaces-ui/icons';
import {
  AppDefaultWrapper,
  type AppDefaultWrapperProps,
  ComponentPlayground,
  type ComponentPlaygroundProps,
} from '@spaces-ui-e2e/playground-helpers';
import { Button } from '../Button/Button';
import { ButtonGroup } from '../ButtonGroup/ButtonGroup';
import { Image } from '../Image/Image';
import { ModalOutsideButton } from '../ModalOutsideButton/ModalOutsideButton';
import { Spacing } from '../Spacing/Spacing';
import { Textarea } from '../Textarea/Textarea';
import { UsersStack } from '../UsersStack/UsersStack';
import { ModalCard } from './ModalCard';
import type { ModalCardProps } from './types';

const AppWrapper = ({ children, ...restProps }: AppDefaultWrapperProps) => (
  <AppDefaultWrapper scroll="contain" disablePortal {...restProps}>
    {children}
  </AppDefaultWrapper>
);

export const ModalCardPlayground = (props: ComponentPlaygroundProps) => {
  return (
    <ComponentPlayground
      {...props}
      propSets={[
        {
          nav: ['1'],
          icon: [<Icon56MoneyTransferOutline key="icon" />],
          title: ['Send money to friends with a bank card'],
          description: [
            "You do not need the recipient's card number: they will choose where to receive the money.",
          ],
          actions: [
            <React.Fragment key="actions">
              <Spacing size={16} />
              <Button size="l" mode="primary" stretched>
                Try it
              </Button>
            </React.Fragment>,
          ],
          disableModalOverlay: [false, true],
        },
        {
          nav: ['2'],
          icon: [<Image key="image" size={72} borderRadius="l" />],
          title: ['Add the game “Childhood Riddles” to the menu?'],
          description: [
            'The game will appear below the section list on the menu screen and will always be at hand.',
          ],
          actions: [
            <React.Fragment key="actions">
              <Spacing size={8} />
              <ButtonGroup mode="vertical" gap="m" stretched>
                <Button size="l" mode="primary" stretched>
                  Join
                </Button>
                <Button size="l" mode="secondary" stretched>
                  Copy the invitation
                </Button>
              </ButtonGroup>
            </React.Fragment>,
          ],
          children: [
            <React.Fragment key="userstack">
              <Spacing size={20} />
              <UsersStack
                photos={['', '', '', '']}
                size="l"
                visibleCount={3}
                avatarsPosition="block-start"
              >
                Oleksii, Illia, Mykhailo
                <br />
                and 3 more people
              </UsersStack>
            </React.Fragment>,
          ],
        },
        {
          nav: ['3'],
          title: ['Tell us about yourself'],
          actions: [
            <Button size="l" mode="primary" stretched key="button">
              Save
            </Button>,
          ],
          children: [
            <React.Fragment key="textarea">
              <Spacing size={16} />
              <Textarea defaultValue="In Georgia" />
            </React.Fragment>,
          ],
        },
        {
          nav: ['4'],
          title: ['Hippopotomonstrosesquippedaliophobia'],
          description: [
            'Hippopotomonstrosesquippedaliophobia is the fear of long words such as pneumonoultramicroscopicsilicovolcanoconiosis',
          ],
          actions: [
            <React.Fragment key="actions">
              <Spacing size={16} />
              <ButtonGroup mode="horizontal" gap="s" stretched>
                <Button size="l" mode="primary" stretched>
                  Hippopotomonstrosesquippedaliophobia
                </Button>
                <Button size="l" mode="primary" stretched>
                  Pneumonoultramicroscopicsilicovolcanoconiosis
                </Button>
              </ButtonGroup>
            </React.Fragment>,
          ],
        },
        {
          nav: ['4'],
          title: ['Tell us about yourself'],
          actions: [
            <React.Fragment key="actions">
              <Spacing size={16} />
              <Button size="l" mode="primary" stretched>
                Save
              </Button>
            </React.Fragment>,
          ],
          dismissButtonMode: ['inside', 'outside', 'none'],
        },
      ]}
      AppWrapper={AppWrapper}
    >
      {(props: ModalCardProps) => (
        <div style={{ height: 500, overflow: 'hidden', transform: 'translateZ(0)' }}>
          <ModalCard
            open
            // Note: with focus enabled, screenshots break on the Webkit engine because focus goes
            // to several windows at once
            noFocusToDialog
            {...props}
          />
        </div>
      )}
    </ComponentPlayground>
  );
};

export const ModalCardOutsideButtonPlayground = (props: ComponentPlaygroundProps) => {
  return (
    <ComponentPlayground
      {...props}
      propSets={[
        {
          nav: ['1'],
          title: ['Tell us about yourself'],
          actions: [
            <Button key="action" size="l" mode="primary" stretched>
              Save
            </Button>,
          ],
          dismissButtonMode: ['inside', 'outside', 'none'],
          outsideButtons: [
            <ModalOutsideButton aria-label="More" key="outside">
              <Icon20More />
            </ModalOutsideButton>,
          ],
        },
      ]}
      AppWrapper={AppWrapper}
    >
      {(props: ModalCardProps) => (
        <div style={{ height: 300, overflow: 'hidden', transform: 'translateZ(0)' }}>
          <ModalCard
            open
            // Note: with focus enabled, screenshots break on the Webkit engine because focus goes
            // to several windows at once
            noFocusToDialog
            {...props}
          />
        </div>
      )}
    </ComponentPlayground>
  );
};
