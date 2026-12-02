import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{n,t as r}from"./DatePicker-CoRv69vk.js";import{n as i}from"./iframe-Cq_5q5OW.js";import{n as a,t as o}from"./Button-BPRM3zjj.js";import{n as s,t as c}from"./IconButton-DZ35JiUj.js";import{R as l,t as u}from"./icons-DIXK6qj6.js";import{n as d,t as f}from"./FilterChip-DacfVQUl.js";import{n as p,t as m}from"./SelectOption-aYUh-MTz.js";import{i as h,n as g,r as _,t as v}from"./DashboardFilterBar-DdpDj3c1.js";import{i as y,n as b,r as x,t as S}from"./SegmentedControlItem-DNtGxko4.js";import{n as C,t as w}from"./Select-C7JQZ4iC.js";function T(e){return(0,E.jsxs)(v,{actions:(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(c,{variant:`secondary`,appearance:`solid`,size:`md`,icon:(0,E.jsx)(u,{}),"aria-label":`조건 초기화`}),(0,E.jsx)(o,{variant:`primary`,appearance:`solid`,size:`md`,children:`조회`})]}),...e,children:[(0,E.jsx)(g,{label:`조회 대상`,children:(0,E.jsxs)(w,{size:`sm`,"aria-label":`조회 대상`,defaultValue:`all`,style:{width:156},children:[(0,E.jsx)(m,{id:`all`,children:`전체 단지`}),(0,E.jsx)(m,{id:`a`,children:`A 단지`})]})}),(0,E.jsxs)(g,{label:`적용 조건`,children:[(0,E.jsx)(f,{size:`md`,expanded:!1,children:`입주 상태`}),(0,E.jsx)(f,{size:`md`,selected:!0,expanded:!1,children:`비교: 이전 7일`})]}),(0,E.jsxs)(g,{label:`조회 기간`,children:[(0,E.jsxs)(x,{size:`sm`,"aria-label":`조회 기간`,defaultValue:`7d`,style:{width:220},children:[(0,E.jsx)(S,{value:`today`,children:`오늘`}),(0,E.jsx)(S,{value:`7d`,children:`최근 7일`}),(0,E.jsx)(S,{value:`30d`,children:`최근 30일`})]}),(0,E.jsx)(_,{from:(0,E.jsx)(r,{size:`sm`,"aria-label":`시작일`,defaultValue:`2026-10-07`,style:{width:136}}),to:(0,E.jsx)(r,{size:`sm`,"aria-label":`종료일`,defaultValue:`2026-10-13`,style:{width:136}})})]}),(0,E.jsx)(g,{label:`집계`,children:(0,E.jsxs)(w,{size:`sm`,"aria-label":`집계`,defaultValue:`day`,style:{width:84},children:[(0,E.jsx)(m,{id:`day`,children:`일별`}),(0,E.jsx)(m,{id:`week`,children:`주별`})]})})]})}var E;function D(){return(D=e((()=>{t(),h(),a(),s(),d(),n(),y(),b(),C(),p(),l(),E=i()})))()}var O,k,A,j,M,N;function P(){return(P=e((()=>{D(),O=i(),{expect:k}=__STORYBOOK_MODULE_TEST__,A={title:`Components/DashboardFilterBar/Gallery`,id:`components-dashboardfilterbar-showcase`,tags:[`!manifest`],parameters:{controls:{disable:!0}}},j={name:`Variants`,render:()=>(0,O.jsx)(T,{"data-figma":`dashboard-filter-bar`,style:{width:1616}})},M={name:`Accessibility`,render:()=>(0,O.jsx)(T,{style:{width:1616}}),play:async({canvas:e,canvasElement:t})=>{let n=e.getByRole(`search`,{name:`조회 조건`});await k(n).toBeInTheDocument();for(let t of[`조회 대상`,`적용 조건`,`조회 기간`,`집계`])await k(e.getByRole(`group`,{name:t})).toBeInTheDocument();await k(t.querySelectorAll(`.ds-filter-bar__divider[aria-hidden="true"]`)).toHaveLength(3),await k(e.getByRole(`button`,{name:`조회`})).toBeInTheDocument()}},N=[`Figma`,`Accessibility`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: "Variants",
  render: () => <FilterBarSample data-figma="dashboard-filter-bar" style={{
    width: 1616
  }} />
}`,...j.parameters?.docs?.source},description:{story:`지원하는 구성과 상태를 비교합니다.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: "Accessibility",
  render: () => <FilterBarSample style={{
    width: 1616
  }} />,
  play: async ({
    canvas,
    canvasElement
  }) => {
    const bar = canvas.getByRole('search', {
      name: '조회 조건'
    });
    await expect(bar).toBeInTheDocument();
    for (const name of ['조회 대상', '적용 조건', '조회 기간', '집계']) await expect(canvas.getByRole('group', {
      name
    })).toBeInTheDocument();
    await expect(canvasElement.querySelectorAll('.ds-filter-bar__divider[aria-hidden="true"]')).toHaveLength(3);
    await expect(canvas.getByRole('button', {
      name: '조회'
    })).toBeInTheDocument();
  }
}`,...M.parameters?.docs?.source},description:{story:`A search landmark of named groups; the "|" dividers are hidden.`,...M.parameters?.docs?.description}}}})))()}P();export{M as Accessibility,j as Figma,N as __namedExportsOrder,A as default};