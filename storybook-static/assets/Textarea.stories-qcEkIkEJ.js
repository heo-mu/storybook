import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-CkfmTWDH.js";import{r as n,t as r}from"./Field.options-DI9KDT1C.js";import{i,n as a,r as o,t as s}from"./Textarea.options-Bu1idUbH.js";var c,l,u,d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{i(),a(),n(),c=t(),{fn:l}=__STORYBOOK_MODULE_TEST__,u={title:`Components/Textarea/Textarea`,id:`components-textarea-textarea`,component:o,tags:[`autodocs`],parameters:{docs:{description:{component:`요청 사항·사유 등 여러 줄의 텍스트를 입력받습니다. 글자 수 제한과 현재 입력량을 표시할 수 있습니다.`}}},args:{label:`요청 사항`,placeholder:`내용 입력`,size:`sm`,maxLength:100,showCount:!0,required:!1,invalid:!1,disabled:!1,readOnly:!1,onChange:l()},argTypes:{size:{control:`inline-radio`,options:s,description:`크기`,table:{defaultValue:{summary:`sm`}}},label:{control:`text`,description:`입력 필드 위 라벨`},message:{control:`text`,description:`입력 필드 아래 도움말 메시지`},messageType:{control:`inline-radio`,options:r,description:`도움말 메시지 종류 — 지정하지 않으면 오류일 때 error, 아니면 회색 도움말(helper)`},maxLength:{control:`number`,description:`최대 글자 수`},showCount:{control:`boolean`,description:`글자 수 표시 — maxLength가 있을 때 보임`},required:{control:`boolean`,description:`필수 — 라벨 뒤 점 표시, 화면 낭독기가 "필수"로 읽음`},invalid:{control:`boolean`,description:`오류 — 오류 테두리로 표시`},disabled:{control:`boolean`},readOnly:{control:`boolean`}},decorators:[e=>(0,c.jsx)(`div`,{style:{width:320},children:(0,c.jsx)(e,{})})]},d={name:`Playground`},f={name:`Required`,args:{label:`신청 사유`,placeholder:`신청 사유 입력`,required:!0}},p={name:`Helper Text`,args:{message:`받는 분께 전할 내용을 적어 주세요.`}},m={name:`상태 메시지`,args:{defaultValue:`배송 전 연락 부탁드립니다.`,message:`최대 100자까지 입력할 수 있습니다.`,messageType:`info`}},h={name:`Error`,args:{defaultValue:`내용`,invalid:!0,message:`10자 이상 입력하세요.`}},g={name:`Medium`,args:{size:`md`}},_={name:`Disabled`,args:{disabled:!0}},v={name:`Read Only`,args:{readOnly:!0,defaultValue:`수정할 수 없는 내용`}},y=[`Playground`,`Required`,`Helper`,`WithMessage`,`Invalid`,`Medium`,`Disabled`,`ReadOnly`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "Playground"
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "Required",
  args: {
    label: '신청 사유',
    placeholder: '신청 사유 입력',
    required: true
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "Helper Text",
  args: {
    message: '받는 분께 전할 내용을 적어 주세요.'
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "상태 메시지",
  args: {
    defaultValue: '배송 전 연락 부탁드립니다.',
    message: '최대 100자까지 입력할 수 있습니다.',
    messageType: 'info'
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: "Error",
  args: {
    defaultValue: '내용',
    invalid: true,
    message: '10자 이상 입력하세요.'
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: "Medium",
  args: {
    size: 'md'
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: "Disabled",
  args: {
    disabled: true
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: "Read Only",
  args: {
    readOnly: true,
    defaultValue: '수정할 수 없는 내용'
  }
}`,...v.parameters?.docs?.source}}}})))()}b();export{_ as Disabled,p as Helper,h as Invalid,g as Medium,d as Playground,v as ReadOnly,f as Required,m as WithMessage,y as __namedExportsOrder,u as default};