import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./MetricTrend-BM_s_S21.js";import{n as r,r as i,t as a}from"./MetricTrend.options-CNR3b2uN.js";var o,s,c,l,u,d;function f(){return(f=e((()=>{t(),i(),o={title:`Components/MetricTrend/MetricTrend`,id:`components-metrictrend-metrictrend`,component:n,tags:[`autodocs`],parameters:{docs:{description:{component:`지표의 증감과 그 의미를 함께 표시합니다. 증가·감소 방향과 긍정·부정 평가는 별도로 지정합니다.`}}},args:{children:`4.8%p`,direction:`up`,tone:`positive`},argTypes:{direction:{control:`inline-radio`,options:a,description:`방향 — 증가(up) · 감소(down) · 변동 없음(flat) · 비교 없음(disabled)`,table:{defaultValue:{summary:`up`}}},tone:{control:`inline-radio`,options:r,description:`긍정·부정 의미 — 좋음(positive) · 나쁨(negative) · 중립(neutral)`,table:{defaultValue:{summary:`positive`}}}}},s={name:`Playground`},c={name:`감소 · 긍정`,args:{direction:`down`,tone:`positive`,children:`4.8%p`}},l={name:`증가 · 부정`,args:{direction:`up`,tone:`negative`,children:`12%`}},u={name:`비교 데이터 없음`,args:{direction:`disabled`,children:`-`}},d=[`Playground`,`DecreaseIsGood`,`Increase`,`Disabled`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "Playground"
}`,...s.parameters?.docs?.source},description:{story:`방향과 긍정·부정 의미를 바꿔 볼 수 있습니다.`,...s.parameters?.docs?.description}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: "감소 · 긍정",
  args: {
    direction: 'down',
    tone: 'positive',
    children: '4.8%p'
  }
}`,...c.parameters?.docs?.source},description:{story:`에너지 사용량처럼 줄어드는 것이 좋은 지표의 감소입니다.`,...c.parameters?.docs?.description}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: "증가 · 부정",
  args: {
    direction: 'up',
    tone: 'negative',
    children: '12%'
  }
}`,...l.parameters?.docs?.source},description:{story:`늘어나는 것이 나쁜 지표의 증가입니다.`,...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "비교 데이터 없음",
  args: {
    direction: 'disabled',
    children: '-'
  }
}`,...u.parameters?.docs?.source},description:{story:`비교할 값이 없을 때입니다.`,...u.parameters?.docs?.description}}}})))()}f();export{c as DecreaseIsGood,u as Disabled,l as Increase,s as Playground,d as __namedExportsOrder,o as default};