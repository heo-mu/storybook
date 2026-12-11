import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{p as t,r as n,w as r,y as i}from"./blocks-XJwmpuIs.js";import{t as a}from"./jsx-runtime-MKhVqBIO.js";import{i as o,r as s}from"./react-DITjJg24.js";import{C as c,n as l,r as u,w as d}from"./iframe-C7glEa0_.js";import{r as f,t as p}from"./UsageGuidelines-xA3YIKGk.js";import{r as m,t as h}from"./MetricTrend.showcase.stories-28LfeLGJ.js";function g(e){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...o(),...e.components};return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(t,{title:`Components/MetricTrend/Usage`,id:`components-metrictrend-usage`,name:`Docs`}),`
`,(0,v.jsx)(r.h1,{id:`metrictrend`,children:`MetricTrend`}),`
`,(0,v.jsx)(r.p,{children:`지표의 증감과 그 의미를 함께 표시합니다. 증가·감소 방향과 긍정·부정 평가는 별도로 지정합니다.`}),`
`,(0,v.jsx)(n,{of:h}),`
`,(0,v.jsx)(p,{names:[`metric-trend`]}),`
`,(0,v.jsx)(r.h2,{id:`사용-시점`,children:`사용 시점`}),`
`,(0,v.jsxs)(r.ul,{children:[`
`,(0,v.jsxs)(r.li,{children:[`지표 값 옆에 이전 기간과 비교한 증감을 보여 줄 때 씁니다. 보통 `,(0,v.jsx)(r.code,{children:`MetricCard`}),`의 `,(0,v.jsx)(r.code,{children:`trend`}),`에 넣습니다.`]}),`
`]}),`
`,(0,v.jsx)(r.h2,{id:`종류`,children:`종류`}),`
`,(0,v.jsxs)(r.table,{children:[(0,v.jsx)(r.thead,{children:(0,v.jsxs)(r.tr,{children:[(0,v.jsx)(r.th,{children:(0,v.jsx)(r.code,{children:`direction`})}),(0,v.jsx)(r.th,{children:`뜻`})]})}),(0,v.jsxs)(r.tbody,{children:[(0,v.jsxs)(r.tr,{children:[(0,v.jsx)(r.td,{children:(0,v.jsx)(r.code,{children:`up`})}),(0,v.jsx)(r.td,{children:`증가`})]}),(0,v.jsxs)(r.tr,{children:[(0,v.jsx)(r.td,{children:(0,v.jsx)(r.code,{children:`down`})}),(0,v.jsx)(r.td,{children:`감소`})]}),(0,v.jsxs)(r.tr,{children:[(0,v.jsx)(r.td,{children:(0,v.jsx)(r.code,{children:`flat`})}),(0,v.jsx)(r.td,{children:`변동 없음`})]}),(0,v.jsxs)(r.tr,{children:[(0,v.jsx)(r.td,{children:(0,v.jsx)(r.code,{children:`disabled`})}),(0,v.jsxs)(r.td,{children:[`비교할 값이 없음. `,(0,v.jsx)(r.code,{children:`tone`}),`과 관계없이 회색으로 표시합니다.`]})]})]})]}),`
`,(0,v.jsxs)(r.table,{children:[(0,v.jsx)(r.thead,{children:(0,v.jsxs)(r.tr,{children:[(0,v.jsx)(r.th,{children:(0,v.jsx)(r.code,{children:`tone`})}),(0,v.jsx)(r.th,{children:`뜻`}),(0,v.jsx)(r.th,{children:`색`})]})}),(0,v.jsxs)(r.tbody,{children:[(0,v.jsxs)(r.tr,{children:[(0,v.jsx)(r.td,{children:(0,v.jsx)(r.code,{children:`positive`})}),(0,v.jsx)(r.td,{children:`긍정적 변화`}),(0,v.jsx)(r.td,{children:`브랜드 색`})]}),(0,v.jsxs)(r.tr,{children:[(0,v.jsx)(r.td,{children:(0,v.jsx)(r.code,{children:`negative`})}),(0,v.jsx)(r.td,{children:`부정적 변화`}),(0,v.jsx)(r.td,{children:`빨간색`})]}),(0,v.jsxs)(r.tr,{children:[(0,v.jsx)(r.td,{children:(0,v.jsx)(r.code,{children:`neutral`})}),(0,v.jsx)(r.td,{children:`중립`}),(0,v.jsx)(r.td,{children:`회색`})]})]})]}),`
`,(0,v.jsxs)(r.ul,{children:[`
`,(0,v.jsxs)(r.li,{children:[`증감 방향과 긍정·부정 의미는 별도로 정합니다. 에너지 사용량처럼 감소가 목표인 지표는 `,(0,v.jsx)(r.code,{children:`direction="down"`}),`과 `,(0,v.jsx)(r.code,{children:`tone="positive"`}),`를 함께 사용합니다.`]}),`
`]}),`
`,(0,v.jsx)(r.h2,{id:`사용-예시`,children:`사용 예시`}),`
`,(0,v.jsx)(i,{language:`tsx`,code:`import { MetricTrend } from '@jhsolution0408/platform-design-system';

// 사용량이 줄어든 것이 좋은 지표
<MetricTrend direction="down" tone="positive">4.8%p</MetricTrend>`}),`
`,(0,v.jsx)(r.h2,{id:`접근성`,children:`접근성`}),`
`,(0,v.jsxs)(r.ul,{children:[`
`,(0,v.jsxs)(r.li,{children:[`방향은 아이콘으로만 보이므로, 화면 낭독기는 값 앞에 "증가" · "감소" · "변동 없음"을 읽습니다. `,(0,v.jsx)(r.code,{children:`directionLabel`}),`로 바꿀 수 있고, `,(0,v.jsx)(r.code,{children:`disabled`}),`는 읽지 않습니다.`]}),`
`,(0,v.jsxs)(r.li,{children:[`긍정·부정 의미(`,(0,v.jsx)(r.code,{children:`tone`}),`)는 색으로만 구분됩니다. 의미가 중요하면 주변 문장(예: `,(0,v.jsx)(r.code,{children:`MetricCard`}),`의 비교 문구)에서 설명합니다.`]}),`
`]}),`
`,(0,v.jsx)(r.h2,{id:`props`,children:`Props`}),`
`,(0,v.jsx)(l,{of:c})]})}function _(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,v.jsx)(t,{...e,children:(0,v.jsx)(g,{...e})}):g(e)}var v;function y(){return(y=e((()=>{v=a(),s(),r(),u(),m(),d(),f()})))()}y();export{_ as default};