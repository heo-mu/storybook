import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-CkfmTWDH.js";import{i as n,r}from"./react-DITjJg24.js";import{c as i,l as a,n as o,r as s,u as c}from"./blocks-3vmpHj2W.js";import{r as l,t as u}from"./UsageGuidelines-RTp2rEGA.js";import{i as d,n as f,r as p,t as m}from"./SegmentedControlItem-B4pqPaUA.js";import{i as h,r as g,t as _}from"./SegmentedControl.showcase.stories-7ORCI1wL.js";function v(e){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...n(),...e.components};return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(i,{title:`Components/SegmentedControl/Usage`,id:`components-segmentedcontrol-usage`,name:`Docs`}),`
`,(0,b.jsx)(t.h1,{id:`segmentedcontrol`,children:`SegmentedControl`}),`
`,(0,b.jsx)(t.p,{children:`관련 옵션을 나란히 표시하고 하나를 선택합니다. 일간·주간·월간처럼 소수의 옵션을 전환할 때 사용합니다.`}),`
`,(0,b.jsx)(s,{of:_}),`
`,(0,b.jsx)(u,{names:[`segmented-control`]}),`
`,(0,b.jsx)(t.h2,{id:`사용-시점`,children:`사용 시점`}),`
`,(0,b.jsxs)(t.table,{children:[(0,b.jsx)(t.thead,{children:(0,b.jsxs)(t.tr,{children:[(0,b.jsx)(t.th,{children:`컴포넌트`}),(0,b.jsx)(t.th,{children:`쓰임`})]})}),(0,b.jsxs)(t.tbody,{children:[(0,b.jsxs)(t.tr,{children:[(0,b.jsx)(t.td,{children:(0,b.jsx)(t.code,{children:`SegmentedControl`})}),(0,b.jsx)(t.td,{children:`일간 · 주간 · 월간처럼 몇 개 안 되는 옵션 중 하나를 고를 때`})]}),(0,b.jsxs)(t.tr,{children:[(0,b.jsx)(t.td,{children:(0,b.jsx)(t.code,{children:`SegmentedControlItem`})}),(0,b.jsxs)(t.td,{children:[(0,b.jsx)(t.code,{children:`SegmentedControl`}),` 안의 옵션 하나`]})]})]})]}),`
`,(0,b.jsx)(t.h2,{id:`종류`,children:`종류`}),`
`,(0,b.jsxs)(t.ul,{children:[`
`,(0,b.jsxs)(t.li,{children:[`크기는 `,(0,b.jsx)(t.code,{children:`size`}),`(`,(0,b.jsx)(t.code,{children:`md`}),` · `,(0,b.jsx)(t.code,{children:`sm`}),` · `,(0,b.jsx)(t.code,{children:`xs`}),`)로 고릅니다. 기본은 `,(0,b.jsx)(t.code,{children:`md`}),`입니다.`]}),`
`,(0,b.jsx)(t.li,{children:`너비를 정하지 않으면 가장 긴 옵션에 맞춰 모든 옵션이 같은 너비가 됩니다.`}),`
`,(0,b.jsxs)(t.li,{children:[(0,b.jsx)(t.code,{children:`style`}),` · `,(0,b.jsx)(t.code,{children:`className`}),`으로 너비를 정하면 옵션들이 그 너비를 똑같이 나눠 씁니다.`]}),`
`,(0,b.jsx)(t.li,{children:`옵션 글자는 한 줄로 보입니다. 옵션 너비보다 길면 말줄임표로 줄입니다.`}),`
`]}),`
`,(0,b.jsx)(t.h2,{id:`상태`,children:`상태`}),`
`,(0,b.jsx)(s,{of:g}),`
`,(0,b.jsxs)(t.ul,{children:[`
`,(0,b.jsx)(t.li,{children:`마우스를 올리거나 누르면 모양이 바뀝니다. 선택된 옵션은 모양이 그대로 유지됩니다.`}),`
`,(0,b.jsxs)(t.li,{children:[`옵션 하나만 막으려면 `,(0,b.jsx)(t.code,{children:`SegmentedControlItem`}),`에, 전체를 막으려면 `,(0,b.jsx)(t.code,{children:`SegmentedControl`}),`에 `,(0,b.jsx)(t.code,{children:`disabled`}),`를 줍니다.`]}),`
`,(0,b.jsx)(t.li,{children:`키보드 포커스를 받으면 선택된 옵션 둘레에 포커스 테두리가 보입니다.`}),`
`,(0,b.jsx)(t.li,{children:`다른 옵션을 고르면 선택 배경이 그 옵션으로 미끄러지듯 옮겨 갑니다. 기기에서 동작 줄이기를 켜면 바로 바뀝니다.`}),`
`]}),`
`,(0,b.jsx)(t.h2,{id:`사용-예시`,children:`사용 예시`}),`
`,(0,b.jsx)(a,{language:`tsx`,code:`import { SegmentedControl, SegmentedControlItem } from '@jhsolution0408/platform-design-system';

<SegmentedControl aria-label="기간" value={period} onChange={setPeriod} size="sm">
<SegmentedControlItem value="day">일간</SegmentedControlItem>
<SegmentedControlItem value="week">주간</SegmentedControlItem>
<SegmentedControlItem value="month" disabled>월간</SegmentedControlItem>
</SegmentedControl>

// 너비 지정 — 옵션이 너비를 똑같이 나눔
<SegmentedControl aria-label="보기" defaultValue="list" style={{ width: 316 }}>…</SegmentedControl>`}),`
`,(0,b.jsx)(t.h2,{id:`접근성`,children:`접근성`}),`
`,(0,b.jsxs)(t.ul,{children:[`
`,(0,b.jsxs)(t.li,{children:[(0,b.jsx)(t.code,{children:`aria-label`}),` 또는 `,(0,b.jsx)(t.code,{children:`aria-labelledby`}),`로 이름을 꼭 붙입니다.`]}),`
`,(0,b.jsx)(t.li,{children:`방향키로 선택이 이동하고, 비활성 옵션은 건너뜁니다.`}),`
`,(0,b.jsx)(t.li,{children:`화면 낭독기는 각 옵션을 "전체 n개 중 n번째"로 읽습니다.`}),`
`]}),`
`,(0,b.jsx)(t.h2,{id:`사용-규칙`,children:`사용 규칙`}),`
`,(0,b.jsxs)(t.ul,{children:[`
`,(0,b.jsxs)(t.li,{children:[`값은 선택된 옵션의 `,(0,b.jsx)(t.code,{children:`value`}),`입니다. `,(0,b.jsx)(t.code,{children:`value`}),` · `,(0,b.jsx)(t.code,{children:`onChange`}),`로 직접 관리하거나, `,(0,b.jsx)(t.code,{children:`defaultValue`}),`로 초깃값만 정합니다.`]}),`
`,(0,b.jsxs)(t.li,{children:[`폼을 보낼 때 선택값이 함께 전송됩니다. 이름은 `,(0,b.jsx)(t.code,{children:`name`}),`으로 정하고, 생략하면 자동으로 만들어집니다.`]}),`
`]}),`
`,(0,b.jsx)(t.h2,{id:`props`,children:`Props`}),`
`,(0,b.jsx)(o,{of:p}),`
`,(0,b.jsx)(t.h3,{id:`segmentedcontrolitem`,children:`SegmentedControlItem`}),`
`,(0,b.jsx)(o,{of:m})]})}function y(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,b.jsx)(t,{...e,children:(0,b.jsx)(v,{...e})}):v(e)}var b;function x(){return(x=e((()=>{b=t(),r(),c(),h(),d(),f(),l()})))()}x();export{y as default};