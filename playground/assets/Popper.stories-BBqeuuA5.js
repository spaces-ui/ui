import{a as e,n as t,r as n}from"./rolldown-runtime-Dxh6kD9_.js";import{t as r}from"./react-Dl6wxFMh.js";import{t as i}from"./jsx-runtime-DclU3Yl9.js";import{i as a,n as o,t as s}from"./constants-2RT9JEP0.js";import{n as c,t as l}from"./createStoryParameters-CR1WVSgf.js";import{n as u,t as d}from"./Button-QImY586n.js";import{n as f,t as p}from"./Popper-V8eYgTuX.js";import{n as m,t as h}from"./Div-VYSroMrv.js";var g=n({Playground:()=>b,__namedExportsOrder:()=>x,default:()=>y}),_,v,y,b,x;function S(){return(S=t((()=>{_=e(r(),1),a(),c(),u(),m(),f(),v=i(),y={title:`Modals/Popper`,component:p,parameters:l(`Popper`,s,o),tags:[`Modals`]},b=e=>{let[t,n]=_.useState(e.shown||!1),r=_.useRef(null);return(0,v.jsxs)(_.Fragment,{children:[(0,v.jsx)(d,{getRootRef:r,onClick:()=>n(!t),children:t?`Close`:`Open`}),t&&(0,v.jsx)(p,{usePortal:!1,offsetByMainAxis:8,...e,targetRef:r,children:(0,v.jsx)(h,{children:`Hello`})})]})},x=[`Playground`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`(args: PopperProps) => {
  const [shown, setShown] = React.useState(args.shown || false);

  const buttonRef = React.useRef(null);
  return (
    <React.Fragment>
      <Button getRootRef={buttonRef} onClick={() => setShown(!shown)}>
        {shown ? 'Close' : 'Open'}
      </Button>
      {shown && (
        <Popper usePortal={false} offsetByMainAxis={8} {...args} targetRef={buttonRef}>
          <Div>Hello</Div>
        </Popper>
      )}
    </React.Fragment>
  );
}`,...b.parameters?.docs?.source}}}})))()}export{g as n,S as r,b as t};