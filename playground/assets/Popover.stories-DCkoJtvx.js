import{a as e,n as t,r as n}from"./rolldown-runtime-Dxh6kD9_.js";import{t as r}from"./react-Dl6wxFMh.js";import{t as i}from"./jsx-runtime-DclU3Yl9.js";import{Ci as a,Tt as o,n as s,qt as c}from"./dist-y5V6ia7r.js";import{n as l,t as u}from"./Text-Cr-x6dIi.js";import{n as d,t as ee}from"./usePopover-C6mEDRQf.js";import{i as te,n as ne}from"./constants-2RT9JEP0.js";import{n as re,t as ie}from"./createStoryParameters-CR1WVSgf.js";import{n as ae,t as f}from"./Box-SoCocohp.js";import{n as p,t as oe}from"./Group-C3hTST43.js";import{n as m,t as h}from"./Button-QImY586n.js";import{n as g,t as _}from"./IconButton-DcfsDnVD.js";import{n as v,o as y}from"./mock-DgMrteHQ.js";import{n as b,t as x}from"./Avatar-BgR5be_P.js";import{n as se,t as S}from"./Flex-DPHpplVv.js";import{n as C,t as w}from"./Input-uFs7dNfs.js";import{n as T,t as E}from"./CellButton-swPzX7LI.js";import{n as D,t as O}from"./Checkbox-Dc27-jrm.js";import{n as k,t as A}from"./FormItem-CBtdIpQi.js";import{n as j,t as M}from"./Div-VYSroMrv.js";import{n as N,t as P}from"./FormLayoutGroup-BJeFqjgR.js";import{n as F,t as I}from"./Popover-sMP2l4at.js";var L=n({Example:()=>Z,Modal:()=>q,ModalWithUsePopover:()=>Y,NestedModal:()=>J,NestedModalWithUsePopover:()=>X,Playground:()=>K,__namedExportsOrder:()=>Q,default:()=>G});function R(){return(0,W.jsx)(I,{trigger:`hover`,placement:`bottom`,role:`tooltip`,"aria-describedby":`tooltip-1`,content:(0,W.jsx)(M,{children:(0,W.jsx)(u,{children:`Hello`})}),children:(0,W.jsx)(h,{id:`tooltip-1`,mode:`outline`,children:`Hover over me`})})}function z(){return(0,W.jsx)(I,{noStyling:!0,trigger:`click`,id:`menupopup`,role:`dialog`,"aria-labelledby":`menubutton`,content:({onClose:e})=>(0,W.jsxs)(oe,{mode:`card`,children:[(0,W.jsx)(E,{role:`menuitem`,before:(0,W.jsx)(c,{}),onClick:e,children:`Add`}),(0,W.jsx)(E,{role:`menuitem`,before:(0,W.jsx)(o,{}),appearance:`negative`,onClick:e,children:`Delete`})]}),children:(0,W.jsx)(h,{id:`menubutton`,"aria-controls":`menupopup`,mode:`outline`,children:`Click me`})})}function B(){return(0,W.jsx)(I,{trigger:`focus`,role:`dialog`,"aria-describedby":`dialog-2`,content:({onClose:e})=>(0,W.jsxs)(P,{children:[(0,W.jsx)(A,{top:`Name`,children:(0,W.jsx)(w,{})}),(0,W.jsx)(A,{top:`Last name`,children:(0,W.jsx)(w,{})}),(0,W.jsx)(A,{top:`Agreement`,children:(0,W.jsx)(O,{name:`agreement`,children:`I agree`})}),(0,W.jsx)(A,{children:(0,W.jsx)(h,{onClick:e,children:`Send`})})]}),children:(0,W.jsx)(h,{id:`dialog-2`,mode:`outline`,children:`Focus me with Tab (or click)`})})}function V(){return(0,W.jsx)(I,{trigger:[`click`,`hover`,`focus`],placement:`right`,role:`tooltip`,"aria-describedby":`tooltip-3`,content:(0,W.jsx)(M,{children:(0,W.jsx)(x,{src:v(`app_promokot`),alt:`Cat`})}),children:(0,W.jsx)(h,{id:`tooltip-3`,mode:`outline`,children:`Click, hover or focus me`})})}function H(){let[e,t]=U.useState(!1),n=U.useCallback((e,n)=>{if(!e)switch(n){case`callback`:case`escape-key`:case`click-outside`:t(!1)}},[]);return(0,W.jsx)(I,{trigger:`manual`,shown:e,role:`dialog`,"aria-describedby":`dialog-3`,content:({onClose:e})=>(0,W.jsxs)(S,{style:{position:`relative`,width:180,height:100},children:[(0,W.jsx)(`div`,{style:{position:`absolute`,top:0,right:0},children:(0,W.jsx)(_,{"aria-label":`Close dialog`,onClick:e,children:(0,W.jsx)(a,{})})}),(0,W.jsxs)(`div`,{style:{margin:`auto`,textAlign:`center`},children:[`The cake`,(0,W.jsx)(`br`,{}),`is`,(0,W.jsx)(`br`,{}),`a lie`]})]}),onShownChange:n,children:(0,W.jsx)(h,{id:`dialog-3`,onClick:()=>t(e=>!e),children:`I toggle the state with useState`})})}var U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=t((()=>{U=e(r(),1),s(),te(),y(),re(),b(),ae(),m(),T(),D(),j(),se(),k(),N(),p(),g(),C(),l(),F(),ee(),W=i(),G={title:`Modals/Popover`,component:I,parameters:ie(`Popover`,ne),tags:[`Modals`]},K=e=>(0,W.jsx)(I,{trigger:`hover`,placement:`bottom`,role:`tooltip`,"aria-describedby":`tooltip-1`,content:(0,W.jsx)(M,{children:(0,W.jsx)(u,{children:`Hello`})}),...e,children:(0,W.jsx)(h,{id:`tooltip-1`,mode:`outline`,children:`Hover over me`})}),q=e=>(0,W.jsx)(I,{...e,modal:!0,trigger:`click`,placement:`bottom`,role:`dialog`,"aria-labelledby":`popover-with-backdrop-trigger`,content:(0,W.jsx)(f,{padding:`m`,children:`Popover content`}),children:(0,W.jsx)(h,{id:`popover-with-backdrop-trigger`,children:`Open Popover with a backdrop`})}),J=()=>(0,W.jsx)(I,{modal:!0,placement:`bottom`,role:`dialog`,"aria-labelledby":`parent-popover-trigger`,content:(0,W.jsx)(f,{padding:`m`,children:(0,W.jsx)(I,{modal:!0,placement:`bottom`,role:`dialog`,"aria-labelledby":`nested-popover-trigger`,content:(0,W.jsx)(f,{padding:`m`,children:`Nested Popover content`}),children:(0,W.jsx)(h,{id:`nested-popover-trigger`,children:`Open nested Popover`})})}),children:(0,W.jsx)(h,{id:`parent-popover-trigger`,children:`Open Popover`})}),Y=()=>{let{anchorRef:e,anchorProps:t,popover:n}=d({modal:!0,placement:`bottom`,role:`dialog`,"aria-labelledby":`hook-modal-trigger`,content:(0,W.jsx)(f,{padding:`m`,children:`Popover content`})});return(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(h,{id:`hook-modal-trigger`,getRootRef:e,...t,children:`Open a Popover with a backdrop`}),n]})},X=()=>{let e=d({modal:!0,placement:`bottom`,role:`dialog`,"aria-labelledby":`hook-nested-trigger`,content:(0,W.jsx)(f,{padding:`m`,children:`Nested Popover content`})}),t=d({modal:!0,placement:`bottom`,role:`dialog`,"aria-labelledby":`hook-parent-trigger`,content:(0,W.jsxs)(f,{padding:`m`,children:[(0,W.jsx)(h,{id:`hook-nested-trigger`,getRootRef:e.anchorRef,...e.anchorProps,children:`Open a nested Popover`}),e.popover]})});return(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(h,{id:`hook-parent-trigger`,getRootRef:t.anchorRef,...t.anchorProps,children:`Open Popover`}),t.popover]})},Z=()=>(0,W.jsxs)(S,{margin:`auto`,direction:`column`,align:`start`,gap:`2xl`,children:[(0,W.jsx)(R,{}),(0,W.jsx)(z,{}),(0,W.jsx)(B,{}),(0,W.jsx)(V,{}),(0,W.jsx)(H,{})]}),Z.parameters={liveCodeEditor:{scope:{PopoverWithTriggerHover:R,PopoverWithAllTriggers:V,PopoverWithTriggerManual:H,PopoverWithTriggerClick:z,PopoverWithTriggerFocus:B}}},Q=[`Playground`,`Modal`,`NestedModal`,`ModalWithUsePopover`,`NestedModalWithUsePopover`,`Example`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`(args: PopoverProps) => (
  <Popover
    trigger="hover"
    placement="bottom"
    role="tooltip"
    aria-describedby="tooltip-1"
    content={
      <Div>
        <Text>Hello</Text>
      </Div>
    }
    {...args}
  >
    <Button id="tooltip-1" mode="outline">
      Hover over me
    </Button>
  </Popover>
)`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`(args: PopoverProps) => (
  <Popover
    {...args}
    modal
    trigger="click"
    placement="bottom"
    role="dialog"
    aria-labelledby="popover-with-backdrop-trigger"
    content={<Box padding="m">Popover content</Box>}
  >
    <Button id="popover-with-backdrop-trigger">Open Popover with a backdrop</Button>
  </Popover>
)`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`() => (
  <Popover
    modal
    placement="bottom"
    role="dialog"
    aria-labelledby="parent-popover-trigger"
    content={
      <Box padding="m">
        <Popover
          modal
          placement="bottom"
          role="dialog"
          aria-labelledby="nested-popover-trigger"
          content={<Box padding="m">Nested Popover content</Box>}
        >
          <Button id="nested-popover-trigger">Open nested Popover</Button>
        </Popover>
      </Box>
    }
  >
    <Button id="parent-popover-trigger">Open Popover</Button>
  </Popover>
)`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`() => {
  const { anchorRef, anchorProps, popover } = usePopover<HTMLButtonElement>({
    'modal': true,
    'placement': 'bottom',
    'role': 'dialog',
    'aria-labelledby': 'hook-modal-trigger',
    'content': <Box padding="m">Popover content</Box>,
  });

  return (
    <>
      <Button id="hook-modal-trigger" getRootRef={anchorRef} {...anchorProps}>
        Open a Popover with a backdrop
      </Button>
      {popover}
    </>
  );
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`() => {
  const nested = usePopover<HTMLButtonElement>({
    'modal': true,
    'placement': 'bottom',
    'role': 'dialog',
    'aria-labelledby': 'hook-nested-trigger',
    'content': <Box padding="m">Nested Popover content</Box>,
  });
  const parent = usePopover<HTMLButtonElement>({
    'modal': true,
    'placement': 'bottom',
    'role': 'dialog',
    'aria-labelledby': 'hook-parent-trigger',
    'content': (
      <Box padding="m">
        <Button id="hook-nested-trigger" getRootRef={nested.anchorRef} {...nested.anchorProps}>
          Open a nested Popover
        </Button>
        {nested.popover}
      </Box>
    ),
  });

  return (
    <>
      <Button id="hook-parent-trigger" getRootRef={parent.anchorRef} {...parent.anchorProps}>
        Open Popover
      </Button>
      {parent.popover}
    </>
  );
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`() => {
  return (
    <Flex margin="auto" direction="column" align="start" gap="2xl">
      <PopoverWithTriggerHover />
      <PopoverWithTriggerClick />
      <PopoverWithTriggerFocus />
      <PopoverWithAllTriggers />
      <PopoverWithTriggerManual />
    </Flex>
  );
}`,...Z.parameters?.docs?.source}}}})))()}export{L as n,$ as r,K as t};