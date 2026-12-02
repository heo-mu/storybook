import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-Cz1xIMnm.js";import{i as n,r}from"./react-DITjJg24.js";import{c as i,l as a,n as o,r as s,s as c}from"./blocks-CwCsYssH.js";import{n as l,t as u}from"./DataFreshness-DxJwGpp4.js";import{n as d,r as f}from"./DataFreshness.showcase.stories-BwvxZOls.js";function p(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...n(),...e.components};return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(c,{title:`Components/DataFreshness/Usage`,id:`components-datafreshness-usage`,name:`Docs`}),`
`,(0,h.jsx)(t.h1,{id:`datafreshness`,children:`DataFreshness`}),`
`,(0,h.jsx)(t.p,{children:`데이터의 최신 상태, 마지막 수신 시각, 갱신 주기를 표시합니다.`}),`
`,(0,h.jsx)(s,{of:d}),`
`,(0,h.jsx)(t.h2,{id:`사용-시점`,children:`사용 시점`}),`
`,(0,h.jsxs)(t.ul,{children:[`
`,(0,h.jsx)(t.li,{children:`데이터가 최신인지, 수신이 지연되거나 연결이 끊겼는지 구분할 때 사용합니다.`}),`
`]}),`
`,(0,h.jsx)(t.h2,{id:`상태`,children:`상태`}),`
`,(0,h.jsxs)(t.table,{children:[(0,h.jsx)(t.thead,{children:(0,h.jsxs)(t.tr,{children:[(0,h.jsx)(t.th,{children:(0,h.jsx)(t.code,{children:`state`})}),(0,h.jsx)(t.th,{children:`배지 글자(기본)`}),(0,h.jsx)(t.th,{children:`배지`})]})}),(0,h.jsxs)(t.tbody,{children:[(0,h.jsxs)(t.tr,{children:[(0,h.jsx)(t.td,{children:(0,h.jsx)(t.code,{children:`fresh`})}),(0,h.jsx)(t.td,{children:`최근 수신`}),(0,h.jsx)(t.td,{children:`성공 배지`})]}),(0,h.jsxs)(t.tr,{children:[(0,h.jsx)(t.td,{children:(0,h.jsx)(t.code,{children:`stale`})}),(0,h.jsx)(t.td,{children:`수신 지연`}),(0,h.jsx)(t.td,{children:`경고 배지`})]}),(0,h.jsxs)(t.tr,{children:[(0,h.jsx)(t.td,{children:(0,h.jsx)(t.code,{children:`offline`})}),(0,h.jsx)(t.td,{children:`연결 끊김`}),(0,h.jsx)(t.td,{children:`회색 배지`})]})]})]}),`
`,(0,h.jsxs)(t.ul,{children:[`
`,(0,h.jsxs)(t.li,{children:[`배지 글자는 `,(0,h.jsx)(t.code,{children:`label`}),`로 바꿀 수 있습니다.`]}),`
`,(0,h.jsxs)(t.li,{children:[(0,h.jsx)(t.code,{children:`timestamp`}),`에 마지막 수신 시각, `,(0,h.jsx)(t.code,{children:`interval`}),`에 갱신 주기를 넣습니다. `,(0,h.jsx)(t.code,{children:`interval`}),`은 "·" 뒤에 표시되고, 없으면 생략됩니다.`]}),`
`]}),`
`,(0,h.jsx)(t.h2,{id:`사용-예시`,children:`사용 예시`}),`
`,(0,h.jsx)(i,{language:`tsx`,code:`import { DataFreshness } from '@jhsolution0408/platform-design-system';

<DataFreshness state="fresh" timestamp="2026.10.14 09:30" dateTime="2026-10-14T09:30" interval="자동 갱신 1분" />`}),`
`,(0,h.jsx)(t.h2,{id:`접근성`,children:`접근성`}),`
`,(0,h.jsxs)(t.ul,{children:[`
`,(0,h.jsxs)(t.li,{children:[(0,h.jsx)(t.code,{children:`dateTime`}),`에 표준 형식의 시각을 함께 주면 시각이 `,(0,h.jsx)(t.code,{children:`<time>`}),` 요소로 표시됩니다.`]}),`
`,(0,h.jsx)(t.li,{children:`시각이 바뀔 때마다 화면 낭독기가 읽어 주지는 않습니다. 상태 변화를 알려야 하면 사용하는 화면에서 따로 알립니다.`}),`
`,(0,h.jsx)(t.li,{children:`시각과 갱신 주기 사이의 "·"는 화면 낭독기가 읽지 않습니다.`}),`
`]}),`
`,(0,h.jsx)(t.h2,{id:`props`,children:`Props`}),`
`,(0,h.jsx)(o,{of:u})]})}function m(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,h.jsx)(t,{...e,children:(0,h.jsx)(p,{...e})}):p(e)}var h;function g(){return(g=e((()=>{h=t(),r(),a(),f(),l()})))()}g();export{m as default};