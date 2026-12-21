import{a as e,n as t,r as n}from"./rolldown-runtime-Dxh6kD9_.js";import{At as r,Mt as i,jt as a}from"./iframe-Bn2u2nDY.js";import{t as o}from"./react-Dl6wxFMh.js";import{t as s}from"./jsx-runtime-DclU3Yl9.js";import{D as c,V as l,n as u,q as d}from"./dist-y5V6ia7r.js";import{i as f,n as p,t as m}from"./constants-2RT9JEP0.js";import{n as h,t as g}from"./createStoryParameters-CR1WVSgf.js";import{n as _,t as v}from"./Group-C3hTST43.js";import{n as y,t as b}from"./Cell-Dc2hxQ7-.js";import{n as x,t as S}from"./List-BoSv4g5p.js";var C=n({Playground:()=>D,__namedExportsOrder:()=>O,default:()=>E}),w,T,E,D,O;function k(){return(k=t((()=>{w=e(o(),1),u(),r(),f(),h(),y(),_(),x(),T=s(),E={title:`Buttons/Cell/List`,component:S,parameters:g(`List`,m,p)},D=({items:e,...t})=>{let[n,r]=w.useState(e),i=({from:e,to:t})=>{let i=[...n];i.splice(e,1),i.splice(t,0,n[e]),r(i)};return(0,T.jsx)(v,{children:(0,T.jsx)(S,{...t,children:n.map(e=>(0,T.jsx)(b,{before:e.before,draggable:!0,onDragFinish:i,children:e.title},e.title))})})},D.args={items:[{before:(0,T.jsx)(c,{}),title:`Account`},{before:(0,T.jsx)(l,{}),title:`General`},{before:(0,T.jsx)(d,{}),title:`Privacy`}]},D.decorators=[a,i],O=[`Playground`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`({ items, ...args }: ListStoryProps) => {
  const [draggingList, updateDraggingList] = React.useState(items);
  const onDragFinish = ({ from, to }: { from: number; to: number }) => {
    const _list = [...draggingList];
    _list.splice(from, 1);
    _list.splice(to, 0, draggingList[from]);
    updateDraggingList(_list);
  };
  return (
    <Group>
      <List {...args}>
        {draggingList.map((item) => (
          <Cell key={item.title} before={item.before} draggable onDragFinish={onDragFinish}>
            {item.title}
          </Cell>
        ))}
      </List>
    </Group>
  );
}`,...D.parameters?.docs?.source}}}})))()}export{D as n,k as r,C as t};