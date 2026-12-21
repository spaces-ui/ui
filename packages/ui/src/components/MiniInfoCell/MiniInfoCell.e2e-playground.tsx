import { Icon20ArticleOutline, Icon20PlaceOutline, Icon20WorkOutline } from '@spaces-ui/icons';
import { noop } from '@spaces-ui/utils';
import {
  ComponentPlayground,
  type ComponentPlaygroundProps,
} from '@spaces-ui-e2e/playground-helpers';
import { withLabel } from '@spaces-ui-e2e/utils';
import { Avatar } from '../Avatar/Avatar';
import { Link } from '../Link/Link';
import { MiniInfoCell, type MiniInfoCellProps } from './MiniInfoCell';

const longChildrenValue = withLabel(
  'Spaces UI started as a small set of components, and now it is a large library with broad capabilities and thousands of users.',
  'Long children',
);

export const MiniInfoCellPlayground = (props: ComponentPlaygroundProps) => {
  return (
    <ComponentPlayground
      {...props}
      componentStateHeight={{
        android: 100,
        ios: 100,
        web: 60,
      }}
      propSets={[
        {
          before: [<Icon20PlaceOutline key="icon" />],
          mode: ['accent', undefined],
          children: ['Lviv, Ukraine'],
        },
        {
          before: [<Icon20WorkOutline key="icon" />],
          children: [
            <Link key="link" href="https://example.com/team">
              example.com/team
            </Link>,
          ],
          chevron: [true],
        },
        {
          before: [<Icon20ArticleOutline key="icon" />],
          textWrap: ['nowrap', 'short', 'full'],
          children: [longChildrenValue],
          $componentStateHeight: {
            android: 175,
            ios: 175,
          },
        },
        {
          before: [<Icon20WorkOutline key="icon" />],
          after: [<Avatar size={24} key="after"></Avatar>],
          children: ['Workplace: Spaces UI team'],
        },
        {
          before: [<Icon20WorkOutline key="icon" />],
          mode: ['add'],
          onClick: [noop],
          children: ['Add your school or workplace'],
        },
        {
          before: [<Icon20WorkOutline key="icon" />],
          mode: ['more'],
          onClick: [noop],
          children: ['Details'],
        },
        {
          before: [<Icon20WorkOutline key="icon" />],
          mode: ['more'],
          textWrap: ['short'],
          children: ['Details'],
          chevron: [true],
        },
        {
          children: ['Cell without an icon'],
        },
      ]}
    >
      {(props: MiniInfoCellProps) => <MiniInfoCell {...props} />}
    </ComponentPlayground>
  );
};
