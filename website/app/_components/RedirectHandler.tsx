'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export function RedirectHandler() {
  const router = useRouter();

  useEffect(
    /**
     * Приклади:
     *
     * 1 випадок
     * https://spaces-ui.github.io/ui/#/SplitLayout → https://spaces-ui.github.io/ui/components/split-layout
     * https://spaces-ui.github.io/ui/#/SplitCol → https://spaces-ui.github.io/ui/components/split-layout/#split-col-api
     * https://spaces-ui.github.io/ui/7.5.0/#/SplitLayout → https://spaces-ui.github.io/ui/7.5.0/components/split-layout
     * https://spaces-ui.github.io/ui/7.5.0/#/SplitCol → https://spaces-ui.github.io/ui/7.5.0/components/split-layout/#split-col-api
     *
     * 2 випадок
     * https://spaces-ui.github.io/ui → https://spaces-ui.github.io/ui/overview/get-started
     * https://spaces-ui.github.io/ui/7.5.0 → https://spaces-ui.github.io/ui/7.5.0/overview/about
     * https://spaces-ui.github.io/ui/7.10.0 → https://spaces-ui.github.io/ui/7.10.0/overview/about
     */
    function tryToRedirect() {
      const redirectFns = [getRedirectUrlForLegacyRoutes, getRedirectUrlForIndexPage];
      const location = window.location;
      for (const getRedirectUrl of redirectFns) {
        const redirectUrl = getRedirectUrl(location);
        if (redirectUrl !== null) {
          router.replace(withVersion(location, redirectUrl));
          break;
        }
      }
    },
    [router],
  );

  return null;
}

/**
 * ✅ https://<url>/<version>
 * ❌ https://<url>/<version>/
 */
function withVersion(location: Location, url: string) {
  const [, version] = location.pathname.match(/^\/(\d+\.\d+\.\d+)$/) ?? [null, null];
  return version !== null ? `${version}/${url}` : url;
}

/**
 * ✅ https://<url>
 * ✅ https://<url>/
 * ✅ https://<url>/<version>
 * ✅ https://<url>/<version>/
 * ❌ https://<url>/<page>
 * ❌ https://<url>/<version>/<page>
 */
function getRedirectUrlForIndexPage(location: Location) {
  if (location.pathname === '/' || /^\/(\d+\.\d+\.\d+)\/?$/.test(location.pathname)) {
    return 'overview/get-started';
  }
  return null;
}

function getRedirectUrlForLegacyRoutes(location: Location) {
  const COMPONENTS_DOCS_PARENT_PAGE_MAP: Record<string, string> = {
    Header: 'Group',
    SplitCol: 'SplitLayout',
    WriteBarIcon: 'WriteBar',
    List: 'Cell',
    Tabbar: 'Epic',
    TabbarItem: 'Epic',
    PanelSpinner: 'Panel',
    PanelHeaderButton: 'PanelHeader',
    PanelHeaderContent: 'PanelHeader',
    SubnavigationButton: 'SubnavigationBar',
    TabsItem: 'Tabs',
    ActionSheetItem: 'ActionSheet',
    HorizontalCellShowMore: 'HorizontalCell',
    OnboardingTooltipContainer: 'OnboardingTooltip',
    DisplayTitle: 'Typography',
    Title: 'Typography',
    Headline: 'Typography',
    Text: 'Typography',
    Paragraph: 'Typography',
    Subhead: 'Typography',
    Footnote: 'Typography',
    Caption: 'Typography',
  };

  const isCamelOrPascalCase = (str: string): boolean =>
    /^[A-Za-z][A-Za-z0-9]*$/.test(str) && /[A-Z]/.test(str.slice(1));

  const getComponentUrl = (componentName: string, foundParentPage?: string): string => {
    const toKebabCase = (componentName: string) =>
      componentName.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
    const url = foundParentPage
      ? `${toKebabCase(foundParentPage)}#${toKebabCase(componentName)}`
      : toKebabCase(componentName);

    return `components/${url}`;
  };

  const hash = location.hash;
  const componentNameByHash = hash.slice(2);

  if (hash.startsWith('#/') && isCamelOrPascalCase(componentNameByHash)) {
    const foundParentPage = COMPONENTS_DOCS_PARENT_PAGE_MAP[componentNameByHash];
    const documentationUrl = getComponentUrl(componentNameByHash, foundParentPage);
    return documentationUrl;
  }

  return null;
}
