import {
  ComponentPlayground,
  type ComponentPlaygroundProps,
} from '@spaces-ui-e2e/playground-helpers';
import { FormStatus, type FormStatusProps } from './FormStatus';

export const FormStatusPlayground = (props: ComponentPlaygroundProps) => {
  return (
    <ComponentPlayground
      {...props}
      propSets={[
        {
          mode: ['default', 'error'],
        },
      ]}
    >
      {(props: FormStatusProps) => (
        <FormStatus title="Invalid mobile number" {...props}>
          Enter the number correctly in the international format
        </FormStatus>
      )}
    </ComponentPlayground>
  );
};
