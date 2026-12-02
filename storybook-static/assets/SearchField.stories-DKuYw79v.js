import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-CkfmTWDH.js";import{n,r}from"./Field.options-DI9KDT1C.js";import{i,n as a,r as o,t as s}from"./SearchField.options-DtWkwd74.js";var c,l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{i(),a(),r(),c=t(),{fn:l}=__STORYBOOK_MODULE_TEST__,u={title:`Components/SearchField/SearchField`,id:`components-searchfield-searchfield`,component:o,tags:[`autodocs`],parameters:{docs:{description:{component:`검색어를 입력하고 Enter 키로 검색을 요청합니다. 일반 텍스트 입력에는 Input을 사용합니다.`}}},args:{label:`검색어`,placeholder:`검색어 입력`,size:`sm`,appearance:`outline`,invalid:!1,disabled:!1,onSearch:l(),onClear:l(),onChange:l()},argTypes:{size:{control:`inline-radio`,options:n,description:`크기`,table:{defaultValue:{summary:`sm`}}},appearance:{control:`inline-radio`,options:s,description:`모양 — 테두리(outline) · 채움(solid)`,table:{defaultValue:{summary:`outline`}}},label:{control:`text`,description:`입력 필드 위 라벨 — 없으면 aria-label을 붙임`},invalid:{control:`boolean`,description:`오류 — 오류 테두리로 표시`},disabled:{control:`boolean`,description:`비활성 — 입력할 수 없음`}},decorators:[e=>(0,c.jsx)(`div`,{style:{width:320},children:(0,c.jsx)(e,{})})]},d={name:`Playground`},f={name:`Solid`,args:{appearance:`solid`}},p={name:`Without Label`,args:{label:void 0,"aria-label":`검색`}},m={name:`Large`,args:{size:`lg`,defaultValue:`검색어`}},h={name:`Disabled`,args:{disabled:!0}},g=[`Playground`,`Solid`,`WithoutLabel`,`Large`,`Disabled`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "Playground"
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'Solid',
  args: {
    appearance: 'solid'
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "Without Label",
  args: {
    label: undefined,
    'aria-label': '검색'
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Large",
  args: {
    size: 'lg',
    defaultValue: '검색어'
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: "Disabled",
  args: {
    disabled: true
  }
}`,...h.parameters?.docs?.source}}}})))()}_();export{h as Disabled,m as Large,d as Playground,f as Solid,p as WithoutLabel,g as __namedExportsOrder,u as default};