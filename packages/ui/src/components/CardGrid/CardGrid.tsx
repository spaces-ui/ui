'use client';

import { classNames } from '@spaces-ui/utils';
import { useAdaptivity } from '../../hooks/useAdaptivity';
import { type SizeTypeValues, ViewWidth, type ViewWidthType } from '../../lib/adaptivity';
import type { HasComponent, HasRender, HTMLAttributesWithRootRef } from '../../types';
import { RootComponent } from '../RootComponent/RootComponent';
import stylesGlobal from './CardGrid.global.module.css';
import styles from './CardGrid.module.css';
import stylesGroupGlobal from '../Group/Group.global.module.css';

function getViewWidthClassName(
  viewWidth: ViewWidthType | 'none',
  legacySizeX: SizeTypeValues | undefined,
) {
  // TODO (next major): remove this condition
  if (legacySizeX !== undefined && legacySizeX === 'compact') {
    return styles.viewWidthNone;
  }
  if (viewWidth === 'none') {
    return styles.viewWidthSmallTabletMinus;
  }
  if (viewWidth < ViewWidth.SMALL_TABLET) {
    return styles.viewWidthNone;
  }
  return;
}

const stylesSize = {
  s: stylesGlobal.spacesInternalCardGridSizeS,
  m: stylesGlobal.spacesInternalCardGridSizeM,
  l: stylesGlobal.spacesInternalCardGridSizeL,
};

export interface CardGridProps
  extends HTMLAttributesWithRootRef<HTMLDivElement>,
    HasComponent,
    HasRender<HTMLDivElement> {
  /**
   * Card size.
   */
  size?: 's' | 'm' | 'l' | undefined;
  /**
   * If true, the component has standard top/bottom and left/right paddings.
   */
  padding?: boolean | undefined;
}

/**
 * @see https://spaces-ui.github.io/ui/components/card-grid
 */
export const CardGrid = ({
  size = 's',
  padding = false,
  Component = 'ul',
  ...restProps
}: CardGridProps): React.ReactNode => {
  const { sizeX: legacySizeX, viewWidth = 'none' } = useAdaptivity();

  return (
    <RootComponent
      {...restProps}
      Component={Component}
      baseClassName={classNames(
        styles.host,
        stylesGlobal.spacesInternalCardGrid,
        stylesGroupGlobal.cardGridHost,
        padding && styles.padding,
        stylesSize[size],
        getViewWidthClassName(viewWidth, legacySizeX),
      )}
    />
  );
};
