import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{n}from"./iframe-Cq_5q5OW.js";import{C as r,R as i}from"./icons-DIXK6qj6.js";import{n as a,t as o}from"./MetricCard-CshOsknm.js";import{n as s,t as c}from"./MetricTrend-Dwa7_3tS.js";var l=t({Playground:()=>f,Row:()=>m,ValueOnly:()=>p,__namedExportsOrder:()=>h,default:()=>d}),u,d,f,p,m,h;function g(){return(g=e((()=>{a(),s(),i(),u=n(),d={title:`Components/MetricCard/MetricCard`,id:`components-metriccard-metriccard`,component:o,tags:[`autodocs`],parameters:{docs:{description:{component:"핵심 지표의 값과 단위, 이전 기간 대비 변화를 요약합니다.`comparison`으로 넣습니다."}}},args:{title:`누적 전력 사용량`,icon:(0,u.jsx)(r,{}),value:`1,248`,unit:`kWh`,trend:(0,u.jsx)(c,{direction:`down`,tone:`positive`,children:`4.8%p`}),comparison:`이전 7일 대비`},argTypes:{icon:{control:!1},trend:{control:!1}},render:e=>(0,u.jsx)(`div`,{style:{width:386,maxWidth:`100%`},children:(0,u.jsx)(o,{...e})})},f={name:`Playground`},p={name:`Value Only`,args:{icon:void 0,trend:void 0,comparison:void 0,title:`가동 설비`,value:`128`,unit:`대`}},m={name:`Horizontal`,render:()=>(0,u.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(3, minmax(0, 1fr))`,gap:16,width:900,maxWidth:`100%`},children:[(0,u.jsx)(o,{title:`누적 전력 사용량`,icon:(0,u.jsx)(r,{}),value:`1,248`,unit:`kWh`,trend:(0,u.jsx)(c,{direction:`down`,tone:`positive`,children:`4.8%p`}),comparison:`이전 7일 대비`}),(0,u.jsx)(o,{title:`최대 수요 전력`,icon:(0,u.jsx)(r,{}),value:`96`,unit:`kW`,trend:(0,u.jsx)(c,{direction:`up`,tone:`negative`,children:`2.1%`}),comparison:`이전 7일 대비`}),(0,u.jsx)(o,{title:`평균 역률`,value:`0.97`,trend:(0,u.jsx)(c,{direction:`flat`,tone:`neutral`,children:`0%`}),comparison:`이전 7일 대비`})]})},h=[`Playground`,`ValueOnly`,`Row`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "Playground"
}`,...f.parameters?.docs?.source},description:{story:`모든 부분을 넣은 지표 카드입니다.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "Value Only",
  args: {
    icon: undefined,
    trend: undefined,
    comparison: undefined,
    title: '가동 설비',
    value: '128',
    unit: '대'
  }
}`,...p.parameters?.docs?.source},description:{story:`아이콘과 비교 없이 값만 보여 주는 카드입니다.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Horizontal",
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
    gap: 16,
    width: 900,
    maxWidth: '100%'
  }}>\r
      <MetricCard title="누적 전력 사용량" icon={<LightningIcon />} value="1,248" unit="kWh" trend={<MetricTrend direction="down" tone="positive">\r
            4.8%p\r
          </MetricTrend>} comparison="이전 7일 대비" />\r
      <MetricCard title="최대 수요 전력" icon={<LightningIcon />} value="96" unit="kW" trend={<MetricTrend direction="up" tone="negative">\r
            2.1%\r
          </MetricTrend>} comparison="이전 7일 대비" />\r
      <MetricCard title="평균 역률" value="0.97" trend={<MetricTrend direction="flat" tone="neutral">\r
            0%\r
          </MetricTrend>} comparison="이전 7일 대비" />\r
    </div>
}`,...m.parameters?.docs?.source},description:{story:`대시보드에서 카드 여러 개를 가로로 나란히 둔 예입니다.`,...m.parameters?.docs?.description}}}})))()}export{m as n,g as r,l as t};