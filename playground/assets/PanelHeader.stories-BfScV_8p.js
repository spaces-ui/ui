import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{At as ee,Mt as n}from"./iframe-Bn2u2nDY.js";import{t as r}from"./react-Dl6wxFMh.js";import{t as i}from"./jsx-runtime-DclU3Yl9.js";import{p as a,t as o}from"./lib-D-TiJGZ3.js";import{V as s,Z as c,_n as l,dn as u,hn as d,n as f,tt as p}from"./dist-y5V6ia7r.js";import{f as m,n as h,p as g,t as _}from"./View-CbNN1Utp.js";import{n as v,t as te}from"./usePlatform-BDrKtdRB.js";import{n as ne,t as y}from"./PanelHeader-D-sx-XV0.js";import{i as re,n as ie,t as b}from"./constants-2RT9JEP0.js";import{n as x,t as S}from"./createStoryParameters-CR1WVSgf.js";import{n as C,t as w}from"./VisuallyHidden-CInmRGSo.js";import{n as T,t as E}from"./AdaptiveIconRenderer-CZNHpW4Y.js";import{n as D,t as O}from"./Avatar-BgR5be_P.js";import{n as k,t as A}from"./Counter-B_addQhe.js";import{n as j,t as M}from"./Div-VYSroMrv.js";import{n as N,t as P}from"./PanelHeaderButton-DmuDkV4V.js";import{n as ae,t as F}from"./PanelHeaderBack-DEHvaDq8.js";import{n as I,t as L}from"./Search-BauAmMO9.js";import{n as R,t as z}from"./Tabs-CQLmxe4S.js";import{n as B,t as V}from"./TabsItem-CYvNoK-9.js";import{n as H,t as U}from"./PanelHeaderClose-D2t9EUSV.js";var W,G,K,q,J,Y,X,Z,Q;function $(){return($=t((()=>{W=e(r(),1),f(),o(),te(),ee(),re(),x(),T(),D(),k(),j(),g(),ae(),N(),H(),I(),R(),B(),h(),C(),ne(),G=i(),K={title:`Navigation/PanelHeader`,component:y,parameters:S(`PanelHeader`,b,ie),decorators:[n],tags:[`Navigation`]},q=()=>(0,G.jsx)(_,{id:`main`,activePanel:`panel1`,children:(0,G.jsxs)(m,{id:`panel1`,children:[(0,G.jsx)(y,{before:(0,G.jsx)(U,{onClick:a}),after:(0,G.jsx)(O,{size:36}),children:`Start screen`}),(0,G.jsx)(M,{children:`PanelHeader with PanelHeaderClose before and Avatar after`})]})}),J=()=>{let e=v();return(0,G.jsx)(_,{id:`main`,activePanel:`panel1`,children:(0,G.jsxs)(m,{id:`panel1`,children:[(0,G.jsx)(y,{before:(0,G.jsx)(F,{onClick:a,label:e===`web`?`Back`:void 0}),after:(0,G.jsxs)(P,{label:(0,G.jsxs)(A,{size:`s`,mode:`primary`,appearance:`accent-red`,children:[(0,G.jsx)(w,{children:`New: `}),`21`]}),onClick:a,children:[(0,G.jsx)(w,{children:`Images`}),(0,G.jsx)(E,{IconCompact:u,IconRegular:c})]}),children:`Second panel`}),(0,G.jsx)(M,{children:`PanelHeader with PanelHeaderBack before and PanelHeaderButton after`})]})})},Y=()=>(0,G.jsx)(_,{id:`main`,activePanel:`panel1`,children:(0,G.jsxs)(m,{id:`panel1`,children:[(0,G.jsx)(y,{before:(0,G.jsx)(F,{onClick:a}),after:(0,G.jsxs)(W.Fragment,{children:[(0,G.jsxs)(P,{label:(0,G.jsxs)(A,{size:`s`,mode:`primary`,appearance:`accent-red`,children:[(0,G.jsx)(w,{children:`New: `}),`3`]}),onClick:a,children:[(0,G.jsx)(w,{children:`Settings`}),(0,G.jsx)(E,{IconCompact:l,IconRegular:s})]}),(0,G.jsxs)(P,{label:(0,G.jsx)(A,{size:`s`,mode:`primary`,appearance:`accent-red`,children:`2`}),onClick:a,children:[(0,G.jsx)(w,{children:`Notifications`}),(0,G.jsx)(E,{IconCompact:d,IconRegular:p})]})]}),children:`Two icons`}),(0,G.jsx)(M,{children:`Several icons`})]})}),X=()=>{let e=v();return(0,G.jsx)(_,{id:`main`,activePanel:`panel1`,children:(0,G.jsxs)(m,{id:`panel1`,children:[(0,G.jsx)(y,{before:e!==`web`&&(0,G.jsx)(F,{onClick:a}),children:(0,G.jsx)(L,{})}),(0,G.jsx)(M,{children:`Search`})]})})},Z=()=>(0,G.jsx)(_,{id:`main`,activePanel:`panel1`,children:(0,G.jsxs)(m,{id:`panel1`,children:[(0,G.jsx)(y,{before:(0,G.jsx)(F,{onClick:a}),children:(0,G.jsxs)(z,{children:[(0,G.jsx)(V,{selected:!0,children:`News`}),(0,G.jsx)(V,{children:`Featured`})]})}),(0,G.jsx)(M,{children:`Tabs`})]})}),Q=[`Playground`,`PanelHeaderWithCounter`,`PanelHeaderWithMultipleIcons`,`PanelHeaderWithSearch`,`PanelHeaderWithTabs`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`() => (
  <View id="main" activePanel="panel1">
    <Panel id="panel1">
      <PanelHeader before={<PanelHeaderClose onClick={noop} />} after={<Avatar size={36} />}>
        Start screen
      </PanelHeader>
      <Div>PanelHeader with PanelHeaderClose before and Avatar after</Div>
    </Panel>
  </View>
)`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`() => {
  const platform = usePlatform();
  return (
    <View id="main" activePanel="panel1">
      <Panel id="panel1">
        <PanelHeader
          before={
            <PanelHeaderBack onClick={noop} label={platform === 'web' ? 'Back' : undefined} />
          }
          after={
            <PanelHeaderButton
              label={
                <Counter size="s" mode="primary" appearance="accent-red">
                  <VisuallyHidden>New: </VisuallyHidden>
                  21
                </Counter>
              }
              onClick={noop}
            >
              <VisuallyHidden>Images</VisuallyHidden>
              <AdaptiveIconRenderer
                IconCompact={Icon24PictureOutline}
                IconRegular={Icon28PictureOutline}
              />
            </PanelHeaderButton>
          }
        >
          Second panel
        </PanelHeader>
        <Div>PanelHeader with PanelHeaderBack before and PanelHeaderButton after</Div>
      </Panel>
    </View>
  );
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`() => (
  <View id="main" activePanel="panel1">
    <Panel id="panel1">
      <PanelHeader
        before={<PanelHeaderBack onClick={noop} />}
        after={
          <React.Fragment>
            <PanelHeaderButton
              label={
                <Counter size="s" mode="primary" appearance="accent-red">
                  <VisuallyHidden>New: </VisuallyHidden>3
                </Counter>
              }
              onClick={noop}
            >
              <VisuallyHidden>Settings</VisuallyHidden>
              <AdaptiveIconRenderer
                IconCompact={Icon24GearOutline}
                IconRegular={Icon28SettingsOutline}
              />
            </PanelHeaderButton>
            <PanelHeaderButton
              label={
                <Counter size="s" mode="primary" appearance="accent-red">
                  2
                </Counter>
              }
              onClick={noop}
            >
              <VisuallyHidden>Notifications</VisuallyHidden>
              <AdaptiveIconRenderer
                IconCompact={Icon24NotificationOutline}
                IconRegular={Icon28Notifications}
              />
            </PanelHeaderButton>
          </React.Fragment>
        }
      >
        Two icons
      </PanelHeader>
      <Div>Several icons</Div>
    </Panel>
  </View>
)`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`() => {
  const platform = usePlatform();
  return (
    <View id="main" activePanel="panel1">
      <Panel id="panel1">
        <PanelHeader before={platform !== 'web' && <PanelHeaderBack onClick={noop} />}>
          <Search />
        </PanelHeader>
        <Div>Search</Div>
      </Panel>
    </View>
  );
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`() => (
  <View id="main" activePanel="panel1">
    <Panel id="panel1">
      <PanelHeader before={<PanelHeaderBack onClick={noop} />}>
        <Tabs>
          <TabsItem selected>News</TabsItem>
          <TabsItem>Featured</TabsItem>
        </Tabs>
      </PanelHeader>
      <Div>Tabs</Div>
    </Panel>
  </View>
)`,...Z.parameters?.docs?.source}}}})))()}$();export{J as PanelHeaderWithCounter,Y as PanelHeaderWithMultipleIcons,X as PanelHeaderWithSearch,Z as PanelHeaderWithTabs,q as Playground,Q as __namedExportsOrder,K as default};