import { Icon56CameraOutline } from '@spaces-ui/icons';
import {
  ComponentPlayground,
  type ComponentPlaygroundProps,
} from '@spaces-ui-e2e/playground-helpers';
import { Placeholder } from '../Placeholder/Placeholder';
import { DropZone, type DropZoneProps } from './DropZone';

export const DropZonePlayground = (props: ComponentPlaygroundProps) => (
  <ComponentPlayground {...props} propSets={[{}]}>
    {(props: DropZoneProps) => (
      <DropZone {...props} style={{ margin: 16 }}>
        <Placeholder.Container>
          <Placeholder.Icon>
            <Icon56CameraOutline />
          </Placeholder.Icon>
          <Placeholder.Title>Quick send</Placeholder.Title>
          <Placeholder.Description>
            Drop a file here to send it quickly. Images will be compressed in this case.
          </Placeholder.Description>
        </Placeholder.Container>
      </DropZone>
    )}
  </ComponentPlayground>
);
