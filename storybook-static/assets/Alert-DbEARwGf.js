import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-CkfmTWDH.js";import{i as n,r}from"./react-DITjJg24.js";import{c as i,l as a,n as o,r as s,u as c}from"./blocks-3vmpHj2W.js";import{r as l,t as u}from"./UsageGuidelines-RTp2rEGA.js";import{n as d,t as f}from"./Alert-QE7Dilu9.js";import{n as p,r as m}from"./Alert.showcase.stories-wZlSJmnA.js";function h(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...n(),...e.components};return(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(i,{title:`Components/Alert/Usage`,id:`components-alert-usage`,name:`Docs`}),`
`,(0,_.jsx)(t.h1,{id:`alert`,children:`Alert`}),`
`,(0,_.jsx)(t.p,{children:`현재 화면에서 알아야 할 상태나 안내를 지속적으로 표시합니다. 일시적인 작업 결과는 Toast를 사용합니다.`}),`
`,(0,_.jsx)(s,{of:p}),`
`,(0,_.jsx)(u,{names:[`alert`]}),`
`,(0,_.jsx)(t.h2,{id:`사용-시점`,children:`사용 시점`}),`
`,(0,_.jsxs)(t.ul,{children:[`
`,(0,_.jsx)(t.li,{children:`점검 예정 · 업로드 실패처럼 지금 화면의 상태를 설명할 때 씁니다.`}),`
`,(0,_.jsx)(t.li,{children:`알림에는 닫기 버튼이 없습니다. 사용자가 닫아야 하는 메시지는 토스트(Toast)를 씁니다.`}),`
`]}),`
`,(0,_.jsx)(t.h2,{id:`종류`,children:`종류`}),`
`,(0,_.jsxs)(t.table,{children:[(0,_.jsx)(t.thead,{children:(0,_.jsxs)(t.tr,{children:[(0,_.jsx)(t.th,{children:(0,_.jsx)(t.code,{children:`status`})}),(0,_.jsx)(t.th,{children:`쓰임`})]})}),(0,_.jsxs)(t.tbody,{children:[(0,_.jsxs)(t.tr,{children:[(0,_.jsx)(t.td,{children:(0,_.jsx)(t.code,{children:`information`})}),(0,_.jsx)(t.td,{children:`안내`})]}),(0,_.jsxs)(t.tr,{children:[(0,_.jsx)(t.td,{children:(0,_.jsx)(t.code,{children:`success`})}),(0,_.jsx)(t.td,{children:`성공`})]}),(0,_.jsxs)(t.tr,{children:[(0,_.jsx)(t.td,{children:(0,_.jsx)(t.code,{children:`warning`})}),(0,_.jsx)(t.td,{children:`주의 — 작업은 계속할 수 있지만 확인이 필요할 때`})]}),(0,_.jsxs)(t.tr,{children:[(0,_.jsx)(t.td,{children:(0,_.jsx)(t.code,{children:`error`})}),(0,_.jsx)(t.td,{children:`오류 — 작업을 막는 문제`})]})]})]}),`
`,(0,_.jsxs)(t.ul,{children:[`
`,(0,_.jsxs)(t.li,{children:[`종류마다 아이콘과 색이 다릅니다. 아이콘은 `,(0,_.jsx)(t.code,{children:`showIcon={false}`}),`로 숨길 수 있습니다.`]}),`
`,(0,_.jsxs)(t.li,{children:[`제목(`,(0,_.jsx)(t.code,{children:`title`}),`)만 쓰거나 설명(`,(0,_.jsx)(t.code,{children:`description`}),`)을 더할 수 있습니다.`]}),`
`,(0,_.jsxs)(t.li,{children:[`필요한 동작은 `,(0,_.jsx)(t.code,{children:`action`}),`에 버튼으로 넣습니다. 버튼은 `,(0,_.jsx)(t.code,{children:`Button`}),`의 `,(0,_.jsx)(t.code,{children:`tertiary`}),` · `,(0,_.jsx)(t.code,{children:`outline`}),` · `,(0,_.jsx)(t.code,{children:`xs`}),`를 씁니다.`]}),`
`,(0,_.jsxs)(t.li,{children:[(0,_.jsx)(t.code,{children:`warning`}),`(주의)은 작업은 이어갈 수 있지만 확인이 필요한 일에 씁니다 — 예: 일부 데이터만 표시됨, 곧 만료되는 설정. 작업을 막는 문제는 `,(0,_.jsx)(t.code,{children:`error`}),`, 잘 끝난 일은 `,(0,_.jsx)(t.code,{children:`success`}),`, 참고할 내용은 `,(0,_.jsx)(t.code,{children:`information`}),`입니다.`]}),`
`,(0,_.jsxs)(t.li,{children:[`주의 알림은 무엇을 확인하면 되는지 한 문장으로 쓰고, 바로 확인할 수 있으면 `,(0,_.jsx)(t.code,{children:`action`}),` 버튼을 함께 둡니다. 아이콘은 주황 삼각형이고 자리와 크기는 다른 종류와 같습니다. 화면에 남겨야 하면 Alert, 잠깐 알리면 Toast(5초)입니다(Design System Rules 06 "주의").`]}),`
`]}),`
`,(0,_.jsx)(t.h2,{id:`사용-예시`,children:`사용 예시`}),`
`,(0,_.jsx)(a,{language:`tsx`,code:`import { Alert, Button } from '@jhsolution0408/platform-design-system';

<Alert status="information" title="점검 예정" description="7월 30일 02:00 – 04:00에 서비스를 점검합니다." />

<Alert
status="error"
title="업로드 실패"
description="파일 크기를 확인하세요."
action={<Button variant="tertiary" appearance="outline" size="xs" onClick={retry}>재시도</Button>}
/>`}),`
`,(0,_.jsxs)(t.ul,{children:[`
`,(0,_.jsx)(t.li,{children:`알림은 부모 너비를 채웁니다.`}),`
`,(0,_.jsx)(t.li,{children:`설명이 길면 줄을 바꿔 모두 보여 줍니다. 되도록 문구를 짧게 씁니다.`}),`
`]}),`
`,(0,_.jsx)(t.h2,{id:`접근성`,children:`접근성`}),`
`,(0,_.jsxs)(t.ul,{children:[`
`,(0,_.jsxs)(t.li,{children:[(0,_.jsx)(t.code,{children:`error`}),` 알림은 화면 낭독기가 바로 읽습니다(`,(0,_.jsx)(t.code,{children:`role="alert"`}),`).`]}),`
`,(0,_.jsxs)(t.li,{children:[(0,_.jsx)(t.code,{children:`information`}),` · `,(0,_.jsx)(t.code,{children:`success`}),` · `,(0,_.jsx)(t.code,{children:`warning`}),` 알림은 `,(0,_.jsx)(t.code,{children:`role="status"`}),`로 읽힙니다. 필요하면 `,(0,_.jsx)(t.code,{children:`role`}),`로 바꿀 수 있습니다.`]}),`
`]}),`
`,(0,_.jsx)(t.h2,{id:`props`,children:`Props`}),`
`,(0,_.jsx)(o,{of:f})]})}function g(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,_.jsx)(t,{...e,children:(0,_.jsx)(h,{...e})}):h(e)}var _;function v(){return(v=e((()=>{_=t(),r(),c(),m(),d(),l()})))()}v();export{g as default};