import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{t as n}from"./jsx-runtime-DclU3Yl9.js";import{i as r,n as i,t as a}from"./constants-2RT9JEP0.js";import{n as o,t as s}from"./createStoryParameters-CR1WVSgf.js";import{n as c,t as l}from"./VisuallyHidden-CInmRGSo.js";import{n as u,t as d}from"./Input-uFs7dNfs.js";import{n as f,t as p}from"./FormItem-CBtdIpQi.js";import{n as m,t as h}from"./DateInput-Cb8QOplb.js";import{n as g,t as _}from"./Select-BzcJawuT.js";import{n as v,t as y}from"./FormLayoutGroup-BJeFqjgR.js";var b=t({AccessibleHorizontalSegmented:()=>w,Playground:()=>C,__namedExportsOrder:()=>T,default:()=>S}),x,S,C,w,T;function E(){return(E=e((()=>{r(),o(),m(),f(),u(),g(),c(),v(),x=n(),S={title:`Layout/FormLayoutGroup`,component:y,parameters:s(`FormLayoutGroup`,a,i),tags:[`Layout`]},C=e=>(0,x.jsxs)(y,{...e,children:[(0,x.jsx)(p,{htmlFor:`name`,top:`Mailbox name`,children:(0,x.jsx)(d,{id:`name`})}),(0,x.jsx)(p,{children:(0,x.jsx)(_,{options:[`@gmail.com`,`@outlook.com`,`@icloud.com`,`@proton.me`,`@example.com`].map(e=>({label:e,value:e})),defaultValue:`@gmail.com`})})]}),w=e=>(0,x.jsxs)(y,{mode:`horizontal`,segmented:!0,...e,children:[(0,x.jsxs)(p,{children:[(0,x.jsx)(l,{Component:`label`,htmlFor:`nikname-id`,children:`Nickname or name`}),(0,x.jsx)(d,{id:`nickname-id`,placeholder:`Nickname or name`})]}),(0,x.jsxs)(p,{children:[(0,x.jsx)(l,{Component:`label`,htmlFor:`link-or-id-input-id`,children:`Link to ID`}),(0,x.jsx)(d,{id:`link-or-id-input-id`,placeholder:`ID link`})]}),(0,x.jsxs)(p,{children:[(0,x.jsx)(l,{Component:`label`,htmlFor:`date-id`,children:`Date or range`}),(0,x.jsx)(h,{id:`date-id`,renderCustomValue:e=>e?void 0:(0,x.jsx)(`span`,{"aria-hidden":!0,style:{color:`var(--spaces--color_text_secondary)`},children:`Date or range`})})]})]}),T=[`Playground`,`AccessibleHorizontalSegmented`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`(args: FormLayoutGroupProps) => (
  <FormLayoutGroup {...args}>
    <FormItem htmlFor="name" top="Mailbox name">
      <Input id="name" />
    </FormItem>
    <FormItem>
      <Select
        options={['@gmail.com', '@outlook.com', '@icloud.com', '@proton.me', '@example.com'].map(
          (i) => ({
            label: i,
            value: i,
          }),
        )}
        defaultValue="@gmail.com"
      />
    </FormItem>
  </FormLayoutGroup>
)`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`(args: FormLayoutGroupProps) => (
  <FormLayoutGroup mode="horizontal" segmented {...args}>
    <FormItem>
      <VisuallyHidden Component="label" htmlFor="nikname-id">
        Nickname or name
      </VisuallyHidden>
      <Input id="nickname-id" placeholder="Nickname or name" />
    </FormItem>
    <FormItem>
      <VisuallyHidden Component="label" htmlFor="link-or-id-input-id">
        Link to ID
      </VisuallyHidden>
      <Input id="link-or-id-input-id" placeholder="ID link" />
    </FormItem>
    <FormItem>
      <VisuallyHidden Component="label" htmlFor="date-id">
        Date or range
      </VisuallyHidden>
      <DateInput
        id="date-id"
        renderCustomValue={(date: Date | undefined) =>
          date ? undefined : (
            <span aria-hidden style={{ color: 'var(--spaces--color_text_secondary)' }}>
              Date or range
            </span>
          )
        }
      />
    </FormItem>
  </FormLayoutGroup>
)`,...w.parameters?.docs?.source}}}})))()}export{C as n,E as r,b as t};