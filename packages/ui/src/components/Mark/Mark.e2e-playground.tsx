import {
  ComponentPlayground,
  type ComponentPlaygroundProps,
} from '@spaces-ui-e2e/playground-helpers';
import { Mark, type MarkProps } from './Mark';

export const MarkPlayground = (props: ComponentPlaygroundProps) => {
  return (
    <ComponentPlayground {...props}>
      {(props: MarkProps) => (
        <div style={{ width: 300, padding: 10, boxSizing: 'content-box', lineHeight: '1.6' }}>
          After all, you need a <Mark {...props}>Mark</Mark>, so that{' '}
          <Mark {...props}>it becomes a mark</Mark>
          eting
        </div>
      )}
    </ComponentPlayground>
  );
};
