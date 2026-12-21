import {
  ComponentPlayground,
  type ComponentPlaygroundProps,
} from '@spaces-ui-e2e/playground-helpers';
import { Avatar } from '../Avatar/Avatar';
import { Div } from '../Div/Div';
import { PanelHeaderButton } from '../PanelHeaderButton/PanelHeaderButton';
import { PanelHeader, type PanelHeaderProps } from './PanelHeader';

export const PanelHeaderPlayground = (props: ComponentPlaygroundProps) => {
  return (
    <ComponentPlayground
      {...props}
      propSets={[
        {
          delimiter: ['none', 'auto', 'separator', 'spacing'],
          children: ['PanelHeader'],
          // So the header in examples does not fly to the top
          fixed: [false],
          $adaptivity: 'x',
        },
        {
          delimiter: ['auto'],
          children: ['PanelHeader'],
          after: [
            <Avatar size={36} key="avatar" />,
            <PanelHeaderButton key="header-button">
              <Avatar size={36} />
            </PanelHeaderButton>,
          ],
          // So the header in examples does not fly to the top
          fixed: [false],
          $adaptivity: 'x',
        },
        {
          delimiter: ['auto'],
          children: ['PanelHeader'],
          before: [
            <Avatar size={36} key="avatar" />,
            <PanelHeaderButton key="header-button">
              <Avatar size={36} />
            </PanelHeaderButton>,
          ],
          // So the header in examples does not fly to the top
          fixed: [false],
          $adaptivity: 'x',
        },
      ]}
    >
      {(props: PanelHeaderProps) => (
        <>
          <div
            style={{
              // to make screenshot differences easier to see
              border: '1px solid blue',
            }}
          >
            <PanelHeader {...props} />
            <Div>Panel</Div>
          </div>
        </>
      )}
    </ComponentPlayground>
  );
};
