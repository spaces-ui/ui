import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{n,t as r}from"./runtime-Bqv6BqHo.js";import{t as i}from"./react-Dl6wxFMh.js";import{t as a}from"./jsx-runtime-DclU3Yl9.js";import{n as o,t as s}from"./Touch-QiKcqlhG.js";import{i as c,n as l,t as u}from"./constants-2RT9JEP0.js";import{n as d,t as f}from"./createStoryParameters-CR1WVSgf.js";var p,m,h,g,_,v,y,b;function x(){return(x=t((()=>{r(),p=e(i(),1),c(),d(),o(),m=a(),n(),{fn:h}=__STORYBOOK_MODULE_TEST__,g={width:40,height:40,borderRadius:`50%`,background:`var(--spaces--color_background_accent)`,position:`absolute`,left:`50%`,top:`50%`,marginLeft:-20,marginTop:-20},_={height:200,width:`50%`,border:`8px solid var(--spaces--color_icon_secondary)`,position:`relative`},v={title:`Utils/Touch`,component:s,args:{onClick:h(),onStart:h(),onMove:h(),onEnd:h(),onEndX:h(),onEndY:h()},parameters:f(`Touch`,{...u,cantered:!1,...l,liveCodeEditor:{scope:{circleStyle:g,containerStyle:_}}}),tags:[`Utilities`]},y=e=>{let[t,n]=p.useState(0),[r,i]=p.useState(0),[a,o]=p.useState(0),[c,l]=p.useState(0),u=p.useRef(null),d=p.useRef(0),f=p.useRef(0);p.useLayoutEffect(()=>{u.current&&(o(u.current.offsetLeft),l(u.current.offsetTop))});let h=(e,t)=>e>t?t:e<-t?-t:e,v=e=>{let t=d.current+e.shiftX,r=f.current+e.shiftY;n(h(t,a)),i(h(r,c))},y=e=>{let t=d.current+e.shiftX,n=f.current+e.shiftY;d.current=h(t,a),f.current=h(n,c)},b=Math.abs(t)>=a||Math.abs(r)>=c;return(0,m.jsx)(`div`,{style:{..._,borderColor:b?`var(--spaces--color_icon_negative)`:`var(--spaces--color_icon_secondary)`},children:(0,m.jsx)(s,{...e,getRootRef:u,onMove:v,onEnd:y,style:{...g,transform:`translate(${t}px, ${r}px)`}})})},b=[`Playground`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`(args: TouchProps) => {
  const [shiftX, setShiftX] = React.useState(0);
  const [shiftY, setShiftY] = React.useState(0);
  const [limitX, setLimitX] = React.useState(0);
  const [limitY, setLimitY] = React.useState(0);
  const circleRef = React.useRef<HTMLDivElement | null>(null);
  const startX = React.useRef(0);
  const startY = React.useRef(0);

  // eslint-disable-next-line no-restricted-properties,react-hooks/exhaustive-deps,no-restricted-properties
  React.useLayoutEffect(() => {
    if (circleRef.current) {
      setLimitX(circleRef.current.offsetLeft);
      setLimitY(circleRef.current.offsetTop);
    }
  });

  const getValueWithLimit = (value: number, limit: number) => {
    return value > limit ? limit : value < -limit ? -limit : value;
  };

  const onMove = (e: CustomTouchEvent) => {
    const shiftX = startX.current + e.shiftX;
    const shiftY = startY.current + e.shiftY;

    setShiftX(getValueWithLimit(shiftX, limitX));
    setShiftY(getValueWithLimit(shiftY, limitY));
  };

  const onEnd = (e: CustomTouchEvent) => {
    const shiftX = startX.current + e.shiftX;
    const shiftY = startY.current + e.shiftY;

    startX.current = getValueWithLimit(shiftX, limitX);
    startY.current = getValueWithLimit(shiftY, limitY);
  };
  const limitExceeded = Math.abs(shiftX) >= limitX || Math.abs(shiftY) >= limitY;
  return (
    <div
      style={{
        ...containerStyle,
        borderColor: limitExceeded
          ? 'var(--spaces--color_icon_negative)'
          : 'var(--spaces--color_icon_secondary)',
      }}
    >
      <Touch
        {...args}
        getRootRef={circleRef}
        onMove={onMove}
        onEnd={onEnd}
        style={{
          ...circleStyle,
          transform: \`translate(\${shiftX}px, \${shiftY}px)\`,
        }}
      />
    </div>
  );
}`,...y.parameters?.docs?.source}}}})))()}x();export{y as Playground,b as __namedExportsOrder,v as default};