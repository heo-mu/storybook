import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,o as n,s as r,t as i,u as a}from"./Button.options-DyPoPRvK.js";import{n as o,t as s}from"./IconButton-BDCCmSDg.js";import{r as c,t as l}from"./icon-controls-CmKdvo95.js";var u,d,f,p,m,h;function g(){return(g=e((()=>{o(),a(),c(),{fn:u}=__STORYBOOK_MODULE_TEST__,d={title:`Components/Button/IconButton`,id:`components-button-iconbutton`,component:s,tags:[`autodocs`],parameters:{docs:{description:{component:"아이콘으로 동작을 표현하는 버튼입니다. `aria-label`로 동작의 이름을 제공합니다."}}},args:{"aria-label":`추가`,icon:`Plus`,variant:`primary`,appearance:`solid`,size:`xs`,shape:`square`,disabled:!1,onClick:u()},argTypes:{variant:{control:`inline-radio`,options:n,description:`종류 — 행동의 중요도`,table:{defaultValue:{summary:`primary`}}},appearance:{control:`inline-radio`,options:i,description:`모양 — 채움(solid) · 테두리(outline). 지정하지 않으면 Secondary는 outline, 나머지는 solid`,table:{defaultValue:{summary:`'solid' (secondary는 'outline')`}}},size:{control:`inline-radio`,options:r,description:`크기`,table:{defaultValue:{summary:`xs`}}},shape:{control:`inline-radio`,options:t,description:`모서리 모양`,table:{defaultValue:{summary:`square`}}},icon:{control:`select`,options:[`Plus`,`CaretLeft`,`CaretRight`],mapping:l,description:`표시할 아이콘`},"aria-label":{control:`text`,description:`화면 낭독기가 읽는 버튼 이름(필수)`},disabled:{control:`boolean`,description:`비활성 — 조작과 키보드 포커스 제한`}}},f={name:`Playground`},p={name:`Tertiary Outline Rounded`,args:{variant:`tertiary`,appearance:`outline`,shape:`rounded`,size:`md`}},m={name:`Disabled`,args:{disabled:!0,size:`md`}},h=[`Playground`,`TertiaryOutlineRounded`,`Disabled`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "Playground"
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "Tertiary Outline Rounded",
  args: {
    variant: 'tertiary',
    appearance: 'outline',
    shape: 'rounded',
    size: 'md'
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Disabled",
  args: {
    disabled: true,
    size: 'md'
  }
}`,...m.parameters?.docs?.source}}}})))()}g();export{m as Disabled,f as Playground,p as TertiaryOutlineRounded,h as __namedExportsOrder,d as default};