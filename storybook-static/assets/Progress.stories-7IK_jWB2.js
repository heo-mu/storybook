import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{St as n,xt as r}from"./iframe-C7glEa0_.js";var i,a,o,s,c,l;function u(){return(u=e((()=>{n(),i=t(),a={title:`Components/Progress/Progress`,id:`components-progress-progress`,component:r,tags:[`autodocs`],parameters:{docs:{description:{component:`작업의 진행률을 막대로 표시합니다. 진행률을 알 수 없는 작업에는 Loading을 사용합니다.`}}},args:{"aria-label":`진행률`,value:44,minValue:0,maxValue:100},argTypes:{value:{control:{type:`range`,min:0,max:100},description:"진행 값 — `minValue`와 `maxValue` 사이"},minValue:{description:`최솟값`},maxValue:{description:`최댓값`},valueLabel:{description:`화면 낭독기가 읽는 수치 설명(예: 10단계 중 3단계)`},"aria-label":{description:"화면 낭독기가 읽는 이름. `aria-label` 또는 `aria-labelledby` 중 하나는 꼭 붙입니다."}},decorators:[e=>(0,i.jsx)(`div`,{style:{width:430,maxWidth:`100%`},children:e()})]},o={name:`Playground`},s={name:`Complete`,args:{value:100}},c={name:`Custom Range`,args:{value:3,maxValue:10,valueLabel:`10단계 중 3단계`}},l=[`Playground`,`Complete`,`CustomRange`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "Playground"
}`,...o.parameters?.docs?.source},description:{story:`모든 Props를 직접 바꿔 볼 수 있습니다.`,...o.parameters?.docs?.description}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "Complete",
  args: {
    value: 100
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: "Custom Range",
  args: {
    value: 3,
    maxValue: 10,
    valueLabel: '10단계 중 3단계'
  }
}`,...c.parameters?.docs?.source},description:{story:`범위를 직접 정하고, 화면 낭독기가 읽을 수치 설명을 붙인 예입니다.`,...c.parameters?.docs?.description}}}})))()}u();export{s as Complete,c as CustomRange,o as Playground,l as __namedExportsOrder,a as default};