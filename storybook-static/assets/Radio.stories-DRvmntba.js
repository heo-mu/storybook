import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-Cz1xIMnm.js";import{n,t as r}from"./Choice.options-BRWV9BKJ.js";import{n as i,t as a}from"./Radio-DZkbBJut.js";import{n as o,t as s}from"./RadioGroup-CatvnsWH.js";var c,l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{i(),o(),n(),c=t(),{fn:l}=__STORYBOOK_MODULE_TEST__,u={title:`Components/Radio/Radio`,id:`components-radio-radio`,component:a,tags:[`autodocs`],parameters:{docs:{description:{component:`여러 옵션 중 하나를 선택할 때 사용합니다. RadioGroup으로 관련 옵션을 묶어 선택값을 관리합니다.`}}},args:{label:`이메일`,value:`option`,name:`playground`,size:`sm`,disabled:!1,onChange:l()},argTypes:{size:{control:`inline-radio`,options:r,description:`크기`,table:{defaultValue:{summary:`sm`}}},label:{control:`text`,description:`원 옆 라벨 — 없으면 aria-label을 붙임`},defaultChecked:{control:`boolean`,description:`처음 선택 여부(그룹 없이 쓸 때, 비제어)`},disabled:{control:`boolean`,description:`비활성 — 누를 수 없음`}}},d={name:`Playground`},f={name:`Selected`,args:{defaultChecked:!0}},p={name:`Sizes`,args:{size:`lg`,defaultChecked:!0}},m={name:`Disabled`,args:{disabled:!0,defaultChecked:!0}},h={name:`Group`,render:e=>(0,c.jsxs)(s,{"aria-label":`정렬`,defaultValue:`recent`,size:e.size,children:[(0,c.jsx)(a,{value:`recent`,label:`최신순`}),(0,c.jsx)(a,{value:`popular`,label:`인기순`}),(0,c.jsx)(a,{value:`name`,label:`이름순`})]})},g={name:`Horizontal Group`,render:e=>(0,c.jsxs)(s,{"aria-label":`기간`,defaultValue:`7d`,orientation:`horizontal`,size:e.size,children:[(0,c.jsx)(a,{value:`7d`,label:`7일`}),(0,c.jsx)(a,{value:`30d`,label:`30일`}),(0,c.jsx)(a,{value:`90d`,label:`90일`})]})},_={name:`그룹 오류`,render:e=>(0,c.jsxs)(s,{"aria-label":`구분`,required:!0,invalid:!0,message:`구분을 고르세요.`,orientation:`horizontal`,size:e.size,children:[(0,c.jsx)(a,{value:`normal`,label:`일반`}),(0,c.jsx)(a,{value:`urgent`,label:`긴급`})]})},v=[`Playground`,`Selected`,`Sizes`,`Disabled`,`Group`,`HorizontalGroup`,`GroupError`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "Playground"
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "Selected",
  args: {
    defaultChecked: true
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "Sizes",
  args: {
    size: 'lg',
    defaultChecked: true
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Disabled",
  args: {
    disabled: true,
    defaultChecked: true
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: "Group",
  render: args => <RadioGroup aria-label="정렬" defaultValue="recent" size={args.size}>\r
      <Radio value="recent" label="최신순" />\r
      <Radio value="popular" label="인기순" />\r
      <Radio value="name" label="이름순" />\r
    </RadioGroup>
}`,...h.parameters?.docs?.source},description:{story:"`RadioGroup`이 선택한 값을 관리합니다.",...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: "Horizontal Group",
  render: args => <RadioGroup aria-label="기간" defaultValue="7d" orientation="horizontal" size={args.size}>\r
      <Radio value="7d" label="7일" />\r
      <Radio value="30d" label="30일" />\r
      <Radio value="90d" label="90일" />\r
    </RadioGroup>
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: "그룹 오류",
  render: args => <RadioGroup aria-label="구분" required invalid message="구분을 고르세요." orientation="horizontal" size={args.size}>\r
      <Radio value="normal" label="일반" />\r
      <Radio value="urgent" label="긴급" />\r
    </RadioGroup>
}`,..._.parameters?.docs?.source},description:{story:`꼭 골라야 하는 항목을 고르지 않았을 때 묶음 아래에 오류 메시지를 보여 줍니다.`,..._.parameters?.docs?.description}}}})))()}y();export{m as Disabled,h as Group,_ as GroupError,g as HorizontalGroup,d as Playground,f as Selected,p as Sizes,v as __namedExportsOrder,u as default};