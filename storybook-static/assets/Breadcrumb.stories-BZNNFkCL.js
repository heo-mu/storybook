import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-Cq_5q5OW.js";import{r as n,t as r}from"./Breadcrumb-DL5a79sC.js";import{n as i,r as a,t as o}from"./Breadcrumb.options-BkrsCFXU.js";var s,c,l,u,d,f,p,m;function h(){return(h=e((()=>{n(),a(),s=t(),{fn:c}=__STORYBOOK_MODULE_TEST__,l={title:`Components/Breadcrumb/Breadcrumb`,id:`components-breadcrumb-breadcrumb`,component:r,tags:[`autodocs`],parameters:{docs:{description:{component:`홈에서 현재 페이지까지의 계층 경로를 표시하고 상위 페이지로 이동할 수 있게 합니다.`}}},args:{items:[{label:`에너지 관리`,href:`#energy`},{label:`에너지 절약`,href:`#saving`},{label:`프로그램 목록`,href:`#programs`}],current:`프로그램 등록`,size:`md`,layout:`full`,showParent:!0,onExpandedChange:c(),onAction:c()},argTypes:{size:{control:`inline-radio`,options:i,description:`크기`,table:{defaultValue:{summary:`md`}}},layout:{control:`inline-radio`,options:o,description:`배치 — 전체 경로(full) · 접힘(collapsed)`,table:{defaultValue:{summary:`full`}}}},decorators:[e=>(0,s.jsx)(`div`,{style:{minHeight:180},children:e()})]},u={name:`Playground`},d={name:`Collapsed`,args:{layout:`collapsed`}},f={name:`Small`,args:{size:`sm`}},p={name:`상위 경로 생략`,args:{layout:`collapsed`,showParent:!1}},m=[`Playground`,`Collapsed`,`Small`,`CollapsedWithoutParent`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "Playground"
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "Collapsed",
  args: {
    layout: 'collapsed'
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "Small",
  args: {
    size: 'sm'
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "상위 경로 생략",
  args: {
    layout: 'collapsed',
    showParent: false
  }
}`,...p.parameters?.docs?.source},description:{story:"상위 페이지까지 접은 모양입니다. 홈 · … · 현재 페이지만 보입니다(`showParent` 끔).",...p.parameters?.docs?.description}}}})))()}h();export{d as Collapsed,p as CollapsedWithoutParent,u as Playground,f as Small,m as __namedExportsOrder,l as default};