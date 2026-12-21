import * as React from 'react';
import { classNames, hasReactNode } from '@spaces-ui/utils';
import type { HTMLAttributesWithRootRef } from '../../types';
import {
  HorizontalScroll,
  type HorizontalScrollProps,
  type ScrollPositionHandler,
} from '../HorizontalScroll/HorizontalScroll';
import { RootComponent } from '../RootComponent/RootComponent';
import styles from './SubnavigationBar.module.css';

export interface SubnavigationBarProps
  extends HTMLAttributesWithRootRef<HTMLDivElement>,
    Pick<
      HorizontalScrollProps,
      | 'showArrows'
      | 'arrowSize'
      | 'getScrollToLeft'
      | 'getScrollToRight'
      | 'scrollAnimationDuration'
    > {
  /**
   * Disables horizontal scrolling of the component.
   */
  fixed?: boolean | undefined;
  /**
   * Removes the paddings. Recommended with `mode="outline"` of [`SubnavigationButton`](https://spaces-ui.github.io/ui/components/subnavigation-bar/#subnavigation-button).
   */
  noPadding?: boolean | undefined;
}

const defaultScrollToLeft: ScrollPositionHandler = (x) => x - 240;

const defaultScrollToRight: ScrollPositionHandler = (x) => x + 240;

/**
 * @see https://spaces-ui.github.io/ui/components/subnavigation-bar
 */
export const SubnavigationBar = ({
  fixed = false,
  children,
  showArrows = true,
  noPadding = false,
  arrowSize = 's',
  getScrollToLeft = defaultScrollToLeft,
  getScrollToRight = defaultScrollToRight,
  scrollAnimationDuration,
  ...restProps
}: SubnavigationBarProps): React.ReactNode => {
  let ScrollWrapper: React.ElementType;
  let scrollWrapperProps = {};

  if (fixed) {
    ScrollWrapper = 'div';
  } else {
    ScrollWrapper = HorizontalScroll;
    scrollWrapperProps = {
      showArrows,
      arrowSize,
      getScrollToLeft,
      getScrollToRight,
      scrollAnimationDuration,
    };
  }

  return (
    <RootComponent baseClassName={fixed && styles.modeFixed} {...restProps}>
      <ScrollWrapper className={styles.in} {...scrollWrapperProps}>
        <ul className={classNames(styles.scrollIn, noPadding && styles.noPadding)}>
          {React.Children.map(children, (child, idx) =>
            hasReactNode(child) ? (
              <li key={idx} className={styles.item}>
                {child}
              </li>
            ) : null,
          )}
        </ul>
      </ScrollWrapper>
    </RootComponent>
  );
};
