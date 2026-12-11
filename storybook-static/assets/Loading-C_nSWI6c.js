import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{p as t,r as n,w as r,y as i}from"./blocks-XJwmpuIs.js";import{t as a}from"./jsx-runtime-MKhVqBIO.js";import{i as o,r as s}from"./react-DITjJg24.js";import{n as c,t as l}from"./Loading-B9VTP-C9.js";import{n as u,r as d}from"./iframe-C7glEa0_.js";import{r as f,t as p}from"./UsageGuidelines-xA3YIKGk.js";import{n as m,r as h}from"./Loading.stories-BmizY2FE.js";function g(e){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...o(),...e.components};return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(t,{title:`Components/Loading/Usage`,id:`components-loading-usage`,name:`Docs`}),`
`,(0,v.jsx)(r.h1,{id:`loading`,children:`Loading`}),`
`,(0,v.jsx)(r.p,{children:`데이터를 불러오거나 작업을 처리하는 동안 회전 표시로 알립니다. 진행률을 알 수 있는 작업에는 Progress를 씁니다.`}),`
`,(0,v.jsx)(n,{of:m}),`
`,(0,v.jsx)(p,{names:[`loading`]}),`
`,(0,v.jsx)(r.h2,{id:`사용-시점`,children:`사용 시점`}),`
`,(0,v.jsxs)(r.ul,{children:[`
`,(0,v.jsx)(r.li,{children:`끝나는 시점을 알 수 없는 작업(조회 · 저장 · 업로드 시작 직후)에 씁니다.`}),`
`,(0,v.jsx)(r.li,{children:`진행률을 알면 Progress, 불러올 내용의 자리를 보여 줄 수 있으면 Skeleton을 씁니다(Rules 06 "진행 · 로딩").`}),`
`,(0,v.jsxs)(r.li,{children:[`버튼으로 시작한 작업은 버튼의 `,(0,v.jsx)(r.code,{children:`loading`}),`으로 버튼 안에 표시합니다(Rules 06 "처리 중", Button 사용 방법).`]}),`
`]}),`
`,(0,v.jsx)(r.h2,{id:`사용-예시`,children:`사용 예시`}),`
`,(0,v.jsx)(i,{language:`tsx`,code:`import { Loading } from '@jhsolution0408/platform-design-system';

<Loading label="데이터를 불러오는 중입니다" />
<Loading size="sm" aria-label="목록을 불러오는 중" />`}),`
`,(0,v.jsxs)(r.ul,{children:[`
`,(0,v.jsxs)(r.li,{children:[`크기는 `,(0,v.jsx)(r.code,{children:`md`}),`(기본) · `,(0,v.jsx)(r.code,{children:`sm`}),` 두 가지입니다(Figma `,(0,v.jsx)(r.code,{children:`loading`}),` Size).`]}),`
`,(0,v.jsxs)(r.li,{children:[(0,v.jsx)(r.code,{children:`label`}),`은 회전 표시 아래 한 줄 글자입니다. 없으면 표시만 보이고, 이름은 `,(0,v.jsx)(r.code,{children:`aria-label`}),`(기본 "로딩 중")이 됩니다.`]}),`
`]}),`
`,(0,v.jsx)(r.h2,{id:`움직임`,children:`움직임`}),`
`,(0,v.jsxs)(r.ul,{children:[`
`,(0,v.jsx)(r.li,{children:`회전 표시는 1초에 한 바퀴 돕니다(Rules 09 "반복 움직임").`}),`
`,(0,v.jsx)(r.li,{children:`사용자가 움직임 줄이기를 설정하면 3초에 한 바퀴로 느려집니다(Rules 03 "움직임 줄이기").`}),`
`]}),`
`,(0,v.jsx)(r.h2,{id:`접근성`,children:`접근성`}),`
`,(0,v.jsxs)(r.ul,{children:[`
`,(0,v.jsxs)(r.li,{children:[(0,v.jsx)(r.code,{children:`role="status"`}),`라 화면 낭독기가 처리 중임을 알립니다. 보이는 글자가 있으면 그 글자가 이름입니다.`]}),`
`,(0,v.jsxs)(r.li,{children:[`글자 없이 쓸 때는 무엇을 처리 중인지 `,(0,v.jsx)(r.code,{children:`aria-label`}),`로 알려 주세요.`]}),`
`]}),`
`,(0,v.jsx)(r.h2,{id:`props`,children:`Props`}),`
`,(0,v.jsx)(u,{of:l})]})}function _(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,v.jsx)(t,{...e,children:(0,v.jsx)(g,{...e})}):g(e)}var v;function y(){return(y=e((()=>{v=a(),s(),r(),d(),h(),c(),f()})))()}y();export{_ as default};