'use client';

import type * as React from 'react';
import { classNames, hasReactNode } from '@spaces-ui/utils';
import { mergeStyle } from '../../helpers/mergeStyle';
import { useRootRef } from '../../hooks/useExternRef';
import type { CSSCustomProperties, HasRef, HasRootRef, LiteralUnion } from '../../types';
import { Avatar } from '../Avatar/Avatar';
import { Tappable, type TappableOmitProps } from '../Tappable/Tappable';
import { Caption } from '../Typography/Caption/Caption';
import { Footnote } from '../Typography/Footnote/Footnote';
import { Subhead } from '../Typography/Subhead/Subhead';
import styles from './HorizontalCell.module.css';

export const CUSTOM_CSS_TOKEN_FOR_CELL_WIDTH = '--spaces_internal--cell_width';

const stylesSize = {
  s: styles.sizeS,
  m: styles.sizeM,
  l: styles.sizeL,
  xl: styles.sizeXL,
  auto: styles.sizeAuto,
};

const textAlignClassNames = {
  center: styles.textAlignCenter,
  end: styles.textAlignEnd,
};

type HorizontalCellSizes = 's' | 'm' | 'l' | 'xl' | 'auto';

export interface HorizontalCellProps
  extends Omit<TappableOmitProps, 'size' | 'getRootRef' | 'ref' | 'title' | 'borderRadiusMode'>,
    HasRootRef<HTMLDivElement>,
    HasRef<HTMLDivElement> {
  /**
   * Component width.
   *
   * The `'s' | 'm' | 'l' | 'xl'` values are defined by the design system.
   * `auto` sets a dynamic width defined by the content.
   * A custom width can be set with a number.
   */
  size?: LiteralUnion<HorizontalCellSizes | undefined, number> | undefined;
  /**
   * Title.
   */
  title?: React.ReactNode | undefined;
  /**
   * Extra line of text below `children`.
   */
  subtitle?: React.ReactNode | undefined;
  /**
   * Extra line of text below `children` and `subtitle`.
   */
  extraSubtitle?: React.ReactNode | undefined;
  /**
   * Sets the typography alignment. Default: `center` for `size=s`, otherwise `start`.
   */
  textAlign?: 'start' | 'center' | 'end' | undefined;
  /**
   * Disables the paddings of the edge items.
   *
   * Useful in multiline lists.
   */
  noPadding?: boolean | undefined;
  /**
   * Lets you pass the typography component used for `title`.
   * Default: `Caption` for `size=s`, otherwise `Subhead`.
   */
  TitleComponent?: React.ElementType | undefined;
}

/**
 * @see https://spaces-ui.github.io/ui/components/horizontal-cell
 */
export const HorizontalCell = ({
  className,
  title,
  style,
  subtitle,
  size = 's',
  children = <Avatar size={56} />,
  getRootRef: getRootRefProp,
  ref: refProp,
  getRef,
  extraSubtitle,
  textAlign = size === 's' ? 'center' : 'start',
  noPadding = false,
  TitleComponent = size === 's' ? Caption : Subhead,
  ...restProps
}: HorizontalCellProps): React.ReactNode => {
  const getRootRef = useRootRef(getRootRefProp, refProp);
  const hasTypography =
    hasReactNode(title) || hasReactNode(subtitle) || hasReactNode(extraSubtitle);

  const customProperties: CSSCustomProperties | undefined =
    typeof size === 'number' ? { [CUSTOM_CSS_TOKEN_FOR_CELL_WIDTH]: `${size}px` } : undefined;

  return (
    <div
      ref={getRootRef}
      style={mergeStyle(customProperties, style)}
      className={classNames(
        styles.host,
        typeof size === 'string' && stylesSize[size],
        size !== 'auto' && styles.sized,
        typeof size === 'number' && styles.customSize,
        noPadding && styles.noPadding,
        className,
      )}
    >
      <Tappable className={styles.body} getRootRef={getRef} {...restProps}>
        {hasReactNode(children) && <div className={styles.image}>{children}</div>}
        {hasTypography && (
          <div
            className={classNames(
              styles.content,
              textAlign !== 'start' && textAlignClassNames[textAlign],
            )}
          >
            {hasReactNode(title) && <TitleComponent>{title}</TitleComponent>}
            {hasReactNode(subtitle) && <Footnote className={styles.subtitle}>{subtitle}</Footnote>}
            {hasReactNode(extraSubtitle) && (
              <Footnote className={styles.subtitle}>{extraSubtitle}</Footnote>
            )}
          </div>
        )}
      </Tappable>
    </div>
  );
};
