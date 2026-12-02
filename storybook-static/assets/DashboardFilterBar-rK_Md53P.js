import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-Cq_5q5OW.js";import{i as n,r}from"./react-DITjJg24.js";import{c as i,l as a,n as o,r as s,u as c}from"./blocks-BEAjVHaw.js";import{r as l,t as u}from"./UsageGuidelines-Dc9Ru1EW.js";import{i as d,n as f,r as p,t as m}from"./DashboardFilterBar-DdpDj3c1.js";import{i as h,n as g,r as _}from"./DashboardFilterBar.stories-B2-Q5XvA.js";function v(e){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...n(),...e.components};return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(i,{title:`Components/DashboardFilterBar/Usage`,id:`components-dashboardfilterbar-usage`,name:`Docs`}),`
`,(0,b.jsx)(t.h1,{id:`dashboardfilterbar`,children:`DashboardFilterBar`}),`
`,(0,b.jsx)(t.p,{children:`대시보드의 조회 조건과 실행 버튼을 한곳에 배치합니다. 조건을 그룹으로 구성할 수 있습니다.`}),`
`,(0,b.jsx)(s,{of:_}),`
`,(0,b.jsx)(u,{names:[`dashboard-filter-bar`]}),`
`,(0,b.jsx)(t.h2,{id:`사용-시점`,children:`사용 시점`}),`
`,(0,b.jsxs)(t.ul,{children:[`
`,(0,b.jsx)(t.li,{children:`대시보드에서 조회 대상 · 조회 기간 같은 조건을 고른 뒤 조회할 때 씁니다.`}),`
`,(0,b.jsxs)(t.li,{children:[`조건 컨트롤은 높이 36px로 맞춥니다. Select · SegmentedControl · DatePicker는 `,(0,b.jsx)(t.code,{children:`size="sm"`}),`, FilterChip은 Figma 예시처럼 `,(0,b.jsx)(t.code,{children:`size="md"`}),`입니다.`]}),`
`]}),`
`,(0,b.jsx)(t.h2,{id:`구성`,children:`구성`}),`
`,(0,b.jsxs)(t.table,{children:[(0,b.jsx)(t.thead,{children:(0,b.jsxs)(t.tr,{children:[(0,b.jsx)(t.th,{children:`컴포넌트`}),(0,b.jsx)(t.th,{children:`쓰임`})]})}),(0,b.jsxs)(t.tbody,{children:[(0,b.jsxs)(t.tr,{children:[(0,b.jsx)(t.td,{children:(0,b.jsx)(t.code,{children:`DashboardFilterBar`})}),(0,b.jsxs)(t.td,{children:[`조회 조건 막대. 오른쪽 버튼은 `,(0,b.jsx)(t.code,{children:`actions`}),`에 넣습니다.`]})]}),(0,b.jsxs)(t.tr,{children:[(0,b.jsx)(t.td,{children:(0,b.jsx)(t.code,{children:`DashboardFilterGroup`})}),(0,b.jsx)(t.td,{children:`라벨이 붙은 조건 묶음. 묶음 사이에는 구분선이 자동으로 들어갑니다.`})]}),(0,b.jsxs)(t.tr,{children:[(0,b.jsx)(t.td,{children:(0,b.jsx)(t.code,{children:`DashboardFilterRange`})}),(0,b.jsx)(t.td,{children:`두 컨트롤을 "~"로 잇습니다(예: 시작일 ~ 종료일).`})]})]})]}),`
`,(0,b.jsxs)(t.ul,{children:[`
`,(0,b.jsxs)(t.li,{children:[`디자인 예시의 초기화 버튼은 `,(0,b.jsx)(t.code,{children:`IconButton variant="secondary" appearance="solid"`}),`입니다.`]}),`
`,(0,b.jsx)(t.li,{children:`화면이 좁으면 묶음 단위로 다음 줄로 넘어갑니다.`}),`
`]}),`
`,(0,b.jsx)(s,{of:g}),`
`,(0,b.jsx)(t.h2,{id:`사용-예시`,children:`사용 예시`}),`
`,(0,b.jsx)(a,{language:`tsx`,code:`import { Button, DashboardFilterBar, DashboardFilterGroup, DatePicker, Select, SelectOption } from '@jhsolution0408/platform-design-system';

<DashboardFilterBar actions={<Button size="md">조회</Button>}>
<DashboardFilterGroup label="조회 대상">
  <Select size="sm" aria-label="조회 대상" defaultValue="all"><SelectOption id="all">전체 단지</SelectOption></Select>
</DashboardFilterGroup>
<DashboardFilterGroup label="조회 기간">
  <DatePicker selectionMode="range" aria-label="조회 기간" />
</DashboardFilterGroup>
</DashboardFilterBar>`}),`
`,(0,b.jsx)(t.h2,{id:`접근성`,children:`접근성`}),`
`,(0,b.jsxs)(t.ul,{children:[`
`,(0,b.jsxs)(t.li,{children:[`막대는 검색 영역으로 읽히고, 이름은 기본 "조회 조건"입니다. `,(0,b.jsx)(t.code,{children:`aria-label`}),`로 바꿀 수 있습니다.`]}),`
`,(0,b.jsxs)(t.li,{children:[`각 묶음은 `,(0,b.jsx)(t.code,{children:`label`}),`을 이름으로 읽힙니다.`]}),`
`,(0,b.jsxs)(t.li,{children:[`컨트롤에는 보이는 라벨이 없으므로 컨트롤마다 `,(0,b.jsx)(t.code,{children:`aria-label`}),`을 꼭 붙입니다.`]}),`
`,(0,b.jsx)(t.li,{children:`구분선과 "~"는 꾸밈으로 처리되어 화면 낭독기가 읽지 않습니다.`}),`
`]}),`
`,(0,b.jsx)(t.h2,{id:`props`,children:`Props`}),`
`,(0,b.jsx)(t.h3,{id:`dashboardfilterbar-1`,children:`DashboardFilterBar`}),`
`,(0,b.jsx)(o,{of:m}),`
`,(0,b.jsx)(t.h3,{id:`dashboardfiltergroup`,children:`DashboardFilterGroup`}),`
`,(0,b.jsx)(o,{of:f}),`
`,(0,b.jsx)(t.h3,{id:`dashboardfilterrange`,children:`DashboardFilterRange`}),`
`,(0,b.jsx)(o,{of:p})]})}function y(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,b.jsx)(t,{...e,children:(0,b.jsx)(v,{...e})}):v(e)}var b;function x(){return(x=e((()=>{b=t(),r(),c(),h(),d(),l()})))()}x();export{y as default};