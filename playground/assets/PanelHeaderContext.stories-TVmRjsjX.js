import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{At as n,Mt as r}from"./iframe-Bn2u2nDY.js";import{t as i}from"./react-Dl6wxFMh.js";import{t as a}from"./jsx-runtime-DclU3Yl9.js";import{p as o,t as s}from"./lib-D-TiJGZ3.js";import{C as c,Dn as l,V as u,hi as d,n as f,qt as p}from"./dist-y5V6ia7r.js";import{f as m,n as h,p as g,t as _}from"./View-CbNN1Utp.js";import{n as v,t as y}from"./PanelHeader-D-sx-XV0.js";import{i as b,n as x,t as S}from"./constants-2RT9JEP0.js";import{n as C,t as w}from"./createStoryParameters-CR1WVSgf.js";import{n as T,t as E}from"./Cell-Dc2hxQ7-.js";import{n as D,t as O}from"./Div-VYSroMrv.js";import{n as k,t as A}from"./PanelHeaderButton-DmuDkV4V.js";import{n as j,t as M}from"./PanelHeaderBack-DEHvaDq8.js";import{n as N,t as P}from"./PanelHeaderContent-D8P8rGWK.js";import{n as F,t as I}from"./PanelHeaderContext-wvSYDau0.js";var L,R,z,B,V;function H(){return(H=t((()=>{L=e(i(),1),f(),s(),n(),b(),C(),T(),D(),g(),v(),j(),k(),N(),h(),F(),R=a(),z={title:`Navigation/PanelHeaderContext`,component:I,parameters:w(`PanelHeaderContext`,S,x),decorators:[r],tags:[`Navigation`]},B=()=>{let[e,t]=L.useState(!0),[n,r]=L.useState(`all`),i=()=>{t(e=>!e)},a=e=>{let t=e.currentTarget.dataset.mode;r(t),requestAnimationFrame(i)};return(0,R.jsx)(_,{id:`main`,activePanel:`panel1`,children:(0,R.jsxs)(m,{id:`panel1`,children:[(0,R.jsx)(y,{before:(0,R.jsx)(M,{onClick:o}),after:(0,R.jsx)(A,{onClick:o,children:(0,R.jsx)(p,{})}),children:(0,R.jsx)(P,{aside:(0,R.jsx)(d,{style:{transform:`rotate(${e?`180deg`:`0`})`}}),onClick:i,children:`Communities`})}),(0,R.jsxs)(I,{opened:e,onClose:i,children:[(0,R.jsx)(E,{before:(0,R.jsx)(c,{}),after:n===`all`?(0,R.jsx)(l,{fill:`var(--spaces--color_icon_accent)`}):null,onClick:a,"data-mode":`all`,children:`Communities`}),(0,R.jsx)(E,{before:(0,R.jsx)(u,{}),after:n===`managed`?(0,R.jsx)(l,{fill:`var(--spaces--color_icon_accent)`}):null,onClick:a,"data-mode":`managed`,children:`Managed Communities`})]}),(0,R.jsx)(O,{children:`PanelHeaderContext`})]})})},V=[`Playground`],B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`() => {
  const [contextOpened, setContextOpened] = React.useState(true);
  const [mode, setMode] = React.useState<string | undefined>('all');

  const toggleContext = () => {
    setContextOpened((prev) => !prev);
  };

  const select = (e: React.MouseEvent<HTMLElement>) => {
    const mode = e.currentTarget.dataset.mode;
    setMode(mode);
    requestAnimationFrame(toggleContext);
  };

  return (
    <View id="main" activePanel="panel1">
      <Panel id="panel1">
        <PanelHeader
          before={<PanelHeaderBack onClick={noop} />}
          after={
            <PanelHeaderButton onClick={noop}>
              <Icon28AddOutline />
            </PanelHeaderButton>
          }
        >
          <PanelHeaderContent
            aside={
              <Icon16Dropdown
                style={{
                  transform: \`rotate(\${contextOpened ? '180deg' : '0'})\`,
                }}
              />
            }
            onClick={toggleContext}
          >
            Communities
          </PanelHeaderContent>
        </PanelHeader>
        <PanelHeaderContext opened={contextOpened} onClose={toggleContext}>
          <Cell
            before={<Icon28UsersOutline />}
            after={mode === 'all' ? <Icon24Done fill="var(--spaces--color_icon_accent)" /> : null}
            onClick={select}
            data-mode="all"
          >
            Communities
          </Cell>
          <Cell
            before={<Icon28SettingsOutline />}
            after={
              mode === 'managed' ? <Icon24Done fill="var(--spaces--color_icon_accent)" /> : null
            }
            onClick={select}
            data-mode="managed"
          >
            Managed Communities
          </Cell>
        </PanelHeaderContext>
        <Div>PanelHeaderContext</Div>
      </Panel>
    </View>
  );
}`,...B.parameters?.docs?.source}}}})))()}H();export{B as Playground,V as __namedExportsOrder,z as default};