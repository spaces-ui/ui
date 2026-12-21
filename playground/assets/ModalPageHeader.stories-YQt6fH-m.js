import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{At as n,Mt as r}from"./iframe-Bn2u2nDY.js";import{t as i}from"./react-Dl6wxFMh.js";import{t as a}from"./jsx-runtime-DclU3Yl9.js";import{Dn as o,n as s,rr as c}from"./dist-y5V6ia7r.js";import{n as l,t as u}from"./usePlatform-BDrKtdRB.js";import{i as d,n as f,t as p}from"./constants-2RT9JEP0.js";import{n as m,t as h}from"./Div-VYSroMrv.js";import{n as g,t as _}from"./PanelHeaderButton-DmuDkV4V.js";import{h as v,p as y}from"./ModalOutlet-Bvv8H807.js";import{c as b,n as x,s as S,t as C}from"./ModalPage-BMFHdmZW.js";import{n as w,t as T}from"./ModalWrapper-DPTcBuUK.js";function E({children:e}){let{onClose:t}=D.useContext(y);return(0,O.jsx)(_,{onClick:()=>t?.(k),children:e})}var D,O,k,A,j,M;function N(){return(N=t((()=>{D=e(i(),1),s(),u(),w(),n(),d(),m(),x(),v(),g(),b(),O=a(),k=`MODAL_ID`,A={title:`Modals/ModalPageHeader`,component:S,parameters:{...p,...f,liveCodeEditor:{scope:{MODAL_ID:k,HeaderButton:E,ModalWrapper:T}}},decorators:[r],tags:[`Modals`]},j=e=>{let t=l(),n=D.useCallback(({modalProps:n})=>(0,O.jsx)(C,{id:k,header:(0,O.jsx)(S,{before:(0,O.jsx)(D.Fragment,{children:(t===`android`||t===`web`)&&(0,O.jsx)(E,{children:(0,O.jsx)(c,{})})}),after:(0,O.jsxs)(D.Fragment,{children:[(t===`android`||t===`web`)&&(0,O.jsx)(E,{children:(0,O.jsx)(o,{})}),t===`ios`&&(0,O.jsx)(E,{children:`Done`})]}),...e,children:`Modal page title`}),...n,children:(0,O.jsx)(h,{style:{height:1e3},children:`Example`})}),[e,t]);return(0,O.jsx)(T,{type:`page`,customModal:n})},M=[`Playground`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`(args: ModalPageHeaderProps) => {
  const platform = usePlatform();
  const CustomModal = React.useCallback(
    ({ modalProps }: CustomModalProps<OpenModalPageProps>) => {
      return (
        <ModalPage
          id={MODAL_ID}
          header={
            <ModalPageHeader
              before={
                <React.Fragment>
                  {(platform === 'android' || platform === 'web') && (
                    <HeaderButton>
                      <Icon24Cancel />
                    </HeaderButton>
                  )}
                </React.Fragment>
              }
              after={
                <React.Fragment>
                  {(platform === 'android' || platform === 'web') && (
                    <HeaderButton>
                      <Icon24Done />
                    </HeaderButton>
                  )}
                  {platform === 'ios' && <HeaderButton>Done</HeaderButton>}
                </React.Fragment>
              }
              {...args}
            >
              Modal page title
            </ModalPageHeader>
          }
          {...modalProps}
        >
          <Div
            style={{
              height: 1000,
            }}
          >
            Example
          </Div>
        </ModalPage>
      );
    },
    [args, platform],
  );
  return <ModalWrapper type="page" customModal={CustomModal} />;
}`,...j.parameters?.docs?.source}}}})))()}N();export{j as Playground,M as __namedExportsOrder,A as default};