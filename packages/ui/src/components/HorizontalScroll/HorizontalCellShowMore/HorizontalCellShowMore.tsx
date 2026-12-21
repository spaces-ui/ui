'use client';

import { Icon28ChevronRightCircle } from '@spaces-ui/icons';
import { classNames } from '@spaces-ui/utils';
import { useRootRef } from '../../../hooks/useExternRef';
import type { HasRef, HasRootRef, LiteralUnion } from '../../../types';
import type { ImageBaseSize } from '../../ImageBase/ImageBase';
import { Tappable, type TappableOmitProps } from '../../Tappable/Tappable';
import { Subhead, type SubheadProps } from '../../Typography/Subhead/Subhead';
import styles from './HorizontalCellShowMore.module.css';

const sizeClassNames = {
  s: styles.sizeS,
  m: styles.sizeM,
};

export interface HorizontalCellShowMoreProps
  extends Omit<TappableOmitProps, 'getRootRef' | 'ref' | 'size' | 'borderRadiusMode'>,
    HasRef<HTMLElement>,
    HasRootRef<HTMLDivElement> {
  /**
   * Sets the component height. Must match the image size
   * inside the neighboring `HorizontalCell` components.
   *
   * Use the sizes defined by the design system (see the types).
   *
   * > ⚠️ A custom size is an edge case.
   *
   * Ignored if `size='s'`.
   */
  height?: LiteralUnion<ImageBaseSize | undefined, number> | undefined;
  /**
   * Sets the component size.
   *
   * The `s` value is for `<HorizontalCell size="s"`, `m` is recommended otherwise.
   */
  size?: 's' | 'm' | undefined;
  /**
   * Used to render text.
   * By default contains `All` for `size='s'` and `Show all` for `size='m'`.
   * */
  children?: SubheadProps['children'] | undefined;
  /**
   * Center alignment relative to the parent.
   */
  centered?: boolean | undefined;
}

/**
 * @see https://spaces-ui.github.io/ui/components/horizontal-scroll#horizontal-cell-show-more
 */
export const HorizontalCellShowMore = ({
  className,
  style,
  getRef,
  getRootRef: getRootRefProp,
  ref: refProp,
  height,
  size = 's',
  children = size === 's' ? 'All' : 'Show all',
  centered = false,
  ...restProps
}: HorizontalCellShowMoreProps): React.ReactNode => {
  const getRootRef = useRootRef(getRootRefProp, refProp);
  return (
    <div
      style={style}
      className={classNames(
        styles.host,
        centered && styles.centered,
        sizeClassNames[size],
        className,
      )}
      ref={getRootRef}
    >
      <Tappable
        style={size === 's' ? undefined : { height }}
        className={styles.body}
        getRootRef={getRef}
        activeMode="opacity"
        hoverMode="opacity"
        {...restProps}
      >
        <Icon28ChevronRightCircle className={styles.icon} />

        <Subhead className={styles.text} weight="2">
          {children}
        </Subhead>
      </Tappable>
    </div>
  );
};
