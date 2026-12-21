## Development

The project uses [Yarn workspaces](https://yarnpkg.com/features/workspaces).

### Quick start

1. Clone the repository and open the created folder.
2. [Install](https://nodejs.org/en/download) the Node.js version from [.nvmrc](../.nvmrc). With [nvm](https://github.com/nvm-sh/nvm),
   run `nvm install && nvm use` in the repository root.
3. If Corepack is not installed yet, install it with `npm install -g corepack`, then enable it with `corepack enable`.
4. Install dependencies: `yarn install`.
5. To work on the documentation website run `yarn docs:website`. To work in Storybook, create `packages/ui/.env`
   if it does not exist yet (`touch packages/ui/.env`) and run `yarn docs:storybook`.

Storybook runs on `http://localhost:6006` by default.

## Component checklist

### General

- One PR is one feature or one bug fix (refactorings go to a separate PR).
- The component design is described in Figma.
- The component lives in its own folder in `src/components` and does not share it with other public components
  (one file, one component).
- Add an MDX page to `website/content/components` and add it to the navigation in
  `website/content/components/_meta.tsx`. To make the component available in examples, add it to
  `website/components/mdx/Playground/scope.ts`.
- Documentation and warnings in the component code (`warnOnce`) are written in English.

### Storybook

#### 1. Stories

- Every component has a `*.stories.tsx` file in its folder.
- Add more stories when needed to show different states of the component.

#### 2. "Components Overview" page

- Every new component is shown on the "Components Overview" page.
- A story named "Playground" is required so that navigation to the component page in Storybook works.
- Components are registered in `packages/ui/website/components-overview/config.tsx`:
  - by default the preview is taken from the component story (usually "Playground");
  - complex components may have a custom preview:
    - custom previews live in `packages/ui/website/components-overview/custom-components-preview`;
    - `config.tsx` must point to the custom preview instead of the default one.

### Code

- The project uses [CSS Modules](https://github.com/css-modules/css-modules) (see the examples below).

  > ⚠️ [Composition](https://github.com/css-modules/css-modules/blob/master/docs/composition.md)
  >
  > We do not use composition: it is not needed and could make a future move to another solution harder.

- CSS classes use camelCase: `elementNameModification`. See the [CSS guide](CSS_GUIDE.md).
- `className` and `style` are applied to the root element of the component.
- Props not used by the component code are spread onto the **main** element of the component.
  The root element is the main one by default:

  ```jsx
  import { classNames } from '@spaces-ui/utils';
  import styles from './Component.module.css';

  const Component = ({ className, ...restProps }) => (
    <div {...restProps} className={classNames(styles.host, className)} />
  );
  ```

  Sometimes, for example in an input field, the main element is the `input` rather than its wrapper:

  ```jsx
  import { classNames } from '@spaces-ui/utils';
  import styles from './Input.module.css';

  const Input = ({ mode, style, className, ...restProps }) => {
    return (
      <div
        className={classNames(className, styles.host, mode === 'default' && styles.modeDefault)}
        style={style}
      >
        <input {...restProps} />
      </div>
    );
  };
  ```

- The component renders correctly without any props. Instead of `defaultProps`, which are
  [deprecated for function components](https://github.com/facebook/react/pull/16210), default values are set
  during destructuring:

  ```jsx
  import { classNames } from '@spaces-ui/utils';
  import styles from './Component.module.css';

  const Component = ({ mode = 'default', className, ...restProps }) => (
    <div
      className={classNames(className, styles.host, mode === 'default' && styles.modeDefault)}
      {...restProps}
    />
  );
  ```

- Colors, radii, sizes, spacing and shadows come from CSS variables of
  [`@spaces-ui/tokens`](https://github.com/spaces-ui/tokens).
- Typography uses the [Typography](https://spaces-ui.github.io/ui/components/typography) components where possible.
- The component and its props are exported from `packages/ui/src/index.ts`.
- Props for testing (`data-testid`) follow this convention:
  - JSDoc template: "Passes the `data-testid` attribute to <element>"
  - Example:
    ```tsx
    type AlertProps = {
      /**
       * Passes the `data-testid` attribute to the close button
       */
      dismissButtonTestId?: string | undefined;
    };
    ```
- The component is covered by unit and screenshot tests. See the [testing guide](TESTING.md).
- The component looks right on every platform, size and color scheme. The documentation, including Storybook,
  has switches for all of these parameters.
- The code works in the [supported browsers](../.browserslistrc).
- Follow the [adaptivity guide](ADAPTIVITY_GUIDE.md) for adaptive components.
- Accessibility (`a11y`):
  - the component meets accessibility requirements;
  - unit tests cover accessibility cases;
  - the component documentation has an accessibility section when needed;
  - animations that may cause discomfort to people with vestibular disorders respect
    `@media (prefers-reduced-motion: reduce)`. Usually these are appear/disappear animations: movement such as
    `transform: translate()` and resizing such as `transform: scale()` should be replaced with an opacity
    animation, as done in `Alert`. Exceptions are animations driven by the user, such as swipe-back in `View`,
    and very subtle ones, such as in `Switch` or in `<Cell mode="removable" />` on **iOS**.
