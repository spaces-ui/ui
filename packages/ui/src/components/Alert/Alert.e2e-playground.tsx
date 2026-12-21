import {
  AppDefaultWrapper,
  type AppDefaultWrapperProps,
  ComponentPlayground,
  type ComponentPlaygroundProps,
} from '@spaces-ui-e2e/playground-helpers';
import { withLabel } from '@spaces-ui-e2e/utils';
import { Alert, type AlertActionInterface, type AlertProps } from './Alert';

const AppWrapper = ({ children, ...restProps }: AppDefaultWrapperProps) => (
  <AppDefaultWrapper scroll="contain" disablePortal {...restProps}>
    {children}
  </AppDefaultWrapper>
);

const cancel: AlertActionInterface = { mode: 'cancel', title: 'Cancel' };
const action: AlertActionInterface = { mode: 'default', title: 'Action' };
const destroy: AlertActionInterface = { mode: 'destructive', title: 'Destroy' };

const baseRender = (props: AlertProps) => (
  <Alert
    title="Confirm the action"
    description="Are you sure you want to revoke this user's content moderation rights?"
    style={{ position: 'relative' }}
    autoFocus={false}
    {...props}
  />
);

export const AlertMobilePlayground = (props: ComponentPlaygroundProps) => {
  return (
    <ComponentPlayground
      {...props}
      propSets={[
        {
          actions: [
            [cancel, action],
            [cancel, destroy],
          ],
          actionsLayout: ['horizontal'],
        },
        {
          // A `cancel` button goes either on the left or at the bottom, depending on `actionsLayout`.
          actions: [
            [action, cancel],
            [destroy, cancel],
          ],
          actionsLayout: ['vertical'],
        },
      ]}
      AppWrapper={AppWrapper}
    >
      {baseRender}
    </ComponentPlayground>
  );
};

export const AlertDesktopPlayground = (props: ComponentPlaygroundProps) => {
  return (
    <ComponentPlayground
      {...props}
      propSets={[
        {
          actions: [
            [cancel, action],
            [cancel, destroy],
          ],
          actionsLayout: ['horizontal'],
        },
      ]}
      AppWrapper={AppWrapper}
    >
      {baseRender}
    </ComponentPlayground>
  );
};

export const AlertLongWordPlayground = (props: ComponentPlaygroundProps) => {
  return (
    <ComponentPlayground
      {...props}
      propSets={[
        {
          title: [
            withLabel(
              'Averyveryverylongunbreakablewordinthetitlethatshouldwraptoanewlineandnotoverflow',
              'Very long title',
            ),
          ],
          description: [
            withLabel(
              'Averyveryverylongunbreakablewordinthedescriptionthatshouldwraptoanewlineandnotoverflow',
              'Very long description',
            ),
          ],
        },
      ]}
      AppWrapper={AppWrapper}
    >
      {(props: AlertProps) => (
        <Alert {...props} autoFocus={false} style={{ position: 'relative' }} />
      )}
    </ComponentPlayground>
  );
};
