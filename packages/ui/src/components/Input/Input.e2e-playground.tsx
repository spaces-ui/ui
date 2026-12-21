import { Icon24User } from '@spaces-ui/icons';
import {
  ComponentPlayground,
  type ComponentPlaygroundProps,
} from '@spaces-ui-e2e/playground-helpers';
import { Input, type InputProps } from './Input';

export const InputPlayground = (props: ComponentPlaygroundProps) => {
  return (
    <ComponentPlayground
      {...props}
      propSets={[
        {
          align: [undefined, 'center', 'right'],
          after: [undefined, <Icon24User key="icon-24-user" />],
          disabled: [undefined, true],
        },
        {
          $adaptivity: 'y',
        },
        {
          status: ['default', 'error', 'valid'],
          mode: ['default', 'plain'],
        },
      ]}
    >
      {(props: InputProps) => <Input value="Smith" {...props} />}
    </ComponentPlayground>
  );
};
