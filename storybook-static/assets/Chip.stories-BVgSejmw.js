import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-Cz1xIMnm.js";import{n,t as r}from"./Chip-Cd0fSPqj.js";import{n as i,t as a}from"./Chip.options-CKWffLQl.js";var o,s,c,l,u,d,f,p,m;function h(){return(h=e((()=>{n(),i(),o=t(),{fn:s}=__STORYBOOK_MODULE_TEST__,c={title:`Components/Chip/Chip`,id:`components-chip-chip`,component:r,tags:[`autodocs`],parameters:{docs:{description:{component:`필터 선택, 입력된 태그 삭제, 옵션 목록 열기에 사용하는 컴포넌트입니다. 목적에 따라 Chip·InputChip·FilterChip·FilterChipSelect를 선택합니다.`}}},args:{children:`라벨명`,size:`xs`,disabled:!1,onSelectedChange:s()},argTypes:{size:{control:`inline-radio`,options:a,description:`크기`,table:{defaultValue:{summary:`xs`}}},defaultSelected:{control:`boolean`,description:`처음에 선택됨으로 시작할지 여부`},disabled:{control:`boolean`,description:`비활성 — 조작과 키보드 포커스 제한`},children:{control:`text`,description:`칩 글자`}}},l={name:`Playground`},u={name:`Selected`,args:{defaultSelected:!0}},d={name:`Medium`,args:{size:`md`,defaultSelected:!0}},f={name:`Disabled`,args:{disabled:!0}},p={name:`Group`,render:e=>(0,o.jsxs)(`div`,{role:`group`,"aria-label":`상태`,style:{display:`flex`,gap:`var(--spacing-margin-m-1)`},children:[(0,o.jsx)(r,{...e,defaultSelected:!0,children:`진행 중`}),(0,o.jsx)(r,{...e,children:`완료`}),(0,o.jsx)(r,{...e,children:`보류`})]})},m=[`Playground`,`Selected`,`Medium`,`Disabled`,`Group`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: "Playground"
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "Selected",
  args: {
    defaultSelected: true
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "Medium",
  args: {
    size: 'md',
    defaultSelected: true
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "Disabled",
  args: {
    disabled: true
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "Group",
  render: args => <div role="group" aria-label="상태" style={{
    display: 'flex',
    gap: 'var(--spacing-margin-m-1)'
  }}>\r
      <Chip {...args} defaultSelected>\r
        진행 중\r
      </Chip>\r
      <Chip {...args}>완료</Chip>\r
      <Chip {...args}>보류</Chip>\r
    </div>
}`,...p.parameters?.docs?.source},description:{story:`칩 여러 개로 만든 다중 선택 필터입니다. 이름을 붙인 그룹으로 묶습니다.`,...p.parameters?.docs?.description}}}})))()}h();export{f as Disabled,p as Group,d as Medium,l as Playground,u as Selected,m as __namedExportsOrder,c as default};