import path from 'node:path';

const config = {
  languageOptions: {
    syntax: {
      properties: {
        // The PostCSS fallback for margin-trim handles each axis separately.
        'margin-trim':
          'none | block | inline | [ block-start || block-end ] | [ inline-start || inline-end ]',
      },
    },
  },
  extends: [
    'stylelint-config-standard',
    '@project-tools/stylelint-config',
    'stylelint-config-recess-order',
  ],
  plugins: [
    '@project-tools/stylelint-plugin-spaces-ui',
    'stylelint-media-use-custom-media',
    'stylelint-value-no-unknown-custom-properties',
    'stylelint-use-logical',
  ],
  rules: {
    'property-no-deprecated': [true, { ignoreProperties: ['/^-.*-box-orient$/'] }],
    'keyframes-name-pattern': '^animation[A-Z][a-zA-Z0-9]*$',
    'block-no-empty': null,
    'declaration-block-no-redundant-longhand-properties': null,
    'comment-empty-line-before': null,
    'comment-whitespace-inside': null,
    'declaration-property-value-keyword-no-deprecated': [
      true,
      {
        /**
         * Currently complains about `word-break: break-word;`.
         *
         * Could be changed to `overflow-wrap: break-word;`, but it needs checking that it works the same.
         *
         * Ignored for now.
         */
        ignoreKeywords: 'break-word',
      },
    ],
    'no-descending-specificity': null,
    'no-duplicate-selectors': null,
    'value-keyword-case': null,
    'selector-class-pattern': null,
    'custom-property-pattern': null,
    'value-no-vendor-prefix': null,
    'property-no-vendor-prefix': null,
    'media-feature-range-notation': null, // need 104 chrome
    'alpha-value-notation': 'number',
    /**
     * https://caniuse.com/mdn-css_types_color_hsl_space_separated_parameters
     */
    'color-function-notation': 'legacy',
    /**
     * // In Selectors Level 3, only a single simple selector was allowed as the argument to :not(), whereas Selectors Level 4 allows a selector list.
     */
    'selector-not-notation': 'simple',
    'selector-pseudo-class-no-unknown': [
      true,
      {
        ignorePseudoClasses: ['global'],
      },
    ],
    'function-no-unknown': [
      true,
      {
        ignoreFunctions: ['constant'],
      },
    ],
    'length-zero-no-unit': [
      true,
      {
        ignore: ['custom-properties'],
      },
    ],
    'csstools/value-no-unknown-custom-properties': [
      true,
      {
        importFrom: [
          path.join(import.meta.dirname, 'packages/ui/src/styles/constants.css'),
          path.join(import.meta.dirname, 'packages/ui/src/styles/dynamicTokens.css'),
          path.join(import.meta.dirname, 'packages/ui/src/styles/missedThemeTokens.css'),
          path.join(
            import.meta.dirname,
            'node_modules/@spaces-ui/tokens/themes/spacesBase/cssVars/declarations/index.css',
          ),
          path.join(import.meta.dirname, 'packages/docs-theme/styles/constants.css'),
          path.join(import.meta.dirname, 'packages/docs-theme/styles/colors.css'),
        ],
      },
    ],
    'csstools/media-use-custom-media': [
      'known',
      {
        importFrom: path.join(
          import.meta.dirname,
          'packages/ui/src/styles/customMedias.generated.css',
        ),
      },
    ],
    'selector-pseudo-class-disallowed-list': ['global'],
    'spaces-internal/bad-multiplication': true,
    'import-notation': null,
    'plugin/selector-bem-pattern': null,
    'plugin/logical-shorthands': 'always',
    'property-disallowed-list': null,
    'csstools/use-logical': 'always',
  },
  overrides: [
    {
      files: [
        `${path.join(import.meta.dirname, 'website')}/**/*.css`,
        `${path.join(import.meta.dirname, 'packages/docs-theme')}/**/*.css`,
      ],
      rules: {
        'csstools/media-use-custom-media': [
          'known',
          {
            importFrom: path.join(
              import.meta.dirname,
              'packages/ui/src/styles/customMedias.generated.css',
            ),
          },
        ],
      },
    },
  ],
};

export default config;
