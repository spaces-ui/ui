'use client';

import * as React from 'react';
import { classNames, hasReactNode } from '@spaces-ui/utils';
import { useAdaptivity } from '../../hooks/useAdaptivity';
import { useExternRef } from '../../hooks/useExternRef';
import { getWindow, isHTMLElement } from '../../lib/dom';
import { getOverflowAncestors } from '../../lib/floating';
import { warnOnce } from '../../lib/warnOnce';
import type { AnchorHTMLAttributesOnly, HTMLAttributesWithRootRef } from '../../types';
import { TabsControllerContext } from '../Tabs/TabsControllerContext';
import { TabsModeContext } from '../Tabs/TabsModeContext';
import { Tappable, type TappableOmitProps } from '../Tappable/Tappable';
import { Headline } from '../Typography/Headline/Headline';
import { Subhead } from '../Typography/Subhead/Subhead';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden';
import styles from './TabsItem.module.css';
import stylesTabsGlobal from '../Tabs/Tabs.global.module.css';

const densityClassNames = {
  none: styles.densityNone,
  compact: styles.densityCompact,
};

const stylesMode = {
  default: styles.modeDefault,
  accent: styles.modeAccent,
  secondary: styles.modeSecondary,
};

const fillModeClassNames = {
  stretched: styles.stretched,
  shrinked: styles.shrinked,
};

export interface TabsItemProps
  extends HTMLAttributesWithRootRef<HTMLElement>,
    AnchorHTMLAttributesOnly,
    Pick<
      TappableOmitProps,
      | 'Component'
      | 'activeMode'
      | 'hoverMode'
      | 'hovered'
      | 'activated'
      | 'hasActive'
      | 'hasHover'
      | 'focusVisibleMode'
    > {
  /**
   * Adds an icon on the left.
   *
   * - For `mode="default"` use size 24 icons.
   * - For all other `mode`s use size 20 icons.
   */
  before?: React.ReactNode | undefined;
  /**
   * Adds an element to the left of `after`.
   *
   * - `React.ReactElement` – either a [`Badge`](https://spaces-ui.github.io/ui/components/badge) with `mode="prominent"`,
   *   or a [`Counter`](https://spaces-ui.github.io/ui/components/counter) with `mode="prominent" size="s"`.
   * - `string | number` – shows a text block with the given string or number.
   */
  status?: React.ReactElement | string | number | undefined;
  /**
   * Adds an icon on the right.
   *
   * For example, `<Icon16Dropdown />`.
   */
  after?: React.ReactNode | undefined;
  /**
   * Shows the selected state.
   */
  selected?: boolean | undefined;
  /**
   * Disables interaction with the component.
   */
  disabled?: boolean | undefined;
}

const warn = warnOnce('TabsItem');

/**
 * @see https://spaces-ui.github.io/ui/components/tabs#tabs-item
 */
export const TabsItem = ({
  before,
  children,
  status,
  after,
  selected: selectedProp = false,
  role = 'tab',
  tabIndex: tabIndexProp,
  getRootRef,
  ref: refProp,
  hoverMode = styles.hover,
  activeMode = '',
  hasActive = false,
  focusVisibleMode = 'inside',
  id,
  onClick,
  ...restProps
}: TabsItemProps): React.ReactNode => {
  const { density = 'none' } = useAdaptivity();
  const { mode, withGaps, layoutFillMode, scrollBehaviorToSelectedTab, withScrollToSelectedTab } =
    React.useContext(TabsModeContext);
  const controller = React.useContext(TabsControllerContext);
  let statusComponent = null;

  const isTabFlow = role === 'tab';

  const selected = selectedProp || (!!id && controller?.selectedTab === id);

  if (hasReactNode(status)) {
    statusComponent =
      typeof status === 'string' || typeof status === 'number' ? (
        <Subhead
          Component="span"
          className={classNames(styles.status, styles.statusCount)}
          weight="2"
        >
          <VisuallyHidden>&nbsp;</VisuallyHidden>
          {status}
        </Subhead>
      ) : (
        <span className={styles.status}>
          <VisuallyHidden>&nbsp;</VisuallyHidden>
          {status}
        </span>
      );
  }

  if (process.env.NODE_ENV === 'development' && isTabFlow) {
    if (!restProps['aria-controls']) {
      warn(`Pass the id of the controlled block to "aria-controls"`, 'warn');
    } else if (!id) {
      warn(
        `Pass "id" to the component to use it in "aria-labelledby" of the controlled block`,
        'warn',
      );
    }
  }

  let tabIndex = tabIndexProp;
  if (isTabFlow && tabIndex === undefined) {
    tabIndex = selected ? 0 : -1;
  }

  const rootRef = useExternRef(getRootRef, refProp);

  React.useEffect(
    function scrollToSelectedItem() {
      if (!withScrollToSelectedTab || !selected || !rootRef.current) {
        return;
      }

      const tabDOMRect = rootRef.current.getBoundingClientRect();
      const isTabVerticallyOutsideOfViewport =
        tabDOMRect.top < 0 ||
        tabDOMRect.bottom > rootRef.current.ownerDocument.documentElement.clientHeight;

      /* scrollIntoView may scroll both the page and nested containers
       * if the tab is vertically outside their visible area. */
      if (isTabVerticallyOutsideOfViewport) {
        return;
      }

      const isTabVerticallyOutsideOfOverflowAncestor = getOverflowAncestors(rootRef.current).some(
        (ancestor) => {
          if (!isHTMLElement(ancestor)) {
            return false;
          }

          const ancestorStyle = getWindow(ancestor).getComputedStyle(ancestor);
          if (!/auto|scroll|overlay|hidden|clip/.test(ancestorStyle.overflowY)) {
            return false;
          }

          const ancestorDOMRect = ancestor.getBoundingClientRect();
          // When zoomed, borders may be fractional, while clientTop and sizes are rounded.
          const borderTop = parseFloat(ancestorStyle.borderTopWidth) || 0;
          const borderBottom = parseFloat(ancestorStyle.borderBottomWidth) || 0;
          // Border rounding errors must not count as a scrollbar.
          const scrollbarHeight = Math.max(
            0,
            ancestor.offsetHeight - ancestor.clientHeight - Math.ceil(borderTop + borderBottom),
          );
          const ancestorTop = ancestorDOMRect.top + borderTop;
          let ancestorBottom = ancestorDOMRect.bottom - borderBottom - scrollbarHeight;
          if (scrollbarHeight > 0) {
            // Use a conservative lower bound for the scrollbar.
            ancestorBottom = Math.min(
              ancestorBottom,
              ancestorDOMRect.bottom -
                (ancestor.offsetHeight - ancestor.clientHeight - ancestor.clientTop),
            );
          }
          // DOMRect and computed styles may differ by fractions of a thousandth of a CSS pixel.
          const precision = 0.0001;
          return (
            tabDOMRect.top < ancestorTop - precision ||
            tabDOMRect.bottom > ancestorBottom + precision
          );
        },
      );

      if (isTabVerticallyOutsideOfOverflowAncestor) {
        return;
      }

      /* Not all browsers support the options we use. */
      try {
        rootRef.current.scrollIntoView({
          inline: scrollBehaviorToSelectedTab,
          block: 'nearest',
          behavior: 'smooth',
        });
      } catch {
        /* Do not call scrollIntoView with a boolean argument, because it causes
         * vertical scrolling.
         **/
      }
    },
    [rootRef, scrollBehaviorToSelectedTab, withScrollToSelectedTab, selected],
  );

  const _onClick: React.MouseEventHandler<HTMLElement> = React.useCallback(
    (e) => {
      onClick?.(e);
      if (id) {
        controller?.onChange(id);
      }
    },
    [id, onClick, controller],
  );

  return (
    <Tappable
      getRootRef={rootRef}
      hoverMode={hoverMode}
      activeMode={activeMode}
      hasActive={hasActive}
      focusVisibleMode={focusVisibleMode}
      role={role}
      aria-selected={selected}
      tabIndex={tabIndex}
      baseClassName={classNames(
        styles.host,
        stylesTabsGlobal.tabsItemHost,
        mode && stylesMode[mode],
        selected && styles.selected,
        density !== 'regular' && densityClassNames[density],
        withGaps && styles.withGaps,
        layoutFillMode !== 'auto' && fillModeClassNames[layoutFillMode],
      )}
      onClick={controller ? _onClick : onClick}
      id={id}
      {...restProps}
    >
      {before && <div className={styles.before}>{before}</div>}
      <Headline
        Component="span"
        className={styles.label}
        level={mode === 'default' ? '1' : '2'}
        weight="2"
      >
        {children}
      </Headline>
      {statusComponent}
      {after && <div className={styles.after}>{after}</div>}
      {mode === 'default' && (
        <div
          className={classNames(styles.underline, stylesTabsGlobal.tabsItemUnderline)}
          aria-hidden
          data-selected={selected}
        />
      )}
    </Tappable>
  );
};
