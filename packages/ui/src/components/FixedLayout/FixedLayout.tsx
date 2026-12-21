'use client';

import { useCallback } from 'react';
import * as React from 'react';
import { classNames } from '@spaces-ui/utils';
import { useRootRef } from '../../hooks/useExternRef';
import { usePlatform } from '../../hooks/usePlatform';
import { useResizeObserver } from '../../hooks/useResizeObserver';
import { useDOM } from '../../lib/dom';
import { warnOnce } from '../../lib/warnOnce';
import type { HasComponent, HTMLAttributesWithRootRef } from '../../types';
import { OnboardingTooltipContainer } from '../OnboardingTooltip/OnboardingTooltipContainer';
import { SplitColContext } from '../SplitCol/SplitColContext';
import stylesGlobal from './FixedLayout.global.module.css';
import styles from './FixedLayout.module.css';
import stylesEpicGlobal from '../Epic/Epic.global.module.css';
import stylesPanelHeaderGlobal from '../PanelHeader/PanelHeader.global.module.css';

const warn = warnOnce('FixedLayout');

const stylesVertical = {
  top: classNames(styles.verticalTop, stylesPanelHeaderGlobal.fixedLayoutVerticalTop),
  bottom: classNames(
    styles.verticalBottom,
    stylesGlobal.spacesInternalFixedLayoutVerticalBottom,
    stylesEpicGlobal.fixedLayoutVerticalBottom,
  ),
};

export interface FixedLayoutProps extends HTMLAttributesWithRootRef<HTMLDivElement>, HasComponent {
  /**
   * Vertical position: top or bottom.
   */
  vertical?: 'top' | 'bottom' | undefined;
  /**
   * Whether the component background is filled with the content background color.
   * This is often needed for fixed buttons at the bottom of the screen.
   */
  filled?: boolean | undefined;
  /**
   * Always match the parent width.
   * The width is recalculated on the `window` `resize` event.
   */
  useParentWidth?: boolean | undefined;
}

/**
 * @see https://spaces-ui.github.io/ui/components/fixed-layout
 *
 * @deprecated Since 8.0.0. Will be removed in **Spaces UI v10**.
 * Use the `Box` component with `position="sticky"` and `insetBlockStart`/`insetBlockEnd`.
 */
export const FixedLayout = ({
  children,
  style,
  vertical,
  getRootRef: getRootRefProp,
  ref: refProp,
  filled,
  className,
  useParentWidth,
  ...restProps
}: FixedLayoutProps): React.ReactNode => {
  const getRootRef = useRootRef(getRootRefProp, refProp);
  /* istanbul ignore if: not covered by tests */
  if (process.env.NODE_ENV === 'development') {
    warn(
      'The component is deprecated since v8.0.0 and will be removed in v10.0.0. Use `Box` with `position="sticky"` and `insetBlockStart`/`insetBlockEnd` instead.',
    );
  }
  const platform = usePlatform();
  const ref = React.useRef<HTMLElement | null>(null);
  const [width, setWidth] = React.useState<string | undefined>(undefined);
  const { window } = useDOM();
  const { colRef } = React.useContext(SplitColContext);
  const parentRef = React.useRef<HTMLElement | null>(null);

  const handleRootRef = useCallback((node: HTMLDivElement | null) => {
    ref.current = node;
    parentRef.current = node?.parentElement ?? null;
  }, []);
  const rootRef = useRootRef(getRootRef, handleRootRef);

  const doResize = () => {
    if (useParentWidth && parentRef.current) {
      const parentWidth = parentRef.current.getBoundingClientRect().width;
      setWidth(parentWidth ? `${parentWidth}px` : undefined);
    } else if (colRef?.current) {
      const computedStyle = getComputedStyle(colRef.current);

      setWidth(
        `${
          colRef.current.clientWidth -
          parseFloat(computedStyle.paddingLeft || '0') -
          parseFloat(computedStyle.paddingRight || '0')
        }px`,
      );
    } else {
      setWidth(undefined);
    }
  };
  React.useEffect(doResize, [colRef, platform, ref, useParentWidth]);

  useResizeObserver(window, doResize);
  useResizeObserver(useParentWidth ? parentRef : colRef, doResize);

  return (
    <OnboardingTooltipContainer
      {...restProps}
      fixed
      ref={rootRef}
      className={classNames(
        styles.host,
        platform === 'ios' && stylesGlobal.spacesInternalFixedLayoutIos,
        filled && styles.filled,
        vertical && stylesVertical[vertical],
        className,
      )}
      style={{ width, ...style }}
    >
      {children}
    </OnboardingTooltipContainer>
  );
};
