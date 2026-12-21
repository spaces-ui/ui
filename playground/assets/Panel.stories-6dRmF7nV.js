import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{At as n,Mt as r}from"./iframe-Bn2u2nDY.js";import{t as i}from"./react-Dl6wxFMh.js";import{t as a}from"./jsx-runtime-DclU3Yl9.js";import{C as o,D as s,at as c,n as l}from"./dist-y5V6ia7r.js";import{f as u,n as d,p as f,t as p}from"./View-CbNN1Utp.js";import{n as m,t as h}from"./PanelHeader-D-sx-XV0.js";import{i as g,n as _,t as v}from"./constants-2RT9JEP0.js";import{n as y,t as b}from"./createStoryParameters-CR1WVSgf.js";import{n as x,t as S}from"./Group-C3hTST43.js";import{n as C,t as w}from"./Spinner-2ZNu4-cp.js";import{n as T,t as E}from"./Avatar-BgR5be_P.js";import{n as D,t as O}from"./Cell-Dc2hxQ7-.js";import{n as k,t as A}from"./PanelHeaderBack-DEHvaDq8.js";import{n as j,t as M}from"./Search-BauAmMO9.js";var N,P,F,I,L;function R(){return(R=t((()=>{N=e(i(),1),l(),n(),g(),y(),T(),D(),x(),m(),k(),j(),C(),d(),f(),P=a(),F={title:`Navigation/Panel`,component:u,parameters:b(`Panel`,v,_),decorators:[r],tags:[`Navigation`]},I=()=>{let[e,t]=N.useState(`panel1`);return(0,P.jsxs)(p,{activePanel:e,children:[(0,P.jsxs)(u,{id:`panel1`,children:[(0,P.jsx)(h,{children:`More`}),(0,P.jsxs)(S,{children:[(0,P.jsx)(O,{chevron:`auto`,before:(0,P.jsx)(s,{}),onClick:()=>t(`panel2`),children:`Friends`}),(0,P.jsx)(O,{chevron:`auto`,before:(0,P.jsx)(o,{}),onClick:()=>t(`panel2`),children:`Communities`}),(0,P.jsx)(O,{chevron:`auto`,before:(0,P.jsx)(c,{}),onClick:()=>t(`panel2`),children:`Music`})]})]}),(0,P.jsxs)(u,{id:`panel2`,children:[(0,P.jsx)(h,{delimiter:`spacing`,before:(0,P.jsx)(A,{onClick:()=>t(`panel1`)}),children:`Communities`}),(0,P.jsxs)(S,{children:[(0,P.jsx)(M,{}),(0,P.jsx)(O,{subtitle:`Humor`,before:(0,P.jsx)(E,{}),onClick:()=>t(`panel3`),children:`Swipe Right`}),(0,P.jsx)(O,{subtitle:`Cultural Center`,before:(0,P.jsx)(E,{}),onClick:()=>t(`panel3`),children:`Out Cinema`}),(0,P.jsx)(O,{subtitle:`Movies`,before:(0,P.jsx)(E,{}),onClick:()=>t(`panel3`),children:`#ARTPOKAZ`})]})]}),(0,P.jsxs)(u,{id:`panel3`,centered:!0,children:[(0,P.jsx)(h,{before:(0,P.jsx)(A,{onClick:()=>t(`panel2`)}),children:`Out Cinema`}),(0,P.jsx)(w,{}),(0,P.jsx)(`div`,{style:{marginTop:10},children:`Centered Content`})]})]})},L=[`Playground`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`() => {
  const [activePanel, setActivePanel] = React.useState('panel1');
  return (
    <View activePanel={activePanel}>
      <Panel id="panel1">
        <PanelHeader>More</PanelHeader>
        <Group>
          <Cell
            chevron="auto"
            before={<Icon28UserOutline />}
            onClick={() => setActivePanel('panel2')}
          >
            Friends
          </Cell>
          <Cell
            chevron="auto"
            before={<Icon28UsersOutline />}
            onClick={() => setActivePanel('panel2')}
          >
            Communities
          </Cell>
          <Cell
            chevron="auto"
            before={<Icon28MusicOutline />}
            onClick={() => setActivePanel('panel2')}
          >
            Music
          </Cell>
        </Group>
      </Panel>
      <Panel id="panel2">
        <PanelHeader
          delimiter="spacing"
          before={<PanelHeaderBack onClick={() => setActivePanel('panel1')} />}
        >
          Communities
        </PanelHeader>
        <Group>
          <Search />
          <Cell subtitle="Humor" before={<Avatar />} onClick={() => setActivePanel('panel3')}>
            Swipe Right
          </Cell>
          <Cell
            subtitle="Cultural Center"
            before={<Avatar />}
            onClick={() => setActivePanel('panel3')}
          >
            Out Cinema
          </Cell>
          <Cell subtitle="Movies" before={<Avatar />} onClick={() => setActivePanel('panel3')}>
            #ARTPOKAZ
          </Cell>
        </Group>
      </Panel>
      <Panel id="panel3" centered>
        <PanelHeader before={<PanelHeaderBack onClick={() => setActivePanel('panel2')} />}>
          Out Cinema
        </PanelHeader>
        <Spinner />
        <div
          style={{
            marginTop: 10,
          }}
        >
          Centered Content
        </div>
      </Panel>
    </View>
  );
}`,...I.parameters?.docs?.source}}}})))()}R();export{I as Playground,L as __namedExportsOrder,F as default};