import { classNames } from '@spaces-ui/utils';
import {
  calculateGap,
  columnGapClassNames,
  type GapsProp,
  resolveLayoutProps,
  rowGapClassNames,
} from '../../lib/layouts';
import type { LayoutProps, MarginProp } from '../../lib/layouts/types';
import type { CSSCustomProperties } from '../../types';
import { RootComponent } from '../RootComponent/RootComponent';
import type { RootComponentProps } from '../RootComponent/RootComponent';
import styles from './SimpleGrid.module.css';

type SpecificMargin = 'auto' | 'auto-inline' | 'auto-block' | 'none';

const marginClassNames: Record<SpecificMargin, string | undefined> = {
  'none': undefined,
  'auto': styles.marginAuto,
  'auto-inline': styles.marginAutoInline,
  'auto-block': styles.marginAutoBlock,
};

function isSpecialMargin(margin: SimpleGridProps['margin']): margin is SpecificMargin {
  return (
    margin === 'auto' || margin === 'auto-inline' || margin === 'auto-block' || margin === 'none'
  );
}

const alignClassNames = {
  start: styles.alignStart,
  end: styles.alignEnd,
  center: styles.alignCenter,
  stretch: styles.alignStretch,
  baseline: styles.alignBaseline,
};

const displayClassNames = {
  'none': styles.displayNone,
  'inline-grid': styles.displayInlineGrid,
};

export interface SimpleGridProps
  extends RootComponentProps<HTMLElement>,
    Omit<LayoutProps, 'margin'> {
  /**
   * Number of columns.
   */
  columns?: number | undefined;
  /**
   * Gaps between items.
   * A value from the list of predefined presets or a number converted to pixels.
   * An array sets the gaps between columns and rows [row, column] if they differ.
   */
  gap?: GapsProp | undefined;
  /**
   * Container margins.
   * Special values are also supported:
   * `none` — disables extra margins;
   * `auto` — enables platform margins around the container;
   * `auto-inline` — enables platform inline margins;
   * `auto-block` — enables platform block margins.
   */
  margin?: 'none' | 'auto' | 'auto-inline' | 'auto-block' | MarginProp | undefined;
  /**
   * Instead of the number of columns, you can set the minimum item width.
   */
  minColWidth?: number | undefined;
  /**
   * Alignment of items on the cross axis, equivalent to `align-items`.
   */
  align?: 'start' | 'end' | 'center' | 'stretch' | 'baseline' | undefined;
  /**
   * Sets the css `display` property.
   */
  display?: 'none' | 'grid' | 'inline-grid' | undefined;
}

/**
 * @see https://spaces-ui.github.io/ui/components/simple-grid
 */
export const SimpleGrid = ({
  columns = 1,
  gap = 0,
  margin = 'none',
  minColWidth,
  align = 'stretch',
  display = 'grid',
  ...restProps
}: SimpleGridProps) => {
  const resolvedProps = resolveLayoutProps(
    isSpecialMargin(margin) ? restProps : { ...restProps, margin },
  );
  const style: CSSCustomProperties = {};
  const [rowGap, columnGap] = calculateGap(gap);
  if (typeof rowGap === 'number') {
    style['--spaces_internal--row_gap'] = `${rowGap}px`;
  }
  if (typeof columnGap === 'number') {
    style['--spaces_internal--column_gap'] = `${columnGap}px`;
  }
  style['--spaces_internal--grid_columns'] = `${columns}`;
  if (minColWidth) {
    style['--spaces_internal--min_col_width'] = `${minColWidth}px`;
  }

  return (
    <RootComponent
      baseClassName={classNames(
        styles.host,
        isSpecialMargin(margin) && marginClassNames[margin],
        alignClassNames[align],
        minColWidth && styles.withMinWidth,
        typeof columnGap === 'string' && columnGapClassNames[columnGap],
        typeof rowGap === 'string' && rowGapClassNames[rowGap],
        display !== 'grid' && displayClassNames[display],
      )}
      baseStyle={style}
      {...resolvedProps}
    />
  );
};
