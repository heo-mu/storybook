import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{p as t,r as n,w as r,y as i}from"./blocks-XJwmpuIs.js";import{t as a}from"./jsx-runtime-MKhVqBIO.js";import{i as o,r as s}from"./react-DITjJg24.js";import{n as c,r as l,v as u,y as d}from"./iframe-C7glEa0_.js";import{r as f,t as p}from"./UsageGuidelines-xA3YIKGk.js";import{n as m,r as h}from"./DataFreshness.showcase.stories-DGdx9ABY.js";function g(e){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...o(),...e.components};return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(t,{title:`Components/DataFreshness/Usage`,id:`components-datafreshness-usage`,name:`Docs`}),`
`,(0,v.jsx)(r.h1,{id:`datafreshness`,children:`DataFreshness`}),`
`,(0,v.jsx)(r.p,{children:`데이터의 최신 상태, 마지막 수신 시각, 갱신 주기를 표시합니다.`}),`
`,(0,v.jsx)(n,{of:m}),`
`,(0,v.jsx)(p,{names:[`data-freshness`]}),`
`,(0,v.jsx)(r.h2,{id:`사용-시점`,children:`사용 시점`}),`
`,(0,v.jsxs)(r.ul,{children:[`
`,(0,v.jsx)(r.li,{children:`데이터가 최신인지, 수신이 지연되거나 연결이 끊겼는지 구분할 때 사용합니다.`}),`
`]}),`
`,(0,v.jsx)(r.h2,{id:`상태`,children:`상태`}),`
`,(0,v.jsxs)(r.table,{children:[(0,v.jsx)(r.thead,{children:(0,v.jsxs)(r.tr,{children:[(0,v.jsx)(r.th,{children:(0,v.jsx)(r.code,{children:`state`})}),(0,v.jsx)(r.th,{children:`배지 글자(기본)`}),(0,v.jsx)(r.th,{children:`배지`})]})}),(0,v.jsxs)(r.tbody,{children:[(0,v.jsxs)(r.tr,{children:[(0,v.jsx)(r.td,{children:(0,v.jsx)(r.code,{children:`fresh`})}),(0,v.jsx)(r.td,{children:`최근 수신`}),(0,v.jsx)(r.td,{children:`성공 배지`})]}),(0,v.jsxs)(r.tr,{children:[(0,v.jsx)(r.td,{children:(0,v.jsx)(r.code,{children:`stale`})}),(0,v.jsx)(r.td,{children:`수신 지연`}),(0,v.jsx)(r.td,{children:`경고 배지`})]}),(0,v.jsxs)(r.tr,{children:[(0,v.jsx)(r.td,{children:(0,v.jsx)(r.code,{children:`offline`})}),(0,v.jsx)(r.td,{children:`연결 끊김`}),(0,v.jsx)(r.td,{children:`회색 배지`})]})]})]}),`
`,(0,v.jsxs)(r.ul,{children:[`
`,(0,v.jsxs)(r.li,{children:[`배지 글자는 `,(0,v.jsx)(r.code,{children:`label`}),`로 바꿀 수 있습니다.`]}),`
`,(0,v.jsxs)(r.li,{children:[(0,v.jsx)(r.code,{children:`timestamp`}),`에 마지막 수신 시각, `,(0,v.jsx)(r.code,{children:`interval`}),`에 갱신 주기를 넣습니다. `,(0,v.jsx)(r.code,{children:`interval`}),`은 "·" 뒤에 표시되고, 없으면 생략됩니다.`]}),`
`]}),`
`,(0,v.jsx)(r.h2,{id:`사용-예시`,children:`사용 예시`}),`
`,(0,v.jsx)(i,{language:`tsx`,code:`import { DataFreshness } from '@jhsolution0408/platform-design-system';

<DataFreshness state="fresh" timestamp="2026.10.14 09:30" dateTime="2026-10-14T09:30" interval="자동 갱신 1분" />`}),`
`,(0,v.jsx)(r.h2,{id:`접근성`,children:`접근성`}),`
`,(0,v.jsxs)(r.ul,{children:[`
`,(0,v.jsxs)(r.li,{children:[(0,v.jsx)(r.code,{children:`dateTime`}),`에 표준 형식의 시각을 함께 주면 시각이 `,(0,v.jsx)(r.code,{children:`<time>`}),` 요소로 표시됩니다.`]}),`
`,(0,v.jsx)(r.li,{children:`시각이 바뀔 때마다 화면 낭독기가 읽어 주지는 않습니다. 상태 변화를 알려야 하면 사용하는 화면에서 따로 알립니다.`}),`
`,(0,v.jsx)(r.li,{children:`시각과 갱신 주기 사이의 "·"는 화면 낭독기가 읽지 않습니다.`}),`
`]}),`
`,(0,v.jsx)(r.h2,{id:`props`,children:`Props`}),`
`,(0,v.jsx)(c,{of:u})]})}function _(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,v.jsx)(t,{...e,children:(0,v.jsx)(g,{...e})}):g(e)}var v;function y(){return(y=e((()=>{v=a(),s(),r(),l(),h(),d(),f()})))()}y();export{_ as default};