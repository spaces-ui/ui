import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{t as n}from"./jsx-runtime-DclU3Yl9.js";import{ji as r,n as i,pr as a}from"./dist-y5V6ia7r.js";import{i as o,t as s}from"./constants-2RT9JEP0.js";import{n as c,t as l}from"./createStoryParameters-CR1WVSgf.js";import{n as u,t as d}from"./Button-QImY586n.js";import{i as f,t as p}from"./src-CzXxgt7p.js";import{n as m,t as h}from"./ButtonGroup-D52bcOTl.js";var g=t({NestedButtonGroup:()=>w,Playground:()=>C,__namedExportsOrder:()=>T,default:()=>S}),_,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{p(),i(),o(),c(),u(),m(),_=n(),v={border:`2px dotted tomato`,boxSizing:`border-box`},y=`Button`,b=`Button (stretched)`,x=`Button with an icon`,S={title:`Layout/ButtonGroup`,component:h,parameters:l(`ButtonGroup`,s,{liveCodeEditor:{scope:{ButtonText:y,StretchedButtonText:b,ButtonWithIconLabel:x,ButtonGroupHighlightStyles:v}}}),decorators:[f],tags:[`Layout`]},C=e=>(0,_.jsxs)(h,{...e,children:[(0,_.jsx)(d,{size:`l`,appearance:`accent`,children:y}),(0,_.jsx)(d,{size:`l`,appearance:`accent`,stretched:!0,children:b}),(0,_.jsx)(d,{size:`m`,appearance:`accent`,before:(0,_.jsx)(a,{}),"aria-label":x}),(0,_.jsx)(d,{size:`m`,appearance:`accent`,before:(0,_.jsx)(a,{}),"aria-label":x,stretched:!0}),(0,_.jsx)(d,{size:`s`,appearance:`accent`,before:(0,_.jsx)(r,{}),"aria-label":x}),(0,_.jsx)(d,{size:`s`,appearance:`accent`,before:(0,_.jsx)(r,{}),"aria-label":x,stretched:!0})]}),w=e=>(0,_.jsxs)(h,{...e,children:[(0,_.jsxs)(h,{mode:`horizontal`,gap:`m`,stretched:!0,style:v,children:[(0,_.jsx)(d,{size:`l`,appearance:`accent`,stretched:!0,children:b}),(0,_.jsx)(d,{size:`l`,appearance:`accent`,before:(0,_.jsx)(a,{}),"aria-label":x})]}),(0,_.jsxs)(h,{mode:`horizontal`,gap:`m`,stretched:!0,style:v,children:[(0,_.jsx)(d,{size:`l`,appearance:`accent`,children:y}),(0,_.jsx)(d,{size:`l`,appearance:`accent`,before:(0,_.jsx)(a,{}),"aria-label":x})]}),(0,_.jsxs)(h,{mode:`horizontal`,gap:`m`,stretched:!1,style:v,children:[(0,_.jsx)(d,{size:`l`,appearance:`accent`,children:y}),(0,_.jsx)(d,{size:`l`,appearance:`accent`,before:(0,_.jsx)(a,{}),"aria-label":x})]}),(0,_.jsxs)(h,{mode:`horizontal`,gap:`m`,stretched:!0,style:v,children:[(0,_.jsx)(d,{size:`l`,appearance:`accent`,children:y}),(0,_.jsx)(d,{size:`l`,appearance:`accent`,stretched:!0,children:b}),(0,_.jsx)(d,{size:`l`,appearance:`accent`,children:y})]}),(0,_.jsxs)(h,{mode:`vertical`,gap:`m`,stretched:!1,style:v,children:[(0,_.jsx)(d,{size:`l`,appearance:`accent`,stretched:!0,children:b}),(0,_.jsx)(d,{size:`l`,appearance:`accent`,before:(0,_.jsx)(a,{}),"aria-label":x,stretched:!0}),(0,_.jsxs)(h,{mode:`horizontal`,stretched:!0,style:v,children:[(0,_.jsx)(d,{size:`l`,appearance:`accent`,before:(0,_.jsx)(a,{}),"aria-label":x}),(0,_.jsx)(d,{size:`l`,appearance:`accent`,stretched:!0,children:b})]})]})]}),T=[`Playground`,`NestedButtonGroup`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`(props: ButtonGroupProps) => (
  <ButtonGroup {...props}>
    <Button size="l" appearance="accent">
      {ButtonText}
    </Button>
    <Button size="l" appearance="accent" stretched>
      {StretchedButtonText}
    </Button>
    <Button size="m" appearance="accent" before={<Icon24Add />} aria-label={ButtonWithIconLabel} />
    <Button
      size="m"
      appearance="accent"
      before={<Icon24Add />}
      aria-label={ButtonWithIconLabel}
      stretched
    />
    <Button size="s" appearance="accent" before={<Icon16Add />} aria-label={ButtonWithIconLabel} />
    <Button
      size="s"
      appearance="accent"
      before={<Icon16Add />}
      aria-label={ButtonWithIconLabel}
      stretched
    />
  </ButtonGroup>
)`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`(props: ButtonGroupProps) => {
  return (
    <ButtonGroup {...props}>
      <ButtonGroup mode="horizontal" gap="m" stretched style={ButtonGroupHighlightStyles}>
        <Button size="l" appearance="accent" stretched>
          {StretchedButtonText}
        </Button>
        <Button
          size="l"
          appearance="accent"
          before={<Icon24Add />}
          aria-label={ButtonWithIconLabel}
        />
      </ButtonGroup>

      <ButtonGroup mode="horizontal" gap="m" stretched style={ButtonGroupHighlightStyles}>
        <Button size="l" appearance="accent">
          {ButtonText}
        </Button>
        <Button
          size="l"
          appearance="accent"
          before={<Icon24Add />}
          aria-label={ButtonWithIconLabel}
        />
      </ButtonGroup>

      <ButtonGroup mode="horizontal" gap="m" stretched={false} style={ButtonGroupHighlightStyles}>
        <Button size="l" appearance="accent">
          {ButtonText}
        </Button>
        <Button
          size="l"
          appearance="accent"
          before={<Icon24Add />}
          aria-label={ButtonWithIconLabel}
        />
      </ButtonGroup>

      <ButtonGroup mode="horizontal" gap="m" stretched style={ButtonGroupHighlightStyles}>
        <Button size="l" appearance="accent">
          {ButtonText}
        </Button>
        <Button size="l" appearance="accent" stretched>
          {StretchedButtonText}
        </Button>
        <Button size="l" appearance="accent">
          {ButtonText}
        </Button>
      </ButtonGroup>

      <ButtonGroup mode="vertical" gap="m" stretched={false} style={ButtonGroupHighlightStyles}>
        <Button size="l" appearance="accent" stretched>
          {StretchedButtonText}
        </Button>
        <Button
          size="l"
          appearance="accent"
          before={<Icon24Add />}
          aria-label={ButtonWithIconLabel}
          stretched
        />
        <ButtonGroup mode="horizontal" stretched style={ButtonGroupHighlightStyles}>
          <Button
            size="l"
            appearance="accent"
            before={<Icon24Add />}
            aria-label={ButtonWithIconLabel}
          />
          <Button size="l" appearance="accent" stretched>
            {StretchedButtonText}
          </Button>
        </ButtonGroup>
      </ButtonGroup>
    </ButtonGroup>
  );
}`,...w.parameters?.docs?.source}}}})))()}export{C as n,E as r,g as t};