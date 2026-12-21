'use client';

import * as React from 'react';
import { classNames } from '@spaces-ui/utils';
import { useSyncHTMLWithBaseSpacesUIClasses } from '../../hooks/useSyncHTMLWithBaseSpacesUIClasses';
import { useSyncHTMLWithTokens } from '../../hooks/useSyncHTMLWithTokens';
import { AppRootContext } from './AppRootContext';
import { AppRootStyleContainer } from './AppRootStyleContainer/AppRootStyleContainer';
import { ElementScrollController, GlobalScrollController } from './ScrollContext';
import { useSafeAreaInsetsMemo } from './helpers';
import type {
  AppRootLayout,
  AppRootMode,
  AppRootScroll,
  AppRootUserSelectMode,
  SafeAreaInsets,
} from './types';
import styles from './AppRoot.module.css';

const layoutClassNames = {
  card: styles.layoutCard,
  plain: styles.layoutPlain,
};

export interface AppRootProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Embedding mode.
   */
  mode?: AppRootMode | undefined;
  /**
   * - `global` (default) — the Spaces UI app scrolls together with the page.
   * - `contain` — the Spaces UI app lives in its own area and scrolls independently inside `AppRoot` (for example, in a modal).
   *
   * Useful with `mode="embedded"`.
   */
  scroll?: AppRootScroll | undefined;
  /**
   * See [mdn web docs | env#values](https://developer.mozilla.org/en-US/docs/Web/CSS/env#values).
   */
  safeAreaInsets?: SafeAreaInsets | undefined;
  /**
   * Custom portal root element.
   */
  portalRoot?: HTMLElement | React.RefObject<HTMLElement | null> | null | undefined;
  /**
   * Disables rendering popup components in a separate container.
   */
  disablePortal?: boolean | undefined;
  /**
   * By default, mode="embedded" moves the coordinate system of `position: fixed` elements to
   * its container with `transform: translate3d(0, 0, 0)`.
   *
   * This parameter turns that off.
   */
  disableParentTransformForPositionFixedElements?: boolean | undefined;
  /**
   * Globally sets the layout style for the
   * [Panel](https://spaces-ui.github.io/ui/components/panel) and [Group](https://spaces-ui.github.io/ui/components/group) components.
   */
  layoutMode?: AppRootLayout | undefined;
  /**
   * @deprecated Use `layoutMode`.
   */
  layout?: AppRootLayout | undefined;
  /**
   * Sets the text selection mode for the whole app.
   * By default, if no mode is set, text selection is disabled in apps
   * running in a webview (based on `isWebView` from [ConfigProvider](https://spaces-ui.github.io/ui/components/config-provider)).
   *
   * - `enabled-with-pointer` – allows text selection when the input device is a `pointer` (for example, a `mouse`), otherwise disables it;
   * - `disabled` – disables text selection;
   * - `enabled` – allows text selection.
   *
   * @since 6.2.0
   */
  userSelectMode?: AppRootUserSelectMode | undefined;
  /**
   * By default, in `mode="full"` Spaces UI sets at runtime:
   * - the .spaces class on the html element
   * - the .spaces__root class on the container element Spaces UI is mounted into
   * This option turns that off.
   *
   * For SSR to work correctly, set these classes yourself
   * and turn this behavior off.
   */
  disableSettingSpacesUIClassesInRuntime?: boolean | undefined;
}

/**
 * @see https://spaces-ui.github.io/ui/components/app-root
 */
export const AppRoot = ({
  children,
  mode = 'full',
  scroll = 'global',
  portalRoot,
  disablePortal = false,
  disableParentTransformForPositionFixedElements,
  safeAreaInsets: safeAreaInsetsProp,
  layoutMode,
  layout,
  userSelectMode,
  disableSettingSpacesUIClassesInRuntime,
  className,
  ...props
}: AppRootProps): React.ReactNode => {
  const appRootRef = React.useRef<HTMLDivElement | null>(null);
  const resolvedLayoutMode = layoutMode ?? layout;

  const safeAreaInsets = useSafeAreaInsetsMemo(safeAreaInsetsProp);

  const contextValue = React.useMemo(
    () => ({
      appRoot: appRootRef,
      portalRoot,
      safeAreaInsets,
      embedded: mode === 'embedded',
      mode,
      disablePortal,
      layoutMode: resolvedLayoutMode,
      userSelectMode,
    }),
    [portalRoot, disablePortal, resolvedLayoutMode, mode, safeAreaInsets, userSelectMode],
  );

  /*
   * Put the tokens class on html in full mode.
   * This makes the html element and scrollbar colors match the current color scheme:
   * - the html background is visible when the user overscrolls: the bounce animation reveals it. Without tokens a white background shows through in the dark theme.
   * - the system scrollbar color depends on the color-scheme property, which is set by tokens and must be set on the html element.
   * With SSR, users can set this class on the html element themselves; it just has to match the platform and appearance props.
   */
  useSyncHTMLWithTokens({ appRootRef, enable: mode === 'full' });
  /*
   * By default, Spaces UI sets .spaces on html and .spaces__root on the container in full mode.
   * In embedded mode, it sets only .spaces__root and .spaces__root--embedded on the container.
   * In partial mode, no classes are set.
   */
  useSyncHTMLWithBaseSpacesUIClasses({
    appRootRef,
    mode,
    layoutMode: resolvedLayoutMode,
    enable: mode !== 'partial' && !disableSettingSpacesUIClassesInRuntime,
  });

  const ScrollController = React.useMemo(
    () => (scroll === 'contain' ? ElementScrollController : GlobalScrollController),
    [scroll],
  );

  return mode === 'partial' ? (
    <AppRootContext.Provider value={contextValue}>
      <ScrollController elRef={appRootRef}>{children}</ScrollController>
    </AppRootContext.Provider>
  ) : (
    <AppRootContext.Provider value={contextValue}>
      <AppRootStyleContainer
        getRootRef={appRootRef}
        className={classNames(
          className,
          styles.host,
          resolvedLayoutMode && layoutClassNames[resolvedLayoutMode],
          mode === 'embedded' && !disableParentTransformForPositionFixedElements
            ? styles.transformForPositionFixedElements
            : undefined,
        )}
        {...props}
      >
        <ScrollController elRef={appRootRef}>{children}</ScrollController>
      </AppRootStyleContainer>
    </AppRootContext.Provider>
  );
};
