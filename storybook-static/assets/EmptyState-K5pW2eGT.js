import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{p as t,r as n,w as r,y as i}from"./blocks-XJwmpuIs.js";import{t as a}from"./jsx-runtime-MKhVqBIO.js";import{i as o,r as s}from"./react-DITjJg24.js";import{n as c,t as l}from"./EmptyState-B6Xa-3E3.js";import{n as u,r as d}from"./iframe-C7glEa0_.js";import{r as f,t as p}from"./UsageGuidelines-xA3YIKGk.js";import{n as m,r as h}from"./EmptyState.showcase.stories-CSuUNX9q.js";function g(e){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...o(),...e.components};return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(t,{title:`Components/EmptyState/Usage`,id:`components-emptystate-usage`,name:`Docs`}),`
`,(0,v.jsx)(r.h1,{id:`emptystate`,children:`EmptyState`}),`
`,(0,v.jsx)(r.p,{children:`목록이나 차트에 표시할 내용이 없을 때 이유와 다음 행동을 안내합니다.`}),`
`,(0,v.jsx)(n,{of:m}),`
`,(0,v.jsx)(p,{names:[`empty-state`]}),`
`,(0,v.jsx)(r.h2,{id:`사용-시점`,children:`사용 시점`}),`
`,(0,v.jsxs)(r.ul,{children:[`
`,(0,v.jsx)(r.li,{children:`아직 데이터가 없거나 검색 결과가 없을 때 씁니다.`}),`
`]}),`
`,(0,v.jsx)(r.h2,{id:`사용-예시`,children:`사용 예시`}),`
`,(0,v.jsx)(i,{language:`tsx`,code:`import { EmptyState, TextButton, CaretRightIcon, DatabaseIcon } from '@jhsolution0408/platform-design-system';

<EmptyState
icon={<DatabaseIcon />}
title="아직 수집된 데이터가 없습니다"
description="수집 설정과 데이터 연결을 확인하세요."
action={<TextButton rightIcon={<CaretRightIcon />} onClick={openSettings}>수집 설정 확인</TextButton>}
/>`}),`
`,(0,v.jsxs)(r.ul,{children:[`
`,(0,v.jsxs)(r.li,{children:[`제목(`,(0,v.jsx)(r.code,{children:`title`}),`)은 꼭 넣고, 아이콘(`,(0,v.jsx)(r.code,{children:`icon`}),`) · 설명(`,(0,v.jsx)(r.code,{children:`description`}),`) · 버튼(`,(0,v.jsx)(r.code,{children:`action`}),`)은 필요할 때만 넣습니다.`]}),`
`,(0,v.jsx)(r.li,{children:`사용자가 할 일이 없는 빈 상태에는 버튼을 두지 않습니다.`}),`
`,(0,v.jsxs)(r.li,{children:[`버튼은 `,(0,v.jsx)(r.code,{children:`TextButton`}),`에 오른쪽 화살표 아이콘(`,(0,v.jsx)(r.code,{children:`CaretRightIcon`}),`)을 붙여 씁니다.`]}),`
`,(0,v.jsx)(r.li,{children:`너비는 320px이고, 부모가 더 좁으면 그 너비에 맞춰 줄어듭니다.`}),`
`]}),`
`,(0,v.jsx)(r.h2,{id:`접근성`,children:`접근성`}),`
`,(0,v.jsxs)(r.ul,{children:[`
`,(0,v.jsx)(r.li,{children:`아이콘은 꾸밈으로 처리되어 화면 낭독기가 읽지 않습니다.`}),`
`]}),`
`,(0,v.jsx)(r.h2,{id:`props`,children:`Props`}),`
`,(0,v.jsx)(u,{of:l})]})}function _(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,v.jsx)(t,{...e,children:(0,v.jsx)(g,{...e})}):g(e)}var v;function y(){return(y=e((()=>{v=a(),s(),r(),d(),h(),c(),f()})))()}y();export{_ as default};