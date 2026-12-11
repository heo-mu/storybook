import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{t as r,z as i}from"./icons-BBhgUJaS.js";import{n as a,t as o}from"./SelectOption-YsPKWxMQ.js";import{n as s,t as c}from"./FilterChip-BaV4oSis.js";import{Hn as l,In as u,Ln as d,Rn as f,Tn as p,Un as m,c as h,dr as g,fr as _,l as v,mr as y,o as b,pr as x,s as S,wn as C,zn as w}from"./iframe-C7glEa0_.js";function T(e){return(0,E.jsxs)(b,{actions:(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(g,{variant:`secondary`,appearance:`solid`,size:`md`,icon:(0,E.jsx)(r,{}),"aria-label":`조건 초기화`}),(0,E.jsx)(x,{variant:`primary`,appearance:`solid`,size:`md`,children:`조회`})]}),...e,children:[(0,E.jsx)(S,{label:`조회 대상`,children:(0,E.jsxs)(l,{size:`sm`,"aria-label":`조회 대상`,defaultValue:`all`,style:{width:156},children:[(0,E.jsx)(o,{id:`all`,children:`전체 단지`}),(0,E.jsx)(o,{id:`a`,children:`A 단지`})]})}),(0,E.jsxs)(S,{label:`적용 조건`,children:[(0,E.jsx)(c,{size:`md`,expanded:!1,children:`입주 상태`}),(0,E.jsx)(c,{size:`md`,selected:!0,expanded:!1,children:`비교: 이전 7일`})]}),(0,E.jsxs)(S,{label:`조회 기간`,children:[(0,E.jsxs)(f,{size:`sm`,"aria-label":`조회 기간`,defaultValue:`7d`,style:{width:220},children:[(0,E.jsx)(u,{value:`today`,children:`오늘`}),(0,E.jsx)(u,{value:`7d`,children:`최근 7일`}),(0,E.jsx)(u,{value:`30d`,children:`최근 30일`})]}),(0,E.jsx)(h,{from:(0,E.jsx)(C,{size:`sm`,"aria-label":`시작일`,defaultValue:`2026-10-07`,style:{width:136}}),to:(0,E.jsx)(C,{size:`sm`,"aria-label":`종료일`,defaultValue:`2026-10-13`,style:{width:136}})})]}),(0,E.jsx)(S,{label:`집계`,children:(0,E.jsxs)(l,{size:`sm`,"aria-label":`집계`,defaultValue:`day`,style:{width:84},children:[(0,E.jsx)(o,{id:`day`,children:`일별`}),(0,E.jsx)(o,{id:`week`,children:`주별`})]})})]})}var E;function D(){return(D=e((()=>{t(),v(),y(),_(),s(),p(),w(),d(),m(),a(),i(),E=n();try{T.displayName=`FilterBarSample`,T.__docgenInfo={description:`Story-only: the Figma dashboard-filter-bar sample (not part of the package API).
The reset button is button_icon Secondary · Solid as in Figma (available since the F31 sync of 2026-10-19).`,displayName:`FilterBarSample`,filePath:`src/components/DashboardFilterBar/stories/FilterBarSample.tsx`,methods:[],props:{actions:{defaultValue:null,declarations:[{fileName:`src/components/DashboardFilterBar/DashboardFilterBar.tsx`,name:`TypeLiteral`}],description:`오른쪽 끝 버튼(예: 초기화 아이콘 버튼과 "조회").`,name:`actions`,required:!1,tags:{},type:{name:`ReactNode`}}},tags:{}}}catch{}})))()}var O,k,A,j,M,N;function P(){return(P=e((()=>{D(),O=n(),{expect:k}=__STORYBOOK_MODULE_TEST__,A={title:`Components/DashboardFilterBar/Gallery`,id:`components-dashboardfilterbar-showcase`,tags:[`!manifest`],parameters:{controls:{disable:!0}}},j={name:`Variants`,render:()=>(0,O.jsx)(T,{"data-figma":`dashboard-filter-bar`,style:{width:1616}})},M={name:`Accessibility`,render:()=>(0,O.jsx)(T,{style:{width:1616}}),play:async({canvas:e,canvasElement:t})=>{let n=e.getByRole(`search`,{name:`조회 조건`});await k(n).toBeInTheDocument();for(let t of[`조회 대상`,`적용 조건`,`조회 기간`,`집계`])await k(e.getByRole(`group`,{name:t})).toBeInTheDocument();await k(t.querySelectorAll(`.ds-filter-bar__divider[aria-hidden="true"]`)).toHaveLength(3),await k(e.getByRole(`button`,{name:`조회`})).toBeInTheDocument()}},N=[`Figma`,`Accessibility`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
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