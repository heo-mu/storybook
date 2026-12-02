import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{n}from"./iframe-Cz1xIMnm.js";import{n as r,t as i}from"./DataState-BxzD59jW.js";var a;function o(){return(o=e((()=>{a=[`loading`,`empty`,`no-results`,`error`,`no-access`,`partial`]})))()}var s=t({ErrorState:()=>p,Loading:()=>f,Partial:()=>m,Playground:()=>d,WithoutAction:()=>h,__namedExportsOrder:()=>g,default:()=>u}),c,l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{r(),o(),c=n(),{fn:l}=__STORYBOOK_MODULE_TEST__,u={title:`Components/DataState/DataState`,id:`components-datastate-datastate`,component:i,tags:[`autodocs`],parameters:{docs:{description:{component:"데이터 영역의 로딩·빈 결과·오류·접근 제한·일부 데이터 누락 상태를 안내합니다.상태는 `state`로 고르고, 버튼은 `onAction`을 넘길 때만 나타납니다."}}},args:{state:`empty`,onAction:l()},argTypes:{state:{control:`select`,options:a,description:`상태 — 불러오는 중(loading) · 빈 상태(empty) · 결과 없음(no-results) · 오류(error) · 권한 없음(no-access) · 일부만 표시(partial)`}},render:e=>(0,c.jsx)(`div`,{style:{width:460,maxWidth:`100%`},children:(0,c.jsx)(i,{...e})})},d={name:`Playground`},f={name:`Loading`,args:{state:`loading`}},p={name:`Error`,args:{state:`error`}},m={name:`일부 데이터 누락`,args:{state:`partial`,description:`130대 중 128대 수신 · 누락된 2대를 확인하세요.`}},h={name:`안내형`,args:{state:`no-results`,onAction:void 0}},g=[`Playground`,`Loading`,`ErrorState`,`Partial`,`WithoutAction`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "Playground"
}`,...d.parameters?.docs?.source},description:{story:`상태를 바꿔 볼 수 있습니다.`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "Loading",
  args: {
    state: 'loading'
  }
}`,...f.parameters?.docs?.source},description:{story:`데이터를 불러오는 동안 보여 줍니다.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "Error",
  args: {
    state: 'error'
  }
}`,...p.parameters?.docs?.source},description:{story:`데이터를 불러오지 못했을 때 보여 줍니다. 다시 시도 버튼이 있습니다.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "일부 데이터 누락",
  args: {
    state: 'partial',
    description: '130대 중 128대 수신 · 누락된 2대를 확인하세요.'
  }
}`,...m.parameters?.docs?.source},description:{story:`일부만 표시 상태에는 기본 설명이 없으므로 실제 수치를 넣습니다.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: "안내형",
  args: {
    state: 'no-results',
    onAction: undefined
  }
}`,...h.parameters?.docs?.source},description:{story:"`onAction`이 없으면 버튼도 없습니다.",...h.parameters?.docs?.description}}}})))()}export{p as n,_ as r,s as t};