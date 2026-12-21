import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{t as n}from"./jsx-runtime-DclU3Yl9.js";import{i as r,t as i}from"./constants-2RT9JEP0.js";import{n as a,t as o}from"./createStoryParameters-CR1WVSgf.js";import{i as s,t as c}from"./src-CzXxgt7p.js";import{i as l,n as u,o as d}from"./mock-DgMrteHQ.js";import{n as f,t as p}from"./UsersStack-DK1yRtbo.js";import{n as m,t as h}from"./Tooltip-UGSPS4FW.js";var g=t({Playground:()=>y,WithCustomWrapper:()=>x,__namedExportsOrder:()=>S,default:()=>v}),_,v,y,b,x,S;function C(){return(C=e((()=>{c(),r(),d(),a(),m(),f(),_=n(),v={title:`Data Display/UsersStack`,component:p,parameters:o(`UsersStack`,i),decorators:[s],tags:[`Data display`]},y=e=>(0,_.jsx)(p,{...e}),y.args={children:`Alexey, Ilya, Mikhail and 1 more`,photos:[u(),u(),u(),u()],avatarsPosition:`inline-start`},b=e=>{let t=l();return(0,_.jsx)(h,{description:`${t.first_name} ${t.last_name}`,children:(0,_.jsx)(`div`,{style:{cursor:`pointer`},onClick:()=>console.log(`click to avatar with url `+e[`data-src`]),children:e.children})})},x=e=>(0,_.jsx)(p,{photos:[u(),u(),u(),u()].map(e=>({src:e,renderWrapper:b})),...e}),x.args={children:`Alexey, Ilya, Mikhail and 1 more`,avatarsPosition:`inline-start`},x.parameters={liveCodeEditor:{scope:{AvatarWrapper:b}}},S=[`Playground`,`WithCustomWrapper`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`(props: UsersStackProps) => <UsersStack {...props} />`,...y.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`(props: UsersStackProps) => {
  return (
    <UsersStack
      photos={[getAvatarUrl(), getAvatarUrl(), getAvatarUrl(), getAvatarUrl()].map(
        (photoUrl): UsersStackPhoto => ({
          src: photoUrl,
          renderWrapper: AvatarWrapper,
        }),
      )}
      {...props}
    />
  );
}`,...x.parameters?.docs?.source}}}})))()}export{g as n,C as r,y as t};