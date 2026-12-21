import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{At as n,Mt as r,jt as i}from"./iframe-Bn2u2nDY.js";import{t as a}from"./react-Dl6wxFMh.js";import{t as o}from"./jsx-runtime-DclU3Yl9.js";import{i as s,n as c,t as l}from"./constants-2RT9JEP0.js";import{n as u,t as d}from"./createStoryParameters-CR1WVSgf.js";import{n as f,t as p}from"./Group-C3hTST43.js";import{n as m,t as h}from"./Spinner-2ZNu4-cp.js";import{n as g,t as _}from"./src-CzXxgt7p.js";import{a as v,o as y}from"./mock-DgMrteHQ.js";import{n as b,t as x}from"./Avatar-BgR5be_P.js";import{n as S,t as C}from"./HorizontalScroll-BKdYUQjf.js";import{n as w,t as T}from"./Header-CwEccPMj.js";import{n as E,t as D}from"./HorizontalCell-DTQn3yqy.js";var O,k,A,j,M;function N(){return(N=t((()=>{O=e(a(),1),_(),n(),s(),y(),u(),b(),f(),w(),E(),m(),S(),k=o(),A={title:`Data Display/HorizontalScroll`,component:C,parameters:d(`HorizontalScroll`,l,c),argTypes:{showArrows:{options:[`None`,`Always`,`False`,`True`],mapping:{None:void 0,Always:`always`,False:!1,True:!0},control:{type:`inline-radio`}}},decorators:[g(()=>A.argTypes),i,r],tags:[`Data display`]},j=e=>{let[t,n]=O.useState([]),r=O.useRef(void 0);return O.useEffect(()=>(r.current=setTimeout(()=>{n(v(30))},2e3),()=>{clearTimeout(r.current)}),[]),(0,k.jsx)(p,{header:(0,k.jsx)(T,{size:`s`,children:`Recent`}),children:(0,k.jsxs)(C,{...e,children:[t.length===0&&(0,k.jsx)(h,{size:`m`,style:{height:88}}),t.length>0&&(0,k.jsx)(O.Fragment,{children:t.map(e=>(0,k.jsx)(D,{title:e.first_name,children:(0,k.jsx)(x,{size:56,src:e.photo_200})},e.id))})]})})},M=[`Playground`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`(args: HorizontalScrollProps) => {
  const [commonFriends, setCommonFriends] = React.useState<UserExtendedInterface[]>([]);
  const timer = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  React.useEffect(() => {
    // Loading emulation
    timer.current = setTimeout(() => {
      setCommonFriends(getRandomUsers(30));
    }, 2000);
    return () => {
      clearTimeout(timer.current);
    };
  }, []);
  return (
    <Group header={<Header size="s">Recent</Header>}>
      <HorizontalScroll {...args}>
        {commonFriends.length === 0 && (
          <Spinner
            size="m"
            style={{
              height: 88,
            }}
          />
        )}
        {commonFriends.length > 0 && (
          <React.Fragment>
            {commonFriends.map((item) => {
              return (
                <HorizontalCell key={item.id} title={item.first_name}>
                  <Avatar size={56} src={item.photo_200} />
                </HorizontalCell>
              );
            })}
          </React.Fragment>
        )}
      </HorizontalScroll>
    </Group>
  );
}`,...j.parameters?.docs?.source}}}})))()}N();export{j as Playground,M as __namedExportsOrder,A as default};