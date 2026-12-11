import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{p as t,r as n,w as r,y as i}from"./blocks-XJwmpuIs.js";import{t as a}from"./jsx-runtime-MKhVqBIO.js";import{i as o,r as s}from"./react-DITjJg24.js";import{i as c,n as l,r as u,t as d}from"./Badge-BO2Cxs_M.js";import{n as f,r as p}from"./iframe-C7glEa0_.js";import{r as m,t as h}from"./UsageGuidelines-xA3YIKGk.js";import{i as g,n as _,r as v}from"./Badge.showcase.stories-xR1LN3tC.js";function y(e){let r={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...o(),...e.components};return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(t,{title:`Components/Badge/Usage`,id:`components-badge-usage`,name:`Docs`}),`
`,(0,x.jsx)(r.h1,{id:`badge`,children:`Badge`}),`
`,(0,x.jsx)(r.p,{children:`상태나 개수를 간결하게 표시합니다. 사용자 동작을 실행하는 버튼과 구분해 사용합니다.`}),`
`,(0,x.jsx)(n,{of:_}),`
`,(0,x.jsx)(h,{names:[`badge`,`badge-dot`,`badge-count`]}),`
`,(0,x.jsx)(r.h2,{id:`사용-시점`,children:`사용 시점`}),`
`,(0,x.jsxs)(r.table,{children:[(0,x.jsx)(r.thead,{children:(0,x.jsxs)(r.tr,{children:[(0,x.jsx)(r.th,{children:`컴포넌트`}),(0,x.jsx)(r.th,{children:`쓰임`})]})}),(0,x.jsxs)(r.tbody,{children:[(0,x.jsxs)(r.tr,{children:[(0,x.jsx)(r.td,{children:(0,x.jsx)(r.code,{children:`Badge`})}),(0,x.jsx)(r.td,{children:`완료 · 점검 필요처럼 상태를 글자로 알릴 때`})]}),(0,x.jsxs)(r.tr,{children:[(0,x.jsx)(r.td,{children:(0,x.jsx)(r.code,{children:`BadgeDot`})}),(0,x.jsx)(r.td,{children:`새 글처럼 글자 없이 점 하나로 알릴 때`})]}),(0,x.jsxs)(r.tr,{children:[(0,x.jsx)(r.td,{children:(0,x.jsx)(r.code,{children:`BadgeCount`})}),(0,x.jsx)(r.td,{children:`읽지 않은 알림처럼 개수를 알릴 때`})]})]})]}),`
`,(0,x.jsx)(r.h2,{id:`종류`,children:`종류`}),`
`,(0,x.jsx)(n,{of:v}),`
`,(0,x.jsxs)(r.ul,{children:[`
`,(0,x.jsxs)(r.li,{children:[`색은 `,(0,x.jsx)(r.code,{children:`status`}),`로 고릅니다: `,(0,x.jsx)(r.code,{children:`basic`}),` · `,(0,x.jsx)(r.code,{children:`gray`}),` · `,(0,x.jsx)(r.code,{children:`point`}),` · `,(0,x.jsx)(r.code,{children:`success`}),` · `,(0,x.jsx)(r.code,{children:`warning`}),` · `,(0,x.jsx)(r.code,{children:`danger`}),` · `,(0,x.jsx)(r.code,{children:`information`}),`. 세 컴포넌트가 같은 값을 씁니다.`]}),`
`,(0,x.jsxs)(r.li,{children:[(0,x.jsx)(r.code,{children:`appearance`}),`로 채운 모양(`,(0,x.jsx)(r.code,{children:`filled`}),`)과 테두리 모양(`,(0,x.jsx)(r.code,{children:`outline`}),`)을 고릅니다. 테두리 모양은 배경이 없습니다.`]}),`
`,(0,x.jsxs)(r.li,{children:[`크기는 `,(0,x.jsx)(r.code,{children:`size`}),`(`,(0,x.jsx)(r.code,{children:`sm`}),` · `,(0,x.jsx)(r.code,{children:`md`}),` · `,(0,x.jsx)(r.code,{children:`lg`}),`), 모서리는 `,(0,x.jsx)(r.code,{children:`shape`}),`(`,(0,x.jsx)(r.code,{children:`square`}),` · `,(0,x.jsx)(r.code,{children:`rounded`}),`)로 고릅니다.`]}),`
`,(0,x.jsxs)(r.li,{children:[(0,x.jsx)(r.code,{children:`Badge`}),` 앞의 점은 `,(0,x.jsx)(r.code,{children:`dot={false}`}),`로 숨길 수 있습니다.`]}),`
`,(0,x.jsxs)(r.li,{children:[(0,x.jsx)(r.code,{children:`BadgeCount`}),`는 `,(0,x.jsx)(r.code,{children:`max`}),`(기본 99)보다 큰 수를 "99+"처럼 줄여 보여 줍니다.`]}),`
`]}),`
`,(0,x.jsx)(r.h2,{id:`사용-예시`,children:`사용 예시`}),`
`,(0,x.jsx)(i,{language:`tsx`,code:`import { Badge, BadgeDot, BadgeCount } from '@jhsolution0408/platform-design-system';

<Badge status="success">완료</Badge>
<Badge status="warning" appearance="outline" shape="rounded" size="md">점검 필요</Badge>
<Badge status="information" dot={false}>안내</Badge>

<BadgeDot status="point" aria-label="새 글" />
<BadgeCount count={unread} status="point" aria-label={\`읽지 않은 알림 \${unread}개\`} />`}),`
`,(0,x.jsx)(r.h2,{id:`접근성`,children:`접근성`}),`
`,(0,x.jsxs)(r.ul,{children:[`
`,(0,x.jsxs)(r.li,{children:[(0,x.jsx)(r.code,{children:`Badge`}),`의 글자는 화면 낭독기가 그대로 읽습니다.`]}),`
`,(0,x.jsxs)(r.li,{children:[(0,x.jsx)(r.code,{children:`BadgeDot`}),`은 꾸밈으로 처리되어 읽히지 않습니다. 뜻이 있는 점이면 `,(0,x.jsx)(r.code,{children:`aria-label`}),`을 붙입니다.`]}),`
`,(0,x.jsxs)(r.li,{children:[(0,x.jsx)(r.code,{children:`BadgeCount`}),`의 숫자만으로 뜻이 부족하면 `,(0,x.jsx)(r.code,{children:`aria-label`}),`로 설명합니다(예: "읽지 않은 알림 7개"). 화면 낭독기는 보이는 "99+" 대신 이 설명을 읽습니다.`]}),`
`,(0,x.jsxs)(r.li,{children:[`색만으로 뜻을 전하지 않도록 글자나 `,(0,x.jsx)(r.code,{children:`aria-label`}),`을 함께 씁니다.`]}),`
`]}),`
`,(0,x.jsx)(r.h2,{id:`props`,children:`Props`}),`
`,(0,x.jsx)(r.h3,{id:`badge-1`,children:`Badge`}),`
`,(0,x.jsx)(f,{of:d}),`
`,(0,x.jsx)(r.h3,{id:`badgedot`,children:`BadgeDot`}),`
`,(0,x.jsx)(f,{of:u}),`
`,(0,x.jsx)(r.h3,{id:`badgecount`,children:`BadgeCount`}),`
`,(0,x.jsx)(f,{of:l})]})}function b(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,x.jsx)(t,{...e,children:(0,x.jsx)(y,{...e})}):y(e)}var x;function S(){return(S=e((()=>{x=a(),s(),r(),p(),g(),c(),m()})))()}S();export{b as default};