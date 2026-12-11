import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{p as t,r as n,w as r,y as i}from"./blocks-XJwmpuIs.js";import{t as a}from"./jsx-runtime-MKhVqBIO.js";import{i as o,r as s}from"./react-DITjJg24.js";import{f as c,n as l,p as u,r as d}from"./iframe-C7glEa0_.js";import{r as f,t as p}from"./UsageGuidelines-xA3YIKGk.js";import{n as m,r as h}from"./DataState.showcase.stories-DeT5utwJ.js";import{n as g,r as _}from"./DataState.stories-Dm7i4YEL.js";function v(e){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...o(),...e.components};return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(t,{title:`Components/DataState/Usage`,id:`components-datastate-usage`,name:`Docs`}),`
`,(0,b.jsx)(r.h1,{id:`datastate`,children:`DataState`}),`
`,(0,b.jsx)(r.p,{children:`데이터 영역의 로딩·빈 결과·오류·접근 제한·일부 데이터 누락 상태를 안내합니다.`}),`
`,(0,b.jsx)(n,{of:g}),`
`,(0,b.jsx)(p,{names:[`data-state`]}),`
`,(0,b.jsx)(r.h2,{id:`사용-시점`,children:`사용 시점`}),`
`,(0,b.jsxs)(r.ul,{children:[`
`,(0,b.jsx)(r.li,{children:`표나 차트 같은 데이터 영역에 보여 줄 내용이 없거나 아직 준비되지 않았을 때, 그 자리에 둡니다.`}),`
`]}),`
`,(0,b.jsx)(r.h2,{id:`상태`,children:`상태`}),`
`,(0,b.jsx)(n,{of:m}),`
`,(0,b.jsxs)(r.table,{children:[(0,b.jsx)(r.thead,{children:(0,b.jsxs)(r.tr,{children:[(0,b.jsx)(r.th,{children:(0,b.jsx)(r.code,{children:`state`})}),(0,b.jsx)(r.th,{children:`뜻`}),(0,b.jsx)(r.th,{children:`기본 버튼`})]})}),(0,b.jsxs)(r.tbody,{children:[(0,b.jsxs)(r.tr,{children:[(0,b.jsx)(r.td,{children:(0,b.jsx)(r.code,{children:`loading`})}),(0,b.jsx)(r.td,{children:`불러오는 중`}),(0,b.jsx)(r.td,{children:`없음`})]}),(0,b.jsxs)(r.tr,{children:[(0,b.jsx)(r.td,{children:(0,b.jsx)(r.code,{children:`empty`})}),(0,b.jsx)(r.td,{children:`빈 상태 — 아직 수집된 데이터가 없음`}),(0,b.jsx)(r.td,{children:`수집 설정 확인`})]}),(0,b.jsxs)(r.tr,{children:[(0,b.jsx)(r.td,{children:(0,b.jsx)(r.code,{children:`no-results`})}),(0,b.jsx)(r.td,{children:`결과 없음 — 조회 조건에 맞는 데이터가 없음`}),(0,b.jsx)(r.td,{children:`조건 초기화`})]}),(0,b.jsxs)(r.tr,{children:[(0,b.jsx)(r.td,{children:(0,b.jsx)(r.code,{children:`error`})}),(0,b.jsx)(r.td,{children:`오류 — 데이터를 불러오지 못함`}),(0,b.jsx)(r.td,{children:`다시 시도`})]}),(0,b.jsxs)(r.tr,{children:[(0,b.jsx)(r.td,{children:(0,b.jsx)(r.code,{children:`no-access`})}),(0,b.jsx)(r.td,{children:`권한 없음`}),(0,b.jsx)(r.td,{children:`권한 안내`})]}),(0,b.jsxs)(r.tr,{children:[(0,b.jsx)(r.td,{children:(0,b.jsx)(r.code,{children:`partial`})}),(0,b.jsx)(r.td,{children:`일부만 표시 — 일부 데이터가 누락됨`}),(0,b.jsx)(r.td,{children:`누락 내역 확인`})]})]})]}),`
`,(0,b.jsxs)(r.ul,{children:[`
`,(0,b.jsxs)(r.li,{children:[`상태마다 기본 제목 · 설명 · 버튼 글자가 있습니다. `,(0,b.jsx)(r.code,{children:`title`}),` · `,(0,b.jsx)(r.code,{children:`description`}),` · `,(0,b.jsx)(r.code,{children:`actionLabel`}),`로 바꿀 수 있습니다.`]}),`
`,(0,b.jsxs)(r.li,{children:[(0,b.jsx)(r.code,{children:`description={null}`}),`이면 설명을 숨깁니다.`]}),`
`,(0,b.jsxs)(r.li,{children:[(0,b.jsx)(r.code,{children:`loading`}),`은 스켈레톤 막대와 문구를 보여 줍니다. 문구는 `,(0,b.jsx)(r.code,{children:`loadingLabel`}),`로 바꿉니다.`]}),`
`]}),`
`,(0,b.jsx)(r.h2,{id:`사용-예시`,children:`사용 예시`}),`
`,(0,b.jsx)(i,{language:`tsx`,code:`import { DataState } from '@jhsolution0408/platform-design-system';

{isLoading ? <DataState state="loading" />
: error ? <DataState state="error" onAction={refetch} />
: rows.length === 0 ? <DataState state="no-results" onAction={resetFilters} />
: <Table … />}`}),`
`,(0,b.jsx)(r.h2,{id:`접근성`,children:`접근성`}),`
`,(0,b.jsxs)(r.ul,{children:[`
`,(0,b.jsx)(r.li,{children:`상태가 바뀌면 화면 낭독기가 새 문구를 읽어 줍니다.`}),`
`,(0,b.jsx)(r.li,{children:`스켈레톤과 아이콘은 꾸밈으로 처리되어 화면 낭독기가 읽지 않습니다.`}),`
`]}),`
`,(0,b.jsx)(r.h2,{id:`사용-규칙`,children:`사용 규칙`}),`
`,(0,b.jsxs)(r.ul,{children:[`
`,(0,b.jsxs)(r.li,{children:[`버튼은 `,(0,b.jsx)(r.code,{children:`onAction`}),`(또는 `,(0,b.jsx)(r.code,{children:`action`}),`)을 넘길 때만 나타납니다. 할 일이 없으면 버튼을 두지 않습니다.`]}),`
`,(0,b.jsxs)(r.li,{children:[(0,b.jsx)(r.code,{children:`partial`}),`에는 기본 설명이 없습니다. 실제 수치를 `,(0,b.jsx)(r.code,{children:`description`}),`으로 넣습니다.`]}),`
`,(0,b.jsx)(r.li,{children:`너비는 부모를 채웁니다.`}),`
`]}),`
`,(0,b.jsx)(r.h2,{id:`props`,children:`Props`}),`
`,(0,b.jsx)(l,{of:c})]})}function y(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,b.jsx)(t,{...e,children:(0,b.jsx)(v,{...e})}):v(e)}var b;function x(){return(x=e((()=>{b=a(),s(),r(),d(),h(),_(),u(),f()})))()}x();export{y as default};