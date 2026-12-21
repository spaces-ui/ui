import * as path from 'node:path';
import { fileURLToPath } from 'node:url';
import analyzer from '@next/bundle-analyzer';
import { compileHintsPlugin } from '@project-tools/webpack-plugin-compile-hints';
import { transformerNotationDiff } from '@shikijs/transformers';
import browserslistGrammar from 'browserslist-vscode/syntaxes/browserslist.tmLanguage.json' with {
  type: 'json',
};
import nextra from 'nextra';
import { bundledLanguages, createHighlighter } from 'shiki';
import { transformer as codeImportTransformer } from './remark-plugins/remarkCodeImport.mts';
import { transformer as headingTransformer } from './remark-plugins/remarkHeading.mjs';
import { transformer as playgroundTransformer } from './remark-plugins/remarkPlayground.mjs';
import { transformer as slugifyTransformer } from './remark-plugins/remarkSlugify.mjs';
import { codeLanguageClass } from './remark-plugins/shikiCodeLanguageClass.mjs';
import { generatePreviews } from './scripts/generate-previews.ts';

await generatePreviews();

const basePath =
  process.env.NODE_ENV === 'production'
    ? process.env.NEXT_PUBLIC_SPACES_UI_DOCS_BASE_PATH
    : undefined;
const distDir = process.env.NEXT_PUBLIC_SPACES_UI_DOCS_DIST_DIR || 'out';

const compileHintTargets = [
  { name: 'webpack', chunkName: 'webpack' },
  { name: 'spaces', modulePath: /\/packages\/ui\/src\/components\/Tappable\/Tappable\.tsx$/ },
  { name: 'next', modulePath: /\/next\/dist\/(?:esm\/)?client\/components\/layout-router\.js$/ },
  {
    name: 'theme',
    modulePath: /\/packages\/spaces-docs-theme\/src\/components\/Search\/Search\.tsx$/,
  },
  {
    name: 'react-dom',
    modulePath: /\/react-dom(?:-experimental)?\/cjs\/react-dom-client\.production\.js$/,
    // Next can emit another copy of React DOM outside the App Router entrypoint.
    entrypoint: 'main-app',
  },
];

const withBundleAnalyzer = analyzer({
  enabled: process.env.ANALYZE === 'true',
});

const withNextra = nextra({
  defaultShowCopyCode: true,
  staticImage: false,
  mdxOptions: {
    remarkPlugins: [
      [codeImportTransformer, { rootDir: path.resolve(import.meta.dirname, '..') }],
      playgroundTransformer,
      headingTransformer,
      slugifyTransformer,
    ],
    rehypePrettyCodeOptions: {
      transformers: [
        transformerNotationDiff(),
        codeLanguageClass,
        {
          name: 'code-wrap',
          pre(node) {
            if (this.options.meta?.__raw?.split(/\s+/).includes('wrap')) {
              node.properties['data-wrap'] = '';
            }
          },
        },
      ],
      getHighlighter(opts) {
        const langs = Object.keys(bundledLanguages).filter((l) => l !== 'mermaid');

        langs.push(browserslistGrammar);

        return createHighlighter({
          ...opts,
          langs,
        });
      },
    },
  },
  // ... your Nextra config
});

export default withBundleAnalyzer(
  withNextra({
    trailingSlash: true,
    // ... your Next.js config
    transpilePackages: ['@spaces-ui/docs-theme', '@spaces-ui/ui'],
    experimental: {
      optimizePackageImports: ['@spaces-ui/icons', '@spaces-ui/ui'],
    },
    basePath,
    output: 'export',
    images: {
      unoptimized: true,
    },
    distDir,
    webpack: (config, { isServer, dev }) => {
      if (dev) {
        config.plugins.push({
          apply(compiler) {
            compiler.hooks.beforeCompile.tapPromise('GeneratePlaygroundPreviews', generatePreviews);
          },
        });
      }
      config.resolve.alias = {
        ...config.resolve.alias,
        '@spaces-ui/ui$': fileURLToPath(import.meta.resolve('@spaces-ui/ui/dist/cssm')),
      };

      if (!isServer) {
        if (!dev) {
          config.plugins.push(compileHintsPlugin(compileHintTargets));
          // For delta compression the gateway matches chunk versions by the ID before the content hash.
          if (!basePath) {
            const css = config.plugins.find(
              (plugin) => plugin?.options?.filename === 'static/css/[contenthash].css',
            );
            if (css) {
              css.options.filename = 'static/css/[id]-[contenthash].css';
              css.options.chunkFilename = css.options.filename;
            }
          }
        }
        config.resolve = {
          ...config.resolve,
          fallback: {
            ...config.resolve.fallback,
            fs: false,
            module: false,
          },
        };
      }

      config.module.rules.forEach((element) => {
        if (element.resourceQuery) {
          return;
        }

        element.resourceQuery = { not: [/raw/] };
      });

      config.module.rules.push({
        resourceQuery: /raw/,
        type: 'asset/source',
      });

      if (!isServer) {
        config.module.rules.push({
          test: /\.[jt]sx?$/,
          include: [import.meta.dirname, path.resolve(import.meta.dirname, '../packages/ui')],
          exclude: /node_modules/,
          resourceQuery: { not: [/raw/] },
          enforce: 'pre',
          loader: 'swc-loader',
          options: {
            // Next's SWC loader expects the preceding loader's source map to be an object.
            parseMap: dev,
            swcrc: false,
            jsc: {
              target: 'esnext',
              parser: {
                syntax: 'typescript',
                tsx: true,
              },
              transform: {
                react: {
                  runtime: 'preserve',
                },
                reactCompiler: true,
              },
            },
          },
        });
      }

      return config;
    },
  }),
);
