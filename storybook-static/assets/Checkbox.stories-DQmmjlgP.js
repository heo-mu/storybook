import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-CkfmTWDH.js";import{n,t as r}from"./Checkbox-DzSs39sM.js";import{n as i,t as a}from"./CheckboxGroup-CGDOBUCY.js";import{n as o,t as s}from"./Choice.options-BRWV9BKJ.js";var c,l,u,d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{n(),i(),o(),c=t(),{fn:l}=__STORYBOOK_MODULE_TEST__,u={title:`Components/Checkbox/Checkbox`,id:`components-checkbox-checkbox`,component:r,tags:[`autodocs`],parameters:{docs:{description:{component:`독립적인 옵션을 선택하거나 여러 옵션을 함께 선택할 때 사용합니다. CheckboxGroup으로 선택값을 함께 관리할 수 있습니다.`}}},args:{label:`알림 수신`,size:`sm`,indeterminate:!1,disabled:!1,onChange:l()},argTypes:{size:{control:`inline-radio`,options:s,description:`크기`,table:{defaultValue:{summary:`sm`}}},label:{control:`text`,description:`상자 옆 라벨 — 없으면 aria-label을 붙임`},indeterminate:{control:`boolean`,description:`일부 선택 표시`},defaultChecked:{control:`boolean`,description:`처음 선택 여부(비제어)`},disabled:{control:`boolean`,description:`비활성 — 조작과 키보드 포커스 제한`}}},d={name:`Playground`},f={name:`Checked`,args:{defaultChecked:!0}},p={name:`Indeterminate`,args:{indeterminate:!0,label:`일부 선택`}},m={name:`Sizes`,args:{size:`lg`,defaultChecked:!0}},h={name:`Disabled`,args:{disabled:!0,defaultChecked:!0}},g={name:`Without Label`,args:{label:void 0,"aria-label":`행 선택`}},_={name:`Group`,render:e=>(0,c.jsxs)(a,{"aria-label":`관심 분야`,defaultValue:[`design`],name:`interest`,size:e.size,children:[(0,c.jsx)(r,{value:`design`,label:`디자인`}),(0,c.jsx)(r,{value:`dev`,label:`개발`}),(0,c.jsx)(r,{value:`data`,label:`데이터`,disabled:!0})]})},v={name:`그룹 오류`,render:e=>(0,c.jsx)(a,{"aria-label":`약관 동의`,name:`terms`,size:e.size,invalid:!0,message:`개인정보 수집 · 이용에 동의해야 저장할 수 있습니다.`,children:(0,c.jsx)(r,{value:`privacy`,label:`개인정보 수집 · 이용에 동의합니다`})})},y=[`Playground`,`Checked`,`Indeterminate`,`Sizes`,`Disabled`,`WithoutLabel`,`Group`,`GroupError`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "Playground"
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "Checked",
  args: {
    defaultChecked: true
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "Indeterminate",
  args: {
    indeterminate: true,
    label: '일부 선택'
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Sizes",
  args: {
    size: 'lg',
    defaultChecked: true
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: "Disabled",
  args: {
    disabled: true,
    defaultChecked: true
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: "Without Label",
  args: {
    label: undefined,
    'aria-label': '행 선택'
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: "Group",
  render: args => <CheckboxGroup aria-label="관심 분야" defaultValue={['design']} name="interest" size={args.size}>\r
      <Checkbox value="design" label="디자인" />\r
      <Checkbox value="dev" label="개발" />\r
      <Checkbox value="data" label="데이터" disabled />\r
    </CheckboxGroup>
}`,..._.parameters?.docs?.source},description:{story:"`CheckboxGroup`이 선택한 값 목록을 관리합니다.",..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: "그룹 오류",
  render: args => <CheckboxGroup aria-label="약관 동의" name="terms" size={args.size} invalid message="개인정보 수집 · 이용에 동의해야 저장할 수 있습니다.">\r
      <Checkbox value="privacy" label="개인정보 수집 · 이용에 동의합니다" />\r
    </CheckboxGroup>
}`,...v.parameters?.docs?.source},description:{story:`필수 항목을 고르지 않았을 때 묶음 아래에 오류 메시지를 보여 줍니다. 상자 색은 바뀌지 않습니다. 동의 하나도 묶음으로 감쌉니다.`,...v.parameters?.docs?.description}}}})))()}b();export{f as Checked,h as Disabled,_ as Group,v as GroupError,p as Indeterminate,d as Playground,m as Sizes,g as WithoutLabel,y as __namedExportsOrder,u as default};