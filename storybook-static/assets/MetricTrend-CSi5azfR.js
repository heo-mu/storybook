import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-CkfmTWDH.js";import{i as n,r}from"./react-DITjJg24.js";import{c as i,l as a,n as o,r as s,u as c}from"./blocks-3vmpHj2W.js";import{r as l,t as u}from"./UsageGuidelines-RTp2rEGA.js";import{n as d,t as f}from"./MetricTrend-DTl5BhO8.js";import{r as p,t as m}from"./MetricTrend.showcase.stories-BwCX2PMr.js";function h(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...n(),...e.components};return(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(i,{title:`Components/MetricTrend/Usage`,id:`components-metrictrend-usage`,name:`Docs`}),`
`,(0,_.jsx)(t.h1,{id:`metrictrend`,children:`MetricTrend`}),`
`,(0,_.jsx)(t.p,{children:`지표의 증감과 그 의미를 함께 표시합니다. 증가·감소 방향과 긍정·부정 평가는 별도로 지정합니다.`}),`
`,(0,_.jsx)(s,{of:m}),`
`,(0,_.jsx)(u,{names:[`metric-trend`]}),`
`,(0,_.jsx)(t.h2,{id:`사용-시점`,children:`사용 시점`}),`
`,(0,_.jsxs)(t.ul,{children:[`
`,(0,_.jsxs)(t.li,{children:[`지표 값 옆에 이전 기간과 비교한 증감을 보여 줄 때 씁니다. 보통 `,(0,_.jsx)(t.code,{children:`MetricCard`}),`의 `,(0,_.jsx)(t.code,{children:`trend`}),`에 넣습니다.`]}),`
`]}),`
`,(0,_.jsx)(t.h2,{id:`종류`,children:`종류`}),`
`,(0,_.jsxs)(t.table,{children:[(0,_.jsx)(t.thead,{children:(0,_.jsxs)(t.tr,{children:[(0,_.jsx)(t.th,{children:(0,_.jsx)(t.code,{children:`direction`})}),(0,_.jsx)(t.th,{children:`뜻`})]})}),(0,_.jsxs)(t.tbody,{children:[(0,_.jsxs)(t.tr,{children:[(0,_.jsx)(t.td,{children:(0,_.jsx)(t.code,{children:`up`})}),(0,_.jsx)(t.td,{children:`증가`})]}),(0,_.jsxs)(t.tr,{children:[(0,_.jsx)(t.td,{children:(0,_.jsx)(t.code,{children:`down`})}),(0,_.jsx)(t.td,{children:`감소`})]}),(0,_.jsxs)(t.tr,{children:[(0,_.jsx)(t.td,{children:(0,_.jsx)(t.code,{children:`flat`})}),(0,_.jsx)(t.td,{children:`변동 없음`})]}),(0,_.jsxs)(t.tr,{children:[(0,_.jsx)(t.td,{children:(0,_.jsx)(t.code,{children:`disabled`})}),(0,_.jsxs)(t.td,{children:[`비교할 값이 없음. `,(0,_.jsx)(t.code,{children:`tone`}),`과 관계없이 회색으로 표시합니다.`]})]})]})]}),`
`,(0,_.jsxs)(t.table,{children:[(0,_.jsx)(t.thead,{children:(0,_.jsxs)(t.tr,{children:[(0,_.jsx)(t.th,{children:(0,_.jsx)(t.code,{children:`tone`})}),(0,_.jsx)(t.th,{children:`뜻`}),(0,_.jsx)(t.th,{children:`색`})]})}),(0,_.jsxs)(t.tbody,{children:[(0,_.jsxs)(t.tr,{children:[(0,_.jsx)(t.td,{children:(0,_.jsx)(t.code,{children:`positive`})}),(0,_.jsx)(t.td,{children:`긍정적 변화`}),(0,_.jsx)(t.td,{children:`브랜드 색`})]}),(0,_.jsxs)(t.tr,{children:[(0,_.jsx)(t.td,{children:(0,_.jsx)(t.code,{children:`negative`})}),(0,_.jsx)(t.td,{children:`부정적 변화`}),(0,_.jsx)(t.td,{children:`빨간색`})]}),(0,_.jsxs)(t.tr,{children:[(0,_.jsx)(t.td,{children:(0,_.jsx)(t.code,{children:`neutral`})}),(0,_.jsx)(t.td,{children:`중립`}),(0,_.jsx)(t.td,{children:`회색`})]})]})]}),`
`,(0,_.jsxs)(t.ul,{children:[`
`,(0,_.jsxs)(t.li,{children:[`증감 방향과 긍정·부정 의미는 별도로 정합니다. 에너지 사용량처럼 감소가 목표인 지표는 `,(0,_.jsx)(t.code,{children:`direction="down"`}),`과 `,(0,_.jsx)(t.code,{children:`tone="positive"`}),`를 함께 사용합니다.`]}),`
`]}),`
`,(0,_.jsx)(t.h2,{id:`사용-예시`,children:`사용 예시`}),`
`,(0,_.jsx)(a,{language:`tsx`,code:`import { MetricTrend } from '@jhsolution0408/platform-design-system';

// 사용량이 줄어든 것이 좋은 지표
<MetricTrend direction="down" tone="positive">4.8%p</MetricTrend>`}),`
`,(0,_.jsx)(t.h2,{id:`접근성`,children:`접근성`}),`
`,(0,_.jsxs)(t.ul,{children:[`
`,(0,_.jsxs)(t.li,{children:[`방향은 아이콘으로만 보이므로, 화면 낭독기는 값 앞에 "증가" · "감소" · "변동 없음"을 읽습니다. `,(0,_.jsx)(t.code,{children:`directionLabel`}),`로 바꿀 수 있고, `,(0,_.jsx)(t.code,{children:`disabled`}),`는 읽지 않습니다.`]}),`
`,(0,_.jsxs)(t.li,{children:[`긍정·부정 의미(`,(0,_.jsx)(t.code,{children:`tone`}),`)는 색으로만 구분됩니다. 의미가 중요하면 주변 문장(예: `,(0,_.jsx)(t.code,{children:`MetricCard`}),`의 비교 문구)에서 설명합니다.`]}),`
`]}),`
`,(0,_.jsx)(t.h2,{id:`props`,children:`Props`}),`
`,(0,_.jsx)(o,{of:f})]})}function g(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,_.jsx)(t,{...e,children:(0,_.jsx)(h,{...e})}):h(e)}var _;function v(){return(v=e((()=>{_=t(),r(),c(),p(),d(),l()})))()}v();export{g as default};