import {
  ComponentPlayground,
  type ComponentPlaygroundProps,
} from '@spaces-ui-e2e/playground-helpers';
import { CellButton } from '../CellButton/CellButton';
import { CellButtonGroup, type CellButtonGroupProps } from './CellButtonGroup';

export const CellButtonGroupPlayground = (props: ComponentPlaygroundProps) => {
  return (
    <ComponentPlayground {...props}>
      {(props: CellButtonGroupProps) => (
        <CellButtonGroup {...props}>
          <CellButton appearance="negative" centered>
            Report
          </CellButton>
          <CellButtonGroup.Separator />
          <CellButton centered>Cancel</CellButton>
        </CellButtonGroup>
      )}
    </ComponentPlayground>
  );
};
