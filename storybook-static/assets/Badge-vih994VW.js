import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-Cz1xIMnm.js";import{i as n,r}from"./react-DITjJg24.js";import{c as i,l as a,n as o,r as s,s as c}from"./blocks-CwCsYssH.js";import{i as l,n as u,r as d,t as f}from"./Badge-Bfqv9BHJ.js";import{i as p,n as m,r as h}from"./Badge.showcase.stories-Bokb1MUi.js";function g(e){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...n(),...e.components};return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(c,{title:`Components/Badge/Usage`,id:`components-badge-usage`,name:`Docs`}),`
`,(0,v.jsx)(t.h1,{id:`badge`,children:`Badge`}),`
`,(0,v.jsx)(t.p,{children:`상태나 개수를 간결하게 표시합니다. 사용자 동작을 실행하는 버튼과 구분해 사용합니다.`}),`
`,(0,v.jsx)(s,{of:m}),`
`,(0,v.jsx)(t.h2,{id:`사용-시점`,children:`사용 시점`}),`
`,(0,v.jsxs)(t.table,{children:[(0,v.jsx)(t.thead,{children:(0,v.jsxs)(t.tr,{children:[(0,v.jsx)(t.th,{children:`컴포넌트`}),(0,v.jsx)(t.th,{children:`쓰임`})]})}),(0,v.jsxs)(t.tbody,{children:[(0,v.jsxs)(t.tr,{children:[(0,v.jsx)(t.td,{children:(0,v.jsx)(t.code,{children:`Badge`})}),(0,v.jsx)(t.td,{children:`완료 · 점검 필요처럼 상태를 글자로 알릴 때`})]}),(0,v.jsxs)(t.tr,{children:[(0,v.jsx)(t.td,{children:(0,v.jsx)(t.code,{children:`BadgeDot`})}),(0,v.jsx)(t.td,{children:`새 글처럼 글자 없이 점 하나로 알릴 때`})]}),(0,v.jsxs)(t.tr,{children:[(0,v.jsx)(t.td,{children:(0,v.jsx)(t.code,{children:`BadgeCount`})}),(0,v.jsx)(t.td,{children:`읽지 않은 알림처럼 개수를 알릴 때`})]})]})]}),`
`,(0,v.jsx)(t.h2,{id:`종류`,children:`종류`}),`
`,(0,v.jsx)(s,{of:h}),`
`,(0,v.jsxs)(t.ul,{children:[`
`,(0,v.jsxs)(t.li,{children:[`색은 `,(0,v.jsx)(t.code,{children:`status`}),`로 고릅니다: `,(0,v.jsx)(t.code,{children:`basic`}),` · `,(0,v.jsx)(t.code,{children:`gray`}),` · `,(0,v.jsx)(t.code,{children:`point`}),` · `,(0,v.jsx)(t.code,{children:`success`}),` · `,(0,v.jsx)(t.code,{children:`warning`}),` · `,(0,v.jsx)(t.code,{children:`danger`}),` · `,(0,v.jsx)(t.code,{children:`information`}),`. 세 컴포넌트가 같은 값을 씁니다.`]}),`
`,(0,v.jsxs)(t.li,{children:[(0,v.jsx)(t.code,{children:`appearance`}),`로 채운 모양(`,(0,v.jsx)(t.code,{children:`filled`}),`)과 테두리 모양(`,(0,v.jsx)(t.code,{children:`outline`}),`)을 고릅니다. 테두리 모양은 배경이 없습니다.`]}),`
`,(0,v.jsxs)(t.li,{children:[`크기는 `,(0,v.jsx)(t.code,{children:`size`}),`(`,(0,v.jsx)(t.code,{children:`sm`}),` · `,(0,v.jsx)(t.code,{children:`md`}),` · `,(0,v.jsx)(t.code,{children:`lg`}),`), 모서리는 `,(0,v.jsx)(t.code,{children:`shape`}),`(`,(0,v.jsx)(t.code,{children:`square`}),` · `,(0,v.jsx)(t.code,{children:`rounded`}),`)로 고릅니다.`]}),`
`,(0,v.jsxs)(t.li,{children:[(0,v.jsx)(t.code,{children:`Badge`}),` 앞의 점은 `,(0,v.jsx)(t.code,{children:`dot={false}`}),`로 숨길 수 있습니다.`]}),`
`,(0,v.jsxs)(t.li,{children:[(0,v.jsx)(t.code,{children:`BadgeCount`}),`는 `,(0,v.jsx)(t.code,{children:`max`}),`(기본 99)보다 큰 수를 "99+"처럼 줄여 보여 줍니다.`]}),`
`]}),`
`,(0,v.jsx)(t.h2,{id:`사용-예시`,children:`사용 예시`}),`
`,(0,v.jsx)(i,{language:`tsx`,code:`import { Badge, BadgeDot, BadgeCount } from '@jhsolution0408/platform-design-system';

<Badge status="success">완료</Badge>
<Badge status="warning" appearance="outline" shape="rounded" size="md">점검 필요</Badge>
<Badge status="information" dot={false}>안내</Badge>

<BadgeDot status="point" aria-label="새 글" />
<BadgeCount count={unread} status="point" aria-label={\`읽지 않은 알림 \${unread}개\`} />`}),`
`,(0,v.jsx)(t.h2,{id:`접근성`,children:`접근성`}),`
`,(0,v.jsxs)(t.ul,{children:[`
`,(0,v.jsxs)(t.li,{children:[(0,v.jsx)(t.code,{children:`Badge`}),`의 글자는 화면 낭독기가 그대로 읽습니다.`]}),`
`,(0,v.jsxs)(t.li,{children:[(0,v.jsx)(t.code,{children:`BadgeDot`}),`은 꾸밈으로 처리되어 읽히지 않습니다. 뜻이 있는 점이면 `,(0,v.jsx)(t.code,{children:`aria-label`}),`을 붙입니다.`]}),`
`,(0,v.jsxs)(t.li,{children:[(0,v.jsx)(t.code,{children:`BadgeCount`}),`의 숫자만으로 뜻이 부족하면 `,(0,v.jsx)(t.code,{children:`aria-label`}),`로 설명합니다(예: "읽지 않은 알림 7개"). 화면 낭독기는 보이는 "99+" 대신 이 설명을 읽습니다.`]}),`
`,(0,v.jsxs)(t.li,{children:[`색만으로 뜻을 전하지 않도록 글자나 `,(0,v.jsx)(t.code,{children:`aria-label`}),`을 함께 씁니다.`]}),`
`]}),`
`,(0,v.jsx)(t.h2,{id:`props`,children:`Props`}),`
`,(0,v.jsx)(t.h3,{id:`badge-1`,children:`Badge`}),`
`,(0,v.jsx)(o,{of:f}),`
`,(0,v.jsx)(t.h3,{id:`badgedot`,children:`BadgeDot`}),`
`,(0,v.jsx)(o,{of:d}),`
`,(0,v.jsx)(t.h3,{id:`badgecount`,children:`BadgeCount`}),`
`,(0,v.jsx)(o,{of:u})]})}function _(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,v.jsx)(t,{...e,children:(0,v.jsx)(g,{...e})}):g(e)}var v;function y(){return(y=e((()=>{v=t(),r(),a(),p(),l()})))()}y();export{_ as default};