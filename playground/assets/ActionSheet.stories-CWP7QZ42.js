import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{t as n}from"./react-Dl6wxFMh.js";import{t as r}from"./jsx-runtime-DclU3Yl9.js";import{Dt as i,N as a,Tt as o,V as s,Y as c,dt as l,n as u,yt as d,z as f}from"./dist-y5V6ia7r.js";import{i as p,n as m,r as h,t as g}from"./constants-2RT9JEP0.js";import{n as _,t as v}from"./createStoryParameters-CR1WVSgf.js";import{n as y,t as b}from"./ActionSheetItem-DIeVp445.js";import{n as x,t as S}from"./Button-QImY586n.js";import{n as C,t as w}from"./Placeholder-BrINpJ6S.js";import{n as T,t as E}from"./ActionSheet-CsqB8qU-.js";var D,O,k,A,j,M,N,P,F;function I(){return(I=t((()=>{D=e(n(),1),u(),p(),_(),y(),x(),C(),T(),O=r(),k={title:`Modals/ActionSheet`,component:E,parameters:v(`ActionSheet`,g,m),argTypes:{title:h,description:h},tags:[`Modals`]},A=e=>{let t=D.useRef(null),[n,r]=D.useState(!0);return(0,O.jsxs)(D.Fragment,{children:[(0,O.jsx)(w,{stretched:!0,children:(0,O.jsx)(S,{getRootRef:t,onClick:()=>r(!0),"aria-expanded":n,children:`Open`})}),n?(0,O.jsx)(E,{...e,onClosed:()=>r(!1),toggleRef:t}):null]})},A.args={children:(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(b,{children:`Save to bookmarks`}),(0,O.jsx)(b,{children:`Pin post`}),(0,O.jsx)(b,{children:`Turn off comments`}),(0,O.jsx)(b,{children:`Pin post`}),(0,O.jsx)(b,{mode:`destructive`,children:`Delete post`})]})},j=A.bind({}),j.args={children:(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(b,{before:(0,O.jsx)(d,{}),children:`Edit profile`}),(0,O.jsx)(b,{before:(0,O.jsx)(l,{}),children:`Play next`}),(0,O.jsx)(b,{before:(0,O.jsx)(f,{}),children:`Share`}),(0,O.jsx)(b,{before:(0,O.jsx)(i,{}),children:`Copy link`}),(0,O.jsx)(b,{before:(0,O.jsx)(o,{}),mode:`destructive`,children:`Delete playlist`})]})},M=A.bind({}),M.args={children:(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(b,{before:(0,O.jsx)(s,{}),subtitle:`Auto`,children:`Quality`}),(0,O.jsx)(b,{before:(0,O.jsx)(a,{}),subtitle:`None`,disabled:!0,children:`Subtitles`}),(0,O.jsx)(b,{before:(0,O.jsx)(c,{}),subtitle:`Regular`,children:`Playback speed`})]})},N=A.bind({}),N.args={title:`Do you really want to delete this video from your videos?`,children:(0,O.jsx)(b,{mode:`destructive`,children:`Delete video`})},P=A.bind({}),P.args={children:(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(b,{name:`menu`,selectable:!0,defaultChecked:!0,children:`Best friends`}),(0,O.jsx)(b,{name:`menu`,selectable:!0,children:`Relatives`}),(0,O.jsx)(b,{name:`menu`,selectable:!0,children:`Colleagues`}),(0,O.jsx)(b,{name:`menu`,selectable:!0,children:`School friends`}),(0,O.jsx)(b,{name:`menu`,selectable:!0,children:`University friends`})]})},F=[`Playground`,`WithIcon`,`WithSubtitle`,`WithTitle`,`WithSelectable`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`(args: ActionSheetProps) => {
  const baseToggleRef = React.useRef(null);
  const [visible, setVisible] = React.useState(true);
  return (
    <React.Fragment>
      <Placeholder stretched>
        <Button getRootRef={baseToggleRef} onClick={() => setVisible(true)} aria-expanded={visible}>
          Open
        </Button>
      </Placeholder>

      {visible ? (
        <ActionSheet {...args} onClosed={() => setVisible(false)} toggleRef={baseToggleRef} />
      ) : null}
    </React.Fragment>
  );
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`(args: ActionSheetProps) => {
  const baseToggleRef = React.useRef(null);
  const [visible, setVisible] = React.useState(true);
  return (
    <React.Fragment>
      <Placeholder stretched>
        <Button getRootRef={baseToggleRef} onClick={() => setVisible(true)} aria-expanded={visible}>
          Open
        </Button>
      </Placeholder>

      {visible ? (
        <ActionSheet {...args} onClosed={() => setVisible(false)} toggleRef={baseToggleRef} />
      ) : null}
    </React.Fragment>
  );
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`(args: ActionSheetProps) => {
  const baseToggleRef = React.useRef(null);
  const [visible, setVisible] = React.useState(true);
  return (
    <React.Fragment>
      <Placeholder stretched>
        <Button getRootRef={baseToggleRef} onClick={() => setVisible(true)} aria-expanded={visible}>
          Open
        </Button>
      </Placeholder>

      {visible ? (
        <ActionSheet {...args} onClosed={() => setVisible(false)} toggleRef={baseToggleRef} />
      ) : null}
    </React.Fragment>
  );
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`(args: ActionSheetProps) => {
  const baseToggleRef = React.useRef(null);
  const [visible, setVisible] = React.useState(true);
  return (
    <React.Fragment>
      <Placeholder stretched>
        <Button getRootRef={baseToggleRef} onClick={() => setVisible(true)} aria-expanded={visible}>
          Open
        </Button>
      </Placeholder>

      {visible ? (
        <ActionSheet {...args} onClosed={() => setVisible(false)} toggleRef={baseToggleRef} />
      ) : null}
    </React.Fragment>
  );
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`(args: ActionSheetProps) => {
  const baseToggleRef = React.useRef(null);
  const [visible, setVisible] = React.useState(true);
  return (
    <React.Fragment>
      <Placeholder stretched>
        <Button getRootRef={baseToggleRef} onClick={() => setVisible(true)} aria-expanded={visible}>
          Open
        </Button>
      </Placeholder>

      {visible ? (
        <ActionSheet {...args} onClosed={() => setVisible(false)} toggleRef={baseToggleRef} />
      ) : null}
    </React.Fragment>
  );
}`,...P.parameters?.docs?.source}}}})))()}I();export{A as Playground,j as WithIcon,P as WithSelectable,M as WithSubtitle,N as WithTitle,F as __namedExportsOrder,k as default};