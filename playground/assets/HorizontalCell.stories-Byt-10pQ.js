import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{At as n,Mt as r,jt as i}from"./iframe-Bn2u2nDY.js";import{t as a}from"./jsx-runtime-DclU3Yl9.js";import{n as o,t as s}from"./usePlatform-BDrKtdRB.js";import{i as c,n as l,r as u,t as d}from"./constants-2RT9JEP0.js";import{n as f,t as p}from"./createStoryParameters-CR1WVSgf.js";import{n as m,t as h}from"./Group-C3hTST43.js";import{n as g,t as _}from"./Skeleton-CgHPwgjG.js";import{n as v,o as y}from"./mock-DgMrteHQ.js";import{n as b,t as x}from"./Image-DPSQc2Ku.js";import{n as S,t as C}from"./Flex-DPHpplVv.js";import{n as w,t as T}from"./HorizontalCell-DTQn3yqy.js";var E=t({Playground:()=>k,SkeletonExample:()=>A,__namedExportsOrder:()=>j,default:()=>O}),D,O,k,A,j;function M(){return(M=e((()=>{s(),n(),c(),y(),f(),S(),m(),b(),g(),w(),D=a(),O={title:`Data Display/HorizontalCell`,component:T,parameters:p(`HorizontalCell`,d,l),argTypes:{subtitle:u,extraSubtitle:u},tags:[`Data display`]},k=({values:e,...t})=>{let n=o();return(0,D.jsx)(h,{children:(0,D.jsx)(C,{children:e.map(e=>(0,D.jsx)(T,{title:e.title,...t,children:(0,D.jsx)(x,{size:n===`ios`?64:56,borderRadius:`l`,src:e.icon})},e.id))})})},k.args={values:[{id:1,title:`Promo cat`,icon:v(`app_promokot`)},{id:2,title:`Split the bill`,icon:v(`app_split_bill`)},{id:3,title:`Newsletters`,icon:v(`app_emails`)},{id:4,title:`Lyrics`,icon:v(`app_lyrics`)}]},k.decorators=[i,r],A=()=>(0,D.jsx)(h,{layoutMode:`card`,separator:`hide`,"aria-busy":!0,children:(0,D.jsx)(C,{children:[1,2,3,4].map(e=>(0,D.jsx)(T,{title:(0,D.jsx)(_,{width:48}),children:(0,D.jsx)(_,{width:56,height:56,borderRadius:`var(--spaces--size_border_radius--regular)`})},e))})}),A.decorators=[i,r],j=[`Playground`,`SkeletonExample`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`({ values, ...args }: HorizontalCellStoryProps) => {
  const platform = usePlatform();
  return (
    <Group>
      <Flex>
        {values.map((value) => {
          return (
            <HorizontalCell key={value.id} title={value.title} {...args}>
              <Image size={platform === 'ios' ? 64 : 56} borderRadius="l" src={value.icon} />
            </HorizontalCell>
          );
        })}
      </Flex>
    </Group>
  );
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`() => (
  <Group layoutMode="card" separator="hide" aria-busy>
    <Flex>
      {[1, 2, 3, 4].map((item) => (
        <HorizontalCell key={item} title={<Skeleton width={48} />}>
          <Skeleton
            width={56}
            height={56}
            borderRadius="var(--spaces--size_border_radius--regular)"
          />
        </HorizontalCell>
      ))}
    </Flex>
  </Group>
)`,...A.parameters?.docs?.source}}}})))()}export{k as n,M as r,E as t};