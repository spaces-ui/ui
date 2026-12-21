import { Icon20More } from '@spaces-ui/icons';
import { noop } from '@spaces-ui/utils';
import {
  ComponentPlayground,
  type ComponentPlaygroundProps,
} from '@spaces-ui-e2e/playground-helpers';
import { ModalOutsideButton, type ModalOutsideButtonProps } from './ModalOutsideButton';

export const ModalOutsideButtonPlayground = (props: ComponentPlaygroundProps) => (
  <ComponentPlayground {...props}>
    {(props: ModalOutsideButtonProps) => (
      <div style={{ width: 60, display: 'flex', flexDirection: 'column' }}>
        <ModalOutsideButton aria-label="More" {...props}>
          <Icon20More />
        </ModalOutsideButton>
        <ModalOutsideButton aria-label="More" {...props} onClick={noop} hovered>
          <Icon20More />
        </ModalOutsideButton>
        <ModalOutsideButton aria-label="More" {...props} onClick={noop} activated>
          <Icon20More />
        </ModalOutsideButton>
      </div>
    )}
  </ComponentPlayground>
);
