import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./Chip.options-CKWffLQl.js";import{n as r,t as i}from"./FilterChipSelect-B5-ouurM.js";var a,o,s,c,l,u,d;function f(){return(f=e((()=>{r(),t(),{fn:a}=__STORYBOOK_MODULE_TEST__,o={title:`Components/Chip/FilterChipSelect`,id:`components-chip-filterchipselect`,component:i,tags:[`autodocs`],parameters:{docs:{description:{component:`필터 칩과 옵션 목록을 함께 제공합니다. 다중 선택은 목록을 닫을 때, 단일 선택은 항목을 선택하는 즉시 적용됩니다.`}}},args:{label:`나이대`,options:[{id:`10`,label:`10대`},{id:`20`,label:`20대`},{id:`30`,label:`30대`},{id:`40`,label:`40대`},{id:`50`,label:`50대 이상`}],size:`md`,disabled:!1,onChange:a()},argTypes:{label:{control:`text`,description:`필터 이름`},size:{control:`inline-radio`,options:n,description:`크기`,table:{defaultValue:{summary:`md`}}},disabled:{control:`boolean`,description:`비활성 — 조작과 키보드 포커스 제한`},maxDisplayed:{control:{type:`number`,min:1,max:5},description:`이름을 나열할 값의 수 — 기본 1(첫 값 외 n개)`,table:{defaultValue:{summary:`1`}}},options:{control:`object`}}},s={name:`Playground`},c={name:`필터 적용`,args:{defaultValue:[`20`,`30`]}},l={name:`Single Selection`,args:{label:`기간`,selectionMode:`single`,options:[{id:`7d`,label:`최근 7일`},{id:`30d`,label:`최근 30일`},{id:`90d`,label:`최근 90일`}],defaultValue:`30d`}},u={name:`Disabled`,args:{disabled:!0,defaultValue:[`20`]}},d=[`Playground`,`WithValue`,`Single`,`Disabled`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "Playground"
}`,...s.parameters?.docs?.source},description:{story:`다중 선택 예시입니다. 목록을 닫으면 선택한 값이 필터에 적용됩니다.`,...s.parameters?.docs?.description}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: '필터 적용',
  args: {
    defaultValue: ['20', '30']
  }
}`,...c.parameters?.docs?.source},description:{story:`처음부터 값이 적용된 필터입니다. 선택 상태로 "나이대: 20대 외 1개"가 보입니다(둘 이상이면 첫 값 + 외 n개).`,...c.parameters?.docs?.description}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: "Single Selection",
  args: {
    label: '기간',
    selectionMode: 'single',
    options: [{
      id: '7d',
      label: '최근 7일'
    }, {
      id: '30d',
      label: '최근 30일'
    }, {
      id: '90d',
      label: '최근 90일'
    }],
    defaultValue: '30d'
  }
}`,...l.parameters?.docs?.source},description:{story:`단일 선택 예시입니다. 첫 옵션 "전체"를 선택하면 필터가 초기화됩니다.`,...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "Disabled",
  args: {
    disabled: true,
    defaultValue: ['20']
  }
}`,...u.parameters?.docs?.source}}}})))()}f();export{u as Disabled,s as Playground,l as Single,c as WithValue,d as __namedExportsOrder,o as default};