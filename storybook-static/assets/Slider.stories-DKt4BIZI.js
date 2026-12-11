import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{Bn as n,Vn as r}from"./iframe-C7glEa0_.js";var i,a,o,s,c,l,u,d;function f(){return(f=e((()=>{r(),i=t(),{fn:a}=__STORYBOOK_MODULE_TEST__,o={title:`Components/Slider/Slider`,id:`components-slider-slider`,component:n,tags:[`autodocs`],parameters:{docs:{description:{component:`정해진 범위에서 수치를 조절합니다. 드래그와 키보드를 지원하며 숫자 입력 필드를 함께 사용할 수 있습니다.`}}},args:{"aria-label":`인원`,minValue:1,maxValue:200,defaultValue:100,step:1,unit:`명`,showInput:!0,valueLabel:!0,disabled:!1,onChange:a(),onChangeEnd:a()},argTypes:{showInput:{control:`boolean`,description:`오른쪽 숫자 입력 필드 표시`},valueLabel:{control:`boolean`,description:`마우스를 올리거나 드래그하거나 키보드 포커스를 받으면 손잡이 위에 값 표시`},disabled:{control:`boolean`,description:`비활성 — 값을 바꿀 수 없음`},unit:{control:`text`}},decorators:[e=>(0,i.jsx)(`div`,{style:{width:320,paddingTop:28},children:(0,i.jsx)(e,{})})]},s={name:`Playground`},c={name:`Without Input`,args:{showInput:!1}},l={name:`백분율`,args:{"aria-label":`투명도`,minValue:0,maxValue:100,defaultValue:40,step:10,unit:`%`}},u={name:`Disabled`,args:{disabled:!0}},d=[`Playground`,`WithoutInput`,`Percent`,`Disabled`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "Playground"
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: "Without Input",
  args: {
    showInput: false
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: '백분율',
  args: {
    'aria-label': '투명도',
    minValue: 0,
    maxValue: 100,
    defaultValue: 40,
    step: 10,
    unit: '%'
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "Disabled",
  args: {
    disabled: true
  }
}`,...u.parameters?.docs?.source}}}})))()}f();export{u as Disabled,l as Percent,s as Playground,c as WithoutInput,d as __namedExportsOrder,o as default};