import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{At as n,Mt as r}from"./iframe-Bn2u2nDY.js";import{t as i}from"./react-Dl6wxFMh.js";import{t as a}from"./jsx-runtime-DclU3Yl9.js";import{f as o,n as s,p as c,t as l}from"./View-CbNN1Utp.js";import{n as u,t as d}from"./PanelHeader-D-sx-XV0.js";import{i as f,n as p,t as m}from"./constants-2RT9JEP0.js";import{n as h,t as g}from"./createStoryParameters-CR1WVSgf.js";import{n as _,t as v}from"./Group-C3hTST43.js";import{n as y,t as b}from"./CellButton-swPzX7LI.js";import{n as x,t as S}from"./Root-B4lHYBAf.js";var C,w,T,E,D;function O(){return(O=t((()=>{C=e(i(),1),n(),f(),h(),y(),_(),c(),u(),s(),x(),w=a(),T={title:`Navigation/Root`,component:S,parameters:g(`Root`,m,p),decorators:[r],tags:[`Navigation`]},E=()=>{let[e,t]=C.useState(`view1`);return(0,w.jsxs)(S,{activeView:e,children:[(0,w.jsx)(l,{activePanel:`panel1.1`,id:`view1`,children:(0,w.jsxs)(o,{id:`panel1.1`,children:[(0,w.jsx)(d,{children:`View 1`}),(0,w.jsxs)(v,{children:[(0,w.jsx)(`div`,{style:{height:200}}),(0,w.jsx)(b,{onClick:()=>t(`view2`),children:`Open View 2`}),(0,w.jsx)(`div`,{style:{height:600}})]})]})}),(0,w.jsx)(l,{activePanel:`panel2.1`,id:`view2`,children:(0,w.jsxs)(o,{id:`panel2.1`,children:[(0,w.jsx)(d,{children:`View 2`}),(0,w.jsxs)(v,{children:[(0,w.jsx)(`div`,{style:{height:200}}),(0,w.jsx)(b,{onClick:()=>t(`view1`),children:`Back to View 1`}),(0,w.jsx)(`div`,{style:{height:600}})]})]})})]})},D=[`Example`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`() => {
  const [activeView, setActiveView] = React.useState('view1');
  return (
    <Root activeView={activeView}>
      <View activePanel="panel1.1" id="view1">
        <Panel id="panel1.1">
          <PanelHeader>View 1</PanelHeader>
          <Group>
            <div
              style={{
                height: 200,
              }}
            />
            <CellButton onClick={() => setActiveView('view2')}>Open View 2</CellButton>
            <div
              style={{
                height: 600,
              }}
            />
          </Group>
        </Panel>
      </View>
      <View activePanel="panel2.1" id="view2">
        <Panel id="panel2.1">
          <PanelHeader>View 2</PanelHeader>
          <Group>
            <div
              style={{
                height: 200,
              }}
            />
            <CellButton onClick={() => setActiveView('view1')}>Back to View 1</CellButton>
            <div
              style={{
                height: 600,
              }}
            />
          </Group>
        </Panel>
      </View>
    </Root>
  );
}`,...E.parameters?.docs?.source}}}})))()}O();export{E as Example,D as __namedExportsOrder,T as default};