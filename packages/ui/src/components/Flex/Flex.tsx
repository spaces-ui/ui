import { classNames } from '@spaces-ui/utils';
import {
  calculateGap,
  columnGapClassNames,
  type GapProp,
  type GapsProp,
  resolveLayoutProps,
  rowGapClassNames,
} from '../../lib/layouts';
import type { LayoutProps, MarginProp } from '../../lib/layouts/types';
import type { CSSCustomProperties } from '../../types';
import { RootComponent } from '../RootComponent/RootComponent';
import type { RootComponentProps } from '../RootComponent/RootComponent';
import { FlexItem, type FlexItemProps } from './FlexItem/FlexItem';
import styles from './Flex.module.css';

export type { FlexItemProps };

const justifyClassNames = {
  'start': styles.justifyStart,
  'end': styles.justifyEnd,
  'center': styles.justifyCenter,
  'space-around': styles.justifySpaceAround,
  'space-between': styles.justifySpaceBetween,
  'space-evenly': styles.justifySpaceEvenly,
};

const alignClassNames = {
  start: styles.alignStart,
  end: styles.alignEnd,
  center: styles.alignCenter,
  stretch: styles.alignStretch,
  baseline: styles.alignBaseline,
};

const displayClassNames = {
  'none': styles.displayNone,
  'inline-flex': styles.displayInlineFlex,
};

type FlexContentProps =
  | 'start'
  | 'end'
  | 'center'
  | 'space-around'
  | 'space-between'
  | 'space-evenly';

export interface FlexProps extends RootComponentProps<HTMLElement>, Omit<LayoutProps, 'margin'> {
  /**
   * Axis direction, equivalent to `flex-direction`.
   */
  direction?: 'row' | 'column' | undefined;
  /**
   * Gaps between items.
   * A value from the list of predefined presets or a number converted to pixels.
   * An array sets the gaps between columns and rows [row, column] if they differ.
   */
  gap?: GapsProp | undefined;
  /**
   * Disables content wrapping, equivalent to `flex-wrap=nowrap`.
   */
  noWrap?: boolean | undefined;
  /**
   * Alignment of items on the cross axis, equivalent to `align-items`.
   */
  align?: 'start' | 'end' | 'center' | 'stretch' | 'baseline' | undefined;
  /**
   * Alignment of items on the main axis, equivalent to `justify-content`.
   */
  justify?: FlexContentProps | undefined;
  /**
   * Container margins.
   * Special values are also supported:
   * `none` — disables extra margins;
   * `auto` — enables platform margins around the container.
   */
  margin?: 'none' | 'auto' | MarginProp | undefined;
  /**
   * Inverts the direction, equivalent to `row-reverse` `column-reverse`.
   */
  reverse?: boolean | undefined;
  /**
   * Sets the css `display` property.
   */
  display?: 'none' | 'flex' | 'inline-flex' | undefined;
}

/**
 * @see https://spaces-ui.github.io/ui/components/flex
 */
export const Flex: React.FC<FlexProps> & {
  /**
   * @deprecated Since 7.11.0. Will be removed in **Spaces UI v9**.
   * Use the `Box` component.
   */
  Item: typeof FlexItem;
} = ({
  gap = 0,
  align,
  justify,
  margin = 'none',
  noWrap = false,
  direction = 'row',
  reverse = false,
  display = 'flex',
  ...restProps
}: FlexProps) => {
  const [rowGap, columnGap] = calculateGap(gap);
  const resolvedProps = resolveLayoutProps(
    margin === 'none' || margin === 'auto' ? restProps : { ...restProps, margin },
  );

  return (
    <RootComponent
      baseClassName={classNames(
        styles.host,
        !noWrap && styles.wrap,
        reverse && styles.reverse,
        direction !== 'row' && styles.directionColumn,
        margin === 'auto' && styles.marginAuto,
        align && alignClassNames[align],
        justify && justifyClassNames[justify],
        getGapsPresets(rowGap, columnGap),
        display !== 'flex' && displayClassNames[display],
      )}
      baseStyle={getGapsByUser(rowGap, columnGap)}
      {...resolvedProps}
    />
  );
};

function getGapsPresets(rowGap: GapProp, columnGap: GapProp) {
  return classNames(
    typeof rowGap === 'string' && rowGapClassNames[rowGap],
    typeof columnGap === 'string' && columnGapClassNames[columnGap],
  );
}

function getGapsByUser(rowGap: GapProp, columnGap: GapProp) {
  const style: CSSCustomProperties = {};

  if (typeof rowGap === 'number') {
    style['--spaces_internal--row_gap'] = `${rowGap}px`;
  }
  if (typeof columnGap === 'number') {
    style['--spaces_internal--column_gap'] = `${columnGap}px`;
  }

  return style;
}

Flex.Item = FlexItem;
