import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,o as n,r,t as i,u as a}from"./Button.options-DyPoPRvK.js";import{mr as o,pr as s}from"./iframe-C7glEa0_.js";import{n as c,r as l,t as u}from"./icon-controls-BvG5IAlP.js";var d,f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{o(),a(),l(),{fn:d}=__STORYBOOK_MODULE_TEST__,f={title:`Components/Button/Button`,id:`components-button-button`,component:s,tags:[`autodocs`],parameters:{docs:{description:{component:`저장·조회·다음 단계 이동 등 사용자 동작을 실행합니다. 동작의 중요도에 맞춰 종류를 선택합니다.`}}},args:{children:`저장`,variant:`primary`,appearance:`solid`,size:`xs`,shape:`square`,disabled:!1,loading:!1,onClick:d()},argTypes:{loading:{control:`boolean`,description:`처리 중 — 글자 자리에 회전 표시, 다시 누를 수 없음(Figma Form 사용 예시 "저장 중")`},loadingLabel:{control:`text`,description:`처리 중일 때 화면 낭독기가 읽는 글자`,table:{defaultValue:{summary:`처리 중`}}},variant:{control:`inline-radio`,options:n,description:`종류 — 행동의 중요도`,table:{defaultValue:{summary:`primary`}}},appearance:{control:`inline-radio`,options:i,description:`모양 — 채움(solid) · 테두리(outline). 지정하지 않으면 Secondary는 outline, 나머지는 solid`,table:{defaultValue:{summary:`'solid' (secondary는 'outline')`}}},size:{control:`inline-radio`,options:r,description:`크기`,table:{defaultValue:{summary:`xs`}}},shape:{control:`inline-radio`,options:t,description:`모서리 모양`,table:{defaultValue:{summary:`square`}}},leftIcon:{control:`select`,options:c,mapping:u,description:`글자 왼쪽 아이콘`},rightIcon:{control:`select`,options:c,mapping:u,description:`글자 오른쪽 아이콘`},children:{control:`text`,description:`버튼 글자`},disabled:{control:`boolean`,description:`비활성 — 조작과 키보드 포커스 제한`}}},p={name:`Playground`},m={name:`Secondary`,args:{variant:`secondary`,appearance:`outline`,size:`md`}},h={name:`Secondary Solid`,args:{variant:`secondary`,appearance:`solid`,size:`md`}},g={name:`Tertiary Outline`,args:{variant:`tertiary`,appearance:`outline`,size:`md`}},_={name:`Large Rounded`,args:{size:`lg`,shape:`rounded`}},v={name:`처리 중`,args:{variant:`primary`,appearance:`solid`,size:`md`,loading:!0,loadingLabel:`저장 중`}},y={name:`Disabled`,args:{disabled:!0,size:`md`}},b=[`Playground`,`Secondary`,`SecondarySolid`,`TertiaryOutline`,`RoundedLarge`,`Loading`,`Disabled`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "Playground"
}`,...p.parameters?.docs?.source},description:{story:`모든 Props를 직접 바꿔 볼 수 있습니다. 아이콘은 leftIcon · rightIcon에서 고릅니다.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Secondary',
  args: {
    variant: 'secondary',
    appearance: 'outline',
    size: 'md'
  }
}`,...m.parameters?.docs?.source},description:{story:"Secondary 테두리 모양 — `appearance`를 지정하지 않은 Secondary와 같습니다.",...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Secondary Solid',
  args: {
    variant: 'secondary',
    appearance: 'solid',
    size: 'md'
  }
}`,...h.parameters?.docs?.source},description:{story:`Secondary 채운 모양`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Tertiary Outline',
  args: {
    variant: 'tertiary',
    appearance: 'outline',
    size: 'md'
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: "Large Rounded",
  args: {
    size: 'lg',
    shape: 'rounded'
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: '처리 중',
  args: {
    variant: 'primary',
    appearance: 'solid',
    size: 'md',
    loading: true,
    loadingLabel: '저장 중'
  }
}`,...v.parameters?.docs?.source},description:{story:`처리 중(저장 중) — Figma Form 사용 예시의 "저장 중" 버튼: Primary · Solid · md, 16px 흰 회전 표시, 크기 · 색 유지.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: "Disabled",
  args: {
    disabled: true,
    size: 'md'
  }
}`,...y.parameters?.docs?.source}}}})))()}x();export{y as Disabled,v as Loading,p as Playground,_ as RoundedLarge,m as Secondary,h as SecondarySolid,g as TertiaryOutline,b as __namedExportsOrder,f as default};