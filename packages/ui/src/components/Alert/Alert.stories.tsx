import * as React from 'react';
import type { Meta, StoryFn } from '@storybook/react';
import { CanvasFullLayout, DisableCartesianParam } from '../../storybook/constants';
import { createStoryParameters } from '../../testing/storybook/createStoryParameters';
import { Button } from '../Button/Button';
import { Placeholder } from '../Placeholder/Placeholder';
import { Alert, type AlertProps } from './Alert';

const story: Meta<AlertProps> = {
  title: 'Feedback/Alert',
  component: Alert,
  parameters: createStoryParameters('Alert', CanvasFullLayout, DisableCartesianParam),
  tags: ['Feedback'],
};

export default story;

export const Playground: StoryFn<AlertProps> = (args: AlertProps) => {
  const [visible, setVisible] = React.useState(true);
  return (
    <React.Fragment>
      <Placeholder stretched>
        <Button onClick={() => setVisible(true)}>Open</Button>
      </Placeholder>
      {visible ? <Alert {...args} onClosed={() => setVisible(false)} /> : null}
    </React.Fragment>
  );
};

Playground.args = {
  actions: [
    {
      title: 'Cancel',
      mode: 'cancel',
    },
    {
      title: 'Delete',
      mode: 'destructive',
    },
  ],
  actionsLayout: 'horizontal',
  dismissLabel: 'Cancel',
  title: 'Deleting a document',
  description: 'Are you sure you want to delete this document?',
};
