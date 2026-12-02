import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./DataFreshness-CCrUKDnc.js";var r;function i(){return(i=e((()=>{r=[`fresh`,`stale`,`offline`]})))()}var a,o,s,c,l;function u(){return(u=e((()=>{t(),i(),a={title:`Components/DataFreshness/DataFreshness`,id:`components-datafreshness-datafreshness`,component:n,tags:[`autodocs`],parameters:{docs:{description:{component:"데이터의 최신 상태, 마지막 수신 시각, 갱신 주기를 표시합니다.갱신 주기는 `interval`로 넣습니다."}}},args:{state:`fresh`,timestamp:`2026.10.14 09:30`,dateTime:`2026-10-14T09:30`,interval:`자동 갱신 1분`},argTypes:{state:{control:`inline-radio`,options:r,description:`상태 — 최근 수신(fresh) · 수신 지연(stale) · 연결 끊김(offline)`,table:{defaultValue:{summary:`fresh`}}}}},o={name:`Playground`},s={name:`수신 지연`,args:{state:`stale`}},c={name:`Offline`,args:{state:`offline`,interval:void 0}},l=[`Playground`,`Stale`,`Offline`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "Playground"
}`,...o.parameters?.docs?.source},description:{story:`상태와 글자를 바꿔 볼 수 있습니다.`,...o.parameters?.docs?.description}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "수신 지연",
  args: {
    state: 'stale'
  }
}`,...s.parameters?.docs?.source},description:{story:`데이터 수신이 늦어진 상태입니다.`,...s.parameters?.docs?.description}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: "Offline",
  args: {
    state: 'offline',
    interval: undefined
  }
}`,...c.parameters?.docs?.source},description:{story:`연결이 끊긴 상태입니다. 갱신 주기 없이 표시한 예입니다.`,...c.parameters?.docs?.description}}}})))()}u();export{c as Offline,o as Playground,s as Stale,l as __namedExportsOrder,a as default};