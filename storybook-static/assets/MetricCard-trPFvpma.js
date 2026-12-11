import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{p as t,r as n,w as r,y as i}from"./blocks-XJwmpuIs.js";import{t as a}from"./jsx-runtime-MKhVqBIO.js";import{i as o,r as s}from"./react-DITjJg24.js";import{h as c,m as l,n as u,r as d}from"./iframe-C7glEa0_.js";import{r as f,t as p}from"./UsageGuidelines-xA3YIKGk.js";import{r as m,t as h}from"./MetricCard.showcase.stories-xgYaNGeH.js";import{n as g,r as _}from"./MetricCard.stories-BiSMjTRH.js";function v(e){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...o(),...e.components};return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(t,{title:`Components/MetricCard/Usage`,id:`components-metriccard-usage`,name:`Docs`}),`
`,(0,b.jsx)(r.h1,{id:`metriccard`,children:`MetricCard`}),`
`,(0,b.jsx)(r.p,{children:`핵심 지표의 값과 단위, 이전 기간 대비 변화를 요약합니다.`}),`
`,(0,b.jsx)(n,{of:h}),`
`,(0,b.jsx)(p,{names:[`metric-card`]}),`
`,(0,b.jsx)(r.h2,{id:`사용-시점`,children:`사용 시점`}),`
`,(0,b.jsxs)(r.ul,{children:[`
`,(0,b.jsx)(r.li,{children:`대시보드에서 핵심 지표 하나를 크게 보여 줄 때 씁니다.`}),`
`,(0,b.jsx)(r.li,{children:`지표가 여러 개면 카드를 가로로 나란히 둡니다.`}),`
`]}),`
`,(0,b.jsx)(n,{of:g}),`
`,(0,b.jsx)(r.h2,{id:`구성`,children:`구성`}),`
`,(0,b.jsxs)(r.table,{children:[(0,b.jsx)(r.thead,{children:(0,b.jsxs)(r.tr,{children:[(0,b.jsx)(r.th,{children:`Prop`}),(0,b.jsx)(r.th,{children:`내용`})]})}),(0,b.jsxs)(r.tbody,{children:[(0,b.jsxs)(r.tr,{children:[(0,b.jsx)(r.td,{children:(0,b.jsx)(r.code,{children:`title`})}),(0,b.jsx)(r.td,{children:`지표 이름. 카드 제목으로 표시됩니다.`})]}),(0,b.jsxs)(r.tr,{children:[(0,b.jsx)(r.td,{children:(0,b.jsx)(r.code,{children:`icon`})}),(0,b.jsx)(r.td,{children:`제목 앞 아이콘`})]}),(0,b.jsxs)(r.tr,{children:[(0,b.jsxs)(r.td,{children:[(0,b.jsx)(r.code,{children:`value`}),` · `,(0,b.jsx)(r.code,{children:`unit`})]}),(0,b.jsx)(r.td,{children:`값과 단위`})]}),(0,b.jsxs)(r.tr,{children:[(0,b.jsx)(r.td,{children:(0,b.jsx)(r.code,{children:`trend`})}),(0,b.jsxs)(r.td,{children:[`증감. 보통 `,(0,b.jsx)(r.code,{children:`MetricTrend`}),`를 넣습니다.`]})]}),(0,b.jsxs)(r.tr,{children:[(0,b.jsx)(r.td,{children:(0,b.jsx)(r.code,{children:`comparison`})}),(0,b.jsx)(r.td,{children:`비교 기준 문구(예: "이전 7일 대비")`})]})]})]}),`
`,(0,b.jsxs)(r.ul,{children:[`
`,(0,b.jsxs)(r.li,{children:[(0,b.jsx)(r.code,{children:`title`}),`과 `,(0,b.jsx)(r.code,{children:`value`}),`만 꼭 넣고, 나머지는 필요할 때만 넣습니다.`]}),`
`]}),`
`,(0,b.jsx)(r.h2,{id:`사용-예시`,children:`사용 예시`}),`
`,(0,b.jsx)(i,{language:`tsx`,code:`import { LightningIcon, MetricCard, MetricTrend } from '@jhsolution0408/platform-design-system';

<MetricCard
title="누적 전력 사용량"
icon={<LightningIcon />}
value="1,248"
unit="kWh"
trend={<MetricTrend direction="down" tone="positive">4.8%p</MetricTrend>}
comparison="이전 7일 대비"
/>`}),`
`,(0,b.jsx)(r.h2,{id:`접근성`,children:`접근성`}),`
`,(0,b.jsxs)(r.ul,{children:[`
`,(0,b.jsx)(r.li,{children:`카드 전체가 제목을 이름으로 하는 하나의 묶음으로 읽힙니다.`}),`
`,(0,b.jsxs)(r.li,{children:[`제목은 제목 요소(기본 `,(0,b.jsx)(r.code,{children:`<h3>`}),`)입니다. 페이지 구조에 맞게 `,(0,b.jsx)(r.code,{children:`headingLevel`}),`로 바꿉니다.`]}),`
`,(0,b.jsx)(r.li,{children:`아이콘은 꾸밈으로 처리되어 화면 낭독기가 읽지 않습니다.`}),`
`]}),`
`,(0,b.jsx)(r.h2,{id:`사용-규칙`,children:`사용 규칙`}),`
`,(0,b.jsxs)(r.ul,{children:[`
`,(0,b.jsx)(r.li,{children:`카드는 부모 너비를 채웁니다. 너비는 카드를 감싼 영역에서 정합니다.`}),`
`]}),`
`,(0,b.jsx)(r.h2,{id:`props`,children:`Props`}),`
`,(0,b.jsx)(u,{of:l})]})}function y(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,b.jsx)(t,{...e,children:(0,b.jsx)(v,{...e})}):v(e)}var b;function x(){return(x=e((()=>{b=a(),s(),r(),d(),m(),_(),c(),f()})))()}x();export{y as default};