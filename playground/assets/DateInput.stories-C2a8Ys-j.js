import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{n,t as r}from"./runtime-Bqv6BqHo.js";import{t as i}from"./jsx-runtime-DclU3Yl9.js";import{i as a,n as o,r as s,t as c}from"./constants-2RT9JEP0.js";import{n as l,t as u}from"./createStoryParameters-CR1WVSgf.js";import{n as d,t as f}from"./getFormFieldIconsPresets-DSMAj4n_.js";import{n as p,t as m}from"./createCalendarDayRenderField-B-wXfqNi.js";import{n as h,t as g}from"./createCalendarTimezoneField-DUj-qBw2.js";import{n as _,t as v}from"./DateInput-Cb8QOplb.js";var y=t({Playground:()=>w,__namedExportsOrder:()=>T,default:()=>C}),b,x,S,C,w,T;function E(){return(E=e((()=>{r(),a(),p(),h(),d(),l(),_(),b=i(),n(),{fn:x}=__STORYBOOK_MODULE_TEST__,S=f(),C={title:`Dates/DateInput`,component:v,parameters:u(`DateInput`,c,o),args:{onChange:x()},argTypes:{readOnly:{control:{type:`boolean`}},value:{control:{type:`date`}},after:S,before:S,renderDayContent:m(),renderCustomValue:s,timezone:g()},tags:[`Working with dates`]},w=({value:e,renderCustomValue:t,...n})=>{let r=e&&new Date(e);return(0,b.jsx)(v,{value:r,renderCustomValue:()=>t,...n})},T=[`Playground`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`({
  value,
  renderCustomValue: renderCustomValueProp,
  ...args
}: DateInputStoryProps) => {
  const parsedValue = value ? new Date(value) : value;
  const renderCustomValue = () => renderCustomValueProp;
  return <DateInput value={parsedValue} renderCustomValue={renderCustomValue} {...args} />;
}`,...w.parameters?.docs?.source}}}})))()}export{w as n,E as r,y as t};