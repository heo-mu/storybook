import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-Cq_5q5OW.js";import{i as n,r}from"./react-DITjJg24.js";import{c as i,l as a,n as o,r as s,u as c}from"./blocks-BEAjVHaw.js";import{r as l,t as u}from"./UsageGuidelines-Dc9Ru1EW.js";import{n as d,t as f}from"./Skeleton-CWicZiz4.js";import{r as p,t as m}from"./Skeleton.showcase.stories-Ctvzy1Xs.js";import{r as h,t as g}from"./Skeleton.stories-EQ7RJBo2.js";function _(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...n(),...e.components};return(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(i,{title:`Components/Skeleton/Usage`,id:`components-skeleton-usage`,name:`Docs`}),`
`,(0,y.jsx)(t.h1,{id:`skeleton`,children:`Skeleton`}),`
`,(0,y.jsx)(t.p,{children:`콘텐츠를 불러오는 동안 표시할 영역의 형태를 미리 보여 줍니다.`}),`
`,(0,y.jsx)(s,{of:g}),`
`,(0,y.jsx)(u,{names:[`skeleton`]}),`
`,(0,y.jsx)(t.h2,{id:`사용-시점`,children:`사용 시점`}),`
`,(0,y.jsxs)(t.ul,{children:[`
`,(0,y.jsx)(t.li,{children:`내용을 불러오는 동안 내용이 들어갈 자리에 둡니다. 여러 도형을 조합해 목록 행 같은 모양을 만들 수 있습니다.`}),`
`,(0,y.jsxs)(t.li,{children:[`데이터 영역의 불러오는 중 상태를 문구와 함께 보여 주려면 `,(0,y.jsx)(t.code,{children:`DataState state="loading"`}),`을 씁니다.`]}),`
`]}),`
`,(0,y.jsx)(t.h2,{id:`종류`,children:`종류`}),`
`,(0,y.jsx)(s,{of:m}),`
`,(0,y.jsxs)(t.table,{children:[(0,y.jsx)(t.thead,{children:(0,y.jsxs)(t.tr,{children:[(0,y.jsx)(t.th,{children:(0,y.jsx)(t.code,{children:`shape`})}),(0,y.jsx)(t.th,{children:`기본 크기`})]})}),(0,y.jsxs)(t.tbody,{children:[(0,y.jsxs)(t.tr,{children:[(0,y.jsx)(t.td,{children:(0,y.jsx)(t.code,{children:`line`})}),(0,y.jsx)(t.td,{children:`60 × 8`})]}),(0,y.jsxs)(t.tr,{children:[(0,y.jsx)(t.td,{children:(0,y.jsx)(t.code,{children:`shape4`})}),(0,y.jsx)(t.td,{children:`100 × 10`})]}),(0,y.jsxs)(t.tr,{children:[(0,y.jsx)(t.td,{children:(0,y.jsx)(t.code,{children:`block`})}),(0,y.jsx)(t.td,{children:`140 × 12`})]}),(0,y.jsxs)(t.tr,{children:[(0,y.jsx)(t.td,{children:(0,y.jsx)(t.code,{children:`circle`})}),(0,y.jsx)(t.td,{children:`24 × 24`})]})]})]}),`
`,(0,y.jsxs)(t.ul,{children:[`
`,(0,y.jsxs)(t.li,{children:[`크기는 `,(0,y.jsx)(t.code,{children:`style`}),`의 `,(0,y.jsx)(t.code,{children:`width`}),` · `,(0,y.jsx)(t.code,{children:`height`}),`로 바꿀 수 있습니다. 색과 모서리는 그대로입니다.`]}),`
`,(0,y.jsx)(t.li,{children:`밝기가 천천히 옅어졌다 돌아오는 움직임을 2초에 한 번 반복해 불러오는 중임을 알립니다(색 · 크기는 그대로). 기기에서 움직임 줄이기를 켜면 더 천천히(6초에 한 번) 움직입니다.`}),`
`]}),`
`,(0,y.jsx)(t.h2,{id:`사용-예시`,children:`사용 예시`}),`
`,(0,y.jsx)(a,{language:`tsx`,code:`import { Skeleton } from '@jhsolution0408/platform-design-system';

<div role="status" aria-label="불러오는 중">
<Skeleton shape="circle" />
<Skeleton shape="block" />
<Skeleton shape="line" style={{ width: 200 }} />
</div>`}),`
`,(0,y.jsx)(t.h2,{id:`접근성`,children:`접근성`}),`
`,(0,y.jsxs)(t.ul,{children:[`
`,(0,y.jsx)(t.li,{children:`스켈레톤은 꾸밈으로 처리되어 화면 낭독기가 읽지 않습니다.`}),`
`,(0,y.jsxs)(t.li,{children:[`불러오는 중이라는 사실은 감싸는 영역에서 알립니다. 위 예처럼 `,(0,y.jsx)(t.code,{children:`role="status"`}),`와 `,(0,y.jsx)(t.code,{children:`aria-label`}),`을 주거나 `,(0,y.jsx)(t.code,{children:`DataState state="loading"`}),`을 씁니다.`]}),`
`]}),`
`,(0,y.jsx)(t.h2,{id:`props`,children:`Props`}),`
`,(0,y.jsx)(o,{of:f})]})}function v(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,y.jsx)(t,{...e,children:(0,y.jsx)(_,{...e})}):_(e)}var y;function b(){return(b=e((()=>{y=t(),r(),c(),p(),h(),d(),l()})))()}b();export{v as default};