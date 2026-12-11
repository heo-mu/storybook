import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{p as t,r as n,w as r,y as i}from"./blocks-XJwmpuIs.js";import{t as a}from"./jsx-runtime-MKhVqBIO.js";import{i as o,r as s}from"./react-DITjJg24.js";import{In as c,Ln as l,Rn as u,n as d,r as f,zn as p}from"./iframe-C7glEa0_.js";import{r as m,t as h}from"./UsageGuidelines-xA3YIKGk.js";import{i as g,r as _,t as v}from"./SegmentedControl.showcase.stories-RHmzAEQd.js";function y(e){let r={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...o(),...e.components};return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(t,{title:`Components/SegmentedControl/Usage`,id:`components-segmentedcontrol-usage`,name:`Docs`}),`
`,(0,x.jsx)(r.h1,{id:`segmentedcontrol`,children:`SegmentedControl`}),`
`,(0,x.jsx)(r.p,{children:`관련 옵션을 나란히 표시하고 하나를 선택합니다. 일간·주간·월간처럼 소수의 옵션을 전환할 때 사용합니다.`}),`
`,(0,x.jsx)(n,{of:v}),`
`,(0,x.jsx)(h,{names:[`segmented-control`]}),`
`,(0,x.jsx)(r.h2,{id:`사용-시점`,children:`사용 시점`}),`
`,(0,x.jsxs)(r.table,{children:[(0,x.jsx)(r.thead,{children:(0,x.jsxs)(r.tr,{children:[(0,x.jsx)(r.th,{children:`컴포넌트`}),(0,x.jsx)(r.th,{children:`쓰임`})]})}),(0,x.jsxs)(r.tbody,{children:[(0,x.jsxs)(r.tr,{children:[(0,x.jsx)(r.td,{children:(0,x.jsx)(r.code,{children:`SegmentedControl`})}),(0,x.jsx)(r.td,{children:`일간 · 주간 · 월간처럼 몇 개 안 되는 옵션 중 하나를 고를 때`})]}),(0,x.jsxs)(r.tr,{children:[(0,x.jsx)(r.td,{children:(0,x.jsx)(r.code,{children:`SegmentedControlItem`})}),(0,x.jsxs)(r.td,{children:[(0,x.jsx)(r.code,{children:`SegmentedControl`}),` 안의 옵션 하나`]})]})]})]}),`
`,(0,x.jsx)(r.h2,{id:`종류`,children:`종류`}),`
`,(0,x.jsxs)(r.ul,{children:[`
`,(0,x.jsxs)(r.li,{children:[`크기는 `,(0,x.jsx)(r.code,{children:`size`}),`(`,(0,x.jsx)(r.code,{children:`md`}),` · `,(0,x.jsx)(r.code,{children:`sm`}),` · `,(0,x.jsx)(r.code,{children:`xs`}),`)로 고릅니다. 기본은 `,(0,x.jsx)(r.code,{children:`md`}),`입니다.`]}),`
`,(0,x.jsx)(r.li,{children:`너비를 정하지 않으면 가장 긴 옵션에 맞춰 모든 옵션이 같은 너비가 됩니다.`}),`
`,(0,x.jsxs)(r.li,{children:[(0,x.jsx)(r.code,{children:`style`}),` · `,(0,x.jsx)(r.code,{children:`className`}),`으로 너비를 정하면 옵션들이 그 너비를 똑같이 나눠 씁니다.`]}),`
`,(0,x.jsx)(r.li,{children:`옵션 글자는 한 줄로 보입니다. 옵션 너비보다 길면 말줄임표로 줄입니다.`}),`
`]}),`
`,(0,x.jsx)(r.h2,{id:`상태`,children:`상태`}),`
`,(0,x.jsx)(n,{of:_}),`
`,(0,x.jsxs)(r.ul,{children:[`
`,(0,x.jsx)(r.li,{children:`마우스를 올리거나 누르면 모양이 바뀝니다. 선택된 옵션은 모양이 그대로 유지됩니다.`}),`
`,(0,x.jsxs)(r.li,{children:[`옵션 하나만 막으려면 `,(0,x.jsx)(r.code,{children:`SegmentedControlItem`}),`에, 전체를 막으려면 `,(0,x.jsx)(r.code,{children:`SegmentedControl`}),`에 `,(0,x.jsx)(r.code,{children:`disabled`}),`를 줍니다.`]}),`
`,(0,x.jsx)(r.li,{children:`키보드 포커스를 받으면 선택된 옵션 둘레에 포커스 테두리가 보입니다.`}),`
`,(0,x.jsx)(r.li,{children:`다른 옵션을 고르면 선택 배경이 그 옵션으로 미끄러지듯 옮겨 갑니다. 기기에서 동작 줄이기를 켜면 바로 바뀝니다.`}),`
`]}),`
`,(0,x.jsx)(r.h2,{id:`사용-예시`,children:`사용 예시`}),`
`,(0,x.jsx)(i,{language:`tsx`,code:`import { SegmentedControl, SegmentedControlItem } from '@jhsolution0408/platform-design-system';

<SegmentedControl aria-label="기간" value={period} onChange={setPeriod} size="sm">
<SegmentedControlItem value="day">일간</SegmentedControlItem>
<SegmentedControlItem value="week">주간</SegmentedControlItem>
<SegmentedControlItem value="month" disabled>월간</SegmentedControlItem>
</SegmentedControl>

// 너비 지정 — 옵션이 너비를 똑같이 나눔
<SegmentedControl aria-label="보기" defaultValue="list" style={{ width: 316 }}>…</SegmentedControl>`}),`
`,(0,x.jsx)(r.h2,{id:`접근성`,children:`접근성`}),`
`,(0,x.jsxs)(r.ul,{children:[`
`,(0,x.jsxs)(r.li,{children:[(0,x.jsx)(r.code,{children:`aria-label`}),` 또는 `,(0,x.jsx)(r.code,{children:`aria-labelledby`}),`로 이름을 꼭 붙입니다.`]}),`
`,(0,x.jsx)(r.li,{children:`방향키로 선택이 이동하고, 비활성 옵션은 건너뜁니다.`}),`
`,(0,x.jsx)(r.li,{children:`화면 낭독기는 각 옵션을 "전체 n개 중 n번째"로 읽습니다.`}),`
`]}),`
`,(0,x.jsx)(r.h2,{id:`사용-규칙`,children:`사용 규칙`}),`
`,(0,x.jsxs)(r.ul,{children:[`
`,(0,x.jsxs)(r.li,{children:[`값은 선택된 옵션의 `,(0,x.jsx)(r.code,{children:`value`}),`입니다. `,(0,x.jsx)(r.code,{children:`value`}),` · `,(0,x.jsx)(r.code,{children:`onChange`}),`로 직접 관리하거나, `,(0,x.jsx)(r.code,{children:`defaultValue`}),`로 초깃값만 정합니다.`]}),`
`,(0,x.jsxs)(r.li,{children:[`폼을 보낼 때 선택값이 함께 전송됩니다. 이름은 `,(0,x.jsx)(r.code,{children:`name`}),`으로 정하고, 생략하면 자동으로 만들어집니다.`]}),`
`]}),`
`,(0,x.jsx)(r.h2,{id:`props`,children:`Props`}),`
`,(0,x.jsx)(d,{of:u}),`
`,(0,x.jsx)(r.h3,{id:`segmentedcontrolitem`,children:`SegmentedControlItem`}),`
`,(0,x.jsx)(d,{of:c})]})}function b(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,x.jsx)(t,{...e,children:(0,x.jsx)(y,{...e})}):y(e)}var x;function S(){return(S=e((()=>{x=a(),s(),r(),f(),g(),p(),l(),m()})))()}S();export{b as default};