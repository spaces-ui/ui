import{a as e,n as t,r as n}from"./rolldown-runtime-Dxh6kD9_.js";import{t as r}from"./react-Dl6wxFMh.js";import{t as i}from"./jsx-runtime-DclU3Yl9.js";import{n as a,p as o,r as s}from"./dist-y5V6ia7r.js";import{f as c,n as l,p as u,t as d}from"./View-CbNN1Utp.js";import{n as f,t as p}from"./Separator-OxROEB2k.js";import{i as m,n as h,r as g,t as _}from"./SplitLayout-DNCdjC5C.js";import{i as v,n as y,t as b}from"./constants-2RT9JEP0.js";import{n as x,t as S}from"./createStoryParameters-CR1WVSgf.js";import{n as C,t as w}from"./Group-C3hTST43.js";import{n as T,t as E}from"./Button-QImY586n.js";import{n as D,t as O}from"./Placeholder-BrINpJ6S.js";var k=n({Playground:()=>P,__namedExportsOrder:()=>F,default:()=>N}),A,j,M,N,P,F;function I(){return(I=t((()=>{A=e(r(),1),a(),v(),x(),T(),C(),u(),D(),f(),h(),l(),m(),j=i(),M=[`panel 1`,`panel 2`],N={title:`Layout/SplitLayout/SplitCol`,component:g,parameters:S(`SplitCol`,b,y,{liveCodeEditor:{scope:{panels:M}}}),tags:[`Layout`]},P=e=>{let[t,n]=A.useState(M[0]);return(0,j.jsx)(_,{center:!0,children:(0,j.jsx)(g,{...e,children:(0,j.jsxs)(d,{activePanel:t,children:[(0,j.jsx)(c,{id:M[0],children:(0,j.jsxs)(w,{children:[(0,j.jsx)(O,{icon:(0,j.jsx)(s,{}),title:`Community notifications`,action:(0,j.jsx)(E,{size:`m`,onClick:()=>n(M[1]),children:`Connect communities`}),children:`Connect the communities you want to get notifications from`}),(0,j.jsx)(p,{}),(0,j.jsx)(O,{icon:(0,j.jsx)(o,{}),children:`Enter the page address in the search field`})]})}),(0,j.jsx)(c,{id:M[1],children:(0,j.jsxs)(w,{children:[(0,j.jsx)(O,{children:`Access denied`}),(0,j.jsx)(p,{}),(0,j.jsx)(O,{title:`Find friends`,action:(0,j.jsx)(E,{size:`m`,onClick:()=>n(M[0]),children:`Find friends`}),children:`People you add as friends will appear here`})]})})]})})})},P.args={width:`100%`,maxWidth:560},F=[`Playground`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`(args: SplitColProps) => {
  const [panel, setPanel] = React.useState(panels[0]);
  return (
    <SplitLayout center>
      <SplitCol {...args}>
        <View activePanel={panel}>
          <Panel id={panels[0]}>
            <Group>
              <Placeholder
                icon={<Icon56UsersOutline />}
                title="Community notifications"
                action={
                  <Button size="m" onClick={() => setPanel(panels[1])}>
                    Connect communities
                  </Button>
                }
              >
                Connect the communities you want to get notifications from
              </Placeholder>
              <Separator />
              <Placeholder icon={<Icon56MentionOutline />}>
                Enter the page address in the search field
              </Placeholder>
            </Group>
          </Panel>
          <Panel id={panels[1]}>
            <Group>
              <Placeholder>Access denied</Placeholder>
              <Separator />
              <Placeholder
                title="Find friends"
                action={
                  <Button size="m" onClick={() => setPanel(panels[0])}>
                    Find friends
                  </Button>
                }
              >
                People you add as friends will appear here
              </Placeholder>
            </Group>
          </Panel>
        </View>
      </SplitCol>
    </SplitLayout>
  );
}`,...P.parameters?.docs?.source}}}})))()}export{k as n,I as r,P as t};