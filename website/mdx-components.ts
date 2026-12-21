import { getMdxComponents as getDefaultMdxComponents } from '@spaces-ui/docs-theme';
import { InstallTemplates, Overview, Playground, PropsTable } from '@/components/mdx';

const docsComponents = getDefaultMdxComponents();

export const useMDXComponents: typeof getDefaultMdxComponents = (components) => ({
  ...docsComponents,
  ...components,
  InstallTemplates,
  Playground,
  Overview,
  PropsTable,
});
