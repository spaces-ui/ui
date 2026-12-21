import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{At as n,Mt as r,jt as i}from"./iframe-Bn2u2nDY.js";import{t as a}from"./jsx-runtime-DclU3Yl9.js";import{p as o,t as s}from"./lib-D-TiJGZ3.js";import{$ as c,Ct as l,Ft as u,lt as d,n as f,pt as p,qt as m}from"./dist-y5V6ia7r.js";import{i as h,n as g,t as _}from"./constants-2RT9JEP0.js";import{n as v,t as y}from"./createStoryParameters-CR1WVSgf.js";import{n as b,t as x}from"./Group-C3hTST43.js";import{n as S,t as C}from"./SimpleCell-DJHbYwFZ.js";import{n as w,t as T}from"./CellButton-swPzX7LI.js";import{n as E,r as D}from"./CellButton.stories-DQovmSI7.js";import{n as O,t as k}from"./Header-CwEccPMj.js";var A=t({Example:()=>P,Playground:()=>N,__namedExportsOrder:()=>F,default:()=>M}),j,M,N,P,F;function I(){return(I=e((()=>{f(),s(),n(),h(),v(),w(),D(),O(),S(),b(),j=a(),M={title:`Layout/Group`,component:x,parameters:y(`Group`,_,g),tags:[`Layout`]},N=e=>(0,j.jsx)(x,{...e}),N.args={header:(0,j.jsx)(k,{children:`Header`}),description:`Description`,children:(0,j.jsx)(T,{...E.args,before:(0,j.jsx)(m,{})})},P=()=>(0,j.jsxs)(j.Fragment,{children:[(0,j.jsxs)(x,{children:[(0,j.jsxs)(x,{layoutMode:`plain`,children:[(0,j.jsx)(C,{indicator:`+7 ••• •• •• 96`,before:(0,j.jsx)(c,{}),children:`Phone number`}),(0,j.jsx)(C,{indicator:`g•••@gmail.com`,before:(0,j.jsx)(d,{}),children:`Email`})]}),(0,j.jsxs)(x,{layoutMode:`plain`,children:[(0,j.jsx)(C,{indicator:`Updated 3 years ago`,before:(0,j.jsx)(p,{}),children:`Password`}),(0,j.jsx)(C,{indicator:`On`,before:(0,j.jsx)(u,{}),children:`Sign-in confirmation`}),(0,j.jsx)(C,{indicator:`2`,before:(0,j.jsx)(l,{}),children:`Linked devices`})]})]}),(0,j.jsxs)(x,{header:(0,j.jsx)(k,{children:`Addresses`}),description:`For use in apps and services you have connected. Only you can see these addresses.`,children:[(0,j.jsx)(T,{onClick:o,children:`Add a home address`}),(0,j.jsx)(T,{onClick:o,children:`Add a work address`})]}),(0,j.jsxs)(x.Container,{children:[(0,j.jsx)(x.Header,{children:(0,j.jsx)(k,{children:`Subcomponent approach: Addresses`})}),(0,j.jsx)(T,{onClick:o,children:`Add a home address`}),(0,j.jsx)(T,{onClick:o,children:`Add a work address`}),(0,j.jsx)(x.Description,{children:`For use in the apps and services you have connected. Only you can see these addresses.`})]}),(0,j.jsxs)(x,{children:[(0,j.jsx)(k,{children:`The content ignores Group side paddings`}),(0,j.jsxs)(x.ExpandedContent,{children:[(0,j.jsx)(T,{onClick:o,children:`Add a home address`}),(0,j.jsx)(T,{onClick:o,children:`Add a work address`})]})]})]}),P.decorators=[i,r],F=[`Playground`,`Example`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`(props: GroupProps) => <Group {...props} />`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`() => (
  <>
    <Group>
      <Group layoutMode="plain">
        <SimpleCell indicator="+7 ••• •• •• 96" before={<Icon28PhoneOutline />}>
          Phone number
        </SimpleCell>
        <SimpleCell indicator="g•••@gmail.com" before={<Icon28MailOutline />}>
          Email
        </SimpleCell>
      </Group>
      <Group layoutMode="plain">
        <SimpleCell indicator="Updated 3 years ago" before={<Icon28KeyOutline />}>
          Password
        </SimpleCell>
        <SimpleCell indicator="On" before={<Icon28CheckShieldDeviceOutline />}>
          Sign-in confirmation
        </SimpleCell>
        <SimpleCell indicator="2" before={<Icon28DevicesOutline />}>
          Linked devices
        </SimpleCell>
      </Group>
    </Group>
    <Group
      header={<Header>Addresses</Header>}
      description="For use in apps and services you have connected. Only you can see these addresses."
    >
      <CellButton onClick={noop}>Add a home address</CellButton>
      <CellButton onClick={noop}>Add a work address</CellButton>
    </Group>
    <Group.Container>
      <Group.Header>
        <Header>Subcomponent approach: Addresses</Header>
      </Group.Header>
      <CellButton onClick={noop}>Add a home address</CellButton>
      <CellButton onClick={noop}>Add a work address</CellButton>
      <Group.Description>
        For use in the apps and services you have connected. Only you can see these addresses.
      </Group.Description>
    </Group.Container>
    <Group>
      <Header>The content ignores Group side paddings</Header>
      <Group.ExpandedContent>
        <CellButton onClick={noop}>Add a home address</CellButton>
        <CellButton onClick={noop}>Add a work address</CellButton>
      </Group.ExpandedContent>
    </Group>
  </>
)`,...P.parameters?.docs?.source}}}})))()}export{N as n,I as r,A as t};