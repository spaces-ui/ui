import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{t as n}from"./jsx-runtime-DclU3Yl9.js";import{i as r,t as i}from"./constants-2RT9JEP0.js";import{n as a,t as o}from"./createStoryParameters-CR1WVSgf.js";import{n as s,t as c}from"./Group-C3hTST43.js";import{n as l,t as u}from"./Skeleton-CgHPwgjG.js";import{i as d,t as f}from"./src-CzXxgt7p.js";import{a as p,i as m,r as h,t as g}from"./icons-huDgw4Ak.js";import{n as _,o as v}from"./mock-DgMrteHQ.js";import{n as y,t as b}from"./GridAvatar-BmlSU0zi.js";var x=t({Playground:()=>w,SkeletonExample:()=>T,__namedExportsOrder:()=>E,default:()=>C}),S,C,w,T,E;function D(){return(D=e((()=>{f(),r(),h(),v(),a(),s(),p(),l(),y(),S=n(),C={title:`Data Display/GridAvatar`,component:b,parameters:o(`GridAvatar`,i),argTypes:{badged:{control:`boolean`},size:{control:{type:`select`},options:[...m]}},decorators:[d],tags:[`Data display`]},w=({badged:e,size:t=48,...n})=>{let r=t>=24&&e?(0,S.jsx)(b.Badge,{children:(0,S.jsx)(g,{})}):void 0;return(0,S.jsx)(b,{...n,size:t,children:r})},w.args={src:[_(),_(),_(),_()],badged:!1},T=()=>(0,S.jsx)(c,{layoutMode:`card`,separator:`hide`,children:(0,S.jsx)(u,{width:48,height:48,borderRadius:`50%`,"aria-label":`Avatars are loading`})}),E=[`Playground`,`SkeletonExample`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`({
  badged,
  size = 48,
  ...args
}: StoryGridAvatarProps) => {
  const badge =
    size >= 24 && badged ? (
      <GridAvatar.Badge>
        <IconExampleForBadgeBasedOnImageBaseSize />
      </GridAvatar.Badge>
    ) : undefined;
  return (
    <GridAvatar {...args} size={size}>
      {badge}
    </GridAvatar>
  );
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`() => (
  <Group layoutMode="card" separator="hide">
    <Skeleton width={48} height={48} borderRadius="50%" aria-label="Avatars are loading" />
  </Group>
)`,...T.parameters?.docs?.source}}}})))()}export{w as n,D as r,x as t};