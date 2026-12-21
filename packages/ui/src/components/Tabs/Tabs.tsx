'use client';

import * as React from 'react';
import { classNames } from '@spaces-ui/utils';
import { useConfigDirection } from '../../hooks/useConfigDirection';
import { usePlatform } from '../../hooks/usePlatform';
import { useTabsNavigation } from '../../hooks/useTabsNavigation';
import type { HTMLAttributesWithRootRef } from '../../types';
import { RootComponent } from '../RootComponent/RootComponent';
import { useTabsController } from './TabsController';
import { TabsControllerContext } from './TabsControllerContext';
import { TabsModeContext } from './TabsModeContext';
import stylesGlobal from './Tabs.global.module.css';
import styles from './Tabs.module.css';
import fixedLayoutStylesGlobal from '../FixedLayout/FixedLayout.global.module.css';
import groupStylesGlobal from '../Group/Group.global.module.css';
import panelHeaderStylesGlobal from '../PanelHeader/PanelHeader.global.module.css';

export interface TabsProps extends HTMLAttributesWithRootRef<HTMLDivElement> {
  /**
   * Display mode of the component.
   */
  mode?: 'default' | 'accent' | 'secondary' | undefined;
  /**
   * Scrolls the container to the active (`selected`) tab.
   * @since 5.10.0
   */
  withScrollToSelectedTab?: boolean | undefined;
  /**
   * Controls horizontal alignment when scrolling to the active tab.
   * @see [scrollIntoView](https://developer.mozilla.org/en-US/docs/Web/API/Element/scrollIntoView)
   * @since 5.10.0
   */
  scrollBehaviorToSelectedTab?: ScrollIntoViewOptions['inline'] | undefined;
  /**
   * With `auto`, the tab width depends on the context:
   *  - they fill the available width evenly when nested in `HorizontalScroll`
   *  - they fill the available width evenly with `mode=default` and platform !== 'WEB'
   * With `stretched` and `shrinked` the tabs either fill the whole width evenly
   * or fit their content, respectively.
   */
  layoutFillMode?: 'auto' | 'stretched' | 'shrinked' | undefined;
  /**
   * Id of the selected tab. For this prop to work, every `TabsItem` must receive an `id` prop.
   */
  selectedId?: string | undefined;
  /**
   * Id of the default selected tab. For this prop to work, every `TabsItem` must receive an `id` prop.
   */
  defaultSelectedId?: string | undefined;
  /**
   * Selected tab change handler. For this prop to work, every `TabsItem` must receive an `id` prop.
   */
  onSelectedIdChange?: ((id: string) => void) | undefined;
}

/**
 * @see https://spaces-ui.github.io/ui/components/tabs
 */
export const Tabs = ({
  children,
  mode = 'default',
  role = 'tablist',
  withScrollToSelectedTab,
  scrollBehaviorToSelectedTab = 'nearest',
  layoutFillMode = 'auto',
  selectedId,
  defaultSelectedId,
  onSelectedIdChange,
  ...restProps
}: TabsProps): React.ReactNode => {
  const controller = useTabsController({
    selectedId,
    defaultSelectedId,
    onSelectedIdChange,
  });
  const platform = usePlatform();
  const direction = useConfigDirection();
  const isTabFlow = role === 'tablist';
  const withGaps = mode === 'accent' || mode === 'secondary';

  const { tabsRef } = useTabsNavigation(isTabFlow, direction === 'rtl');

  const tabsModeContext = React.useMemo(
    () => ({
      mode,
      withGaps,
      layoutFillMode,
      withScrollToSelectedTab,
      scrollBehaviorToSelectedTab,
    }),
    [mode, withGaps, layoutFillMode, withScrollToSelectedTab, scrollBehaviorToSelectedTab],
  );

  return (
    <RootComponent
      {...restProps}
      baseClassName={classNames(
        groupStylesGlobal.groupTabsHost,
        mode === 'default' && groupStylesGlobal.groupTabsModeDefault,
        panelHeaderStylesGlobal.panelHeaderTabsContent,
        fixedLayoutStylesGlobal.tabsHost,
        stylesGlobal.spacesInternalTabs,
        platform === 'web' && stylesGlobal.spacesInternalTabsWeb,
        withGaps && classNames(styles.withGaps, stylesGlobal.spacesInternalTabsWithGaps),
      )}
      role={role}
    >
      <div className={classNames(styles.in, fixedLayoutStylesGlobal.tabsIn)} ref={tabsRef}>
        <TabsModeContext.Provider value={tabsModeContext}>
          <TabsControllerContext.Provider value={controller}>
            {children}
          </TabsControllerContext.Provider>
        </TabsModeContext.Provider>
      </div>
    </RootComponent>
  );
};
