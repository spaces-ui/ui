import {
  ComponentPlayground,
  type ComponentPlaygroundProps,
} from '@spaces-ui-e2e/playground-helpers';
import { Avatar } from '../Avatar/Avatar';
import { PanelHeaderContent, type PanelHeaderContentProps } from './PanelHeaderContent';

export const PanelHeaderContentPlayground = (props: ComponentPlaygroundProps) => {
  return (
    <ComponentPlayground
      {...props}
      propSets={[
        {
          before: [<Avatar size={36} key="icon" />, undefined],
          subtitle: ['Last seen yesterday', undefined],
          children: ['Vlad Anesov'],
          aside: ['Learn more', undefined],
        },
      ]}
    >
      {(props: PanelHeaderContentProps) => <PanelHeaderContent {...props} />}
    </ComponentPlayground>
  );
};
