import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{p as t,r as n,w as r,y as i}from"./blocks-XJwmpuIs.js";import{t as a}from"./jsx-runtime-MKhVqBIO.js";import{i as o,r as s}from"./react-DITjJg24.js";import{bt as c,n as l,r as u,yt as d}from"./iframe-C7glEa0_.js";import{r as f,t as p}from"./UsageGuidelines-xA3YIKGk.js";import{n as m,r as h}from"./Alert.showcase.stories-CkBEylT8.js";function g(e){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...o(),...e.components};return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(t,{title:`Components/Alert/Usage`,id:`components-alert-usage`,name:`Docs`}),`
`,(0,v.jsx)(r.h1,{id:`alert`,children:`Alert`}),`
`,(0,v.jsx)(r.p,{children:`현재 화면에서 알아야 할 상태나 안내를 지속적으로 표시합니다. 일시적인 작업 결과는 Toast를 사용합니다.`}),`
`,(0,v.jsx)(n,{of:m}),`
`,(0,v.jsx)(p,{names:[`alert`]}),`
`,(0,v.jsx)(r.h2,{id:`사용-시점`,children:`사용 시점`}),`
`,(0,v.jsxs)(r.ul,{children:[`
`,(0,v.jsx)(r.li,{children:`점검 예정 · 업로드 실패처럼 지금 화면의 상태를 설명할 때 씁니다.`}),`
`,(0,v.jsx)(r.li,{children:`알림에는 닫기 버튼이 없습니다. 사용자가 닫아야 하는 메시지는 토스트(Toast)를 씁니다.`}),`
`]}),`
`,(0,v.jsx)(r.h2,{id:`종류`,children:`종류`}),`
`,(0,v.jsxs)(r.table,{children:[(0,v.jsx)(r.thead,{children:(0,v.jsxs)(r.tr,{children:[(0,v.jsx)(r.th,{children:(0,v.jsx)(r.code,{children:`status`})}),(0,v.jsx)(r.th,{children:`쓰임`})]})}),(0,v.jsxs)(r.tbody,{children:[(0,v.jsxs)(r.tr,{children:[(0,v.jsx)(r.td,{children:(0,v.jsx)(r.code,{children:`information`})}),(0,v.jsx)(r.td,{children:`안내`})]}),(0,v.jsxs)(r.tr,{children:[(0,v.jsx)(r.td,{children:(0,v.jsx)(r.code,{children:`success`})}),(0,v.jsx)(r.td,{children:`성공`})]}),(0,v.jsxs)(r.tr,{children:[(0,v.jsx)(r.td,{children:(0,v.jsx)(r.code,{children:`warning`})}),(0,v.jsx)(r.td,{children:`주의 — 작업은 계속할 수 있지만 확인이 필요할 때`})]}),(0,v.jsxs)(r.tr,{children:[(0,v.jsx)(r.td,{children:(0,v.jsx)(r.code,{children:`error`})}),(0,v.jsx)(r.td,{children:`오류 — 작업을 막는 문제`})]})]})]}),`
`,(0,v.jsxs)(r.ul,{children:[`
`,(0,v.jsxs)(r.li,{children:[`종류마다 아이콘과 색이 다릅니다. 아이콘은 `,(0,v.jsx)(r.code,{children:`showIcon={false}`}),`로 숨길 수 있습니다.`]}),`
`,(0,v.jsxs)(r.li,{children:[`제목(`,(0,v.jsx)(r.code,{children:`title`}),`)만 쓰거나 설명(`,(0,v.jsx)(r.code,{children:`description`}),`)을 더할 수 있습니다.`]}),`
`,(0,v.jsxs)(r.li,{children:[`필요한 동작은 `,(0,v.jsx)(r.code,{children:`action`}),`에 버튼으로 넣습니다. 버튼은 `,(0,v.jsx)(r.code,{children:`Button`}),`의 `,(0,v.jsx)(r.code,{children:`tertiary`}),` · `,(0,v.jsx)(r.code,{children:`outline`}),` · `,(0,v.jsx)(r.code,{children:`xs`}),`를 씁니다.`]}),`
`,(0,v.jsxs)(r.li,{children:[(0,v.jsx)(r.code,{children:`warning`}),`(주의)은 작업은 이어갈 수 있지만 확인이 필요한 일에 씁니다 — 예: 일부 데이터만 표시됨, 곧 만료되는 설정. 작업을 막는 문제는 `,(0,v.jsx)(r.code,{children:`error`}),`, 잘 끝난 일은 `,(0,v.jsx)(r.code,{children:`success`}),`, 참고할 내용은 `,(0,v.jsx)(r.code,{children:`information`}),`입니다.`]}),`
`,(0,v.jsxs)(r.li,{children:[`주의 알림은 무엇을 확인하면 되는지 한 문장으로 쓰고, 바로 확인할 수 있으면 `,(0,v.jsx)(r.code,{children:`action`}),` 버튼을 함께 둡니다. 아이콘은 주황 삼각형이고 자리와 크기는 다른 종류와 같습니다. 화면에 남겨야 하면 Alert, 잠깐 알리면 Toast(5초)입니다(Design System Rules 06 "주의").`]}),`
`]}),`
`,(0,v.jsx)(r.h2,{id:`사용-예시`,children:`사용 예시`}),`
`,(0,v.jsx)(i,{language:`tsx`,code:`import { Alert, Button } from '@jhsolution0408/platform-design-system';

<Alert status="information" title="점검 예정" description="7월 30일 02:00 – 04:00에 서비스를 점검합니다." />

<Alert
status="error"
title="업로드 실패"
description="파일 크기를 확인하세요."
action={<Button variant="tertiary" appearance="outline" size="xs" onClick={retry}>재시도</Button>}
/>`}),`
`,(0,v.jsxs)(r.ul,{children:[`
`,(0,v.jsx)(r.li,{children:`알림은 부모 너비를 채웁니다.`}),`
`,(0,v.jsx)(r.li,{children:`설명이 길면 줄을 바꿔 모두 보여 줍니다. 되도록 문구를 짧게 씁니다.`}),`
`]}),`
`,(0,v.jsx)(r.h2,{id:`접근성`,children:`접근성`}),`
`,(0,v.jsxs)(r.ul,{children:[`
`,(0,v.jsxs)(r.li,{children:[(0,v.jsx)(r.code,{children:`error`}),` 알림은 화면 낭독기가 바로 읽습니다(`,(0,v.jsx)(r.code,{children:`role="alert"`}),`).`]}),`
`,(0,v.jsxs)(r.li,{children:[(0,v.jsx)(r.code,{children:`information`}),` · `,(0,v.jsx)(r.code,{children:`success`}),` · `,(0,v.jsx)(r.code,{children:`warning`}),` 알림은 `,(0,v.jsx)(r.code,{children:`role="status"`}),`로 읽힙니다. 필요하면 `,(0,v.jsx)(r.code,{children:`role`}),`로 바꿀 수 있습니다.`]}),`
`]}),`
`,(0,v.jsx)(r.h2,{id:`props`,children:`Props`}),`
`,(0,v.jsx)(l,{of:d})]})}function _(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,v.jsx)(t,{...e,children:(0,v.jsx)(g,{...e})}):g(e)}var v;function y(){return(y=e((()=>{v=a(),s(),r(),u(),h(),c(),f()})))()}y();export{_ as default};