import {
  ComponentPlayground,
  type ComponentPlaygroundProps,
} from '@spaces-ui-e2e/playground-helpers';
import { InfoRow, type InfoRowProps } from './InfoRow';

export const InfoRowPlayground = (props: ComponentPlaygroundProps) => {
  return (
    <ComponentPlayground
      {...props}
      propSets={[
        {
          children: ['Spaces UI team', undefined],
          header: ['Workplace', undefined],
        },
      ]}
    >
      {(props: InfoRowProps) => <InfoRow {...props} />}
    </ComponentPlayground>
  );
};
