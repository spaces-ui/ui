'use client';

import * as React from 'react';
import { classNames } from '@spaces-ui/utils';
import { useAdaptivity } from '../../hooks/useAdaptivity';
import { type SizeTypeValues, ViewWidth, type ViewWidthType } from '../../lib/adaptivity';
import type { NavIdProps } from '../../lib/getNavId';
import type { HTMLAttributesWithRootRef } from '../../types';
import { AppRootContext } from '../AppRoot/AppRootContext';
import { NavPanelIdContext } from '../NavIdContext/NavIdContext';
import { OnboardingTooltipContainer } from '../OnboardingTooltip/OnboardingTooltipContainer';
import { RootComponent } from '../RootComponent/RootComponent';
import { Touch } from '../Touch/Touch';
import styles from './Panel.module.css';
import stylesEpicGlobal from '../Epic/Epic.global.module.css';
import stylesGroupGlobal from '../Group/Group.global.module.css';
import stylesPanelHeaderGlobal from '../PanelHeader/PanelHeader.global.module.css';
import stylesViewGlobal from '../View/View.global.module.css';

function getViewWidthClassName(
  viewWidth: ViewWidthType | 'none',
  legacySizeX: SizeTypeValues | undefined,
) {
  // TODO (next major): remove this condition
  if (legacySizeX !== undefined) {
    return legacySizeX === 'regular'
      ? stylesPanelHeaderGlobal.panelViewWidthSmallTabletPlus
      : stylesPanelHeaderGlobal.panelViewWidthSmallTabletMinus;
  }
  if (viewWidth === 'none') {
    return classNames(
      stylesPanelHeaderGlobal.panelViewWidthNone,
      stylesGroupGlobal.spacesInternalGroupViewWidthNone,
    );
  }
  return viewWidth >= ViewWidth.SMALL_TABLET
    ? stylesPanelHeaderGlobal.panelViewWidthSmallTabletPlus
    : stylesPanelHeaderGlobal.panelViewWidthSmallTabletMinus;
}

const stylesMode = {
  none: styles.modeNone,
  plain: styles.modePlain,
  card: styles.modeCard,
};

export interface PanelProps extends HTMLAttributesWithRootRef<HTMLDivElement>, NavIdProps {
  /**
   * Centers the content.
   */
  centered?: boolean | undefined;
  /**
   * Panel style.
   *
   * Lets you override the panel style
   * set via adaptivity or the layoutMode prop of [AppRoot](https://spaces-ui.github.io/ui/components/app-root),
   * which sets the layout style globally.
   *
   * With `card`, the Panel background differs from the content background.
   * Lets a [Group](https://spaces-ui.github.io/ui/components/group) with layoutMode='card' look like a card locally.
   * The `plain` type matches the default background.
   */
  layoutMode?: 'plain' | 'card' | undefined;
  /**
   * @deprecated Use `layoutMode`.
   */
  mode?: 'plain' | 'card' | undefined;
  /**
   * Disables the background.
   */
  disableBackground?: boolean | undefined;
}

/**
 * @see https://spaces-ui.github.io/ui/components/panel
 */
export const Panel = ({
  centered = false,
  children,
  nav,
  layoutMode: layoutModeProp,
  mode: modeProp,
  disableBackground,
  ...restProps
}: PanelProps): React.ReactNode => {
  const { sizeX: legacySizeX, viewWidth = 'none' } = useAdaptivity();

  const layoutMode = usePanelLayoutMode(layoutModeProp ?? modeProp, viewWidth, legacySizeX);

  return (
    <NavPanelIdContext.Provider value={restProps.id || nav}>
      <RootComponent
        {...restProps}
        baseClassName={classNames(
          styles.host,
          stylesEpicGlobal.panelHost,
          stylesViewGlobal.panelHost,
          getViewWidthClassName(viewWidth, legacySizeX),
          centered && stylesPanelHeaderGlobal.spacesInternalPanelCentered,
          disableBackground && styles.disableBackground,
          stylesMode[layoutMode],
        )}
      >
        <Touch
          Component={OnboardingTooltipContainer}
          className={classNames(styles.in, stylesViewGlobal.panelIn, stylesEpicGlobal.panelIn)}
        >
          <div className={styles.inBefore} />
          {centered ? (
            <div
              className={classNames(styles.centered, stylesPanelHeaderGlobal.panelCenteredContent)}
            >
              {children}
            </div>
          ) : (
            children
          )}
          <div className={styles.inAfter} />
        </Touch>
      </RootComponent>
    </NavPanelIdContext.Provider>
  );
};

function usePanelLayoutMode(
  layoutModeProp: PanelProps['layoutMode'],
  viewWidth: ViewWidthType | 'none',
  legacySizeX: SizeTypeValues | undefined,
): 'plain' | 'card' | 'none' {
  const { layoutMode } = React.useContext(AppRootContext);

  if (layoutModeProp) {
    return layoutModeProp;
  }

  if (layoutMode) {
    return layoutMode;
  }

  // TODO (next major): remove this condition
  if (legacySizeX !== undefined) {
    return legacySizeX === 'regular' ? 'card' : 'plain';
  }

  if (viewWidth !== 'none') {
    return viewWidth >= ViewWidth.SMALL_TABLET ? 'card' : 'plain';
  }

  return 'none';
}
