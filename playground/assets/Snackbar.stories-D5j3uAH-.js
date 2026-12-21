import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{t as n}from"./react-Dl6wxFMh.js";import{t as r}from"./jsx-runtime-DclU3Yl9.js";import{$t as i,_t as a,n as o}from"./dist-y5V6ia7r.js";import{i as s,n as c,r as l,t as u}from"./constants-2RT9JEP0.js";import{n as d,t as f}from"./createStoryParameters-CR1WVSgf.js";import{n as p,t as m}from"./createFieldWithPresets-Xx792uWt.js";import{n as h,o as g}from"./mock-DgMrteHQ.js";import{n as _,t as v}from"./Avatar-BgR5be_P.js";import{n as y,t as b}from"./Image-DPSQc2Ku.js";import{n as x,t as S}from"./Snackbar-DfhTZw67.js";var C,w,T,E,D,O,k;function A(){return(A=t((()=>{C=e(n(),1),o(),s(),g(),p(),d(),_(),y(),x(),w=r(),T={title:`Feedback/Snackbar`,component:S,parameters:f(`Snackbar`,u,c),argTypes:{before:m({iconSizes:[`24`,`28`],additionalPresets:{Icon24ThumbsUpOutline:(0,w.jsx)(i,{fill:`var(--spaces--color_icon_accent)`}),Icon28ErrorCircleOutline:(0,w.jsx)(a,{fill:`var(--spaces--color_icon_negative)`}),Avatar:(0,w.jsx)(v,{size:32,src:h()}),Image:(0,w.jsx)(b,{size:40,src:h(`app_shorm_online`)})}}),after:m({iconSizes:[`24`],sizeIconsCount:10,additionalPresets:{Avatar:(0,w.jsx)(v,{size:32,src:h()})}}),subtitle:l,offsetY:l,action:{control:`text`}},tags:[`Feedback`]},E=e=>{let[t,n]=C.useState(!0),r=()=>{n(!1),e.onClosed?.()};return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(`button`,{onClick:()=>n(!0),children:`Open`}),t?(0,w.jsx)(S,{...e,onClosed:r}):null]})},E.args={before:`Icon24ThumbsUpOutline`,action:`Share`,children:`One friend recommends this service`},D=E.bind({}),D.args={...E.args,action:void 0,subtitle:`You can recommend the service in the extra menu`},O=E.bind({}),O.args={...E.args,action:void 0,offsetY:`48px`},k=[`Playground`,`WithSubtitle`,`WithBottomOffset`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`(args: SnackbarProps) => {
  const [open, setOpen] = React.useState(true);
  const handleClosed = () => {
    setOpen(false);
    args.onClosed?.();
  };
  return (
    <>
      <button onClick={() => setOpen(true)}>Open</button>
      {open ? <Snackbar {...args} onClosed={handleClosed} /> : null}
    </>
  );
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`(args: SnackbarProps) => {
  const [open, setOpen] = React.useState(true);
  const handleClosed = () => {
    setOpen(false);
    args.onClosed?.();
  };
  return (
    <>
      <button onClick={() => setOpen(true)}>Open</button>
      {open ? <Snackbar {...args} onClosed={handleClosed} /> : null}
    </>
  );
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`(args: SnackbarProps) => {
  const [open, setOpen] = React.useState(true);
  const handleClosed = () => {
    setOpen(false);
    args.onClosed?.();
  };
  return (
    <>
      <button onClick={() => setOpen(true)}>Open</button>
      {open ? <Snackbar {...args} onClosed={handleClosed} /> : null}
    </>
  );
}`,...O.parameters?.docs?.source}}}})))()}A();export{E as Playground,O as WithBottomOffset,D as WithSubtitle,k as __namedExportsOrder,T as default};