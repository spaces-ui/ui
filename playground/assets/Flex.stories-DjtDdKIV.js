import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{t as n}from"./jsx-runtime-DclU3Yl9.js";import{p as r,t as i}from"./lib-D-TiJGZ3.js";import{ln as a,n as o}from"./dist-y5V6ia7r.js";import{i as s,n as c,t as l}from"./constants-2RT9JEP0.js";import{n as u,t as d}from"./createStoryParameters-CR1WVSgf.js";import{n as f,t as p}from"./Button-QImY586n.js";import{n as m,t as h}from"./Image-DPSQc2Ku.js";import{n as g,t as _}from"./Banner-Cfn-d6Zs.js";import{n as v,t as y}from"./Flex-DPHpplVv.js";var b=t({Playground:()=>C,__namedExportsOrder:()=>w,default:()=>S}),x,S,C,w;function T(){return(T=e((()=>{o(),i(),s(),u(),g(),f(),m(),v(),x=n(),S={title:`Layout/Flex`,component:y,parameters:d(`Flex`,l,c),argTypes:{rowGap:{control:`number`},columnGap:{control:`number`},itemsCount:{control:`number`}},tags:[`Layout`]},C=({itemsCount:e=2,rowGap:t,columnGap:n,gap:i,...o})=>(0,x.jsx)(y,{gap:t!==void 0||n!==void 0?[t||0,n||0]:i,...o,children:Array.from({length:e},(e,t)=>(0,x.jsx)(_,{before:(0,x.jsx)(h,{size:96,src:`https://placehold.co/400x400/png`}),title:`For you`,subtitle:`Updated today`,actions:(0,x.jsx)(p,{before:(0,x.jsx)(a,{}),onClick:r,children:`Listen`})},t))}),C.args={gap:`m`,itemsCount:2},C.decorators=[e=>(0,x.jsx)(`div`,{style:{width:`80%`,height:500,border:`1px dotted red`},children:(0,x.jsx)(e,{})})],w=[`Playground`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`({
  itemsCount = 2,
  rowGap,
  columnGap,
  gap,
  ...args
}: StoryProps) => (
  <Flex
    gap={rowGap !== undefined || columnGap !== undefined ? [rowGap || 0, columnGap || 0] : gap}
    {...args}
  >
    {Array.from({ length: itemsCount }, (_, index) => {
      return (
        <Banner
          key={index}
          before={<Image size={96} src="https://placehold.co/400x400/png" />}
          title="For you"
          subtitle="Updated today"
          actions={
            <Button before={<Icon24Play />} onClick={noop}>
              Listen
            </Button>
          }
        />
      );
    })}
  </Flex>
)`,...C.parameters?.docs?.source}}}})))()}export{C as n,T as r,b as t};