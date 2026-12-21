import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{At as n,Mt as r,jt as i}from"./iframe-Bn2u2nDY.js";import{t as a}from"./jsx-runtime-DclU3Yl9.js";import{n as o,yn as s}from"./dist-y5V6ia7r.js";import{i as c,n as l,t as u}from"./constants-2RT9JEP0.js";import{n as d,t as f}from"./createStoryParameters-CR1WVSgf.js";import{n as p,t as m}from"./Group-C3hTST43.js";import{n as h,t as g}from"./Counter-B_addQhe.js";import{n as _,t as v}from"./SubnavigationButton-jp2-MS-0.js";import{n as y,t as b}from"./SubnavigationBar-b7HmUQJ0.js";var x=t({Playground:()=>w,__namedExportsOrder:()=>T,default:()=>C}),S,C,w,T;function E(){return(E=e((()=>{o(),n(),c(),d(),h(),p(),_(),y(),S=a(),C={title:`Navigation/SubnavigationBar`,component:b,parameters:f(`SubnavigationBar`,u,l),argTypes:{selected:{control:`select`,options:[`size`,`favorite`,`filters`]}},tags:[`Navigation`]},w=e=>{let t=e.selected;return(0,S.jsx)(m,{children:(0,S.jsxs)(b,{...e,children:[(0,S.jsx)(v,{selected:t===`size`,children:`Size`}),(0,S.jsx)(v,{before:(0,S.jsx)(s,{}),selected:t===`favorite`,children:`Favorites`}),(0,S.jsx)(v,{after:(0,S.jsx)(g,{size:`s`,children:`3`}),selected:t===`filters`,children:`Filters`})]})})},w.args={selected:`size`},w.decorators=[i,r],T=[`Playground`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`(args: StorySubnavigationBarProps) => {
  const selected = args.selected;
  return (
    <Group>
      <SubnavigationBar {...args}>
        <SubnavigationButton selected={selected === 'size'}>Size</SubnavigationButton>
        <SubnavigationButton before={<Icon24FavoriteOutline />} selected={selected === 'favorite'}>
          Favorites
        </SubnavigationButton>
        <SubnavigationButton
          after={<Counter size="s">3</Counter>}
          selected={selected === 'filters'}
        >
          Filters
        </SubnavigationButton>
      </SubnavigationBar>
    </Group>
  );
}`,...w.parameters?.docs?.source}}}})))()}export{x as n,E as r,w as t};