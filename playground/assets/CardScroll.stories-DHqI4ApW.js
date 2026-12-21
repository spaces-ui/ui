import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{At as n,Mt as r,jt as i}from"./iframe-Bn2u2nDY.js";import{t as a}from"./jsx-runtime-DclU3Yl9.js";import{i as o,n as s,t as c}from"./constants-2RT9JEP0.js";import{n as l,t as u}from"./createStoryParameters-CR1WVSgf.js";import{n as d,t as f}from"./Group-C3hTST43.js";import{n as p,t as m}from"./VisuallyHidden-CInmRGSo.js";import{n as h,t as g}from"./Card-1XM5eTtQ.js";import{n as _,t as v}from"./CardScroll-DP7vzzXT.js";var y=t({InsideGroup:()=>C,Playground:()=>S,__namedExportsOrder:()=>w,default:()=>x}),b,x,S,C,w;function T(){return(T=e((()=>{n(),o(),l(),h(),d(),p(),_(),b=a(),x={title:`Layout/CardScroll`,component:v,parameters:u(`CardScroll`,c,s),argTypes:{count:{control:{type:`number`}}},tags:[`Layout`]},S=({count:e,...t})=>(0,b.jsx)(v,{...t,children:Array(e).fill(null).map((e,t)=>(0,b.jsx)(g,{children:(0,b.jsx)(`div`,{style:{height:96},children:(0,b.jsx)(m,{children:`Content for your card (a visual wrapper component)`})})},t))}),S.args={count:3},S.decorators=[i,r],C=({count:e,...t})=>(0,b.jsx)(f,{children:(0,b.jsx)(v,{...t,children:Array(e).fill(null).map((e,t)=>(0,b.jsx)(g,{children:(0,b.jsx)(`div`,{style:{height:96},children:(0,b.jsx)(m,{children:`Content for your card (a visual wrapper component)`})})},t))})}),C.args={count:3},C.decorators=[i,r],w=[`Playground`,`InsideGroup`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`({ count, ...args }: StoryCardScrollProps) => (
  <CardScroll {...args}>
    {Array(count)
      .fill(null)
      .map((_, index) => (
        <Card key={index}>
          <div
            style={{
              height: 96,
            }}
          >
            <VisuallyHidden>Content for your card (a visual wrapper component)</VisuallyHidden>
          </div>
        </Card>
      ))}
  </CardScroll>
)`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`({ count, ...args }: StoryCardScrollProps) => (
  <Group>
    <CardScroll {...args}>
      {Array(count)
        .fill(null)
        .map((_, index) => (
          <Card key={index}>
            <div
              style={{
                height: 96,
              }}
            >
              <VisuallyHidden>Content for your card (a visual wrapper component)</VisuallyHidden>
            </div>
          </Card>
        ))}
    </CardScroll>
  </Group>
)`,...C.parameters?.docs?.source}}}})))()}export{S as n,T as r,y as t};