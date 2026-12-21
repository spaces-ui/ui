import {
  ComponentPlayground,
  type ComponentPlaygroundProps,
} from '@spaces-ui-e2e/playground-helpers';
import { Avatar } from '../Avatar/Avatar';
import { CustomSelectOption, type CustomSelectOptionProps } from './CustomSelectOption';

export const CustomSelectOptionPlayground = (props: ComponentPlaygroundProps) => {
  return (
    <ComponentPlayground
      {...props}
      propSets={[
        {
          selected: [true],
          before: [<Avatar size={20} key="avatar" />],
          children: [
            'Maria Salomea Skłodowska-Curie Maria Salomea Skłodowska-Curie',
            'Maria Salomea',
          ],
          after: [undefined, 'Hello'],
        },
        {
          children: ['Maria Salomea'],
          hovered: [true],
        },
        {
          children: ['Maria Salomea'],
          description: ['Lviv, Lviv Oblast, Ukraine'],
        },
        {
          children: ['Maria Salomea'],
          disabled: [true],
          hovered: [true, false],
        },
        {
          children: ['Hierarchy'],
          hierarchy: [undefined, 1, 2],
        },
      ]}
    >
      {(props: CustomSelectOptionProps) => <CustomSelectOption {...props} />}
    </ComponentPlayground>
  );
};
