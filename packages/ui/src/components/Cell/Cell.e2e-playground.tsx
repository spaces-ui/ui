import {
  ComponentPlayground,
  type ComponentPlaygroundProps,
} from '@spaces-ui-e2e/playground-helpers';
import { Avatar } from '../Avatar/Avatar';
import { Cell, type CellProps } from './Cell';

export const CellPlayground = (props: ComponentPlaygroundProps) => {
  return (
    <ComponentPlayground
      {...props}
      componentStateHeight={{
        android: 155,
        ios: 155,
        web: 100,
      }}
      propSets={[
        {
          mode: ['selectable'],
          before: [<Avatar key="avatar" />],
          children: ['Maria Salomea Skłodowska-Curie', 'Mikhail Likhachev'],
          $adaptivity: 'y',
          checked: [true, false],
          disabled: [true, false],
          multiline: [true, false],
        },
        {
          mode: ['removable'],
          $adaptivity: 'y',
          children: ['Maria Salomea Skłodowska-Curie', 'Evgenia Polozova'],
          multiline: [true, false],
        },
        {
          draggable: [true],
          $adaptivity: 'y',
          children: ['Maria Salomea Skłodowska-Curie', 'Arthur Stambultsian'],
          multiline: [true, false],
        },
        {
          mode: ['selectable'],
          children: ['Maria Salomea Skłodowska-Curie'],
        },
      ]}
    >
      {(props: CellProps) => <Cell {...props} />}
    </ComponentPlayground>
  );
};
