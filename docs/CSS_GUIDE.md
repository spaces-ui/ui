# CSS guide

## Conventions

### Use camelCase for class names

A linter checks that local classes in every `.module.css` file are camelCase. These are the classes imported
in JS and shown in the browser inspector when you look at an element, so the format also makes code easier to
write and debug.

### Modifiers

Element modifiers are prefixed with the element name. For example:

```css
.container {
}
.containerPrimary {
}
.containerSecondary {
}

.text {
}
.textWithShadow {
}
```

### Working with modifiers

A modifier may have several values. To make setting them easier, create lookup collections.

```jsx
import { classNames } from '@spaces-ui/utils';
import { usePlatform } from '../../hooks/usePlatform';
import { useCSSKeyframesAnimationController } from '../../lib/animation';
import styles from './Component.module.css';

const animationStateClassNames = {
  enter: styles.hostEnter,
  entering: styles.hostEnter,
  entered: styles.hostEntered,
  exit: styles.hostExit,
  exiting: styles.hostExit,
  exited: styles.hostExited,
};

const platformClassNames = {
  android: styles.hostAndroid,
  web: styles.hostWeb,
};

const Component = ({ className, children }) => {
  const [animationState, animationHandlers] = useCSSKeyframesAnimationController('enter');
  const platform = usePlatform();
  return (
    <div
      className={classNames(
        className,
        styles.host,
        animationStateClassNames[animationState],
        platform !== 'ios' && platformClassNames[platform],
      )}
      {...animationHandlers}
    >
      {children}
    </div>
  );
};
```

If a modifier is a CSS property value, prefer passing it through a CSS custom property.

```jsx
import { classNames } from '@spaces-ui/utils';
import styles from './Component.module.css';

const Component = ({ className, objectFit, children }) => {
  return (
    <div
      className={classNames(className, styles.host)}
      style={objectFit ? { '--spaces_internal_Component_object-fit': objectFit } : undefined}
    >
      {children}
    </div>
  );
};
```

```css
.host {
  --spaces_internal_Component_object-fit: initial;

  object-fit: var(--spaces_internal_Component_object-fit);
}
```

## Global classes

A class starting with `spaces` may be global, for example `spacesIcon` on icons from `@spaces-ui/icons`.
In CSS Modules such an external class has to be wrapped in
[`:global(.xxx)`](https://github.com/css-modules/css-modules#exceptions) so that CSS Modules does not rename it.

For relations between Spaces UI components, use local classes from `*.global.module.css`. CSS Modules generates
local names for them, and the component adds them to the right elements:

```tsx
// Tabs.tsx
import stylesGlobal from './Tabs.global.module.css';

<RootComponent className={stylesGlobal.spacesInternalTabs} />
```

```css
/* Tabs.global.module.css */
.spacesInternalTabs .horizontalScrollHost {
  min-inline-size: 100%;
}
```

This keeps cross-component styles scoped by CSS Modules and independent of global classes.

Styles for an icon inside `<Cell />` go into the CSS file of `<Cell />` itself, because icons live in a separate
package with their own CSS selectors:

```css
/* Cell.module.css */
.host :global(.spacesIcon) {
  margin-inline-end: 10px;
}
```

## Pitfalls

### Block and mixin conflict

```css
/* Text.module.css */
.host {
  margin: 0;
}
```

```css
/* Button.module.css */
.text {
  margin: 4px 0;
}
```

Both selectors have the same specificity, so the last one wins. Relying on order is fragile because it may change
when styles are bundled.

#### Solution

Avoid rules on the block that a mixin may also set:

- `display`
- `margin`
- `position`
- `inset`/`top`/`right`/`bottom`/`left`
- `transform`

### Resetting styles

Say a component has inner padding by default:

```css
/* Placeholder.module.css */
.host {
  padding: 16px;
}
```

But a user wants to turn it off.

#### Solution

Give the component a `noPadding` prop that, when `true`, sets no `padding` on the block.

### Normalizing styles

Say we build a button. By design it may be a link, so `Button` can render any HTML element, including `a`.
Some styles require the button not to be inline, so we write:

```css
/* Button.module.css */
.host {
  /* ... */
  display: inline-block;
}
```

Now anyone who wants to hide the button with a mixin runs into the block and mixin conflict.

#### Solution

The only recommendation is to hide the wrapper of the button or to pass `style={{ display: 'none' }}`
to the button itself.

### Reaching into elements of another block

```css
/* Banner.module.css */
.host .spacesButton__in {
  padding-top: 4px;
}
```

This depends on the implementation of another component, which may change.

#### Solution

Do not reach into elements of another block.

Express cross-component relations with local classes in `*.global.module.css`; do not add new global
`spacesInternal*` classes or `:global(.spacesInternal*)` selectors.
