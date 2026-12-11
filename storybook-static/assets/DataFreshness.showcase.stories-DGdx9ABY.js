import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{v as r,y as i}from"./iframe-C7glEa0_.js";var a=t({Accessibility:()=>u,Figma:()=>l,__namedExportsOrder:()=>d,default:()=>c}),o,s,c,l,u,d;function f(){return(f=e((()=>{i(),o=n(),{expect:s}=__STORYBOOK_MODULE_TEST__,c={title:`Components/DataFreshness/Gallery`,id:`components-datafreshness-showcase`,tags:[`!manifest`],parameters:{controls:{disable:!0}}},l={name:`Variants`,render:()=>(0,o.jsxs)(`div`,{style:{display:`grid`,gap:24,justifyItems:`start`},children:[(0,o.jsx)(r,{"data-figma":`State=Fresh`,state:`fresh`,timestamp:`2026.10.14 09:30`,interval:`자동 갱신 1분`}),(0,o.jsx)(r,{"data-figma":`State=Stale`,state:`stale`,timestamp:`2026.10.14 09:30`,interval:`자동 갱신 1분`}),(0,o.jsx)(r,{"data-figma":`State=Offline`,state:`offline`,timestamp:`2026.10.14 09:30`,interval:`자동 갱신 1분`})]})},u={name:`Accessibility`,render:()=>(0,o.jsx)(r,{"data-testid":`freshness`,state:`stale`,timestamp:`2026.10.14 09:30`,dateTime:`2026-10-14T09:30`,interval:`자동 갱신 1분`}),play:async({canvas:e})=>{let t=e.getByTestId(`freshness`);await s(t.querySelector(`time`)).toHaveAttribute(`datetime`,`2026-10-14T09:30`),await s(t.querySelector(`.ds-data-freshness__interval[aria-hidden="true"]`)).toHaveTextContent(`·`),await s(t).toHaveTextContent(`수신 지연2026.10.14 09:30·자동 갱신 1분`)}},d=[`Figma`,`Accessibility`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: "Variants",
  render: () => <div style={{
    display: 'grid',
    gap: 24,
    justifyItems: 'start'
  }}>\r
      <DataFreshness data-figma="State=Fresh" state="fresh" timestamp="2026.10.14 09:30" interval="자동 갱신 1분" />\r
      <DataFreshness data-figma="State=Stale" state="stale" timestamp="2026.10.14 09:30" interval="자동 갱신 1분" />\r
      <DataFreshness data-figma="State=Offline" state="offline" timestamp="2026.10.14 09:30" interval="자동 갱신 1분" />\r
    </div>
}`,...l.parameters?.docs?.source},description:{story:`지원하는 구성과 상태를 비교합니다.`,...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "Accessibility",
  render: () => <DataFreshness data-testid="freshness" state="stale" timestamp="2026.10.14 09:30" dateTime="2026-10-14T09:30" interval="자동 갱신 1분" />,
  play: async ({
    canvas
  }) => {
    const root = canvas.getByTestId('freshness');
    await expect(root.querySelector('time')).toHaveAttribute('datetime', '2026-10-14T09:30');
    await expect(root.querySelector('.ds-data-freshness__interval[aria-hidden="true"]')).toHaveTextContent('·');
    await expect(root).toHaveTextContent('수신 지연2026.10.14 09:30·자동 갱신 1분');
  }
}`,...u.parameters?.docs?.source},description:{story:`Read as one phrase; the "·" separator is hidden.`,...u.parameters?.docs?.description}}}})))()}export{l as n,f as r,a as t};