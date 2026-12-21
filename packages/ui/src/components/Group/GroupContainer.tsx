'use client';

import * as React from 'react';
import { classNames } from '@spaces-ui/utils';
import { useModalContext } from '../../context/ModalContext';
import { useAdaptivity } from '../../hooks/useAdaptivity';
import { type SizeTypeValues, ViewWidth, type ViewWidthType } from '../../lib/adaptivity';
import { resolveLayoutProps } from '../../lib/layouts';
import type { LayoutProps } from '../../lib/layouts/types';
import { warnOnce } from '../../lib/warnOnce';
import type { HasComponent, HasRender, HTMLAttributesWithRootRef } from '../../types';
import { AppRootContext } from '../AppRoot/AppRootContext';
import { RootComponent } from '../RootComponent/RootComponent';
import stylesGlobal from './Group.global.module.css';
import styles from './Group.module.css';
import stylesPanelHeaderGlobal from '../PanelHeader/PanelHeader.global.module.css';

function getViewWidthClassName(
  viewWidth: ViewWidthType | 'none',
  legacySizeX: SizeTypeValues | undefined,
) {
  // TODO (next major): remove this condition
  if (legacySizeX !== undefined) {
    return legacySizeX === 'regular'
      ? styles.viewWidthSmallTabletPlus
      : styles.viewWidthSmallTabletMinus;
  }
  if (viewWidth === 'none') {
    return classNames(styles.viewWidthNone, stylesGlobal.spacesInternalGroupViewWidthNone);
  }
  return viewWidth >= ViewWidth.SMALL_TABLET
    ? styles.viewWidthSmallTabletPlus
    : styles.viewWidthSmallTabletMinus;
}

const stylesMode = {
  none: classNames(styles.modeNone, stylesGlobal.spacesInternalGroupModeNone),
  plain: classNames(styles.modePlain, stylesGlobal.spacesInternalGroupModePlain),
  card: classNames(styles.modeCard, stylesGlobal.spacesInternalGroupModeCard),
};

const stylesPadding = {
  s: styles.paddingS,
  m: styles.paddingM,
};

type GroupMode = 'plain' | 'card' | 'none';

/**
 * Calculate layoutMode for Group.
 */
function useGroupMode(
  forcedLayoutMode: GroupContainerProps['layoutMode'],
  viewWidth: ViewWidthType | 'none',
  legacySizeX: SizeTypeValues | undefined,
  isInsideModal: boolean,
): GroupMode {
  const { layoutMode } = React.useContext(AppRootContext);

  if (forcedLayoutMode) {
    return forcedLayoutMode;
  }

  if (isInsideModal) {
    return 'plain';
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

export type GroupContainerProps = HTMLAttributesWithRootRef<HTMLElement> &
  HasComponent &
  HasRender<HTMLElement> &
  Pick<LayoutProps, 'blockSize'> & {
    /**
    `show` (only for `layoutMode="plain"`) - the separator is always shown
    `hide` - the separator is always hidden,
    `auto` - the separator is drawn automatically between adjacent groups.
   */
    separator?: 'show' | 'hide' | 'auto' | undefined;
    /**
     * Display mode. With `card` it looks like a card with
     * a border and outer margins. With `plain` — no margins and no border.
     * By default the mode depends on `viewWidth` (`card` for `SMALL_TABLET` and `plain` for `MOBILE`)
     * In modals the default is `plain`.
     */
    layoutMode?: 'plain' | 'card' | undefined;
    /**
     * @deprecated Use `layoutMode`.
     */
    mode?: 'plain' | 'card' | undefined;
    /**
     * Controls the paddings around the content in `card` mode.
     */
    padding?: 's' | 'm' | undefined;
    /**
     * Disables rounding at the start of the block.
     */
    noBlockStartRounding?: boolean | undefined;
    /**
     * Disables rounding at the end of the block.
     */
    noBlockEndRounding?: boolean | undefined;
  };

const warn = warnOnce('Group');

export const GroupContainer = ({
  children,
  separator = 'auto',
  layoutMode: layoutModeProp,
  mode: modeProp,
  padding = 'm',
  blockSize,
  tabIndex: tabIndexProp,
  noBlockStartRounding,
  noBlockEndRounding,
  ...restProps
}: GroupContainerProps) => {
  const isInsideModal = useModalContext().id !== null;
  const { sizeX: legacySizeX, viewWidth = 'none' } = useAdaptivity();

  const mode = useGroupMode(layoutModeProp ?? modeProp, viewWidth, legacySizeX, isInsideModal);
  const resolvedLayoutProps = resolveLayoutProps({ blockSize });

  const isTabPanel = restProps.role === 'tabpanel';

  if (
    process.env.NODE_ENV === 'development' &&
    isTabPanel &&
    (!restProps['aria-controls'] || !restProps['id'])
  ) {
    warn('With the "tabpanel" role, the "aria-controls" and "id" props must be set');
  }

  const tabIndex = isTabPanel && tabIndexProp === undefined ? 0 : tabIndexProp;

  let siblingSeparatorElement: React.ReactNode = null;
  switch (separator) {
    case 'auto':
      siblingSeparatorElement = <div className={styles.separatorSibling} />;
      break;
    case 'show':
      siblingSeparatorElement = (
        <div
          className={classNames(
            styles.separatorSibling,
            mode === 'plain' || mode === 'none' ? styles.separatorSiblingForced : undefined,
          )}
        />
      );
      break;
    case 'hide':
      break;
  }
  return (
    <>
      <RootComponent
        Component="section"
        {...restProps}
        tabIndex={tabIndex}
        baseStyle={resolvedLayoutProps.style}
        baseClassName={classNames(
          resolvedLayoutProps.className,
          stylesGlobal.spacesInternalGroup,
          stylesPanelHeaderGlobal.groupHost,
          noBlockStartRounding === undefined &&
            stylesPanelHeaderGlobal.groupNoBlockStartRoundingUndefined,
          styles.host,
          blockSize !== undefined && styles.hasBlockSize,
          getViewWidthClassName(viewWidth, legacySizeX),
          mode === 'plain' && isInsideModal && styles.modePlainInsideModal,
          stylesMode[mode],
          stylesPadding[padding],
          noBlockStartRounding === undefined && styles.noBlockStartRoundingUndefined,
          noBlockEndRounding === undefined && styles.noBlockEndRoundingUndefined,
          noBlockStartRounding !== true && styles.noBlockStartRoundingFalseOrUndefined,
          noBlockEndRounding !== true && styles.noBlockEndRoundingFalseOrUndefined,
        )}
      >
        {children}
      </RootComponent>
      {siblingSeparatorElement}
    </>
  );
};
