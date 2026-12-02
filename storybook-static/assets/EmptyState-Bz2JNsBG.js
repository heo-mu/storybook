import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-CkfmTWDH.js";import{i as n,r}from"./react-DITjJg24.js";import{c as i,l as a,n as o,r as s,u as c}from"./blocks-3vmpHj2W.js";import{r as l,t as u}from"./UsageGuidelines-RTp2rEGA.js";import{n as d,t as f}from"./EmptyState-DSu_hSZ2.js";import{n as p,r as m}from"./EmptyState.showcase.stories-CcNDzW_f.js";function h(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...n(),...e.components};return(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(i,{title:`Components/EmptyState/Usage`,id:`components-emptystate-usage`,name:`Docs`}),`
`,(0,_.jsx)(t.h1,{id:`emptystate`,children:`EmptyState`}),`
`,(0,_.jsx)(t.p,{children:`목록이나 차트에 표시할 내용이 없을 때 이유와 다음 행동을 안내합니다.`}),`
`,(0,_.jsx)(s,{of:p}),`
`,(0,_.jsx)(u,{names:[`empty-state`]}),`
`,(0,_.jsx)(t.h2,{id:`사용-시점`,children:`사용 시점`}),`
`,(0,_.jsxs)(t.ul,{children:[`
`,(0,_.jsx)(t.li,{children:`아직 데이터가 없거나 검색 결과가 없을 때 씁니다.`}),`
`]}),`
`,(0,_.jsx)(t.h2,{id:`사용-예시`,children:`사용 예시`}),`
`,(0,_.jsx)(a,{language:`tsx`,code:`import { EmptyState, TextButton, CaretRightIcon, DatabaseIcon } from '@jhsolution0408/platform-design-system';

<EmptyState
icon={<DatabaseIcon />}
title="아직 수집된 데이터가 없습니다"
description="수집 설정과 데이터 연결을 확인하세요."
action={<TextButton rightIcon={<CaretRightIcon />} onClick={openSettings}>수집 설정 확인</TextButton>}
/>`}),`
`,(0,_.jsxs)(t.ul,{children:[`
`,(0,_.jsxs)(t.li,{children:[`제목(`,(0,_.jsx)(t.code,{children:`title`}),`)은 꼭 넣고, 아이콘(`,(0,_.jsx)(t.code,{children:`icon`}),`) · 설명(`,(0,_.jsx)(t.code,{children:`description`}),`) · 버튼(`,(0,_.jsx)(t.code,{children:`action`}),`)은 필요할 때만 넣습니다.`]}),`
`,(0,_.jsx)(t.li,{children:`사용자가 할 일이 없는 빈 상태에는 버튼을 두지 않습니다.`}),`
`,(0,_.jsxs)(t.li,{children:[`버튼은 `,(0,_.jsx)(t.code,{children:`TextButton`}),`에 오른쪽 화살표 아이콘(`,(0,_.jsx)(t.code,{children:`CaretRightIcon`}),`)을 붙여 씁니다.`]}),`
`,(0,_.jsx)(t.li,{children:`너비는 320px이고, 부모가 더 좁으면 그 너비에 맞춰 줄어듭니다.`}),`
`]}),`
`,(0,_.jsx)(t.h2,{id:`접근성`,children:`접근성`}),`
`,(0,_.jsxs)(t.ul,{children:[`
`,(0,_.jsx)(t.li,{children:`아이콘은 꾸밈으로 처리되어 화면 낭독기가 읽지 않습니다.`}),`
`]}),`
`,(0,_.jsx)(t.h2,{id:`props`,children:`Props`}),`
`,(0,_.jsx)(o,{of:f})]})}function g(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,_.jsx)(t,{...e,children:(0,_.jsx)(h,{...e})}):h(e)}var _;function v(){return(v=e((()=>{_=t(),r(),c(),m(),d(),l()})))()}v();export{g as default};