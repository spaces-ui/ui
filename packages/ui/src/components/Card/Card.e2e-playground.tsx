import type * as React from 'react';
import {
  ComponentPlayground,
  type ComponentPlaygroundProps,
  TEST_CLASS_NAMES,
} from '@spaces-ui-e2e/playground-helpers';
import { Card, type CardProps } from './Card';

export const CardPlayground = (props: ComponentPlaygroundProps): React.ReactNode => {
  return (
    <ComponentPlayground
      {...props}
      propSets={[
        {
          mode: ['tint', 'shadow', 'outline', 'outline-tint', 'plain'],
        },
      ]}
    >
      {(props: CardProps) => (
        <Card {...props} className={TEST_CLASS_NAMES.CONTENT}>
          Card
        </Card>
      )}
    </ComponentPlayground>
  );
};
