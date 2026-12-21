'use client';

import * as React from 'react';
import { classNames } from '@spaces-ui/utils';
import { useAdaptivity } from '../../hooks/useAdaptivity';
import { useExternRef } from '../../hooks/useExternRef';
import { useMediaQueries } from '../../hooks/useMediaQueries';
import { ViewWidth, viewWidthToClassName } from '../../lib/adaptivity';
import type { HTMLAttributesWithRootRef } from '../../types';
import { RootComponent } from '../RootComponent/RootComponent';
import { SplitColContext } from './SplitColContext';
import stylesGlobal from './SplitCol.global.module.css';
import styles from './SplitCol.module.css';

const breakpointClassNames = {
  none: classNames(styles.viewWidthNone, stylesGlobal.spacesInternalSplitColViewWidthNone),
  tabletMinus: styles.viewWidthTabletMinus,
  smallTabletPlus: styles.viewWidthSmallTabletPlus,
  tabletPlus: stylesGlobal.spacesInternalSplitColViewWidthTabletPlus,
};

function useTransitionAnimate(animateProp?: boolean) {
  const { viewWidth } = useAdaptivity();
  const [animate, setAnimate] = React.useState(Boolean(animateProp));
  const mediaQueries = useMediaQueries();

  React.useEffect(() => {
    if (animateProp !== undefined) {
      setAnimate(animateProp);
      return;
    }

    if (viewWidth !== undefined) {
      setAnimate(viewWidth < ViewWidth.TABLET);
      return;
    }

    // eslint-disable-next-line no-restricted-properties
    const listener = () => setAnimate(!mediaQueries.smallTabletPlus.matches);
    listener();

    mediaQueries.smallTabletPlus.addEventListener('change', listener);
    return () => {
      mediaQueries.smallTabletPlus.removeEventListener('change', listener);
    };
  }, [animateProp, viewWidth, mediaQueries]);

  return animate;
}

export interface SplitColProps extends HTMLAttributesWithRootRef<HTMLDivElement> {
  /**
   * Column width.
   */
  width?: number | string | undefined;
  /**
   * Maximum column width.
   */
  maxWidth?: number | string | undefined;
  /**
   * Minimum column width.
   */
  minWidth?: number | string | undefined;
  /**
   * If false, transitions between Panels have no animation.
   */
  animate?: boolean | undefined;
  /**
   * If true, adds fixed side paddings when the width is greater than `smallTablet`.
   */
  autoSpaced?: boolean | undefined;
  /**
   * Fixed column position.
   */
  fixed?: boolean | undefined;
  /**
   * If true, the container width becomes 100% when the width is less than `tablet`.
   */
  stretchedOnMobile?: boolean | undefined;
}

/**
 * @see https://spaces-ui.github.io/ui/components/split-layout#split-col
 */
export const SplitCol = (props: SplitColProps): React.ReactNode => {
  const {
    children,
    width,
    maxWidth,
    minWidth,
    animate: animateProp,
    fixed,
    autoSpaced,
    stretchedOnMobile,
    getRootRef,
    ref: refProp,
    ...restProps
  } = props;
  const baseRef = useExternRef(getRootRef, refProp);
  const { viewWidth } = useAdaptivity();
  const animate = useTransitionAnimate(animateProp);

  const contextValue = React.useMemo(
    () => ({
      colRef: baseRef,
      animate,
    }),
    [animate, baseRef],
  );

  return (
    <RootComponent
      {...restProps}
      baseStyle={{
        width,
        maxWidth,
        minWidth,
      }}
      getRootRef={baseRef}
      baseClassName={classNames(
        styles.host,
        viewWidthToClassName(breakpointClassNames, viewWidth),
        autoSpaced && classNames(styles.spacedAuto, stylesGlobal.spacesInternalSplitColSpacedAuto),
        fixed && styles.fixed,
        stretchedOnMobile && styles.stretchedOnMobile,
      )}
    >
      <SplitColContext.Provider value={contextValue}>
        {fixed ? <div className={styles.fixedInner}>{children}</div> : children}
      </SplitColContext.Provider>
    </RootComponent>
  );
};
