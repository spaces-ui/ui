import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{At as n,Mt as r,jt as i}from"./iframe-Bn2u2nDY.js";import{t as a}from"./react-Dl6wxFMh.js";import{t as o}from"./jsx-runtime-DclU3Yl9.js";import{i as s,n as c,t as l}from"./constants-2RT9JEP0.js";import{n as u,t as d}from"./createStoryParameters-CR1WVSgf.js";import{n as f,t as p}from"./Group-C3hTST43.js";import{a as m,i as h,o as g,r as _}from"./mock-DgMrteHQ.js";import{n as v,t as y}from"./Avatar-BgR5be_P.js";import{n as b,t as x}from"./Cell-Dc2hxQ7-.js";import{n as S,t as C}from"./List-BoSv4g5p.js";import{n as w,t as T}from"./PullToRefresh-CrCUjVrP.js";var E,D,O,k,A,j;function M(){return(M=t((()=>{E=e(a(),1),n(),s(),g(),u(),v(),b(),f(),S(),w(),D=o(),O=m(20),k={title:`Feedback/PullToRefresh`,component:T,parameters:d(`PullToRefresh`,l,c,{liveCodeEditor:{scope:{initUsers:O}}}),decorators:[i,r],tags:[`Feedback`]},A=()=>{let[e,t]=E.useState(O),[n,r]=E.useState(!1),i=E.useCallback(()=>{r(!0),setTimeout(()=>{r(!1),t(e=>[h(),...e])},_(600,2e3))},[]);return(0,D.jsx)(T,{onRefresh:i,isFetching:n,children:(0,D.jsx)(p,{children:(0,D.jsx)(C,{children:e.map(({name:e,photo_100:t},n)=>(0,D.jsx)(x,{before:(0,D.jsx)(y,{src:t}),children:e},n))})})})},j=[`Example`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`() => {
  const [users, setUsers] = React.useState(initUsers);
  const [fetching, setFetching] = React.useState(false);
  const onRefresh = React.useCallback(() => {
    setFetching(true);
    setTimeout(
      () => {
        setFetching(false);
        setUsers((prevUsers) => [getRandomUser(), ...prevUsers]);
      },
      getRandomInt(600, 2000),
    );
  }, []);
  return (
    <PullToRefresh onRefresh={onRefresh} isFetching={fetching}>
      <Group>
        <List>
          {users.map(({ name, photo_100 }, i) => {
            return (
              <Cell key={i} before={<Avatar src={photo_100} />}>
                {name}
              </Cell>
            );
          })}
        </List>
      </Group>
    </PullToRefresh>
  );
}`,...A.parameters?.docs?.source}}}})))()}M();export{A as Example,j as __namedExportsOrder,k as default};