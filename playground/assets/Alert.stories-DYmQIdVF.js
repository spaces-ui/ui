import{a as e,n as t,r as n}from"./rolldown-runtime-Dxh6kD9_.js";import{t as r}from"./react-Dl6wxFMh.js";import{t as i}from"./jsx-runtime-DclU3Yl9.js";import{i as a,n as o,t as s}from"./constants-2RT9JEP0.js";import{n as c,t as l}from"./createStoryParameters-CR1WVSgf.js";import{n as u,t as d}from"./Button-QImY586n.js";import{n as f,t as p}from"./Placeholder-BrINpJ6S.js";import{n as m,t as h}from"./Alert-Dau9hFuc.js";var g=n({Playground:()=>b,__namedExportsOrder:()=>x,default:()=>y}),_,v,y,b,x;function S(){return(S=t((()=>{_=e(r(),1),a(),c(),u(),f(),m(),v=i(),y={title:`Feedback/Alert`,component:h,parameters:l(`Alert`,s,o),tags:[`Feedback`]},b=e=>{let[t,n]=_.useState(!0);return(0,v.jsxs)(_.Fragment,{children:[(0,v.jsx)(p,{stretched:!0,children:(0,v.jsx)(d,{onClick:()=>n(!0),children:`Open`})}),t?(0,v.jsx)(h,{...e,onClosed:()=>n(!1)}):null]})},b.args={actions:[{title:`Cancel`,mode:`cancel`},{title:`Delete`,mode:`destructive`}],actionsLayout:`horizontal`,dismissLabel:`Cancel`,title:`Deleting a document`,description:`Are you sure you want to delete this document?`},x=[`Playground`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`(args: AlertProps) => {
  const [visible, setVisible] = React.useState(true);
  return (
    <React.Fragment>
      <Placeholder stretched>
        <Button onClick={() => setVisible(true)}>Open</Button>
      </Placeholder>
      {visible ? <Alert {...args} onClosed={() => setVisible(false)} /> : null}
    </React.Fragment>
  );
}`,...b.parameters?.docs?.source}}}})))()}export{b as n,S as r,g as t};