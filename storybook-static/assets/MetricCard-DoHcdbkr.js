import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-Cz1xIMnm.js";import{i as n,r}from"./react-DITjJg24.js";import{c as i,l as a,n as o,r as s,s as c}from"./blocks-CwCsYssH.js";import{n as l,t as u}from"./MetricCard--K6EFqDj.js";import{r as d,t as f}from"./MetricCard.showcase.stories-Di5m-YyA.js";import{n as p,r as m}from"./MetricCard.stories-BhXGqS4P.js";function h(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...n(),...e.components};return(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(c,{title:`Components/MetricCard/Usage`,id:`components-metriccard-usage`,name:`Docs`}),`
`,(0,_.jsx)(t.h1,{id:`metriccard`,children:`MetricCard`}),`
`,(0,_.jsx)(t.p,{children:`핵심 지표의 값과 단위, 이전 기간 대비 변화를 요약합니다.`}),`
`,(0,_.jsx)(s,{of:f}),`
`,(0,_.jsx)(t.h2,{id:`사용-시점`,children:`사용 시점`}),`
`,(0,_.jsxs)(t.ul,{children:[`
`,(0,_.jsx)(t.li,{children:`대시보드에서 핵심 지표 하나를 크게 보여 줄 때 씁니다.`}),`
`,(0,_.jsx)(t.li,{children:`지표가 여러 개면 카드를 가로로 나란히 둡니다.`}),`
`]}),`
`,(0,_.jsx)(s,{of:p}),`
`,(0,_.jsx)(t.h2,{id:`구성`,children:`구성`}),`
`,(0,_.jsxs)(t.table,{children:[(0,_.jsx)(t.thead,{children:(0,_.jsxs)(t.tr,{children:[(0,_.jsx)(t.th,{children:`Prop`}),(0,_.jsx)(t.th,{children:`내용`})]})}),(0,_.jsxs)(t.tbody,{children:[(0,_.jsxs)(t.tr,{children:[(0,_.jsx)(t.td,{children:(0,_.jsx)(t.code,{children:`title`})}),(0,_.jsx)(t.td,{children:`지표 이름. 카드 제목으로 표시됩니다.`})]}),(0,_.jsxs)(t.tr,{children:[(0,_.jsx)(t.td,{children:(0,_.jsx)(t.code,{children:`icon`})}),(0,_.jsx)(t.td,{children:`제목 앞 아이콘`})]}),(0,_.jsxs)(t.tr,{children:[(0,_.jsxs)(t.td,{children:[(0,_.jsx)(t.code,{children:`value`}),` · `,(0,_.jsx)(t.code,{children:`unit`})]}),(0,_.jsx)(t.td,{children:`값과 단위`})]}),(0,_.jsxs)(t.tr,{children:[(0,_.jsx)(t.td,{children:(0,_.jsx)(t.code,{children:`trend`})}),(0,_.jsxs)(t.td,{children:[`증감. 보통 `,(0,_.jsx)(t.code,{children:`MetricTrend`}),`를 넣습니다.`]})]}),(0,_.jsxs)(t.tr,{children:[(0,_.jsx)(t.td,{children:(0,_.jsx)(t.code,{children:`comparison`})}),(0,_.jsx)(t.td,{children:`비교 기준 문구(예: "이전 7일 대비")`})]})]})]}),`
`,(0,_.jsxs)(t.ul,{children:[`
`,(0,_.jsxs)(t.li,{children:[(0,_.jsx)(t.code,{children:`title`}),`과 `,(0,_.jsx)(t.code,{children:`value`}),`만 꼭 넣고, 나머지는 필요할 때만 넣습니다.`]}),`
`]}),`
`,(0,_.jsx)(t.h2,{id:`사용-예시`,children:`사용 예시`}),`
`,(0,_.jsx)(i,{language:`tsx`,code:`import { LightningIcon, MetricCard, MetricTrend } from '@jhsolution0408/platform-design-system';

<MetricCard
title="누적 전력 사용량"
icon={<LightningIcon />}
value="1,248"
unit="kWh"
trend={<MetricTrend direction="down" tone="positive">4.8%p</MetricTrend>}
comparison="이전 7일 대비"
/>`}),`
`,(0,_.jsx)(t.h2,{id:`접근성`,children:`접근성`}),`
`,(0,_.jsxs)(t.ul,{children:[`
`,(0,_.jsx)(t.li,{children:`카드 전체가 제목을 이름으로 하는 하나의 묶음으로 읽힙니다.`}),`
`,(0,_.jsxs)(t.li,{children:[`제목은 제목 요소(기본 `,(0,_.jsx)(t.code,{children:`<h3>`}),`)입니다. 페이지 구조에 맞게 `,(0,_.jsx)(t.code,{children:`headingLevel`}),`로 바꿉니다.`]}),`
`,(0,_.jsx)(t.li,{children:`아이콘은 꾸밈으로 처리되어 화면 낭독기가 읽지 않습니다.`}),`
`]}),`
`,(0,_.jsx)(t.h2,{id:`사용-규칙`,children:`사용 규칙`}),`
`,(0,_.jsxs)(t.ul,{children:[`
`,(0,_.jsx)(t.li,{children:`카드는 부모 너비를 채웁니다. 너비는 카드를 감싼 영역에서 정합니다.`}),`
`]}),`
`,(0,_.jsx)(t.h2,{id:`props`,children:`Props`}),`
`,(0,_.jsx)(o,{of:u})]})}function g(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,_.jsx)(t,{...e,children:(0,_.jsx)(h,{...e})}):h(e)}var _;function v(){return(v=e((()=>{_=t(),r(),a(),d(),m(),l()})))()}v();export{g as default};