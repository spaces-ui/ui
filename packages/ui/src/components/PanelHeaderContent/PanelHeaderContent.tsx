'use client';

import type * as React from 'react';
import { classNames, hasReactNode } from '@spaces-ui/utils';
import { useAdaptivity } from '../../hooks/useAdaptivity';
import { usePlatform } from '../../hooks/usePlatform';
import type { HasChildren, HTMLAttributesWithRootRef } from '../../types';
import { RootComponent } from '../RootComponent/RootComponent';
import { Tappable } from '../Tappable/Tappable';
import { Footnote } from '../Typography/Footnote/Footnote';
import { Text } from '../Typography/Text/Text';
import styles from './PanelHeaderContent.module.css';
import stylesPanelHeaderGlobal from '../PanelHeader/PanelHeader.global.module.css';

const platformClassNames = {
  ios: styles.ios,
  android: styles.android,
  web: styles.web,
};

const densityClassNames = {
  none: styles.densityNone,
  compact: styles.densityCompact,
};

export interface PanelHeaderContentProps extends HTMLAttributesWithRootRef<HTMLDivElement> {
  /**
   * Component shown after the content.
   */
  aside?: React.ReactNode | undefined;
  /**
   * Component shown before the content.
   */
  before?: React.ReactNode | undefined;
  /**
   * Caption below the main text.
   */
  subtitle?: React.ReactNode | undefined;
}

interface PanelHeaderChildrenProps extends HasChildren {
  /**
   * Whether there is a caption.
   */
  hasSubtitle: boolean;
  /**
   * Whether there is `before`.
   */
  hasBefore: boolean;
}

const PanelHeaderChildren = ({ hasSubtitle, hasBefore, children }: PanelHeaderChildrenProps) => {
  const platform = usePlatform();

  return hasSubtitle || hasBefore ? (
    <Text
      className={styles.childrenText}
      Component="div"
      weight={platform === 'web' ? '2' : undefined}
    >
      {children}
    </Text>
  ) : (
    <div className={styles.childrenIn}>{children}</div>
  );
};

/**
 * @see https://spaces-ui.github.io/ui/components/panel-header#panel-header-content
 */
export const PanelHeaderContent = ({
  aside,
  subtitle,
  before,
  children,
  onClick,
  ...restProps
}: PanelHeaderContentProps): React.ReactNode => {
  const { density = 'none' } = useAdaptivity();
  const InComponent = onClick ? Tappable : 'div';
  const rootProps = onClick ? {} : restProps;
  const platform = usePlatform();
  const inProps = onClick
    ? {
        ...restProps,
        onClick,
        activeEffectDelay: 200,
        hasActive: platform === 'ios',
        activeMode: 'opacity',
      }
    : {};

  return (
    <RootComponent
      {...rootProps}
      baseClassName={classNames(
        styles.host,
        platformClassNames.hasOwnProperty(platform)
          ? platformClassNames[platform]
          : platformClassNames.android,
        platform === 'web' && stylesPanelHeaderGlobal.panelHeaderContentWeb,
        density !== 'regular' && densityClassNames[density],
      )}
    >
      {hasReactNode(before) && <div className={styles.before}>{before}</div>}
      <InComponent
        {...inProps}
        className={classNames(styles.in, !before && platform !== 'android' && styles.inCentered)}
      >
        {hasReactNode(subtitle) && <Footnote className={styles.subtitle}>{subtitle}</Footnote>}
        <div className={styles.children}>
          <PanelHeaderChildren
            hasSubtitle={hasReactNode(subtitle)}
            hasBefore={hasReactNode(before)}
          >
            {children}
          </PanelHeaderChildren>
          {hasReactNode(aside) && <div className={styles.aside}>{aside}</div>}
        </div>
        {hasReactNode(before) && <div className={styles.width} />}
      </InComponent>
    </RootComponent>
  );
};
