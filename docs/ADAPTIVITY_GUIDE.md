# Adaptive components guide

There are two approaches:

1. **CSS media queries**
2. **JS media queries**

The first one is preferred because it works with SSR.

## CSS media queries

Start with **CSS media queries**.

We use [custom media queries](https://preset-env.cssdb.org/features/#custom-media-queries).
The available queries are listed in the [CSSCustomMedias](../packages/ui/src/lib/adaptivity/types.ts) type.

A component must allow overriding adaptivity parameters through `AdaptivityProvider`.

**Example 1.**

```tsx
<AdaptivityProvider density="compact">
  <Component />
</AdaptivityProvider>
```

_Component.tsx_

```tsx
import { classNames } from '@spaces-ui/utils';
import { useAdaptivity } from '../../hooks/useAdaptivity';
import styles from './Component.module.css';

const densityClassNames = {
  none: styles.densityNone, // `density` is not set in `AdaptivityProvider`: use `@media`
  compact: styles.densityCompact,
};

const Component = () => {
  const { density = 'none' } = useAdaptivity();

  return (
    <div
      className={classNames(
        styles.host,
        // the component only reacts to `compact`
        density !== 'regular' && densityClassNames[density],
      )}
    />
  );
};
```

_Component.module.css_

```css
/* Same as a `densityRegular` modifier */
.host {
  color: red;
  padding: 20px;
}

.densityCompact {
  padding: 10px;
}

@media (--density-compact) {
  .densityNone {
    padding: 10px;
  }
}
```

We set `padding: 10px;` for `density-compact` and `padding: 20px;` for `density-regular`.
Inside `@media (--density-compact)` the component gets `padding: 10px;` only when `density` is not overridden.

**Example 2.**

```tsx
<AdaptivityProvider viewWidth={ViewWidth.TABLET}>
  <Component />
</AdaptivityProvider>
```

_Component.tsx_

```tsx
import { classNames } from '@spaces-ui/utils';
import { useAdaptivity } from '../../hooks/useAdaptivity';
import { viewWidthToClassName } from '../../lib/adaptivity';
import styles from './Component.module.css';

const viewWidthClassNames = {
  none: styles.viewWidthNone, // viewWidth is not set in AdaptivityProvider: use `@media`
  smallTabletMinus: styles.viewWidthSmallTabletMinus,
  smallTabletPlus: styles.viewWidthSmallTabletPlus,
};

const Component = () => {
  const { viewWidth } = useAdaptivity();

  return (
    <div
      className={classNames(styles.host, viewWidthToClassName(viewWidthClassNames, viewWidth))}
    />
  );
};
```

_Component.module.css_

```css
.host {
  color: red;
}

.viewWidthSmallTabletPlus {
  color: blue;
}

@media (--viewWidth-smallTabletPlus) {
  .viewWidthNone {
    color: blue;
  }
}

.viewWidthSmallTabletMinus {
  color: green;
}

@media (--viewWidth-smallTabletMinus) {
  .viewWidthNone {
    color: green;
  }
}
```

For historical reasons breakpoints are defined differently in JS
(see [AdaptivityProvider](../packages/ui/src/components/AdaptivityProvider/AdaptivityProvider.tsx))
and in CSS (see [customMedias.generated.css](../packages/ui/src/styles/customMedias.generated.css)).
In CSS they are ranges, in JS they are exact values. The
[viewWidthToClassName](../packages/ui/src/lib/adaptivity/functions.ts) function converts between them.

### The [useAdaptivityConditionalRender](../packages/ui/src/hooks/useAdaptivityConditionalRender/useAdaptivityConditionalRender.tsx) hook

Helps hide or show a block depending on `@media` or `AdaptivityProvider`.

### Pitfalls

Some components needed exceptions from the default behavior.

- `.modeNone`

  [GroupContainer](../packages/ui/src/components/Group/GroupContainer.tsx) adds the `.modeNone` class when
  `layoutMode` is not set and cannot be derived from context. In this case the width is handled by
  [Group styles](../packages/ui/src/components/Group/Group.module.css): from `--viewWidth-smallTabletPlus`
  the group looks like a card, on narrower screens it looks like `plain`.

## JS media queries

Use **JS media queries** only for components that are guaranteed to appear after the **first** render of the page.
If the markup depends on the screen size, SSR may cause a hydration error: the server has no access to the client
APIs that **JS media queries** rely on.

These are usually _popups_: **modals**, **tooltips**, **dropdowns** and so on.

### Why we do not recommend **CSS media queries** for popups

When the look of a component depends on the viewport size, CSS adaptivity requires several markups (for example,
for mobile and for desktop) with only one of them shown. For _popups_ this means duplicate `id` attributes.
Popups are opened either programmatically or by the user, so they are never rendered on the server. That is why
_popups_ use JS adaptivity through the
[`useAdaptivityWithJSMediaQueries()`](../packages/ui/src/hooks/useAdaptivityWithJSMediaQueries.ts) hook.

For example, [ModalPageInternal](../packages/ui/src/components/ModalPage/ModalPageInternal.tsx) uses
`useAdaptivityWithJSMediaQueries()`. If a modal opens on click, start in the closed state:

```tsx
const App = () => {
  const [open, setOpen] = React.useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open</Button>
      <ModalPage open={open} onClose={() => setOpen(false)}>
        Modal content
      </ModalPage>
    </>
  );
};
```
