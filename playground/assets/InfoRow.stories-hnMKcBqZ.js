import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{At as n,Mt as r,jt as i}from"./iframe-Bn2u2nDY.js";import{t as a}from"./jsx-runtime-DclU3Yl9.js";import{i as o,n as s,t as c}from"./constants-2RT9JEP0.js";import{n as l,t as u}from"./createStoryParameters-CR1WVSgf.js";import{n as d,t as f}from"./Group-C3hTST43.js";import{n as p,t as m}from"./Skeleton-CgHPwgjG.js";import{n as h,t as g}from"./SimpleCell-DJHbYwFZ.js";import{n as _,t as v}from"./Header-CwEccPMj.js";import{n as y,t as b}from"./InfoRow-D1IVrcpS.js";var x=t({Example:()=>T,Playground:()=>w,SkeletonExample:()=>E,__namedExportsOrder:()=>D,default:()=>C}),S,C,w,T,E,D;function O(){return(O=e((()=>{n(),o(),l(),d(),_(),h(),p(),y(),S=a(),C={title:`Data Display/InfoRow`,component:b,parameters:u(`InfoRow`,c,s),tags:[`Data display`]},w=e=>(0,S.jsx)(b,{...e}),w.args={children:`$3,000`,header:`Total budget`},T=e=>(0,S.jsxs)(f,{header:(0,S.jsx)(v,{size:`s`,children:`User information`}),children:[(0,S.jsx)(g,{multiline:!0,children:(0,S.jsx)(b,{...e,header:`Date of birth`,children:`30 January 1993`})}),(0,S.jsx)(g,{children:(0,S.jsx)(b,{...e,header:`Hometown`,children:`Lviv`})}),(0,S.jsx)(g,{children:(0,S.jsx)(b,{...e,header:`Workplace`,children:`Spaces UI team`})})]}),T.decorators=[i,r],E=()=>(0,S.jsx)(f,{layoutMode:`card`,separator:`hide`,children:(0,S.jsx)(b,{header:(0,S.jsx)(m,{width:80}),"aria-busy":!0,children:(0,S.jsx)(m,{width:120})})}),D=[`Playground`,`Example`,`SkeletonExample`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`(props: InfoRowProps) => <InfoRow {...props} />`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`(props: InfoRowProps) => (
  <Group header={<Header size="s">User information</Header>}>
    <SimpleCell multiline>
      <InfoRow {...props} header="Date of birth">
        30 January 1993
      </InfoRow>
    </SimpleCell>
    <SimpleCell>
      <InfoRow {...props} header="Hometown">
        Lviv
      </InfoRow>
    </SimpleCell>
    <SimpleCell>
      <InfoRow {...props} header="Workplace">
        Spaces UI team
      </InfoRow>
    </SimpleCell>
  </Group>
)`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`() => (
  <Group layoutMode="card" separator="hide">
    <InfoRow header={<Skeleton width={80} />} aria-busy>
      <Skeleton width={120} />
    </InfoRow>
  </Group>
)`,...E.parameters?.docs?.source}}}})))()}export{w as n,O as r,x as t};