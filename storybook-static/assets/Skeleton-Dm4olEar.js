import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{p as t,r as n,w as r,y as i}from"./blocks-XJwmpuIs.js";import{t as a}from"./jsx-runtime-MKhVqBIO.js";import{i as o,r as s}from"./react-DITjJg24.js";import{n as c,t as l}from"./Skeleton-BocEyxly.js";import{n as u,r as d}from"./iframe-C7glEa0_.js";import{r as f,t as p}from"./UsageGuidelines-xA3YIKGk.js";import{r as m,t as h}from"./Skeleton.showcase.stories-evyDNMTz.js";import{r as g,t as _}from"./Skeleton.stories-CDwUKPnW.js";function v(e){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...o(),...e.components};return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(t,{title:`Components/Skeleton/Usage`,id:`components-skeleton-usage`,name:`Docs`}),`
`,(0,b.jsx)(r.h1,{id:`skeleton`,children:`Skeleton`}),`
`,(0,b.jsx)(r.p,{children:`콘텐츠를 불러오는 동안 표시할 영역의 형태를 미리 보여 줍니다.`}),`
`,(0,b.jsx)(n,{of:_}),`
`,(0,b.jsx)(p,{names:[`skeleton`]}),`
`,(0,b.jsx)(r.h2,{id:`사용-시점`,children:`사용 시점`}),`
`,(0,b.jsxs)(r.ul,{children:[`
`,(0,b.jsx)(r.li,{children:`내용을 불러오는 동안 내용이 들어갈 자리에 둡니다. 여러 도형을 조합해 목록 행 같은 모양을 만들 수 있습니다.`}),`
`,(0,b.jsxs)(r.li,{children:[`데이터 영역의 불러오는 중 상태를 문구와 함께 보여 주려면 `,(0,b.jsx)(r.code,{children:`DataState state="loading"`}),`을 씁니다.`]}),`
`]}),`
`,(0,b.jsx)(r.h2,{id:`종류`,children:`종류`}),`
`,(0,b.jsx)(n,{of:h}),`
`,(0,b.jsxs)(r.table,{children:[(0,b.jsx)(r.thead,{children:(0,b.jsxs)(r.tr,{children:[(0,b.jsx)(r.th,{children:(0,b.jsx)(r.code,{children:`shape`})}),(0,b.jsx)(r.th,{children:`기본 크기`})]})}),(0,b.jsxs)(r.tbody,{children:[(0,b.jsxs)(r.tr,{children:[(0,b.jsx)(r.td,{children:(0,b.jsx)(r.code,{children:`line`})}),(0,b.jsx)(r.td,{children:`60 × 8`})]}),(0,b.jsxs)(r.tr,{children:[(0,b.jsx)(r.td,{children:(0,b.jsx)(r.code,{children:`shape4`})}),(0,b.jsx)(r.td,{children:`100 × 10`})]}),(0,b.jsxs)(r.tr,{children:[(0,b.jsx)(r.td,{children:(0,b.jsx)(r.code,{children:`block`})}),(0,b.jsx)(r.td,{children:`140 × 12`})]}),(0,b.jsxs)(r.tr,{children:[(0,b.jsx)(r.td,{children:(0,b.jsx)(r.code,{children:`circle`})}),(0,b.jsx)(r.td,{children:`24 × 24`})]})]})]}),`
`,(0,b.jsxs)(r.ul,{children:[`
`,(0,b.jsxs)(r.li,{children:[`크기는 `,(0,b.jsx)(r.code,{children:`style`}),`의 `,(0,b.jsx)(r.code,{children:`width`}),` · `,(0,b.jsx)(r.code,{children:`height`}),`로 바꿀 수 있습니다. 색과 모서리는 그대로입니다.`]}),`
`,(0,b.jsx)(r.li,{children:`밝기가 천천히 옅어졌다 돌아오는 움직임을 2초에 한 번 반복해 불러오는 중임을 알립니다(색 · 크기는 그대로). 기기에서 움직임 줄이기를 켜면 더 천천히(6초에 한 번) 움직입니다.`}),`
`]}),`
`,(0,b.jsx)(r.h2,{id:`사용-예시`,children:`사용 예시`}),`
`,(0,b.jsx)(i,{language:`tsx`,code:`import { Skeleton } from '@jhsolution0408/platform-design-system';

<div role="status" aria-label="불러오는 중">
<Skeleton shape="circle" />
<Skeleton shape="block" />
<Skeleton shape="line" style={{ width: 200 }} />
</div>`}),`
`,(0,b.jsx)(r.h2,{id:`접근성`,children:`접근성`}),`
`,(0,b.jsxs)(r.ul,{children:[`
`,(0,b.jsx)(r.li,{children:`스켈레톤은 꾸밈으로 처리되어 화면 낭독기가 읽지 않습니다.`}),`
`,(0,b.jsxs)(r.li,{children:[`불러오는 중이라는 사실은 감싸는 영역에서 알립니다. 위 예처럼 `,(0,b.jsx)(r.code,{children:`role="status"`}),`와 `,(0,b.jsx)(r.code,{children:`aria-label`}),`을 주거나 `,(0,b.jsx)(r.code,{children:`DataState state="loading"`}),`을 씁니다.`]}),`
`]}),`
`,(0,b.jsx)(r.h2,{id:`props`,children:`Props`}),`
`,(0,b.jsx)(u,{of:l})]})}function y(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,b.jsx)(t,{...e,children:(0,b.jsx)(v,{...e})}):v(e)}var b;function x(){return(x=e((()=>{b=a(),s(),r(),d(),m(),g(),c(),f()})))()}x();export{y as default};