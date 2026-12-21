import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-Bqv6BqHo.js";import{t as r}from"./react-Dl6wxFMh.js";import{t as i}from"./jsx-runtime-DclU3Yl9.js";import{i as a,n as o,t as s}from"./constants-2RT9JEP0.js";import{n as c,t as l}from"./createStoryParameters-CR1WVSgf.js";import{n as u,t as d}from"./Skeleton-CgHPwgjG.js";import{n as f,t as p}from"./getFormFieldIconsPresets-DSMAj4n_.js";import{o as m,t as h}from"./mock-DgMrteHQ.js";import{n as g,t as _}from"./CustomSelect-CGXVdaT6.js";import{n as v,t as y}from"./FormItem-CBtdIpQi.js";import{n as b,t as x}from"./SelectMimicry-vbGDts0U.js";var S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{n(),S=r(),a(),m(),f(),c(),v(),b(),u(),g(),C=i(),t(),{fn:w}=__STORYBOOK_MODULE_TEST__,T=p(),E={title:`Forms/CustomSelect`,component:_,parameters:l(`CustomSelect`,s,o),args:{onOpen:w(),onClose:w()},argTypes:{before:T},tags:[`Forms and inputs`]},D=e=>{let[t,n]=(0,S.useState)(null);return(0,C.jsx)(y,{top:`Choose a city`,htmlFor:`custom-select`,style:{width:320},children:(0,C.jsx)(_,{...e,value:t,onChange:(e,t)=>n(t),slotProps:{input:{id:`custom-select`,"aria-label":`Choose a city`}}})})},D.args={style:{width:300},placeholder:`City`,options:h},O=()=>(0,C.jsx)(x,{style:{width:300},after:(0,C.jsx)(d,{width:16}),"aria-busy":!0,children:(0,C.jsx)(d,{width:120})}),k=[`Playground`,`SkeletonExample`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`(args: SelectProps) => {
  const [value, setValue] = useState<SelectProps['value']>(null);
  return (
    <FormItem
      top="Choose a city"
      htmlFor="custom-select"
      style={{
        width: 320,
      }}
    >
      <CustomSelect
        {...args}
        value={value}
        onChange={(_, newValue) => setValue(newValue)}
        slotProps={{
          input: {
            'id': 'custom-select',
            'aria-label': 'Choose a city',
          },
        }}
      />
    </FormItem>
  );
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`() => (
  <SelectMimicry style={{ width: 300 }} after={<Skeleton width={16} />} aria-busy>
    <Skeleton width={120} />
  </SelectMimicry>
)`,...O.parameters?.docs?.source}}}})))()}A();export{D as Playground,O as SkeletonExample,k as __namedExportsOrder,E as default};