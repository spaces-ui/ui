import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{At as n,Mt as r,jt as i}from"./iframe-Bn2u2nDY.js";import{t as a}from"./jsx-runtime-DclU3Yl9.js";import{i as o,n as s,r as c,t as l}from"./constants-2RT9JEP0.js";import{n as u,t as d}from"./createStoryParameters-CR1WVSgf.js";import{n as f,t as p}from"./Group-C3hTST43.js";import{n as m,t as h}from"./Skeleton-CgHPwgjG.js";import{n as g,t as _}from"./Button-QImY586n.js";import{n as v,t as y}from"./createFieldWithPresets-Xx792uWt.js";import{n as b,o as x}from"./mock-DgMrteHQ.js";import{n as S,t as C}from"./Avatar-BgR5be_P.js";import{n as w,t as T}from"./ButtonGroup-D52bcOTl.js";import{n as E,t as D}from"./UsersStack-DK1yRtbo.js";import{n as O,t as k}from"./RichCell-CMY-U8Tf.js";var A=t({Playground:()=>N,SkeletonExample:()=>P,__namedExportsOrder:()=>F,default:()=>M}),j,M,N,P,F;function I(){return(I=e((()=>{n(),o(),x(),v(),u(),S(),g(),w(),f(),m(),E(),O(),j=a(),M={title:`Data Display/RichCell`,component:k,parameters:d(`RichCell`,l,s),argTypes:{overTitle:c,subtitle:c,extraSubtitle:c,children:c,maxAfterWidth:{control:`number`},after:y({iconSizes:[`28`],additionalPresets:{Text:`After`,LongText:`Very long after`.repeat(5),Button:(0,j.jsx)(_,{children:`Subscribe`})}}),afterCaption:c,meta:c,submeta:c,before:y({additionalPresets:{Avatar40:(0,j.jsx)(C,{size:40,src:b()}),Avatar48:(0,j.jsx)(C,{size:48,src:b()}),Avatar72:(0,j.jsx)(C,{size:72,src:b()})}}),bottom:y({additionalPresets:{UsersStack:(0,j.jsx)(D,{size:`m`,photos:[b(),b(),b(),b()]})}}),actions:y({additionalPresets:{PrimaryButton:(0,j.jsx)(_,{mode:`primary`,size:`s`,children:`Accept`}),SecondaryButton:(0,j.jsx)(_,{mode:`secondary`,size:`s`,children:`Cancel`}),ButtonsGroup:(0,j.jsxs)(T,{mode:`horizontal`,gap:`s`,stretched:!0,children:[(0,j.jsx)(_,{mode:`primary`,size:`s`,children:`Accept`}),(0,j.jsx)(_,{mode:`secondary`,size:`s`,children:`Cancel`})]})}})},tags:[`Data display`]},N=({maxAfterWidth:e,maxMetaWidth:t,afterCaption:n,after:r,meta:i,submeta:a,...o})=>{let s=(e,t)=>e!==void 0&&t?(0,j.jsx)(`div`,{style:{maxWidth:e},children:t}):t,c=s(e,r),l=s(e,n),u=s(t,i),d=s(t,a);return(0,j.jsx)(p,{children:(0,j.jsx)(k,{after:c,afterCaption:l,meta:u,submeta:d,...o})})},N.args={before:`Avatar72`,overTitle:`Over Title`,subtitle:`Subtitle`,extraSubtitle:`Extra Subtitle`,meta:`Meta`,submeta:`Submeta`,maxAfterWidth:100,maxMetaWidth:100,children:`Example`},N.decorators=[i,r],P=()=>(0,j.jsx)(p,{layoutMode:`card`,separator:`hide`,"aria-busy":!0,children:(0,j.jsx)(k,{before:(0,j.jsx)(h,{width:72,height:72,borderRadius:`50%`}),overTitle:(0,j.jsx)(h,{width:80}),subtitle:(0,j.jsx)(h,{width:160}),extraSubtitle:(0,j.jsx)(h,{width:120}),children:(0,j.jsx)(h,{width:140})})}),P.decorators=[i,r],F=[`Playground`,`SkeletonExample`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`({
  maxAfterWidth,
  maxMetaWidth,
  afterCaption: afterCaptionProp,
  after: afterProp,
  meta: metaProp,
  submeta: submetaProp,
  ...args
}: RichCellStoryProps) => {
  const withMaxWidth = (maxWidth: number, prop: React.ReactNode) => {
    return maxWidth !== undefined && prop ? (
      <div
        style={{
          maxWidth,
        }}
      >
        {prop}
      </div>
    ) : (
      prop
    );
  };
  const after = withMaxWidth(maxAfterWidth, afterProp);
  const afterCaption = withMaxWidth(maxAfterWidth, afterCaptionProp);
  const meta = withMaxWidth(maxMetaWidth, metaProp);
  const submeta = withMaxWidth(maxMetaWidth, submetaProp);
  return (
    <Group>
      <RichCell after={after} afterCaption={afterCaption} meta={meta} submeta={submeta} {...args} />
    </Group>
  );
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`() => (
  <Group layoutMode="card" separator="hide" aria-busy>
    <RichCell
      before={<Skeleton width={72} height={72} borderRadius="50%" />}
      overTitle={<Skeleton width={80} />}
      subtitle={<Skeleton width={160} />}
      extraSubtitle={<Skeleton width={120} />}
    >
      <Skeleton width={140} />
    </RichCell>
  </Group>
)`,...P.parameters?.docs?.source}}}})))()}export{A as n,I as r,N as t};