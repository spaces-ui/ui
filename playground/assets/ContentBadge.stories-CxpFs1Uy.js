import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{t as n}from"./jsx-runtime-DclU3Yl9.js";import{n as r,si as i,xr as a,zi as o}from"./dist-y5V6ia7r.js";import{i as s,n as c,t as l}from"./constants-2RT9JEP0.js";import{n as u,t as d}from"./createStoryParameters-CR1WVSgf.js";import{n as f,t as p}from"./Group-C3hTST43.js";import{n as m,t as h}from"./Flex-DPHpplVv.js";import{n as g,t as _}from"./ContentBadge-BIx01Z24.js";var v=t({CustomAppearance:()=>C,Playground:()=>S,SingleIcon:()=>w,__namedExportsOrder:()=>T,default:()=>x}),y,b,x,S,C,w,T;function E(){return(E=e((()=>{r(),s(),u(),m(),f(),g(),y=n(),b={display:`flex`,alignItems:`center`,gap:24,flexWrap:`wrap`,outline:`1px dashed`,padding:24},x={title:`Data Display/ContentBadge`,component:_,parameters:d(`ContentBadge`,l,c,{liveCodeEditor:{scope:{commonStyles:b}}}),tags:[`Data display`]},S=e=>(0,y.jsx)(p,{style:b,children:(0,y.jsxs)(h,{align:`center`,gap:24,children:[(0,y.jsx)(_,{...e,children:e.children}),(0,y.jsxs)(_,{...e,children:[(0,y.jsx)(_.IconSlot,{children:e.size===`l`?(0,y.jsx)(i,{}):(0,y.jsx)(o,{})}),e.children]}),(0,y.jsxs)(_,{...e,children:[e.children,(0,y.jsx)(_.IconSlot,{children:e.size===`l`?(0,y.jsx)(i,{}):(0,y.jsx)(o,{})})]}),(0,y.jsxs)(_,{...e,children:[(0,y.jsx)(_.IconSlot,{children:e.size===`l`?(0,y.jsx)(i,{}):(0,y.jsx)(o,{})}),e.children,(0,y.jsx)(_.IconSlot,{children:e.size===`l`?(0,y.jsx)(i,{}):(0,y.jsx)(o,{})})]})]})}),S.args={children:`Text`},C=e=>{let t=[`#FF6699`,`var(--spaces--color_icon_tertiary)`],n=[`primary`,`secondary`,`outline`];return(0,y.jsx)(p,{style:b,children:(0,y.jsx)(h,{direction:`column`,gap:16,children:t.map(t=>(0,y.jsx)(h,{align:`center`,gap:24,children:n.map(n=>(0,y.jsxs)(_,{appearance:t,mode:n,...e,children:[(0,y.jsx)(_.IconSlot,{children:e.size===`l`?(0,y.jsx)(i,{}):(0,y.jsx)(o,{})}),e.children]},n))},t))})})},C.args={children:`Text`},w=e=>e.size===`s`?(0,y.jsx)(`div`,{children:`size="s" does not support icons`}):(0,y.jsx)(p,{style:b,children:(0,y.jsx)(_,{...e,children:(0,y.jsx)(_.IconSlot,{children:e.size===`l`?(0,y.jsx)(a,{}):(0,y.jsx)(i,{})})})}),w.args={capsule:!0},T=[`Playground`,`CustomAppearance`,`SingleIcon`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`(props: ContentBadgeProps) => {
  return (
    <Group style={commonStyles}>
      <Flex align="center" gap={24}>
        <ContentBadge {...props}>{props.children}</ContentBadge>

        <ContentBadge {...props}>
          <ContentBadge.IconSlot>
            {props.size === 'l' ? <Icon16Services /> : <Icon12Services />}
          </ContentBadge.IconSlot>
          {props.children}
        </ContentBadge>

        <ContentBadge {...props}>
          {props.children}
          <ContentBadge.IconSlot>
            {props.size === 'l' ? <Icon16Services /> : <Icon12Services />}
          </ContentBadge.IconSlot>
        </ContentBadge>

        <ContentBadge {...props}>
          <ContentBadge.IconSlot>
            {props.size === 'l' ? <Icon16Services /> : <Icon12Services />}
          </ContentBadge.IconSlot>
          {props.children}
          <ContentBadge.IconSlot>
            {props.size === 'l' ? <Icon16Services /> : <Icon12Services />}
          </ContentBadge.IconSlot>
        </ContentBadge>
      </Flex>
    </Group>
  );
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`(props: ContentBadgeProps) => {
  const CUSTOM_APPEARANCES: ContentBadgeAppearance[] = [
    '#FF6699',
    'var(--spaces--color_icon_tertiary)',
  ];
  const MODES: ContentBadgeModeType[] = ['primary', 'secondary', 'outline'];

  return (
    <Group style={commonStyles}>
      <Flex direction="column" gap={16}>
        {CUSTOM_APPEARANCES.map((appearance) => (
          <Flex key={appearance} align="center" gap={24}>
            {MODES.map((mode) => (
              <ContentBadge key={mode} appearance={appearance} mode={mode} {...props}>
                <ContentBadge.IconSlot>
                  {props.size === 'l' ? <Icon16Services /> : <Icon12Services />}
                </ContentBadge.IconSlot>
                {props.children}
              </ContentBadge>
            ))}
          </Flex>
        ))}
      </Flex>
    </Group>
  );
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`(props: ContentBadgeProps) => {
  if (props.size === 's') {
    return <div>size=&quot;s&quot; does not support icons</div>;
  }
  return (
    <Group style={commonStyles}>
      <ContentBadge {...props}>
        <ContentBadge.IconSlot>
          {props.size === 'l' ? <Icon20ServicesFilled /> : <Icon16Services />}
        </ContentBadge.IconSlot>
      </ContentBadge>
    </Group>
  );
}`,...w.parameters?.docs?.source}}}})))()}export{S as n,E as r,v as t};