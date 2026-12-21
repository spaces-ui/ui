# @spaces-ui/date-fns-tz

[@date-fns/tz](https://github.com/date-fns/tz) compiled to ES2017 to match the Spaces UI `browserslist`.
The original package targets much newer browsers.

## Migrating from @date-fns/tz

### Option 1. Import directly

```diff
- import {} from '@date-fns/tz';
+ import {} from '@spaces-ui/date-fns-tz';
```

### Option 2. Add an alias in your bundler

Webpack example (see [resolve.alias](https://webpack.js.org/configuration/resolve/#resolvealias)):

```js
module.exports = {
  //...
  resolve: {
    alias: {
      '@date-fns/tz': '@spaces-ui/date-fns-tz',
    },
  },
};
```
