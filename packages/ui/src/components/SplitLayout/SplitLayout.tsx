'use client';

import type * as React from 'react';
import { classNames } from '@spaces-ui/utils';
import { useMergeProps } from '../../hooks/useMergeProps';
import { usePlatform } from '../../hooks/usePlatform';
import { warnOnce } from '../../lib/warnOnce';
import type { HasDataAttribute, HasRootRef, HTMLAttributesWithRootRef } from '../../types';
import { RootComponent } from '../RootComponent/RootComponent';
import styles from './SplitLayout.module.css';

const warn = warnOnce('SplitLayout');

export interface SplitLayoutProps extends HTMLAttributesWithRootRef<HTMLDivElement> {
  /**
   * @deprecated Since 7.9.0. Will be removed in **Spaces UI v9**.
   * Use `slotProps={ content: { getRootRef: ... } }` instead.
   */
  getRef?: React.Ref<HTMLDivElement> | undefined;
  /**
   * Props that can be passed into the component:
   * - `root`: props passed to the component root;
   * - `content`: props passed to the content.
   */
  slotProps?:
    | {
        root?:
          | (React.HTMLAttributes<HTMLDivElement> & HasRootRef<HTMLDivElement> & HasDataAttribute)
          | undefined;
        content?:
          | (React.HTMLAttributes<HTMLDivElement> & HasRootRef<HTMLDivElement> & HasDataAttribute)
          | undefined;
      }
    | undefined;
  /**
   * Prop for rendering `Alert`, `ActionSheet` and `ScreenSpinner`.
   *
   * @deprecated Since 7.0.0. Will be removed in **Spaces UI v9**.
   * Since **Spaces UI v7** these components can be placed anywhere
   * in the app within `AppRoot`.
   */
  popout?: React.ReactNode | undefined;
  /**
   * Prop for rendering `ModalRoot`.
   *
   * @deprecated Since 7.0.0. Will be removed in **Spaces UI v9**.
   * Since **Spaces UI v7** `ModalRoot` can be placed anywhere
   * in the app within `AppRoot`.
   */
  modal?: React.ReactNode | undefined;
  /**
   * Component for rendering the header.
   */
  header?: React.ReactNode | undefined;
  /**
   * Centers the content.
   */
  center?: boolean | undefined;
  /**
   * Visually reverses the column order.
   *
   * Used for accessibility: lets you put the column that matters for screen readers
   * first in the DOM but render it last visually. The DOM order
   * does not change, so the screen reader reading order is kept.
   */
  reverseColumns?: boolean | undefined;
}

/**
 * @see https://spaces-ui.github.io/ui/components/split-layout
 */
export const SplitLayout = ({
  popout,
  modal,
  header,
  center,
  reverseColumns,
  getRef,
  children,

  slotProps,
  ...restProps
}: SplitLayoutProps): React.ReactNode => {
  /* istanbul ignore if: not covered by tests */
  if (process.env.NODE_ENV === 'development') {
    if (getRef) {
      warn('The `getRef` prop is deprecated, use `slotProps={ content: { getRootRef: ... } }`');
    }
    if (popout) {
      warn('The `popout` prop is deprecated. The element can be rendered anywhere in the app.');
    }
    if (modal) {
      warn('The `modal` prop is deprecated. The element can be rendered anywhere in the app.');
    }
  }

  const rootRest = useMergeProps(restProps, slotProps?.root);
  const contentRest = useMergeProps({ getRootRef: getRef }, slotProps?.content);

  const platform = usePlatform();

  return (
    <RootComponent
      baseClassName={classNames(styles.host, platform === 'ios' && styles.ios)}
      {...rootRest}
    >
      {header}
      <RootComponent
        baseClassName={classNames(
          styles.inner,
          !!header && styles.innerHeader,
          center && styles.innerCenter,
          reverseColumns && styles.innerRowReverse,
        )}
        {...contentRest}
      >
        {children}
        {modal}
        {popout}
      </RootComponent>
    </RootComponent>
  );
};
