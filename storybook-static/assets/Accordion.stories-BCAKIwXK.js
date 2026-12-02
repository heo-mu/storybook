import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,r as n,t as r}from"./Accordion-DMSdlw9e.js";import{n as i}from"./iframe-CkfmTWDH.js";import{n as a,t as o}from"./Accordion.options-DpbUYCQe.js";var s,c,l,u,d,f,p;function m(){return(m=e((()=>{n(),a(),s=i(),{fn:c}=__STORYBOOK_MODULE_TEST__,l={title:`Components/Accordion/Accordion`,id:`components-accordion-accordion`,component:r,tags:[`autodocs`],parameters:{docs:{description:{component:`관련 콘텐츠를 접고 펼쳐 필요한 정보부터 확인할 수 있는 컴포넌트입니다.`}}},args:{size:`md`,allowsMultipleExpanded:!1,defaultExpandedKeys:[`advanced`],onExpandedChange:c(),children:null},argTypes:{size:{control:`inline-radio`,options:o,description:`크기 — 모든 항목에 적용`,table:{defaultValue:{summary:`md`}}},children:{control:!1}},render:e=>(0,s.jsx)(`div`,{style:{width:360},children:(0,s.jsxs)(r,{...e,children:[(0,s.jsx)(t,{id:`basic`,title:`기본 설정`,children:`수집 주기와 대상 설비를 고릅니다.`}),(0,s.jsx)(t,{id:`advanced`,title:`고급 설정`,description:`알림과 수집 조건을 설정합니다.`,children:`조건을 변경하면 다음 수집 주기부터 적용됩니다. 현재 화면의 조회 결과는 변경되지 않습니다.`}),(0,s.jsx)(t,{id:`lab`,title:`실험 기능`,disabled:!0,children:`준비 중입니다.`})]})})},u={name:`Playground`},d={name:`Small`,args:{size:`sm`}},f={name:`Multiple Open`,args:{allowsMultipleExpanded:!0,defaultExpandedKeys:[`basic`,`advanced`]}},p=[`Playground`,`Small`,`MultipleOpen`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "Playground"
}`,...u.parameters?.docs?.source},description:{story:`모든 Props를 직접 바꿔 볼 수 있습니다.`,...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "Small",
  args: {
    size: 'sm'
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "Multiple Open",
  args: {
    allowsMultipleExpanded: true,
    defaultExpandedKeys: ['basic', 'advanced']
  }
}`,...f.parameters?.docs?.source}}}})))()}m();export{f as MultipleOpen,u as Playground,d as Small,p as __namedExportsOrder,l as default};