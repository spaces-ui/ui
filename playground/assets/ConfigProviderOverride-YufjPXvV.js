import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-DclU3Yl9.js";import{n,o as r}from"./ConfigProviderSubContexts-DYDwEYKs.js";import{i,n as a,r as o,t as s}from"./ConfigProviderContext-DKMZ1k2J.js";function c({children:e,...t}){let r=o(),a=i({...r,...t});return(0,l.jsx)(s.Provider,{value:a,children:(0,l.jsx)(n,{value:a,children:e})})}var l;function u(){return(u=e((()=>{a(),r(),l=t();try{c.displayName=`ConfigProviderOverride`,c.__docgenInfo={description:`The component overrides one of the context values.`,displayName:`ConfigProviderOverride`,filePath:`packages/ui/src/components/ConfigProvider/ConfigProviderOverride.tsx`,methods:[],props:{children:{defaultValue:null,declarations:[{fileName:`ui/src/components/ConfigProvider/ConfigProviderOverride.tsx`,name:`ConfigProviderOverrideProps`}],description:`Content.`,name:`children`,parent:{fileName:`ui/src/components/ConfigProvider/ConfigProviderOverride.tsx`,name:`ConfigProviderOverrideProps`},required:!0,tags:{},type:{name:`ReactNode`}},isWebView:{defaultValue:null,declarations:[{fileName:`ui/src/components/ConfigProvider/ConfigProviderContext.tsx`,name:`ConfigProviderContextInterface`}],description:`Tells the app wrapped in \`ConfigProvider\` where it is running: inside a webview or in a mobile browser.

When:
- \`isWebView={true}\`
- platform="ios".

Swipe navigation is enabled for the \`View\` component.`,name:`isWebView`,parent:{fileName:`ui/src/components/ConfigProvider/ConfigProviderContext.tsx`,name:`ConfigProviderContextInterface`},required:!1,tags:{},type:{name:`boolean`}},hasCustomPanelHeaderAfter:{defaultValue:null,declarations:[{fileName:`ui/src/components/ConfigProvider/ConfigProviderContext.tsx`,name:`ConfigProviderContextInterface`}],description:'With `true`, the `after` slot of `PanelHeader` is ignored to make room for a custom\n"floating" element (for example, a webview control panel).\n\n> Note: the rule does not apply to `PanelHeader` inside modals provided\n> by the library.',name:`hasCustomPanelHeaderAfter`,parent:{fileName:`ui/src/components/ConfigProvider/ConfigProviderContext.tsx`,name:`ConfigProviderContextInterface`},required:!1,tags:{},type:{name:`boolean`}},customPanelHeaderAfterMinWidth:{defaultValue:{value:`90`},declarations:[{fileName:`ui/src/components/ConfigProvider/ConfigProviderContext.tsx`,name:`ConfigProviderContextInterface`}],description:'Sets the minimum width of the `after` slot in `PanelHeader` for a custom\n"floating" element (for example, the width of a webview control panel).\n\nApplies only with `hasCustomPanelHeaderAfter={true}` (see the `hasCustomPanelHeaderAfter` docs).',name:`customPanelHeaderAfterMinWidth`,parent:{fileName:`ui/src/components/ConfigProvider/ConfigProviderContext.tsx`,name:`ConfigProviderContextInterface`},required:!1,tags:{default:`90`},type:{name:`string | number`}},colorScheme:{defaultValue:null,declarations:[{fileName:`ui/src/components/ConfigProvider/ConfigProviderContext.tsx`,name:`ConfigProviderContextInterface`}],description:"Color scheme type – `light` or `dark`.",name:`colorScheme`,parent:{fileName:`ui/src/components/ConfigProvider/ConfigProviderContext.tsx`,name:`ConfigProviderContextInterface`},required:!1,tags:{},type:{name:`enum`,raw:`ColorSchemeType`,value:[{value:`"dark"`},{value:`"light"`}]}},transitionMotionEnabled:{defaultValue:null,declarations:[{fileName:`ui/src/components/ConfigProvider/ConfigProviderContext.tsx`,name:`ConfigProviderContextInterface`}],description:"Whether transition animations between screens in `Root` and `View` are enabled.",name:`transitionMotionEnabled`,parent:{fileName:`ui/src/components/ConfigProvider/ConfigProviderContext.tsx`,name:`ConfigProviderContextInterface`},required:!1,tags:{},type:{name:`boolean`}},platform:{defaultValue:null,declarations:[{fileName:`ui/src/components/ConfigProvider/ConfigProviderContext.tsx`,name:`ConfigProviderContextInterface`}],description:`Platform.`,name:`platform`,parent:{fileName:`ui/src/components/ConfigProvider/ConfigProviderContext.tsx`,name:`ConfigProviderContextInterface`},required:!1,tags:{},type:{name:`enum`,raw:`PlatformType`,value:[{value:`"android"`},{value:`"ios"`},{value:`"web"`}]}},tokensClassNames:{defaultValue:{value:`{
  android: {
    light: 'spaces--spacesBase--light',
    dark: 'spaces--spacesBase--dark',
  },
  ios: {
    light: 'spaces--spacesIOS--light',
    dark: 'spaces--spacesIOS--dark',
  },
  web: {
    light: 'spaces--spacesWeb--light',
    dark: 'spaces--spacesWeb--dark',
  }
}`},declarations:[{fileName:`ui/src/components/ConfigProvider/ConfigProviderContext.tsx`,name:`ConfigProviderContextInterface`}],description:"CSS classes that define the token set.\n\n- Use `{ light?: '<css_class>', dark?: '<css_class>' }` to set the same token set for all platforms for the light and/or dark theme.\n- Use `{ [key in 'android' | 'ios' | 'web']?: '<css_class>' }` to set a token set for one or more platforms.",name:`tokensClassNames`,parent:{fileName:`ui/src/components/ConfigProvider/ConfigProviderContext.tsx`,name:`ConfigProviderContextInterface`},required:!1,tags:{default:`{
  android: {
    light: 'spaces--spacesBase--light',
    dark: 'spaces--spacesBase--dark',
  },
  ios: {
    light: 'spaces--spacesIOS--light',
    dark: 'spaces--spacesIOS--dark',
  },
  web: {
    light: 'spaces--spacesWeb--light',
    dark: 'spaces--spacesWeb--dark',
  }
}`},type:{name:`TokensClassNames`}},locale:{defaultValue:null,declarations:[{fileName:`ui/src/components/ConfigProvider/ConfigProviderContext.tsx`,name:`ConfigProviderContextInterface`}],description:`A BCP 47 language tag string.`,name:`locale`,parent:{fileName:`ui/src/components/ConfigProvider/ConfigProviderContext.tsx`,name:`ConfigProviderContextInterface`},required:!1,tags:{},type:{name:`string`}},direction:{defaultValue:{value:"Determined automatically from the `dir` attribute on the page `body`"},declarations:[{fileName:`ui/src/components/ConfigProvider/ConfigProviderContext.tsx`,name:`ConfigProviderContextInterface`}],description:`Content direction.

When using a specific value, set the \`dir\` attribute with the same value either on a child element
or on the whole page.`,name:`direction`,parent:{fileName:`ui/src/components/ConfigProvider/ConfigProviderContext.tsx`,name:`ConfigProviderContextInterface`},required:!1,tags:{default:"Determined automatically from the `dir` attribute on the page `body`"},type:{name:`enum`,raw:`Direction`,value:[{value:`"ltr"`},{value:`"rtl"`}]}}},tags:{}}}catch{}})))()}export{u as n,c as t};