import type * as React from 'react';
import { classNames } from '@spaces-ui/utils';
import type { HasRootRef } from '../../types';
import { RootComponent } from '../RootComponent/RootComponent';
import styles from './CustomScrollView.module.css';

const overscrollBehaviorClassNames = {
  auto: undefined,
  contain: styles.overscrollBehaviorContain,
  none: styles.overscrollBehaviorNone,
};

const scrollBehaviorClassNames = {
  auto: undefined,
  smooth: styles.scrollBehaviorSmooth,
};

export interface CustomScrollViewProps
  extends React.AllHTMLAttributes<HTMLDivElement>,
    HasRootRef<HTMLDivElement> {
  /**
   * Overscroll behavior, see the [documentation](https://developer.mozilla.org/en-US/docs/Web/CSS/overscroll-behavior).
   */
  overscrollBehavior?: 'auto' | 'contain' | 'none' | undefined;
  /**
   * Scroll behavior, see the [documentation](https://developer.mozilla.org/en-US/docs/Web/CSS/scroll-behavior).
   */
  scrollBehavior?: 'auto' | 'smooth' | undefined;
  /**
   * Enables the horizontal scrollbar.
   */
  enableHorizontalScroll?: boolean | undefined;
  /**
   * Hides the scrollbar.
   *
   * > Below Firefox 64 the scrollbar is visible.
   */
  scrollbarHidden?: boolean | undefined;
}

/**
 * @see https://spaces-ui.github.io/ui/components/custom-scroll-view
 */
export const CustomScrollView = ({
  enableHorizontalScroll = false,
  overscrollBehavior = 'auto',
  scrollBehavior = 'auto',
  scrollbarHidden = false,
  ...restProps
}: CustomScrollViewProps): React.ReactNode => {
  return (
    <RootComponent
      baseClassName={classNames(
        styles.host,
        enableHorizontalScroll && styles.horizontalScrollEnabled,
        overscrollBehaviorClassNames[overscrollBehavior],
        scrollBehaviorClassNames[scrollBehavior],
        scrollbarHidden && styles.scrollbarHidden,
      )}
      {...restProps}
    />
  );
};
