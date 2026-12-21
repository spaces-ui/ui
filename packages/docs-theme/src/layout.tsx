import type * as React from 'react';
import type { PageMapItem } from 'nextra';
import { SkipLink } from './components/SkipLink/SkipLink';
import { ColorSchemeProvider, ConfigProvider, MenuProvider, ThemeConfigProvider } from './contexts';
import type { DocsThemeConfig } from './types';
import { ContentWrapper, SpacesUIWrapper } from './wrappers';

interface LayoutProps extends Partial<DocsThemeConfig> {
  children: React.ReactNode;
  pageMap: PageMapItem[];
}

export function Layout({
  children,
  pageMap,
  colorScheme,
  navbar,
  footer,
  ...themeProps
}: LayoutProps) {
  return (
    <ThemeConfigProvider value={themeProps}>
      <ConfigProvider value={pageMap}>
        <MenuProvider>
          <ColorSchemeProvider {...colorScheme}>
            <SpacesUIWrapper>
              <SkipLink />
              {/* TODO [docs]: add the <Banner /> component */}
              {navbar}
              <ContentWrapper>{children}</ContentWrapper>
              {footer}
            </SpacesUIWrapper>
          </ColorSchemeProvider>
        </MenuProvider>
      </ConfigProvider>
    </ThemeConfigProvider>
  );
}
