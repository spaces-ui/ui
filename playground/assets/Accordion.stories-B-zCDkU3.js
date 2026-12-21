import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{n,t as r}from"./runtime-Bqv6BqHo.js";import{t as i}from"./jsx-runtime-DclU3Yl9.js";import{i as a,n as o,t as s}from"./constants-2RT9JEP0.js";import{n as c,t as l}from"./createStoryParameters-CR1WVSgf.js";import{n as u,t as d}from"./Box-SoCocohp.js";import{n as f,t as p}from"./Group-C3hTST43.js";import{n as m,t as h}from"./Skeleton-CgHPwgjG.js";import{n as g,t as _}from"./Accordion-DuvoOkeq.js";var v=t({Playground:()=>S,SkeletonExample:()=>C,__namedExportsOrder:()=>w,default:()=>x}),y,b,x,S,C,w;function T(){return(T=e((()=>{r(),a(),c(),u(),f(),m(),g(),y=i(),n(),{fn:b}=__STORYBOOK_MODULE_TEST__,x={title:`Data Display/Accordion`,component:_,args:{onChange:b()},parameters:l(`Accordion`,s,o),tags:[`Data display`]},S=e=>(0,y.jsx)(p,{children:(0,y.jsxs)(_,{...e,children:[(0,y.jsx)(_.Summary,{children:`Title`}),(0,y.jsx)(_.Content,{children:(0,y.jsx)(d,{padding:`system`,children:`Content`})})]})}),S.args={expanded:!0},C=()=>(0,y.jsx)(p,{layoutMode:`card`,separator:`hide`,"aria-busy":!0,children:(0,y.jsxs)(_,{expanded:!0,children:[(0,y.jsx)(_.Summary,{children:(0,y.jsx)(h,{width:180})}),(0,y.jsx)(_.Content,{children:(0,y.jsxs)(d,{padding:`system`,children:[(0,y.jsx)(h,{width:`100%`}),(0,y.jsx)(h,{width:`100%`}),(0,y.jsx)(h,{width:`75%`})]})})]})}),w=[`Playground`,`SkeletonExample`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`(args: AccordionProps) => (
  <Group>
    <Accordion {...args}>
      <Accordion.Summary>Title</Accordion.Summary>
      <Accordion.Content>
        <Box padding="system">Content</Box>
      </Accordion.Content>
    </Accordion>
  </Group>
)`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`() => (
  <Group layoutMode="card" separator="hide" aria-busy>
    <Accordion expanded>
      <Accordion.Summary>
        <Skeleton width={180} />
      </Accordion.Summary>
      <Accordion.Content>
        <Box padding="system">
          <Skeleton width="100%" />
          <Skeleton width="100%" />
          <Skeleton width="75%" />
        </Box>
      </Accordion.Content>
    </Accordion>
  </Group>
)`,...C.parameters?.docs?.source}}}})))()}export{S as n,T as r,v as t};