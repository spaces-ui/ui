import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-DclU3Yl9.js";import{n,t as r}from"./usePlatform-BDrKtdRB.js";import{i,n as a,t as o}from"./constants-2RT9JEP0.js";import{n as s,t as c}from"./PlatformProvider-Bd8jjtZM.js";var l,u,d,f,p;function m(){return(m=e((()=>{r(),i(),s(),l=t(),u={title:`Configuration/PlatformProvider`,component:c,argTypes:{value:{control:{type:`select`},options:[`android`,`ios`,`web`]}},parameters:{...o,...a},tags:[`Configuration`]},d=()=>{let e=n();return(0,l.jsxs)(`div`,{style:{padding:5},children:[`Inner LocaleProvider: `,e]})},f=e=>{let t=n();return(0,l.jsxs)(c,{...e,children:[(0,l.jsxs)(`div`,{style:{padding:5},children:[`Outer LocaleProvider: `,t]}),(0,l.jsx)(d,{})]})},f.parameters={liveCodeEditor:{scope:{DisplayPlatformProvider:d}}},p=[`Playground`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`(props: PlatformProviderProps) => {
  const outerPlatform = usePlatform();

  return (
    <PlatformProvider {...props}>
      <div
        style={{
          padding: 5,
        }}
      >
        Outer LocaleProvider: {outerPlatform}
      </div>
      <DisplayPlatformProvider />
    </PlatformProvider>
  );
}`,...f.parameters?.docs?.source}}}})))()}m();export{f as Playground,p as __namedExportsOrder,u as default};