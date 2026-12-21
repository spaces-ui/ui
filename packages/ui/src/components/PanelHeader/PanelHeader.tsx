'use client';

import type * as React from 'react';
import { classNames } from '@spaces-ui/utils';
import { useModalContext } from '../../context/ModalContext';
import { useAdaptivity } from '../../hooks/useAdaptivity';
import {
  getAdaptivityConditionalRenderForSizeXCompact,
  useAdaptivityConditionalRender,
} from '../../hooks/useAdaptivityConditionalRender';
import { useRootRef } from '../../hooks/useExternRef';
import { usePlatform } from '../../hooks/usePlatform';
import { type SizeTypeValues, ViewWidth, type ViewWidthType } from '../../lib/adaptivity';
import type {
  HasComponent,
  HasDataAttribute,
  HasRef,
  HTMLAttributesWithRootRef,
} from '../../types';
import { useConfigProvider } from '../ConfigProvider/ConfigProviderContext';
import { FixedLayout } from '../FixedLayout/FixedLayout';
import { OnboardingTooltipContainer } from '../OnboardingTooltip/OnboardingTooltipContainer';
import { RootComponent } from '../RootComponent/RootComponent';
import { Separator } from '../Separator/Separator';
import { Text } from '../Typography/Text/Text';
import stylesGlobal from './PanelHeader.global.module.css';
import styles from './PanelHeader.module.css';
import stylesSplitColGlobal from '../SplitCol/SplitCol.global.module.css';

const platformClassNames = {
  ios: styles.ios,
  android: styles.android,
  web: classNames(styles.web, stylesGlobal.spacesInternalPanelHeaderWeb),
};

function getViewWidthClassName(
  viewWidth: ViewWidthType | 'none',
  legacySizeX: SizeTypeValues | undefined,
) {
  // TODO (next major): remove this condition
  if (legacySizeX !== undefined && legacySizeX === 'regular') {
    return styles.viewWidthSmallTabletPlus;
  }
  if (viewWidth === 'none') {
    return styles.viewWidthNone;
  }
  if (viewWidth >= ViewWidth.SMALL_TABLET) {
    return styles.viewWidthSmallTabletPlus;
  }
  return;
}

const densityClassNames = {
  none: styles.densityNone,
  compact: styles.densityCompact,
};

export interface PanelHeaderProps
  extends HTMLAttributesWithRootRef<HTMLDivElement>,
    HasRef<HTMLDivElement> {
  /**
   * Adds an element on the left.
   */
  before?: React.ReactNode | undefined;
  /**
   * Adds an element on the right.
   *
   * With several elements, adds gaps between them.
   */
  after?: React.ReactNode | undefined;
  /**
   * Type of separator under the header.
   *
   * - `"none"` means no separator is needed
   * - `"separator"` enables the separator if:
   *      - the platform is `web`
   *      - or the platform is `android`/`ios` with `<AdaptivityProvider viewWidth={ViewWidth.MOBILE} />`
   * - `"spacing"` enables a gap if the platform is `android`/`ios` with `<AdaptivityProvider viewWidth={ViewWidth.SMALL_TABLET} />`
   * - `"auto"` automatically picks `"separator"` or `"spacing"` based on their conditions.
   */
  delimiter?: 'auto' | 'none' | 'separator' | 'spacing' | undefined;
  /**
   * Transparent component background.
   */
  transparent?: boolean | undefined;
  /**
   * @deprecated Will be removed in a future major version.
   */
  shadow?: boolean | undefined; // TODO (next major): remove the unused prop
  /**
   * The panel content ignores the header height.
   */
  float?: boolean | undefined;
  /**
   * If `false`, the header stays in the flow. Default: `true`, but `false` on the web platform.
   */
  fixed?: boolean | undefined;
  /**
   * `span` is used as `Component` by default.
   */
  typographyProps?:
    | (HasComponent & React.HTMLAttributes<HTMLElement> & HasDataAttribute)
    | undefined;
}

/* eslint-disable jsdoc/require-jsdoc */
interface PanelHeaderInProps {
  before?: PanelHeaderProps['before'] | undefined;
  after?: PanelHeaderProps['after'] | undefined;
  children?: PanelHeaderProps['children'] | undefined;
  typographyProps?: PanelHeaderProps['typographyProps'] | undefined;
}
/* eslint-enable jsdoc/require-jsdoc */

const PanelHeaderIn = ({ before, after, children, typographyProps = {} }: PanelHeaderInProps) => {
  const { Component = 'span', ...restProps } = typographyProps;
  const { hasCustomPanelHeaderAfter, customPanelHeaderAfterMinWidth } = useConfigProvider();
  const isInsideModal = useModalContext().id !== null;
  const platform = usePlatform();

  const afterSlotProps =
    !hasCustomPanelHeaderAfter || isInsideModal
      ? {
          children: after,
        }
      : {
          style: { minWidth: customPanelHeaderAfterMinWidth },
        };
  const typographyNode: React.ReactNode =
    platform === 'web' ? (
      <Text weight="2" Component={Component} {...restProps}>
        {children}
      </Text>
    ) : (
      <Component className={styles.contentIn} {...restProps}>
        {children}
      </Component>
    );

  return (
    <OnboardingTooltipContainer fixed className={styles.in}>
      <div className={classNames(styles.before, stylesGlobal.spacesInternalPanelHeaderBefore)}>
        {before}
      </div>
      <div className={classNames(styles.content, stylesSplitColGlobal.splitColPanelHeaderContent)}>
        {typographyNode}
      </div>
      <div
        className={classNames(styles.after, stylesGlobal.spacesInternalPanelHeaderAfter)}
        {...afterSlotProps}
      />
    </OnboardingTooltipContainer>
  );
};

/**
 * @see https://spaces-ui.github.io/ui/components/panel-header
 */
export const PanelHeader = ({
  before,
  children,
  after,
  float = false,
  transparent = false,
  delimiter = 'auto',
  shadow,
  getRef,
  getRootRef,
  ref: refProp,
  fixed,
  typographyProps,
  ...restProps
}: PanelHeaderProps): React.ReactNode => {
  const platform = usePlatform();
  const { sizeX: legacySizeX, viewWidth = 'none', density = 'none' } = useAdaptivity();
  const { sizeX: adaptiveSizeX, viewWidth: adaptiveViewWidth } = useAdaptivityConditionalRender();
  const adaptivityConditionalRender = getAdaptivityConditionalRenderForSizeXCompact(
    adaptiveViewWidth,
    adaptiveSizeX,
    legacySizeX,
  );
  const isWeb = platform === 'web';
  const isFixed = fixed !== undefined ? fixed : !isWeb;
  const externalRootRef = useRootRef(getRootRef, refProp);
  const rootRef = useRootRef(externalRootRef, !isFixed ? getRef : undefined);
  const separatorVisible = delimiter === 'auto' || delimiter === 'separator';
  const staticSeparatorVisible = !float && separatorVisible;
  const staticSpacingVisible =
    !isWeb && !float && (delimiter === 'auto' || delimiter === 'spacing');

  return (
    <RootComponent
      {...restProps}
      data-spaces-panel-header={isFixed ? 'fixed' : 'static'}
      baseClassName={classNames(
        styles.host,
        stylesGlobal.spacesInternalPanelHeader,
        stylesGlobal.panelHeaderHost,
        platformClassNames.hasOwnProperty(platform)
          ? platformClassNames[platform]
          : platformClassNames.android,
        transparent && styles.trnsp,
        shadow && styles.shadow,
        !float && classNames(styles.static, stylesGlobal.spacesInternalPanelHeaderStatic),
        staticSeparatorVisible &&
          classNames(styles.sep, stylesGlobal.spacesInternalPanelHeaderStaticPanelSep),
        staticSpacingVisible && styles.hasSpacingDelimiter,
        !before &&
          classNames(
            styles.noBefore,
            stylesGlobal.spacesInternalPanelHeaderNoBefore,
            platform === 'android' && stylesSplitColGlobal.splitColAndroidHeaderNoBefore,
          ),
        !after &&
          classNames(
            styles.noAfter,
            platform === 'android' && stylesSplitColGlobal.splitColAndroidHeaderNoAfter,
          ),
        isFixed && styles.hasFixed,
        getViewWidthClassName(viewWidth, legacySizeX),
        density !== 'regular' && densityClassNames[density],
      )}
      getRootRef={rootRef}
    >
      {isFixed ? (
        <FixedLayout
          className={classNames(styles.fixed, stylesGlobal.spacesInternalPanelHeaderFixed)}
          vertical="top"
          getRootRef={getRef}
        >
          <PanelHeaderIn before={before} after={after} typographyProps={typographyProps}>
            {children}
          </PanelHeaderIn>
        </FixedLayout>
      ) : (
        <PanelHeaderIn before={before} after={after} typographyProps={typographyProps}>
          {children}
        </PanelHeaderIn>
      )}
      {isWeb
        ? separatorVisible && <Separator className={styles.separator} />
        : staticSeparatorVisible &&
          adaptivityConditionalRender && (
            <Separator className={adaptivityConditionalRender.className} padding />
          )}
    </RootComponent>
  );
};
