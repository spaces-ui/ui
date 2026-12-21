import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{At as n,jt as r}from"./iframe-Bn2u2nDY.js";import{t as i}from"./jsx-runtime-DclU3Yl9.js";import{Cr as a,Tr as o,hi as s,hr as c,n as l,yr as u}from"./dist-y5V6ia7r.js";import{i as d,n as f,t as p}from"./constants-2RT9JEP0.js";import{n as m,t as h}from"./createStoryParameters-CR1WVSgf.js";import{n as g,t as _}from"./Group-C3hTST43.js";import{n as v,t as y}from"./Badge-B2a53djg.js";import{n as b,t as x}from"./Counter-B_addQhe.js";import{n as S,t as C}from"./HorizontalScroll-BKdYUQjf.js";import{n as w,t as T}from"./Tabs-CQLmxe4S.js";import{n as E,t as D}from"./TabsItem-CYvNoK-9.js";var O=t({Playground:()=>j,WithHorizontalScroll:()=>M,__namedExportsOrder:()=>N,default:()=>A}),k,A,j,M,N;function P(){return(P=e((()=>{l(),n(),d(),m(),v(),b(),g(),S(),E(),w(),k=i(),A={title:`Navigation/Tabs`,component:T,parameters:h(`Tabs`,p,f),argTypes:{selectedId:{control:{type:`select`},options:[`groups`,`news`,`recommendations`,`friends`,`photos`]}},tags:[`Navigation`]},j=e=>{let t=e.count,n=[(0,k.jsx)(D,{id:`groups`,before:(0,k.jsx)(o,{}),after:(0,k.jsx)(s,{}),children:`Communities`},`groups`),(0,k.jsx)(D,{id:`news`,before:(0,k.jsx)(o,{}),after:(0,k.jsx)(s,{}),children:`Feed`},`news`),(0,k.jsx)(D,{id:`recommendations`,before:(0,k.jsx)(u,{}),after:(0,k.jsx)(s,{}),status:(0,k.jsx)(y,{mode:`prominent`,children:`Updates available`}),children:`Recommendations`},`recommendations`),(0,k.jsx)(D,{id:`friends`,before:(0,k.jsx)(c,{}),after:(0,k.jsx)(s,{}),status:(0,k.jsx)(x,{mode:`primary`,appearance:`accent-red`,size:`s`,children:`3`}),children:`Friends`},`friends`),(0,k.jsx)(D,{id:`photos`,before:(0,k.jsx)(a,{}),after:(0,k.jsx)(s,{}),status:23,children:`Photos`},`photos`)].slice(0,t);return(0,k.jsx)(_,{children:(0,k.jsx)(T,{...e,children:n})})},j.args={defaultSelectedId:`groups`,count:5},M=e=>(0,k.jsx)(_,{style:{maxWidth:500},children:(0,k.jsx)(T,{...e,children:(0,k.jsxs)(C,{arrowSize:`m`,children:[(0,k.jsx)(D,{id:`groups`,before:(0,k.jsx)(o,{}),after:(0,k.jsx)(s,{}),children:`Communities`},`groups`),(0,k.jsx)(D,{id:`news`,before:(0,k.jsx)(o,{}),after:(0,k.jsx)(s,{}),children:`Feed`},`news`),(0,k.jsx)(D,{id:`recommendations`,before:(0,k.jsx)(u,{}),after:(0,k.jsx)(s,{}),status:(0,k.jsx)(y,{mode:`prominent`,children:`Updates available`}),children:`Recommendations`},`recommendations`),(0,k.jsx)(D,{id:`friends`,before:(0,k.jsx)(c,{}),after:(0,k.jsx)(s,{}),status:(0,k.jsx)(x,{mode:`primary`,appearance:`accent-red`,size:`s`,children:`3`}),children:`Friends`},`friends`),(0,k.jsx)(D,{id:`photos`,before:(0,k.jsx)(a,{}),after:(0,k.jsx)(s,{}),status:23,children:`Photos`},`photos`)]})})}),M.args={defaultSelectedId:`groups`,withScrollToSelectedTab:!0,scrollBehaviorToSelectedTab:`center`},M.decorators=[r],N=[`Playground`,`WithHorizontalScroll`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`(args: StoryTabsProps) => {
  const count = args.count;
  const items = [
    <TabsItem
      key="groups"
      id="groups"
      before={<Icon20NewsfeedOutline />}
      after={<Icon16Dropdown />}
    >
      Communities
    </TabsItem>,
    <TabsItem key="news" id="news" before={<Icon20NewsfeedOutline />} after={<Icon16Dropdown />}>
      Feed
    </TabsItem>,
    <TabsItem
      key="recommendations"
      id="recommendations"
      before={<Icon20ThumbsUpOutline />}
      after={<Icon16Dropdown />}
      status={<Badge mode="prominent">Updates available</Badge>}
    >
      Recommendations
    </TabsItem>,
    <TabsItem
      key="friends"
      id="friends"
      before={<Icon20UsersOutline />}
      after={<Icon16Dropdown />}
      status={
        <Counter mode="primary" appearance="accent-red" size="s">
          3
        </Counter>
      }
    >
      Friends
    </TabsItem>,
    <TabsItem
      key="photos"
      id="photos"
      before={<Icon20PictureOutline />}
      after={<Icon16Dropdown />}
      status={23}
    >
      Photos
    </TabsItem>,
  ].slice(0, count);
  return (
    <Group>
      <Tabs {...args}>{items}</Tabs>
    </Group>
  );
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`(args: StoryTabsProps) => {
  return (
    <Group
      style={{
        maxWidth: 500,
      }}
    >
      <Tabs {...args}>
        <HorizontalScroll arrowSize="m">
          <TabsItem
            key="groups"
            id="groups"
            before={<Icon20NewsfeedOutline />}
            after={<Icon16Dropdown />}
          >
            Communities
          </TabsItem>
          <TabsItem
            key="news"
            id="news"
            before={<Icon20NewsfeedOutline />}
            after={<Icon16Dropdown />}
          >
            Feed
          </TabsItem>
          <TabsItem
            key="recommendations"
            id="recommendations"
            before={<Icon20ThumbsUpOutline />}
            after={<Icon16Dropdown />}
            status={<Badge mode="prominent">Updates available</Badge>}
          >
            Recommendations
          </TabsItem>
          <TabsItem
            key="friends"
            id="friends"
            before={<Icon20UsersOutline />}
            after={<Icon16Dropdown />}
            status={
              <Counter mode="primary" appearance="accent-red" size="s">
                3
              </Counter>
            }
          >
            Friends
          </TabsItem>
          <TabsItem
            key="photos"
            id="photos"
            before={<Icon20PictureOutline />}
            after={<Icon16Dropdown />}
            status={23}
          >
            Photos
          </TabsItem>
        </HorizontalScroll>
      </Tabs>
    </Group>
  );
}`,...M.parameters?.docs?.source}}}})))()}export{O as n,P as r,j as t};