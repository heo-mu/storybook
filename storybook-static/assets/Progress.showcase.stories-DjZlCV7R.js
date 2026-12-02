import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{n as r}from"./iframe-Cq_5q5OW.js";import{n as i,t as a}from"./Button-BPRM3zjj.js";import{n as o,t as s}from"./Progress-D-QkmnvL.js";var c=t({Accessibility:()=>g,Figma:()=>m,Interaction:()=>h,Overview:()=>p,__namedExportsOrder:()=>_,default:()=>f}),l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{l=n(),o(),i(),u=r(),{expect:d}=__STORYBOOK_MODULE_TEST__,f={title:`Components/Progress/Gallery`,id:`components-progress-showcase`,tags:[`!manifest`],parameters:{controls:{disable:!0}}},p={name:`Overview`,render:()=>(0,u.jsxs)(`div`,{style:{display:`grid`,gap:16,width:430},children:[(0,u.jsx)(s,{"aria-label":`업로드`,value:25}),(0,u.jsx)(s,{"aria-label":`처리`,value:60}),(0,u.jsx)(s,{"aria-label":`완료`,value:100})]})},m={name:`Variants`,render:()=>(0,u.jsx)(`div`,{"data-figma":`progress`,style:{width:430},children:(0,u.jsx)(s,{"aria-label":`진행률`,value:189,maxValue:430})})},h={name:`Interaction`,render:function(){let[e,t]=(0,l.useState)(30);return(0,u.jsxs)(`div`,{style:{display:`grid`,gap:12,width:430},children:[(0,u.jsx)(s,{"aria-label":`다운로드`,value:e}),(0,u.jsx)(a,{onClick:()=>t(e=>Math.min(100,e+20)),children:`20% 더`})]})},play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`progressbar`,{name:`다운로드`});await d(n).toHaveAttribute(`aria-valuenow`,`30`),await t.click(e.getByRole(`button`,{name:`20% 더`})),await d(n).toHaveAttribute(`aria-valuenow`,`50`),await d(n).toHaveAttribute(`aria-valuetext`,`50%`)}},g={name:`Accessibility`,render:()=>(0,u.jsxs)(`div`,{style:{width:430},children:[(0,u.jsx)(`span`,{id:`p-label`,children:`보고서 생성`}),(0,u.jsx)(s,{"aria-labelledby":`p-label`,value:3,maxValue:10,valueLabel:`10개 중 3개`})]}),play:async({canvas:e})=>{let t=e.getByRole(`progressbar`,{name:`보고서 생성`});await d(t).toHaveAttribute(`aria-valuemin`,`0`),await d(t).toHaveAttribute(`aria-valuemax`,`10`),await d(t).toHaveAttribute(`aria-valuetext`,`10개 중 3개`)}},_=[`Overview`,`Figma`,`Interaction`,`Accessibility`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "Overview",
  render: () => <div style={{
    display: 'grid',
    gap: 16,
    width: 430
  }}>\r
      <Progress aria-label="업로드" value={25} />\r
      <Progress aria-label="처리" value={60} />\r
      <Progress aria-label="완료" value={100} />\r
    </div>
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Variants",
  render: () => <div data-figma="progress" style={{
    width: 430
  }}>\r
      <Progress aria-label="진행률" value={189} maxValue={430} />\r
    </div>
}`,...m.parameters?.docs?.source},description:{story:`지원하는 구성과 상태를 비교합니다.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: "Interaction",
  render: function Render() {
    const [value, setValue] = useState(30);
    return <div style={{
      display: 'grid',
      gap: 12,
      width: 430
    }}>\r
        <Progress aria-label="다운로드" value={value} />\r
        <Button onClick={() => setValue(v => Math.min(100, v + 20))}>20% 더</Button>\r
      </div>;
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    const bar = canvas.getByRole('progressbar', {
      name: '다운로드'
    });
    await expect(bar).toHaveAttribute('aria-valuenow', '30');
    await userEvent.click(canvas.getByRole('button', {
      name: '20% 더'
    }));
    await expect(bar).toHaveAttribute('aria-valuenow', '50');
    await expect(bar).toHaveAttribute('aria-valuetext', '50%');
  }
}`,...h.parameters?.docs?.source},description:{story:'The bar follows `value`; role="progressbar" exposes it (aria-valuenow / aria-valuetext).',...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: "Accessibility",
  render: () => <div style={{
    width: 430
  }}>\r
      <span id="p-label">보고서 생성</span>\r
      <Progress aria-labelledby="p-label" value={3} maxValue={10} valueLabel="10개 중 3개" />\r
    </div>,
  play: async ({
    canvas
  }) => {
    const bar = canvas.getByRole('progressbar', {
      name: '보고서 생성'
    });
    await expect(bar).toHaveAttribute('aria-valuemin', '0');
    await expect(bar).toHaveAttribute('aria-valuemax', '10');
    await expect(bar).toHaveAttribute('aria-valuetext', '10개 중 3개');
  }
}`,...g.parameters?.docs?.source}}}})))()}export{c as n,v as r,p as t};