import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-Cz1xIMnm.js";import{n,r,t as i}from"./Field.options-DI9KDT1C.js";import{n as a,t as o}from"./Input-84GO2ZM9.js";var s,c,l,u,d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{a(),r(),s=t(),{fn:c}=__STORYBOOK_MODULE_TEST__,l={title:`Components/Input/Input`,id:`components-input-input`,component:o,tags:[`autodocs`],parameters:{docs:{description:{component:`이름·이메일 등 한 줄의 텍스트를 입력받습니다. 라벨, 도움말, 오류 메시지와 비밀번호 표시 기능을 제공합니다.`}}},args:{label:`이메일`,placeholder:`내용 입력`,size:`sm`,required:!1,invalid:!1,disabled:!1,readOnly:!1,clearable:!0,onChange:c(),onClear:c()},argTypes:{size:{control:`inline-radio`,options:n,description:`크기`,table:{defaultValue:{summary:`sm`}}},label:{control:`text`,description:`입력 필드 위 라벨 — 없으면 aria-label을 붙임`},message:{control:`text`,description:`입력 필드 아래 도움말 메시지`},messageType:{control:`inline-radio`,options:i,description:`도움말 메시지 종류 — 지정하지 않으면 오류일 때 error, 아니면 회색 도움말(helper)`},required:{control:`boolean`,description:`필수 — 라벨 뒤 점 표시, 화면 낭독기가 "필수"로 읽음`},invalid:{control:`boolean`,description:`오류 — 빨간 테두리로 표시`},disabled:{control:`boolean`,description:`비활성 — 입력할 수 없음`},readOnly:{control:`boolean`,description:`읽기 전용 — 값을 보여 주기만 함. 클릭 · Tab · 라벨로 포커스를 받지 않고 입력 · 선택 없음(disabled와 달리 값은 제출되고 화면 낭독기가 읽음)`},clearable:{control:`boolean`,description:`마우스를 올리거나 키보드 포커스를 받으면 지우기 버튼(X) 표시`},type:{control:`select`,options:[`text`,`password`,`email`,`tel`,`number`,`url`]}},decorators:[e=>(0,s.jsx)(`div`,{style:{width:320},children:(0,s.jsx)(e,{})})]},u={name:`Playground`},d={name:`Required`,args:{label:`이름`,placeholder:`이름 입력`,required:!0}},f={name:`Helper Text`,args:{label:`비밀번호`,message:`8자 이상, 영문과 숫자를 섞어 입력하세요.`}},p={name:`상태 메시지`,args:{defaultValue:`내용 입력`,message:`안내 문구`,messageType:`info`}},m={name:`Error`,args:{defaultValue:`내용 입력`,invalid:!0,message:`올바른 형식이 아닙니다.`}},h={name:`비밀번호`,args:{type:`password`,label:`비밀번호`,placeholder:`비밀번호 입력`,defaultValue:`secret123`}},g={name:`Sizes`,args:{size:`lg`}},_={name:`Disabled`,args:{disabled:!0}},v={name:`Read Only`,args:{readOnly:!0,defaultValue:`읽기 전용 값`}},y=[`Playground`,`Required`,`Helper`,`WithMessage`,`Invalid`,`Password`,`Sizes`,`Disabled`,`ReadOnly`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "Playground"
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "Required",
  args: {
    label: '이름',
    placeholder: '이름 입력',
    required: true
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "Helper Text",
  args: {
    label: '비밀번호',
    message: '8자 이상, 영문과 숫자를 섞어 입력하세요.'
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "상태 메시지",
  args: {
    defaultValue: '내용 입력',
    message: '안내 문구',
    messageType: 'info'
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Error",
  args: {
    defaultValue: '내용 입력',
    invalid: true,
    message: '올바른 형식이 아닙니다.'
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: '비밀번호',
  args: {
    type: 'password',
    label: '비밀번호',
    placeholder: '비밀번호 입력',
    defaultValue: 'secret123'
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: "Sizes",
  args: {
    size: 'lg'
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
    defaultValue: '읽기 전용 값'
  }
}`,...v.parameters?.docs?.source}}}})))()}b();export{_ as Disabled,f as Helper,m as Invalid,h as Password,u as Playground,v as ReadOnly,d as Required,g as Sizes,p as WithMessage,y as __namedExportsOrder,l as default};