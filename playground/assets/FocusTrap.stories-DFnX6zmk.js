import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{t as n}from"./react-Dl6wxFMh.js";import{t as r}from"./jsx-runtime-DclU3Yl9.js";import{n as i,t as a}from"./Text-Cr-x6dIi.js";import{i as o,n as s,t as c}from"./constants-2RT9JEP0.js";import{n as l,t as u}from"./createStoryParameters-CR1WVSgf.js";import{n as d,t as f}from"./Box-SoCocohp.js";import{n as p,t as m}from"./Button-QImY586n.js";import{n as h,t as g}from"./useGlobalEscKeyDown-BUM6zEEh.js";import{r as _,t as v}from"./FocusTrap-CZfmNvBp.js";import{n as y,t as b}from"./ButtonGroup-D52bcOTl.js";import{n as x,t as S}from"./Flex-DPHpplVv.js";import{n as C,t as w}from"./Input-uFs7dNfs.js";import{n as T,t as E}from"./Checkbox-Dc27-jrm.js";import{n as D,t as O}from"./FormItem-CBtdIpQi.js";import{n as k,t as A}from"./Spacing-zXfKHQJ-.js";var j,M,N,P,F,I,L,R,z,B,V,H;function U(){return(U=t((()=>{j=e(n(),1),g(),o(),l(),d(),p(),y(),T(),x(),D(),C(),k(),i(),_(),M=r(),N={padding:16,border:`2px solid var(--spaces--color_accent_blue)`,borderRadius:8},P={title:`Utils/FocusTrap`,component:v,parameters:u(`FocusTrap`,c,s,{liveCodeEditor:{scope:{containerStyle:N}}}),tags:[`Utilities`]},F=e=>{let t=j.useRef(null);return(0,M.jsx)(v,{...e,rootRef:t,children:(0,M.jsx)(`div`,{ref:t,tabIndex:-1,style:N,children:(0,M.jsxs)(S,{direction:`column`,gap:`m`,children:[(0,M.jsx)(O,{top:`Name`,children:(0,M.jsx)(w,{placeholder:`Enter name`})}),(0,M.jsx)(O,{top:`Email`,children:(0,M.jsx)(w,{placeholder:`Enter email`,type:`email`})}),(0,M.jsxs)(b,{children:[(0,M.jsx)(m,{children:`Send`}),(0,M.jsx)(m,{mode:`secondary`,children:`Cancel`})]})]})})})},F.args={autoFocus:!0,restoreFocus:!0,disabled:!1},I=()=>{let[e,t]=j.useState(!1),n=j.useRef(null);return(0,M.jsxs)(S,{direction:`column`,gap:`l`,children:[(0,M.jsx)(m,{onClick:()=>t(e=>!e),children:e?`Close area`:`Open an area with focus trapping`}),e&&(0,M.jsx)(v,{rootRef:n,autoFocus:!0,restoreFocus:!0,children:(0,M.jsx)(`div`,{ref:n,tabIndex:-1,style:N,children:(0,M.jsxs)(S,{direction:`column`,gap:`m`,children:[(0,M.jsx)(a,{children:`Focus is looped inside this area. Press Tab to navigate.`}),(0,M.jsx)(A,{}),(0,M.jsx)(w,{placeholder:`First input`}),(0,M.jsx)(w,{placeholder:`Second input`}),(0,M.jsxs)(b,{children:[(0,M.jsx)(m,{children:`Action`}),(0,M.jsx)(m,{mode:`secondary`,onClick:()=>t(!1),children:`Close`})]})]})})})]})},L=()=>{let[e,t]=j.useState(`true`),[n,r]=j.useState(!0),i=j.useRef(null);return(0,M.jsxs)(S,{direction:`column`,gap:`l`,children:[(0,M.jsx)(S,{gap:`m`,align:`center`,children:(0,M.jsxs)(f,{children:[(0,M.jsx)(a,{weight:`2`,children:`autoFocus mode:`}),(0,M.jsx)(A,{size:8}),(0,M.jsxs)(b,{children:[(0,M.jsx)(m,{mode:e===`true`?`primary`:`secondary`,onClick:()=>t(`true`),children:`true`}),(0,M.jsx)(m,{mode:e===`root`?`primary`:`secondary`,onClick:()=>t(`root`),children:`root`}),(0,M.jsx)(m,{mode:e===`false`?`primary`:`secondary`,onClick:()=>t(`false`),children:`false`})]})]})}),(0,M.jsx)(m,{mode:`secondary`,onClick:()=>r(e=>!e),children:n?`Hide`:`Show`}),n&&(0,M.jsx)(v,{rootRef:i,autoFocus:e===`true`||e===`root`&&`root`,children:(0,M.jsx)(`div`,{ref:i,tabIndex:-1,style:N,children:(0,M.jsxs)(S,{direction:`column`,gap:`m`,children:[(0,M.jsxs)(a,{children:[e===`true`&&`Focus is set on the first interactive element automatically`,e===`root`&&`Focus is set on the container root element`,e===`false`&&`Autofocus is off`]}),(0,M.jsx)(w,{placeholder:`First input`}),(0,M.jsx)(w,{placeholder:`Second input`}),(0,M.jsx)(m,{children:`Button`})]})})},e)]})},R=()=>{let[e,t]=j.useState(!1),n=j.useRef(null),r=j.useRef(null);return(0,M.jsxs)(S,{direction:`column`,gap:`l`,children:[(0,M.jsxs)(S,{gap:`m`,children:[(0,M.jsx)(m,{onClick:()=>t(!0),children:`Open`}),(0,M.jsx)(m,{mode:`secondary`,getRootRef:r,children:`Alternative focus`})]}),e&&(0,M.jsx)(v,{rootRef:n,autoFocus:!0,restoreFocus:()=>r.current||!0,children:(0,M.jsx)(`div`,{ref:n,tabIndex:-1,style:N,children:(0,M.jsxs)(S,{direction:`column`,gap:`m`,children:[(0,M.jsx)(a,{children:`On close, focus returns to the “Alternative focus” button, not to “Open”.`}),(0,M.jsx)(m,{onClick:()=>t(!1),children:`Close`})]})})})]})},z=()=>{let[e,t]=j.useState(!1),n=j.useRef(null);return(0,M.jsxs)(S,{direction:`column`,gap:`l`,children:[(0,M.jsx)(E,{checked:e,onChange:e=>t(e.target.checked),children:`Disable focus trapping`}),(0,M.jsx)(v,{rootRef:n,disabled:e,children:(0,M.jsx)(`div`,{ref:n,tabIndex:-1,style:{...N,borderColor:e?`var(--spaces--color_icon_secondary)`:`var(--spaces--color_accent_blue)`},children:(0,M.jsxs)(S,{direction:`column`,gap:`m`,children:[(0,M.jsx)(a,{children:e?`Focus trapping is off: Tab can move focus out of the area`:`Focus trapping is on: focus is looped inside the area`}),(0,M.jsx)(w,{placeholder:`Input`}),(0,M.jsx)(m,{children:`Button inside FocusTrap`})]})})}),(0,M.jsx)(m,{mode:`outline`,children:`Button outside FocusTrap`})]})},B=()=>{let[e,t]=j.useState(!1),n=j.useRef(null),r=j.useRef(null);return(0,M.jsxs)(S,{direction:`column`,gap:`l`,children:[(0,M.jsx)(a,{children:`When a nested FocusTrap opens, the first one must be disabled to avoid conflicts.`}),(0,M.jsx)(v,{rootRef:n,disabled:e,children:(0,M.jsxs)(`div`,{ref:n,tabIndex:-1,style:{...N,borderColor:e?`var(--spaces--color_icon_secondary)`:`var(--spaces--color_accent_blue)`},children:[(0,M.jsxs)(S,{direction:`column`,gap:`m`,children:[(0,M.jsxs)(a,{weight:`2`,children:[`First FocusTrap `,e?`(off)`:`(active)`]}),(0,M.jsx)(w,{placeholder:`Input in the first FocusTrap`}),(0,M.jsx)(m,{onClick:()=>t(!0),children:`Open nested`})]}),e&&(0,M.jsx)(A,{size:16,children:(0,M.jsx)(v,{rootRef:r,autoFocus:!0,restoreFocus:!0,children:(0,M.jsx)(`div`,{ref:r,tabIndex:-1,style:{...N,borderColor:`var(--spaces--color_accent_green)`,marginTop:16},children:(0,M.jsxs)(S,{direction:`column`,gap:`m`,children:[(0,M.jsx)(a,{weight:`2`,children:`Nested FocusTrap (active)`}),(0,M.jsx)(w,{placeholder:`Input in the nested FocusTrap`}),(0,M.jsx)(m,{onClick:()=>t(!1),children:`Close`})]})})})})]})})]})},V=()=>{let[e,t]=j.useState(!1),n=j.useRef(null);return h(e,()=>t(!1)),(0,M.jsxs)(S,{direction:`column`,gap:`l`,children:[(0,M.jsx)(m,{onClick:()=>t(!0),children:`Open modal`}),e&&(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(`div`,{style:{position:`fixed`,inset:0,background:`rgba(0, 0, 0, 0.5)`,zIndex:100},onClick:()=>t(!1)}),(0,M.jsx)(v,{rootRef:n,autoFocus:!0,restoreFocus:!0,children:(0,M.jsx)(`div`,{ref:n,tabIndex:-1,role:`dialog`,"aria-modal":`true`,"aria-label":`Modal example`,style:{position:`fixed`,top:`50%`,left:`50%`,transform:`translate(-50%, -50%)`,background:`var(--spaces--color_background_content)`,padding:24,borderRadius:12,zIndex:101,minWidth:300},children:(0,M.jsxs)(S,{direction:`column`,gap:`m`,children:[(0,M.jsx)(a,{weight:`2`,children:`Modal`}),(0,M.jsx)(a,{children:`Press Escape or the button to close`}),(0,M.jsx)(A,{}),(0,M.jsx)(O,{top:`Name`,children:(0,M.jsx)(w,{placeholder:`Enter name`})}),(0,M.jsxs)(b,{stretched:!0,children:[(0,M.jsx)(m,{onClick:()=>t(!1),children:`Save`}),(0,M.jsx)(m,{mode:`secondary`,onClick:()=>t(!1),children:`Cancel`})]})]})})})]})]})},V.parameters={liveCodeEditor:{scope:{useGlobalEscKeyDown:h}}},H=[`Playground`,`WithToggle`,`AutoFocusModes`,`RestoreFocusExample`,`DisabledExample`,`NestedFocusTraps`,`ModalLikeUsage`],F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`(args: FocusTrapProps) => {
  const focusTrapRef = React.useRef(null);
  return (
    <FocusTrap {...args} rootRef={focusTrapRef}>
      <div ref={focusTrapRef} tabIndex={-1} style={containerStyle}>
        <Flex direction="column" gap="m">
          <FormItem top="Name">
            <Input placeholder="Enter name" />
          </FormItem>
          <FormItem top="Email">
            <Input placeholder="Enter email" type="email" />
          </FormItem>
          <ButtonGroup>
            <Button>Send</Button>
            <Button mode="secondary">Cancel</Button>
          </ButtonGroup>
        </Flex>
      </div>
    </FocusTrap>
  );
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`() => {
  const [open, setOpen] = React.useState(false);
  const focusTrapRef = React.useRef(null);
  return (
    <Flex direction="column" gap="l">
      <Button onClick={() => setOpen((prev) => !prev)}>
        {open ? 'Close area' : 'Open an area with focus trapping'}
      </Button>
      {open && (
        <FocusTrap rootRef={focusTrapRef} autoFocus restoreFocus>
          <div ref={focusTrapRef} tabIndex={-1} style={containerStyle}>
            <Flex direction="column" gap="m">
              <Text>Focus is looped inside this area. Press Tab to navigate.</Text>
              <Spacing />
              <Input placeholder="First input" />
              <Input placeholder="Second input" />
              <ButtonGroup>
                <Button>Action</Button>
                <Button mode="secondary" onClick={() => setOpen(false)}>
                  Close
                </Button>
              </ButtonGroup>
            </Flex>
          </div>
        </FocusTrap>
      )}
    </Flex>
  );
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`() => {
  const [mode, setMode] = React.useState<'true' | 'root' | 'false'>('true');
  const [show, setShow] = React.useState(true);
  const focusTrapRef = React.useRef<HTMLDivElement>(null);

  const autoFocusValue = mode === 'true' ? true : mode === 'root' ? 'root' : false;
  return (
    <Flex direction="column" gap="l">
      <Flex gap="m" align="center">
        <Box>
          <Text weight="2">autoFocus mode:</Text>
          <Spacing size={8} />
          <ButtonGroup>
            <Button
              mode={mode === 'true' ? 'primary' : 'secondary'}
              onClick={() => setMode('true')}
            >
              true
            </Button>
            <Button
              mode={mode === 'root' ? 'primary' : 'secondary'}
              onClick={() => setMode('root')}
            >
              root
            </Button>
            <Button
              mode={mode === 'false' ? 'primary' : 'secondary'}
              onClick={() => setMode('false')}
            >
              false
            </Button>
          </ButtonGroup>
        </Box>
      </Flex>
      <Button mode="secondary" onClick={() => setShow((prev) => !prev)}>
        {show ? 'Hide' : 'Show'}
      </Button>
      {show && (
        <FocusTrap key={mode} rootRef={focusTrapRef} autoFocus={autoFocusValue}>
          <div ref={focusTrapRef} tabIndex={-1} style={containerStyle}>
            <Flex direction="column" gap="m">
              <Text>
                {mode === 'true' && 'Focus is set on the first interactive element automatically'}
                {mode === 'root' && 'Focus is set on the container root element'}
                {mode === 'false' && 'Autofocus is off'}
              </Text>
              <Input placeholder="First input" />
              <Input placeholder="Second input" />
              <Button>Button</Button>
            </Flex>
          </div>
        </FocusTrap>
      )}
    </Flex>
  );
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`() => {
  const [open, setOpen] = React.useState(false);
  const focusTrapRef = React.useRef<HTMLDivElement>(null);
  const alternativeRef = React.useRef<HTMLButtonElement>(null);

  return (
    <Flex direction="column" gap="l">
      <Flex gap="m">
        <Button onClick={() => setOpen(true)}>Open</Button>
        <Button mode="secondary" getRootRef={alternativeRef}>
          Alternative focus
        </Button>
      </Flex>
      {open && (
        <FocusTrap
          rootRef={focusTrapRef}
          autoFocus
          restoreFocus={() => alternativeRef.current || true}
        >
          <div ref={focusTrapRef} tabIndex={-1} style={containerStyle}>
            <Flex direction="column" gap="m">
              <Text>On close, focus returns to the “Alternative focus” button, not to “Open”.</Text>
              <Button onClick={() => setOpen(false)}>Close</Button>
            </Flex>
          </div>
        </FocusTrap>
      )}
    </Flex>
  );
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`() => {
  const [disabled, setDisabled] = React.useState(false);
  const focusTrapRef = React.useRef<HTMLDivElement>(null);

  return (
    <Flex direction="column" gap="l">
      <Checkbox checked={disabled} onChange={(e) => setDisabled(e.target.checked)}>
        Disable focus trapping
      </Checkbox>
      <FocusTrap rootRef={focusTrapRef} disabled={disabled}>
        <div
          ref={focusTrapRef}
          tabIndex={-1}
          style={{
            ...containerStyle,
            borderColor: disabled
              ? 'var(--spaces--color_icon_secondary)'
              : 'var(--spaces--color_accent_blue)',
          }}
        >
          <Flex direction="column" gap="m">
            <Text>
              {disabled
                ? 'Focus trapping is off: Tab can move focus out of the area'
                : 'Focus trapping is on: focus is looped inside the area'}
            </Text>
            <Input placeholder="Input" />
            <Button>Button inside FocusTrap</Button>
          </Flex>
        </div>
      </FocusTrap>
      <Button mode="outline">Button outside FocusTrap</Button>
    </Flex>
  );
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`() => {
  const [showSecond, setShowSecond] = React.useState(false);
  const firstRef = React.useRef<HTMLDivElement>(null);
  const secondRef = React.useRef<HTMLDivElement>(null);
  return (
    <Flex direction="column" gap="l">
      <Text>When a nested FocusTrap opens, the first one must be disabled to avoid conflicts.</Text>
      <FocusTrap rootRef={firstRef} disabled={showSecond}>
        <div
          ref={firstRef}
          tabIndex={-1}
          style={{
            ...containerStyle,
            borderColor: showSecond
              ? 'var(--spaces--color_icon_secondary)'
              : 'var(--spaces--color_accent_blue)',
          }}
        >
          <Flex direction="column" gap="m">
            <Text weight="2">First FocusTrap {showSecond ? '(off)' : '(active)'}</Text>
            <Input placeholder="Input in the first FocusTrap" />
            <Button onClick={() => setShowSecond(true)}>Open nested</Button>
          </Flex>
          {showSecond && (
            <Spacing size={16}>
              <FocusTrap rootRef={secondRef} autoFocus restoreFocus>
                <div
                  ref={secondRef}
                  tabIndex={-1}
                  style={{
                    ...containerStyle,
                    borderColor: 'var(--spaces--color_accent_green)',
                    marginTop: 16,
                  }}
                >
                  <Flex direction="column" gap="m">
                    <Text weight="2">Nested FocusTrap (active)</Text>
                    <Input placeholder="Input in the nested FocusTrap" />
                    <Button onClick={() => setShowSecond(false)}>Close</Button>
                  </Flex>
                </div>
              </FocusTrap>
            </Spacing>
          )}
        </div>
      </FocusTrap>
    </Flex>
  );
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`() => {
  const [open, setOpen] = React.useState(false);
  const focusTrapRef = React.useRef<HTMLDivElement>(null);
  useGlobalEscKeyDown(open, () => setOpen(false));
  return (
    <Flex direction="column" gap="l">
      <Button onClick={() => setOpen(true)}>Open modal</Button>
      {open && (
        <>
          <div
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0, 0, 0, 0.5)',
              zIndex: 100,
            }}
            onClick={() => setOpen(false)}
          />
          <FocusTrap rootRef={focusTrapRef} autoFocus restoreFocus>
            <div
              ref={focusTrapRef}
              tabIndex={-1}
              role="dialog"
              aria-modal="true"
              aria-label="Modal example"
              style={{
                position: 'fixed',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                background: 'var(--spaces--color_background_content)',
                padding: 24,
                borderRadius: 12,
                zIndex: 101,
                minWidth: 300,
              }}
            >
              <Flex direction="column" gap="m">
                <Text weight="2">Modal</Text>
                <Text>Press Escape or the button to close</Text>
                <Spacing />
                <FormItem top="Name">
                  <Input placeholder="Enter name" />
                </FormItem>
                <ButtonGroup stretched>
                  <Button onClick={() => setOpen(false)}>Save</Button>
                  <Button mode="secondary" onClick={() => setOpen(false)}>
                    Cancel
                  </Button>
                </ButtonGroup>
              </Flex>
            </div>
          </FocusTrap>
        </>
      )}
    </Flex>
  );
}`,...V.parameters?.docs?.source}}}})))()}U();export{L as AutoFocusModes,z as DisabledExample,V as ModalLikeUsage,B as NestedFocusTraps,F as Playground,R as RestoreFocusExample,I as WithToggle,H as __namedExportsOrder,P as default};