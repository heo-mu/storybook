import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{n,t as r}from"./DatePicker-CoRv69vk.js";import{n as i}from"./iframe-Cq_5q5OW.js";import{n as a,t as o}from"./Button-BPRM3zjj.js";import{n as s,t as c}from"./SelectOption-aYUh-MTz.js";import{i as l,n as u,t as d}from"./DashboardFilterBar-DdpDj3c1.js";import{i as f,n as p,r as m,t as h}from"./SegmentedControlItem-DNtGxko4.js";import{n as g,t as _}from"./Select-C7JQZ4iC.js";var v=t({Narrow:()=>w,PhoneWidth:()=>T,Playground:()=>C,__namedExportsOrder:()=>E,default:()=>S});async function y(e){let t=e.querySelector(`.ds-filter-bar`).getBoundingClientRect(),n=[...e.querySelectorAll(`.ds-filter-bar *`)].filter(e=>{let n=e.getBoundingClientRect();if(n.width<=1||n.height<=1||!(n.right>t.right+.5||n.left<t.left-.5))return!1;for(let t=e.parentElement;t&&!t.classList.contains(`ds-filter-bar`);t=t.parentElement){let e=getComputedStyle(t),n=t.getBoundingClientRect();if(e.clip!==`auto`||e.clipPath&&e.clipPath!==`none`||n.width<=1&&n.height<=1)return!1}return!0});await x(n.map(e=>e.className)).toEqual([]);let r=e.querySelector(`.ds-segmented`);if(r){await x(r.getBoundingClientRect().width).toBeCloseTo(220,0);let e=[...r.querySelectorAll(`.ds-segmented__segment`)].filter(e=>{let t=document.createRange();return t.selectNodeContents(e),t.getBoundingClientRect().width>e.getBoundingClientRect().width+.5});await x(e.map(e=>e.textContent)).toEqual([])}}var b,x,S,C,w,T,E;function D(){return(D=e((()=>{l(),a(),n(),f(),p(),g(),s(),b=i(),{expect:x}=__STORYBOOK_MODULE_TEST__,S={title:`Components/DashboardFilterBar/DashboardFilterBar`,id:`components-dashboardfilterbar-dashboardfilterbar`,component:d,tags:[`autodocs`],parameters:{docs:{description:{component:`대시보드의 조회 조건과 실행 버튼을 한곳에 배치합니다. 조건을 그룹으로 구성할 수 있습니다.`}}},args:{children:null},argTypes:{children:{control:!1},actions:{control:!1}},render:()=>(0,b.jsxs)(d,{actions:(0,b.jsx)(o,{variant:`primary`,appearance:`solid`,size:`md`,children:`조회`}),children:[(0,b.jsx)(u,{label:`조회 대상`,children:(0,b.jsxs)(_,{size:`sm`,"aria-label":`조회 대상`,defaultValue:`all`,style:{width:156},children:[(0,b.jsx)(c,{id:`all`,children:`전체 단지`}),(0,b.jsx)(c,{id:`a`,children:`A 단지`})]})}),(0,b.jsxs)(u,{label:`조회 기간`,children:[(0,b.jsxs)(m,{size:`sm`,"aria-label":`조회 기간`,defaultValue:`7d`,style:{width:220},children:[(0,b.jsx)(h,{value:`today`,children:`오늘`}),(0,b.jsx)(h,{value:`7d`,children:`최근 7일`}),(0,b.jsx)(h,{value:`30d`,children:`최근 30일`})]}),(0,b.jsx)(r,{"aria-label":`조회 기간`,selectionMode:`range`,defaultRangeValue:{start:`2026-10-07`,end:`2026-10-13`}})]})]})},C={name:`Playground`,play:async({canvasElement:e})=>{await y(e);for(let t of e.querySelectorAll(`.ds-filter-bar__group`))await x(t.getBoundingClientRect().height).toBe(36)}},w={name:`좁은 컨테이너`,render:()=>(0,b.jsxs)(d,{style:{width:640},actions:(0,b.jsx)(o,{variant:`primary`,appearance:`solid`,size:`md`,children:`조회`}),children:[(0,b.jsx)(u,{label:`조회 대상`,children:(0,b.jsxs)(_,{size:`sm`,"aria-label":`조회 대상`,defaultValue:`all`,style:{width:156},children:[(0,b.jsx)(c,{id:`all`,children:`전체 단지`}),(0,b.jsx)(c,{id:`a`,children:`A 단지`})]})}),(0,b.jsx)(u,{label:`조회 기간`,children:(0,b.jsx)(r,{"aria-label":`조회 기간`,selectionMode:`range`,defaultRangeValue:{start:`2026-10-07`,end:`2026-10-13`}})})]})},T={name:`휴대폰 너비`,render:()=>(0,b.jsxs)(d,{style:{width:320},actions:(0,b.jsx)(o,{variant:`primary`,appearance:`solid`,size:`md`,children:`조회`}),children:[(0,b.jsx)(u,{label:`조회 대상`,children:(0,b.jsxs)(_,{size:`sm`,"aria-label":`조회 대상`,defaultValue:`all`,style:{width:156},children:[(0,b.jsx)(c,{id:`all`,children:`전체 단지`}),(0,b.jsx)(c,{id:`a`,children:`A 단지`})]})}),(0,b.jsxs)(u,{label:`조회 기간`,children:[(0,b.jsxs)(m,{size:`sm`,"aria-label":`조회 기간`,defaultValue:`7d`,style:{width:220},children:[(0,b.jsx)(h,{value:`today`,children:`오늘`}),(0,b.jsx)(h,{value:`7d`,children:`최근 7일`}),(0,b.jsx)(h,{value:`30d`,children:`최근 30일`})]}),(0,b.jsx)(r,{"aria-label":`조회 기간`,selectionMode:`range`,defaultRangeValue:{start:`2026-10-07`,end:`2026-10-13`}})]})]}),play:async({canvasElement:e})=>{await y(e)}},E=[`Playground`,`Narrow`,`PhoneWidth`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: "Playground",
  // 2026-11-03: the segmented control was squeezed to 132px ("최근 …") by the date field's 100% width
  play: async ({
    canvasElement
  }) => {
    await expectContained(canvasElement);
    // wide bar: each group stays on one line (Figma 698:4163)
    for (const group of canvasElement.querySelectorAll<HTMLElement>('.ds-filter-bar__group')) await expect(group.getBoundingClientRect().height).toBe(36);
  }
}`,...C.parameters?.docs?.source},description:{story:`조회 대상과 조회 기간 조건이 있는 막대입니다.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: "좁은 컨테이너",
  render: () => <DashboardFilterBar style={{
    width: 640
  }} actions={<Button variant="primary" appearance="solid" size="md">\r
          조회\r
        </Button>}>\r
      <DashboardFilterGroup label="조회 대상">\r
        <Select size="sm" aria-label="조회 대상" defaultValue="all" style={{
        width: 156
      }}>\r
          <SelectOption id="all">전체 단지</SelectOption>\r
          <SelectOption id="a">A 단지</SelectOption>\r
        </Select>\r
      </DashboardFilterGroup>\r
      <DashboardFilterGroup label="조회 기간">\r
        <DatePicker aria-label="조회 기간" selectionMode="range" defaultRangeValue={{
        start: '2026-10-07',
        end: '2026-10-13'
      }} />\r
      </DashboardFilterGroup>\r
    </DashboardFilterBar>
}`,...w.parameters?.docs?.source},description:{story:`내용보다 좁으면 묶음 단위로 다음 줄로 넘어갑니다.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: "휴대폰 너비",
  render: () => <DashboardFilterBar style={{
    width: 320
  }} actions={<Button variant="primary" appearance="solid" size="md">\r
          조회\r
        </Button>}>\r
      <DashboardFilterGroup label="조회 대상">\r
        <Select size="sm" aria-label="조회 대상" defaultValue="all" style={{
        width: 156
      }}>\r
          <SelectOption id="all">전체 단지</SelectOption>\r
          <SelectOption id="a">A 단지</SelectOption>\r
        </Select>\r
      </DashboardFilterGroup>\r
      <DashboardFilterGroup label="조회 기간">\r
        <SegmentedControl size="sm" aria-label="조회 기간" defaultValue="7d" style={{
        width: 220
      }}>\r
          <SegmentedControlItem value="today">오늘</SegmentedControlItem>\r
          <SegmentedControlItem value="7d">최근 7일</SegmentedControlItem>\r
          <SegmentedControlItem value="30d">최근 30일</SegmentedControlItem>\r
        </SegmentedControl>\r
        <DatePicker aria-label="조회 기간" selectionMode="range" defaultRangeValue={{
        start: '2026-10-07',
        end: '2026-10-13'
      }} />\r
      </DashboardFilterGroup>\r
    </DashboardFilterBar>,
  play: async ({
    canvasElement
  }) => {
    await expectContained(canvasElement);
  }
}`,...T.parameters?.docs?.source},description:{story:`휴대폰처럼 묶음 하나보다 좁으면 그 묶음 안의 조건도 다음 줄로 넘어가 카드 밖으로 나가지 않습니다.`,...T.parameters?.docs?.description}}}})))()}export{D as i,w as n,C as r,v as t};