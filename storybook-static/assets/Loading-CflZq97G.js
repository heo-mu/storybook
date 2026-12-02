import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-CkfmTWDH.js";import{i as n,r}from"./react-DITjJg24.js";import{c as i,l as a,n as o,r as s,u as c}from"./blocks-3vmpHj2W.js";import{r as l,t as u}from"./UsageGuidelines-RTp2rEGA.js";import{n as d,t as f}from"./Loading-vqsz6vh0.js";import{n as p,r as m}from"./Loading.stories-P8PTBv-1.js";function h(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...n(),...e.components};return(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(i,{title:`Components/Loading/Usage`,id:`components-loading-usage`,name:`Docs`}),`
`,(0,_.jsx)(t.h1,{id:`loading`,children:`Loading`}),`
`,(0,_.jsx)(t.p,{children:`데이터를 불러오거나 작업을 처리하는 동안 회전 표시로 알립니다. 진행률을 알 수 있는 작업에는 Progress를 씁니다.`}),`
`,(0,_.jsx)(s,{of:p}),`
`,(0,_.jsx)(u,{names:[`loading`]}),`
`,(0,_.jsx)(t.h2,{id:`사용-시점`,children:`사용 시점`}),`
`,(0,_.jsxs)(t.ul,{children:[`
`,(0,_.jsx)(t.li,{children:`끝나는 시점을 알 수 없는 작업(조회 · 저장 · 업로드 시작 직후)에 씁니다.`}),`
`,(0,_.jsx)(t.li,{children:`진행률을 알면 Progress, 불러올 내용의 자리를 보여 줄 수 있으면 Skeleton을 씁니다(Rules 06 "진행 · 로딩").`}),`
`,(0,_.jsxs)(t.li,{children:[`버튼으로 시작한 작업은 버튼의 `,(0,_.jsx)(t.code,{children:`loading`}),`으로 버튼 안에 표시합니다(Rules 06 "처리 중", Button 사용 방법).`]}),`
`]}),`
`,(0,_.jsx)(t.h2,{id:`사용-예시`,children:`사용 예시`}),`
`,(0,_.jsx)(a,{language:`tsx`,code:`import { Loading } from '@jhsolution0408/platform-design-system';

<Loading label="데이터를 불러오는 중입니다" />
<Loading size="sm" aria-label="목록을 불러오는 중" />`}),`
`,(0,_.jsxs)(t.ul,{children:[`
`,(0,_.jsxs)(t.li,{children:[`크기는 `,(0,_.jsx)(t.code,{children:`md`}),`(기본) · `,(0,_.jsx)(t.code,{children:`sm`}),` 두 가지입니다(Figma `,(0,_.jsx)(t.code,{children:`loading`}),` Size).`]}),`
`,(0,_.jsxs)(t.li,{children:[(0,_.jsx)(t.code,{children:`label`}),`은 회전 표시 아래 한 줄 글자입니다. 없으면 표시만 보이고, 이름은 `,(0,_.jsx)(t.code,{children:`aria-label`}),`(기본 "로딩 중")이 됩니다.`]}),`
`]}),`
`,(0,_.jsx)(t.h2,{id:`움직임`,children:`움직임`}),`
`,(0,_.jsxs)(t.ul,{children:[`
`,(0,_.jsx)(t.li,{children:`회전 표시는 1초에 한 바퀴 돕니다(Rules 09 "반복 움직임").`}),`
`,(0,_.jsx)(t.li,{children:`사용자가 움직임 줄이기를 설정하면 3초에 한 바퀴로 느려집니다(Rules 03 "움직임 줄이기").`}),`
`]}),`
`,(0,_.jsx)(t.h2,{id:`접근성`,children:`접근성`}),`
`,(0,_.jsxs)(t.ul,{children:[`
`,(0,_.jsxs)(t.li,{children:[(0,_.jsx)(t.code,{children:`role="status"`}),`라 화면 낭독기가 처리 중임을 알립니다. 보이는 글자가 있으면 그 글자가 이름입니다.`]}),`
`,(0,_.jsxs)(t.li,{children:[`글자 없이 쓸 때는 무엇을 처리 중인지 `,(0,_.jsx)(t.code,{children:`aria-label`}),`로 알려 주세요.`]}),`
`]}),`
`,(0,_.jsx)(t.h2,{id:`props`,children:`Props`}),`
`,(0,_.jsx)(o,{of:f})]})}function g(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,_.jsx)(t,{...e,children:(0,_.jsx)(h,{...e})}):h(e)}var _;function v(){return(v=e((()=>{_=t(),r(),c(),m(),d(),l()})))()}v();export{g as default};