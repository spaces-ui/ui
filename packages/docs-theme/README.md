# Spaces UI Docs Theme

A [Nextra](https://nextra.site) theme with nearly everything needed to build documentation in the Spaces UI
ecosystem: navigation, search, table of contents, sidebar and MDX components.

## Creating new documentation

### Installation

```sh
# npm
npm i react react-dom next nextra @spaces-ui/docs-theme
# yarn
yarn add react react-dom next nextra @spaces-ui/docs-theme
# pnpm
pnpm add react react-dom next nextra @spaces-ui/docs-theme
```

Add these scripts to `package.json`:

```json filename="package.json"
"scripts": {
  "dev": "next",
  "build": "next build",
  "start": "next start"
},
```

See the [Next.js documentation](https://nextjs.org/docs/getting-started/installation#manual-installation) for details.

### Next.js configuration

Create `next.config.mjs` to process Markdown through `nextra` with this theme and transpile the required packages:

```js filename="next.config.mjs"
import nextra from 'nextra';

const withNextra = nextra({
  theme: '@spaces-ui/docs-theme',
  themeConfig: './theme.config.tsx',
  defaultShowCopyCode: true,
  // ... your Nextra config
});

export default withNextra({
  // ... your Next.js config
  transpilePackages: ['@spaces-ui/ui', '@spaces-ui/docs-theme'],
  modularizeImports: {
    '@spaces-ui/ui': {
      transform: '@spaces-ui/ui/dist/cssm',
      skipDefaultConversion: true,
    },
  },
  output: 'export',
  images: {
    unoptimized: true,
  },
});
```

### Theme configuration

Create `theme.config.tsx` to adjust the theme:

```tsx filename="theme.config.tsx"
import { DocsThemeConfig } from '@spaces-ui/docs-theme';

const config: DocsThemeConfig = {
  project: {
    link: 'https://github.com/spaces-ui/ui',
  },
};

export default config;
```

Use the `DocsThemeConfig` type to add or change components.

### Styles

Finally, import the styles in `pages/_app.tsx`:

```tsx filename="pages/_app.tsx"
import '@spaces-ui/docs-theme/styles.css';

export default function MyApp({ Component, pageProps }) {
  return <Component {...pageProps} />;
}
```

## File structure

Put documentation pages into the `pages` folder as `*.mdx`/`*.md`. Configure pages with `meta.[js|ts]` files.

See the [Nextra documentation](https://nextra.site/docs/guide/organize-files) for details.
