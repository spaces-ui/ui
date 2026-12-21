import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{t as n}from"./react-Dl6wxFMh.js";import{t as r}from"./jsx-runtime-DclU3Yl9.js";import{f as i,n as a,p as o,t as s}from"./View-CbNN1Utp.js";import{n as c,t as l}from"./PanelHeader-D-sx-XV0.js";import{i as u,n as d,t as f}from"./constants-2RT9JEP0.js";import{n as p,t as m}from"./createStoryParameters-CR1WVSgf.js";import{n as h,t as g}from"./Group-C3hTST43.js";import{n as _,t as v}from"./Placeholder-BrINpJ6S.js";import{n as y,t as b}from"./ConfigProviderOverride-YufjPXvV.js";import{n as x,t as S}from"./Alert-Dau9hFuc.js";import{a as C,o as w}from"./mock-DgMrteHQ.js";import{n as T,t as E}from"./Avatar-BgR5be_P.js";import{n as D,t as O}from"./Input-uFs7dNfs.js";import{n as ee,t as te}from"./HorizontalScroll-BKdYUQjf.js";import{n as k,t as A}from"./CellButton-swPzX7LI.js";import{n as j,t as M}from"./FormItem-CBtdIpQi.js";import{n as N,t as P}from"./Div-VYSroMrv.js";import{n as F,t as I}from"./PanelHeaderBack-DEHvaDq8.js";import{n as L,t as R}from"./Gallery-8MRMmva0.js";import{n as z,t as B}from"./Header-CwEccPMj.js";import{n as V,t as H}from"./HorizontalCell-DTQn3yqy.js";import{n as U,t as W}from"./WriteBar-BSrW4Eln.js";function G({onProfileClick:e}){return(0,Y.jsxs)(J.Fragment,{children:[(0,Y.jsx)(l,{children:`Main`}),(0,Y.jsx)(g,{children:(0,Y.jsx)(A,{onClick:e,children:`Profile`})})]})}function K({onSettingsClick:e,onBack:t}){return(0,Y.jsxs)(J.Fragment,{children:[(0,Y.jsx)(l,{before:(0,Y.jsx)(I,{onClick:t}),children:`Profile`}),(0,Y.jsxs)(g,{children:[(0,Y.jsx)(v,{children:`Now swipe from the left edge to the right to go back`}),(0,Y.jsx)(P,{style:{height:50,background:`#eee`},"data-spaces-swipe-back":!1,children:`Swipe back is disabled here`})]}),(0,Y.jsx)(g,{children:(0,Y.jsx)(A,{onClick:e,children:`Settings`})}),(0,Y.jsx)(g,{header:(0,Y.jsx)(B,{children:`Gallery`}),description:`Blocks swipe back completely (via event.stopPropagation() in onStartX of the Touch component)`,children:(0,Y.jsxs)(R,{slideWidth:`90%`,bullets:`dark`,children:[(0,Y.jsx)(`div`,{style:{backgroundColor:`var(--spaces--color_background_negative)`}}),(0,Y.jsx)(`img`,{src:`https://placebear.com/1024/640`,style:{display:`block`}}),(0,Y.jsx)(`div`,{style:{backgroundColor:`var(--spaces--color_background_accent)`}})]})}),(0,Y.jsx)(g,{header:(0,Y.jsx)(B,{children:`HorizontalScroll`}),description:`Swipe back works either when pulling from the left edge of the screen or when the horizontal scroll position is zero`,children:(0,Y.jsx)(te,{children:C(15).map(e=>(0,Y.jsx)(H,{size:`s`,title:e.first_name,children:(0,Y.jsx)(E,{size:56,src:e.photo_100})},e.id))})}),(0,Y.jsx)(g,{header:(0,Y.jsx)(B,{children:`WriteBar`}),description:`Swipe back does not prevent focusing form elements`,children:(0,Y.jsx)(W,{})})]})}function q({name:e,onChangeName:t,onBack:n}){let r=J.useCallback(e=>{t(e.target.value.trim())},[t]);return(0,Y.jsxs)(J.Fragment,{children:[(0,Y.jsx)(l,{before:(0,Y.jsx)(I,{onClick:n}),children:`Settings`}),(0,Y.jsxs)(g,{children:[(0,Y.jsx)(v,{children:`Example of blocking swipe back until a condition is met`}),(0,Y.jsx)(M,{htmlFor:`name`,top:`Name`,children:(0,Y.jsx)(O,{id:`name`,value:e,onChange:r})})]})]})}var J,Y,X,Z,Q;function $(){return($=t((()=>{J=e(n(),1),u(),w(),p(),x(),T(),k(),y(),N(),j(),L(),h(),z(),V(),ee(),D(),o(),c(),F(),_(),U(),a(),Y=r(),X={title:`Navigation/View`,component:s,parameters:m(`View`,f,d,{liveCodeEditor:{scope:{MainPanelContent:G,ProfilePanelContent:K,SettingsPanelContent:q,ConfigProviderOverride:b}}}),tags:[`Navigation`]},Z=()=>{let[e,t]=J.useState([`main`]),n=e[e.length-1],r=J.useCallback(e=>{t(t=>[...t,e])},[]),a=J.useCallback(()=>{t(e=>e.slice(0,-1))},[]),o=J.useCallback(()=>r(`profile`),[r]),c=J.useCallback(()=>r(`settings`),[r]),[l,u]=J.useState(``),[d,f]=J.useState(null),p=J.useCallback(()=>l!==``||(f((0,Y.jsx)(S,{title:`The Name field is empty`,description:`Please fill it in.`,onClosed:()=>f(null)})),!1),[l]),m=J.useCallback(e=>{if(e===`settings`)return p()?void 0:`prevent`},[p]),h=J.useCallback(()=>{p()&&a()},[p,a]);return(0,Y.jsxs)(b,{platform:`ios`,isWebView:!0,children:[(0,Y.jsxs)(s,{history:e,activePanel:n,onSwipeBackStart:m,onSwipeBack:a,children:[(0,Y.jsx)(i,{id:`main`,children:(0,Y.jsx)(G,{onProfileClick:o})}),(0,Y.jsx)(i,{id:`profile`,children:(0,Y.jsx)(K,{onSettingsClick:c,onBack:a})}),(0,Y.jsx)(i,{id:`settings`,children:(0,Y.jsx)(q,{name:l,onChangeName:u,onBack:h})})]}),d]})},Q=[`SwipeBlockExample`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`() => {
  const [history, setHistory] = React.useState(['main']);
  const activePanel = history[history.length - 1];

  const go = React.useCallback((panel: string) => {
    setHistory((prevHistory) => [...prevHistory, panel]);
  }, []);
  const goBack = React.useCallback(() => {
    setHistory((prevHistory) => prevHistory.slice(0, -1));
  }, []);

  const handleProfileClick = React.useCallback(() => go('profile'), [go]);
  const handleSettingsClick = React.useCallback(() => go('settings'), [go]);

  const [userName, setUserName] = React.useState('');
  const [popoutWithRestriction, setPopoutWithRestriction] = React.useState<React.ReactNode | null>(
    null,
  );

  const validateUserName = React.useCallback(() => {
    if (userName !== '') {
      return true;
    }

    setPopoutWithRestriction(
      <Alert
        title="The Name field is empty"
        description="Please fill it in."
        onClosed={() => setPopoutWithRestriction(null)}
      />,
    );

    return false;
  }, [userName]);

  const handleSwipeBackStartForPreventIfNeeded = React.useCallback(
    (activePanel: string | null) => {
      if (activePanel === 'settings') {
        const isValid = validateUserName();
        return isValid ? undefined : 'prevent';
      }
      return;
    },
    [validateUserName],
  );

  const handleBackForPreventIfNeeded = React.useCallback(() => {
    if (validateUserName()) {
      goBack();
    }
  }, [validateUserName, goBack]);

  return (
    <ConfigProviderOverride platform="ios" isWebView>
      <View
        history={history}
        activePanel={activePanel}
        onSwipeBackStart={handleSwipeBackStartForPreventIfNeeded}
        onSwipeBack={goBack}
      >
        <Panel id="main">
          <MainPanelContent onProfileClick={handleProfileClick} />
        </Panel>
        <Panel id="profile">
          <ProfilePanelContent onSettingsClick={handleSettingsClick} onBack={goBack} />
        </Panel>
        <Panel id="settings">
          <SettingsPanelContent
            name={userName}
            onChangeName={setUserName}
            onBack={handleBackForPreventIfNeeded}
          />
        </Panel>
      </View>
      {popoutWithRestriction}
    </ConfigProviderOverride>
  );
}`,...Z.parameters?.docs?.source}}}})))()}$();export{Z as SwipeBlockExample,Q as __namedExportsOrder,X as default};