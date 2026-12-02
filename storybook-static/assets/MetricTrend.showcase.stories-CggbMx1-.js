import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{n}from"./iframe-Cq_5q5OW.js";import{n as r,t as i}from"./MetricTrend-Dwa7_3tS.js";import{n as a,r as o,t as s}from"./MetricTrend.options-CNR3b2uN.js";var c=t({Accessibility:()=>m,Figma:()=>p,__namedExportsOrder:()=>h,default:()=>d}),l,u,d,f,p,m,h;function g(){return(g=e((()=>{r(),o(),l=n(),{expect:u}=__STORYBOOK_MODULE_TEST__,d={title:`Components/MetricTrend/Gallery`,id:`components-metrictrend-showcase`,tags:[`!manifest`],parameters:{controls:{disable:!0}}},f=e=>e[0].toUpperCase()+e.slice(1),p={name:`Variants`,render:()=>(0,l.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(4, max-content)`,gap:24},children:a.map(e=>s.map(t=>(0,l.jsx)(i,{"data-figma":`Direction=${f(t)}, Tone=${f(e)}`,direction:t,tone:e,children:`4.8%p`},`${t}-${e}`)))})},m={name:`Accessibility`,render:()=>(0,l.jsxs)(`p`,{children:[`전력 사용량`,` `,(0,l.jsx)(i,{direction:`down`,tone:`positive`,children:`4.8%p`})]}),play:async({canvasElement:e})=>{await u(e.querySelector(`p`)).toHaveTextContent(`전력 사용량 감소 4.8%p`),await u(e.querySelector(`svg`)).toHaveAttribute(`aria-hidden`,`true`)}},h=[`Figma`,`Accessibility`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "Variants",
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(4, max-content)',
    gap: 24
  }}>\r
      {METRIC_TREND_TONES.map(tone => METRIC_TREND_DIRECTIONS.map(direction => <MetricTrend key={\`\${direction}-\${tone}\`} data-figma={\`Direction=\${cap(direction)}, Tone=\${cap(tone)}\`} direction={direction} tone={tone}>\r
            4.8%p\r
          </MetricTrend>))}\r
    </div>
}`,...p.parameters?.docs?.source},description:{story:`지원하는 구성과 상태를 비교합니다.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Accessibility",
  render: () => <p>\r
      전력 사용량{' '}\r
      <MetricTrend direction="down" tone="positive">\r
        4.8%p\r
      </MetricTrend>\r
    </p>,
  play: async ({
    canvasElement
  }) => {
    await expect(canvasElement.querySelector('p')).toHaveTextContent('전력 사용량 감소 4.8%p');
    await expect(canvasElement.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  }
}`,...m.parameters?.docs?.source},description:{story:`The icon is decorative; the direction is read before the change.`,...m.parameters?.docs?.description}}}})))()}export{c as n,g as r,p as t};