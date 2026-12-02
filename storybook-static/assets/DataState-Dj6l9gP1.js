import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-Cz1xIMnm.js";import{i as n,r}from"./react-DITjJg24.js";import{c as i,l as a,n as o,r as s,s as c}from"./blocks-CwCsYssH.js";import{n as l,t as u}from"./DataState-BxzD59jW.js";import{n as d,r as f}from"./DataState.showcase.stories-BgJ1AOEp.js";import{n as p,r as m}from"./DataState.stories-DHFM0t7J.js";function h(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...n(),...e.components};return(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(c,{title:`Components/DataState/Usage`,id:`components-datastate-usage`,name:`Docs`}),`
`,(0,_.jsx)(t.h1,{id:`datastate`,children:`DataState`}),`
`,(0,_.jsx)(t.p,{children:`데이터 영역의 로딩·빈 결과·오류·접근 제한·일부 데이터 누락 상태를 안내합니다.`}),`
`,(0,_.jsx)(s,{of:p}),`
`,(0,_.jsx)(t.h2,{id:`사용-시점`,children:`사용 시점`}),`
`,(0,_.jsxs)(t.ul,{children:[`
`,(0,_.jsx)(t.li,{children:`표나 차트 같은 데이터 영역에 보여 줄 내용이 없거나 아직 준비되지 않았을 때, 그 자리에 둡니다.`}),`
`]}),`
`,(0,_.jsx)(t.h2,{id:`상태`,children:`상태`}),`
`,(0,_.jsx)(s,{of:d}),`
`,(0,_.jsxs)(t.table,{children:[(0,_.jsx)(t.thead,{children:(0,_.jsxs)(t.tr,{children:[(0,_.jsx)(t.th,{children:(0,_.jsx)(t.code,{children:`state`})}),(0,_.jsx)(t.th,{children:`뜻`}),(0,_.jsx)(t.th,{children:`기본 버튼`})]})}),(0,_.jsxs)(t.tbody,{children:[(0,_.jsxs)(t.tr,{children:[(0,_.jsx)(t.td,{children:(0,_.jsx)(t.code,{children:`loading`})}),(0,_.jsx)(t.td,{children:`불러오는 중`}),(0,_.jsx)(t.td,{children:`없음`})]}),(0,_.jsxs)(t.tr,{children:[(0,_.jsx)(t.td,{children:(0,_.jsx)(t.code,{children:`empty`})}),(0,_.jsx)(t.td,{children:`빈 상태 — 아직 수집된 데이터가 없음`}),(0,_.jsx)(t.td,{children:`수집 설정 확인`})]}),(0,_.jsxs)(t.tr,{children:[(0,_.jsx)(t.td,{children:(0,_.jsx)(t.code,{children:`no-results`})}),(0,_.jsx)(t.td,{children:`결과 없음 — 조회 조건에 맞는 데이터가 없음`}),(0,_.jsx)(t.td,{children:`조건 초기화`})]}),(0,_.jsxs)(t.tr,{children:[(0,_.jsx)(t.td,{children:(0,_.jsx)(t.code,{children:`error`})}),(0,_.jsx)(t.td,{children:`오류 — 데이터를 불러오지 못함`}),(0,_.jsx)(t.td,{children:`다시 시도`})]}),(0,_.jsxs)(t.tr,{children:[(0,_.jsx)(t.td,{children:(0,_.jsx)(t.code,{children:`no-access`})}),(0,_.jsx)(t.td,{children:`권한 없음`}),(0,_.jsx)(t.td,{children:`권한 안내`})]}),(0,_.jsxs)(t.tr,{children:[(0,_.jsx)(t.td,{children:(0,_.jsx)(t.code,{children:`partial`})}),(0,_.jsx)(t.td,{children:`일부만 표시 — 일부 데이터가 누락됨`}),(0,_.jsx)(t.td,{children:`누락 내역 확인`})]})]})]}),`
`,(0,_.jsxs)(t.ul,{children:[`
`,(0,_.jsxs)(t.li,{children:[`상태마다 기본 제목 · 설명 · 버튼 글자가 있습니다. `,(0,_.jsx)(t.code,{children:`title`}),` · `,(0,_.jsx)(t.code,{children:`description`}),` · `,(0,_.jsx)(t.code,{children:`actionLabel`}),`로 바꿀 수 있습니다.`]}),`
`,(0,_.jsxs)(t.li,{children:[(0,_.jsx)(t.code,{children:`description={null}`}),`이면 설명을 숨깁니다.`]}),`
`,(0,_.jsxs)(t.li,{children:[(0,_.jsx)(t.code,{children:`loading`}),`은 스켈레톤 막대와 문구를 보여 줍니다. 문구는 `,(0,_.jsx)(t.code,{children:`loadingLabel`}),`로 바꿉니다.`]}),`
`]}),`
`,(0,_.jsx)(t.h2,{id:`사용-예시`,children:`사용 예시`}),`
`,(0,_.jsx)(i,{language:`tsx`,code:`import { DataState } from '@jhsolution0408/platform-design-system';

{isLoading ? <DataState state="loading" />
: error ? <DataState state="error" onAction={refetch} />
: rows.length === 0 ? <DataState state="no-results" onAction={resetFilters} />
: <Table … />}`}),`
`,(0,_.jsx)(t.h2,{id:`접근성`,children:`접근성`}),`
`,(0,_.jsxs)(t.ul,{children:[`
`,(0,_.jsx)(t.li,{children:`상태가 바뀌면 화면 낭독기가 새 문구를 읽어 줍니다.`}),`
`,(0,_.jsx)(t.li,{children:`스켈레톤과 아이콘은 꾸밈으로 처리되어 화면 낭독기가 읽지 않습니다.`}),`
`]}),`
`,(0,_.jsx)(t.h2,{id:`사용-규칙`,children:`사용 규칙`}),`
`,(0,_.jsxs)(t.ul,{children:[`
`,(0,_.jsxs)(t.li,{children:[`버튼은 `,(0,_.jsx)(t.code,{children:`onAction`}),`(또는 `,(0,_.jsx)(t.code,{children:`action`}),`)을 넘길 때만 나타납니다. 할 일이 없으면 버튼을 두지 않습니다.`]}),`
`,(0,_.jsxs)(t.li,{children:[(0,_.jsx)(t.code,{children:`partial`}),`에는 기본 설명이 없습니다. 실제 수치를 `,(0,_.jsx)(t.code,{children:`description`}),`으로 넣습니다.`]}),`
`,(0,_.jsx)(t.li,{children:`너비는 부모를 채웁니다.`}),`
`]}),`
`,(0,_.jsx)(t.h2,{id:`props`,children:`Props`}),`
`,(0,_.jsx)(o,{of:u})]})}function g(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,_.jsx)(t,{...e,children:(0,_.jsx)(h,{...e})}):h(e)}var _;function v(){return(v=e((()=>{_=t(),r(),a(),f(),m(),l()})))()}v();export{g as default};