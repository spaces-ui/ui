import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{t as n}from"./jsx-runtime-DclU3Yl9.js";import{L as r,n as i,tt as a}from"./dist-y5V6ia7r.js";import{n as o,t as s}from"./Separator-OxROEB2k.js";import{i as c,n as l,t as u}from"./constants-2RT9JEP0.js";import{n as d,t as f}from"./createStoryParameters-CR1WVSgf.js";import{n as p,t as m}from"./Box-SoCocohp.js";import{n as h,t as g}from"./Group-C3hTST43.js";import{n as _,t as v}from"./SimpleCell-DJHbYwFZ.js";import{n as y,t as b}from"./Link-B780qsXD.js";var x=t({BlockDirectionExample:()=>E,DefaultDirectionExample:()=>T,Playground:()=>w,__namedExportsOrder:()=>D,default:()=>C}),S,C,w,T,E,D;function O(){return(O=e((()=>{i(),c(),d(),p(),h(),y(),_(),o(),S=n(),C={title:`Layout/Separator`,component:s,parameters:f(`Separator`,u,l),tags:[`Layout`]},w=e=>(0,S.jsxs)(`div`,{style:e.direction===`vertical`?{display:`flex`,alignItems:`center`,height:50}:void 0,children:[`Before Separator`,(0,S.jsx)(s,{...e}),`After Separator`]}),w.args={size:`xl`},T=e=>(0,S.jsxs)(g,{children:[(0,S.jsx)(v,{before:(0,S.jsx)(a,{}),children:`Notifications`}),(0,S.jsx)(s,{...e}),(0,S.jsx)(v,{before:(0,S.jsx)(r,{}),children:`General`})]}),T.args={size:`xl`},E=e=>(0,S.jsxs)(m,{padding:`system`,style:{display:`flex`},children:[(0,S.jsx)(b,{children:`News`}),(0,S.jsx)(s,{...e}),(0,S.jsx)(b,{children:`Calls`}),(0,S.jsx)(s,{...e}),(0,S.jsx)(b,{children:`Friends`})]}),E.args={direction:`vertical`,size:`2xl`},D=[`Playground`,`DefaultDirectionExample`,`BlockDirectionExample`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`(props: SeparatorProps) => (
  <div
    style={
      props.direction === 'vertical'
        ? {
            display: 'flex',
            alignItems: 'center',
            height: 50,
          }
        : undefined
    }
  >
    Before Separator
    <Separator {...props} />
    After Separator
  </div>
)`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`(props: SeparatorProps) => (
  <Group>
    <SimpleCell before={<Icon28Notifications />}>Notifications</SimpleCell>
    <Separator {...props} />
    <SimpleCell before={<Icon28SlidersOutline />}>General</SimpleCell>
  </Group>
)`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`(props: SeparatorProps) => (
  <Box
    padding="system"
    style={{
      display: 'flex',
    }}
  >
    <Link>News</Link>
    <Separator {...props} />
    <Link>Calls</Link>
    <Separator {...props} />
    <Link>Friends</Link>
  </Box>
)`,...E.parameters?.docs?.source}}}})))()}export{x as n,O as r,w as t};