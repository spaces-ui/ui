import{a as e,n as t,r as n}from"./rolldown-runtime-Dxh6kD9_.js";import{At as r,Mt as i}from"./iframe-Bn2u2nDY.js";import{t as a}from"./react-Dl6wxFMh.js";import{t as o}from"./jsx-runtime-DclU3Yl9.js";import{U as s,ht as c,k as l,n as u,rt as d,st as f}from"./dist-y5V6ia7r.js";import{i as p,n as m,t as h}from"./constants-2RT9JEP0.js";import{n as g,t as _}from"./createStoryParameters-CR1WVSgf.js";import{n as v,t as y}from"./Badge-B2a53djg.js";import{n as b,t as x}from"./Counter-B_addQhe.js";import{i as S,n as C,r as w,t as T}from"./TabbarItem-ZqIaICOM.js";var E=n({Playground:()=>A,__namedExportsOrder:()=>j,default:()=>k}),D,O,k,A,j;function M(){return(M=t((()=>{D=e(a(),1),u(),r(),p(),g(),v(),b(),C(),S(),O=o(),k={title:`Navigation/Epic/Tabbar`,component:w,parameters:_(`Tabbar`,h,m),decorators:[i]},A=e=>{let[t,n]=D.useState(`profile`),r=e=>n(e.currentTarget.dataset.story);return(0,O.jsxs)(w,{...e,children:[(0,O.jsx)(T,{onClick:r,selected:t===`feed`,"data-story":`feed`,label:`News`,children:(0,O.jsx)(d,{})}),(0,O.jsx)(T,{onClick:r,selected:t===`services`,"data-story":`services`,label:`Services`,children:(0,O.jsx)(s,{})}),(0,O.jsx)(T,{onClick:r,selected:t===`messages`,"data-story":`messages`,indicator:(0,O.jsx)(x,{size:`s`,mode:`primary`,appearance:`accent-red`,children:`12`}),label:`Messages`,children:(0,O.jsx)(f,{})}),(0,O.jsx)(T,{onClick:r,selected:t===`clips`,"data-story":`clips`,label:`Clips`,children:(0,O.jsx)(c,{})}),(0,O.jsx)(T,{onClick:r,selected:t===`profile`,"data-story":`profile`,indicator:(0,O.jsx)(y,{mode:`prominent`,children:`Updates available`}),label:`Profile`,children:(0,O.jsx)(l,{})})]})},j=[`Playground`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`(args: TabbarProps) => {
  const [activeStory, setActiveStory] = React.useState<string>('profile');
  const onStoryChange = (e: React.MouseEvent<HTMLElement>) =>
    setActiveStory(e.currentTarget.dataset.story!);
  return (
    <Tabbar {...args}>
      <TabbarItem
        onClick={onStoryChange}
        selected={activeStory === 'feed'}
        data-story="feed"
        label="News"
      >
        <Icon28NewsfeedOutline />
      </TabbarItem>
      <TabbarItem
        onClick={onStoryChange}
        selected={activeStory === 'services'}
        data-story="services"
        label="Services"
      >
        <Icon28ServicesOutline />
      </TabbarItem>
      <TabbarItem
        onClick={onStoryChange}
        selected={activeStory === 'messages'}
        data-story="messages"
        indicator={
          <Counter size="s" mode="primary" appearance="accent-red">
            12
          </Counter>
        }
        label="Messages"
      >
        <Icon28MessageOutline />
      </TabbarItem>
      <TabbarItem
        onClick={onStoryChange}
        selected={activeStory === 'clips'}
        data-story="clips"
        label="Clips"
      >
        <Icon28FilmStripOutline />
      </TabbarItem>
      <TabbarItem
        onClick={onStoryChange}
        selected={activeStory === 'profile'}
        data-story="profile"
        indicator={<Badge mode="prominent">Updates available</Badge>}
        label="Profile"
      >
        <Icon28UserCircleOutline />
      </TabbarItem>
    </Tabbar>
  );
}`,...A.parameters?.docs?.source}}}})))()}export{E as n,M as r,A as t};