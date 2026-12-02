import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{n}from"./iframe-Cq_5q5OW.js";import{C as r,R as i}from"./icons-DIXK6qj6.js";import{n as a,t as o}from"./MetricCard-CshOsknm.js";import{n as s,t as c}from"./MetricTrend-Dwa7_3tS.js";var l=t({Accessibility:()=>m,Figma:()=>p,__namedExportsOrder:()=>h,default:()=>f}),u,d,f,p,m,h;function g(){return(g=e((()=>{a(),s(),i(),u=n(),{expect:d}=__STORYBOOK_MODULE_TEST__,f={title:`Components/MetricCard/Gallery`,id:`components-metriccard-showcase`,tags:[`!manifest`],parameters:{controls:{disable:!0}}},p={name:`Variants`,render:()=>(0,u.jsx)(o,{"data-figma":`metric-card`,style:{width:386},title:`누적 전력 사용량`,icon:(0,u.jsx)(r,{}),value:`1,248`,unit:`kWh`,trend:(0,u.jsx)(c,{direction:`down`,tone:`positive`,children:`4.8%p`}),comparison:`이전 7일 대비`}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-figma="metric-card"]`),n=e=>t.querySelector(e).getBoundingClientRect(),r=t.getBoundingClientRect(),i=n(`.ds-metric-card__header`),a=n(`.ds-metric-card__icon`),o=n(`.ds-metric-card__title`),s=n(`.ds-metric-card__body`),c=n(`.ds-metric-card__value-row`),l=n(`.ds-metric-card__comparison`),u=(e,t)=>d(Math.round(e*100)/100).toBe(t);await u(r.width,386),await u(r.height,124),await u(i.top-r.top,16),await u(i.left-r.left,16),await u(r.right-i.right,16),await u(r.bottom-s.bottom,16),await u(i.height,20),await u(a.width,20),await u(o.left-a.right,6),await u(s.top-i.bottom,8),await u(l.top-c.bottom,4),await u(s.height,64),await d(t.style.height).toBe(``)}},m={name:`Accessibility`,render:()=>(0,u.jsx)(o,{title:`누적 전력 사용량`,value:`1,248`,unit:`kWh`,headingLevel:2}),play:async({canvas:e})=>{await d(e.getByRole(`heading`,{level:2,name:`누적 전력 사용량`})).toBeInTheDocument(),await d(e.getByRole(`group`,{name:`누적 전력 사용량`})).toHaveTextContent(`1,248kWh`)}},h=[`Figma`,`Accessibility`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "Variants",
  render: () => <MetricCard data-figma="metric-card" style={{
    width: 386
  }} title="누적 전력 사용량" icon={<LightningIcon />} value="1,248" unit="kWh" trend={<MetricTrend direction="down" tone="positive">\r
          4.8%p\r
        </MetricTrend>} comparison="이전 7일 대비" />,
  // Figma metric-card 697:4487 (2026-11-30): padding 16, header 20 tall (20px icon, title 6 after it), header → body 8,
  // body = Value / Comparison container 1882:9687 (no padding, value row → comparison row 4, 64 tall), hug height 124.
  play: async ({
    canvasElement
  }) => {
    const card = canvasElement.querySelector<HTMLElement>('[data-figma="metric-card"]')!;
    const at = (selector: string) => card.querySelector(selector)!.getBoundingClientRect();
    const c = card.getBoundingClientRect();
    const header = at('.ds-metric-card__header');
    const icon = at('.ds-metric-card__icon');
    const title = at('.ds-metric-card__title');
    const body = at('.ds-metric-card__body');
    const valueRow = at('.ds-metric-card__value-row');
    const comparison = at('.ds-metric-card__comparison');
    const px = (value: number, expected: number) => expect(Math.round(value * 100) / 100).toBe(expected);
    await px(c.width, 386);
    await px(c.height, 124);
    await px(header.top - c.top, 16);
    await px(header.left - c.left, 16);
    await px(c.right - header.right, 16);
    await px(c.bottom - body.bottom, 16);
    await px(header.height, 20);
    await px(icon.width, 20);
    await px(title.left - icon.right, 6);
    await px(body.top - header.bottom, 8);
    await px(comparison.top - valueRow.bottom, 4);
    await px(body.height, 64);
    await expect(card.style.height).toBe('');
  }
}`,...p.parameters?.docs?.source},description:{story:`지원하는 구성과 상태를 비교합니다.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Accessibility",
  render: () => <MetricCard title="누적 전력 사용량" value="1,248" unit="kWh" headingLevel={2} />,
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByRole('heading', {
      level: 2,
      name: '누적 전력 사용량'
    })).toBeInTheDocument();
    await expect(canvas.getByRole('group', {
      name: '누적 전력 사용량'
    })).toHaveTextContent('1,248kWh');
  }
}`,...m.parameters?.docs?.source},description:{story:`A group named by its title heading.`,...m.parameters?.docs?.description}}}})))()}export{l as n,g as r,p as t};