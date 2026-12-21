import type { FrontMatter } from 'nextra';
import { SPACES_UI_CONFIG } from './constants';
import type { OverviewHeaderLinksProps } from './types';

export function createSourceUrl(
  componentName: string,
  componentType: OverviewHeaderLinksProps['type'],
  forcedPath: OverviewHeaderLinksProps['forcedPath'],
) {
  const componentPath = forcedPath
    ? forcedPath
    : componentType === 'component'
      ? `components/${componentName}/${componentName}.tsx`
      : `hooks/${componentName}.ts`;

  return `${SPACES_UI_CONFIG.REPOSITORY}/blob/v${SPACES_UI_CONFIG.VERSION}/${SPACES_UI_CONFIG.SPACES_UI_SRC_URL}/${componentPath}`;
}

export function createStorybookUrl(componentName: string, group: string) {
  const storybookPath = `/story/${group}-${componentName.toLowerCase()}`;
  return `${SPACES_UI_CONFIG.HOMEPAGE}/${SPACES_UI_CONFIG.VERSION}/playground?path=${encodeURIComponent(storybookPath)}`;
}

export function createStorybookHomeUrl() {
  return `${SPACES_UI_CONFIG.HOMEPAGE}/${SPACES_UI_CONFIG.VERSION}/playground`;
}

export function createPageUrl(fsRoute: string) {
  return `${SPACES_UI_CONFIG.HOMEPAGE}${fsRoute}`;
}

export function createMdxUrl(fsRoute: string) {
  const normalized = fsRoute.replace(/\/$/, '');
  const basePath = process.env.NEXT_PUBLIC_SPACES_UI_DOCS_BASE_PATH || '';
  return `${basePath}${normalized}.mdx`;
}

export function getComponentName(metadata?: FrontMatter) {
  return metadata?.title.split(' ')[0];
}
