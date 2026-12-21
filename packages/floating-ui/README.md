# @spaces-ui/floating-ui

[Floating UI](https://floating-ui.com/) compiled to ES5 to match the Spaces UI `browserslist`.
Floating UI itself targets much newer browsers ([its browser support](https://floating-ui.com/docs/misc)).

## Migrating from Floating UI

### Option 1. Import directly

```diff
- import {} from '@floating-ui/core';
+ import {} from '@spaces-ui/floating-ui/core';
```

```diff
- import {} from '@floating-ui/dom';
+ import {} from '@spaces-ui/floating-ui/dom';
```

```diff
- import {} from '@floating-ui/utils';
+ import {} from '@spaces-ui/floating-ui/utils';
```

```diff
- import {} from '@floating-ui/utils/dom';
+ import {} from '@spaces-ui/floating-ui/utils/dom';
```

```diff
- import {} from '@floating-ui/react-dom';
+ import {} from '@spaces-ui/floating-ui/react-dom';
```

### Option 2. Add an alias in your bundler

Webpack example (see [resolve.alias](https://webpack.js.org/configuration/resolve/#resolvealias)):

```js
module.exports = {
  //...
  resolve: {
    alias: {
      '@floating-ui': '@spaces-ui/floating-ui',
    },
  },
};
```
