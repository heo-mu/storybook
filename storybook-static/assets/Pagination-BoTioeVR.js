import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-Cz1xIMnm.js";import{i as n,r}from"./react-DITjJg24.js";import{c as i,l as a,n as o,r as s,s as c}from"./blocks-CwCsYssH.js";import{a as l,i as u,o as d,s as f}from"./Pagination.options-CGqhBpM5.js";import{i as p,r as m,t as h}from"./Pagination.showcase.stories--Fan8vTR.js";function g(e){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,ul:`ul`,...n(),...e.components};return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(c,{title:`Components/Pagination/Usage`,id:`components-pagination-usage`,name:`Docs`}),`
`,(0,v.jsx)(t.h1,{id:`pagination`,children:`Pagination`}),`
`,(0,v.jsx)(t.p,{children:`여러 페이지로 나뉜 목록에서 현재 페이지를 표시하고 다른 페이지로 이동합니다.`}),`
`,(0,v.jsx)(s,{of:h}),`
`,(0,v.jsx)(t.h2,{id:`사용-시점`,children:`사용 시점`}),`
`,(0,v.jsxs)(t.ul,{children:[`
`,(0,v.jsx)(t.li,{children:`표나 목록의 내용이 여러 페이지로 나뉠 때 씁니다.`}),`
`]}),`
`,(0,v.jsx)(t.h2,{id:`종류`,children:`종류`}),`
`,(0,v.jsxs)(t.ul,{children:[`
`,(0,v.jsxs)(t.li,{children:[`크기는 `,(0,v.jsx)(t.code,{children:`size`}),`(`,(0,v.jsx)(t.code,{children:`sm`}),` · `,(0,v.jsx)(t.code,{children:`md`}),` · `,(0,v.jsx)(t.code,{children:`lg`}),`), 모서리는 `,(0,v.jsx)(t.code,{children:`shape`}),`(`,(0,v.jsx)(t.code,{children:`square`}),` · `,(0,v.jsx)(t.code,{children:`rounded`}),`)로 고릅니다. 기본은 `,(0,v.jsx)(t.code,{children:`sm`}),` · `,(0,v.jsx)(t.code,{children:`square`}),`입니다.`]}),`
`,(0,v.jsxs)(t.li,{children:[`한 번에 보이는 페이지 번호 수는 `,(0,v.jsx)(t.code,{children:`visiblePages`}),`로 정합니다. 기본은 5개입니다.`]}),`
`]}),`
`,(0,v.jsx)(t.h2,{id:`상태`,children:`상태`}),`
`,(0,v.jsx)(s,{of:m}),`
`,(0,v.jsxs)(t.ul,{children:[`
`,(0,v.jsx)(t.li,{children:`마우스를 올리거나 누르면 모양이 바뀝니다.`}),`
`,(0,v.jsx)(t.li,{children:`현재 페이지 번호는 선택 상태로 표시합니다.`}),`
`,(0,v.jsx)(t.li,{children:`첫 페이지에서는 이전 버튼이, 마지막 페이지에서는 다음 버튼이 비활성입니다.`}),`
`,(0,v.jsx)(t.li,{children:`키보드 포커스를 받으면 포커스 테두리가 보입니다.`}),`
`]}),`
`,(0,v.jsx)(t.h2,{id:`사용-예시`,children:`사용 예시`}),`
`,(0,v.jsx)(i,{language:`tsx`,code:`import { Pagination } from '@jhsolution0408/platform-design-system';

<Pagination totalPages={pageCount} page={page} onPageChange={setPage} />

// 크기 · 모양
<Pagination totalPages={20} size="md" shape="rounded" visiblePages={7} />`}),`
`,(0,v.jsxs)(t.ul,{children:[`
`,(0,v.jsx)(t.li,{children:`페이지 번호는 1부터 셉니다.`}),`
`,(0,v.jsxs)(t.li,{children:[`페이지가 많으면 현재 페이지를 가운데 두고 `,(0,v.jsx)(t.code,{children:`visiblePages`}),`개 번호만 보여 줍니다.`]}),`
`,(0,v.jsx)(t.li,{children:`생략 표시(…)와 처음 · 끝으로 가는 버튼은 없습니다.`}),`
`,(0,v.jsxs)(t.li,{children:[`현재 페이지를 바깥에서 관리하려면 `,(0,v.jsx)(t.code,{children:`page`}),`와 `,(0,v.jsx)(t.code,{children:`onPageChange`}),`를 함께 씁니다. 지정하지 않으면 `,(0,v.jsx)(t.code,{children:`defaultPage`}),`를 초깃값으로 사용해 내부에서 관리합니다.`]}),`
`]}),`
`,(0,v.jsx)(t.h2,{id:`접근성`,children:`접근성`}),`
`,(0,v.jsxs)(t.ul,{children:[`
`,(0,v.jsxs)(t.li,{children:[`화면 낭독기는 전체를 "페이지 이동" 영역으로 읽습니다. 다른 이름이 필요하면 `,(0,v.jsx)(t.code,{children:`aria-label`}),`로 바꿉니다.`]}),`
`,(0,v.jsx)(t.li,{children:`번호 버튼은 "3 페이지"처럼, 이동 버튼은 "이전 페이지" · "다음 페이지"로 읽습니다.`}),`
`,(0,v.jsx)(t.li,{children:`현재 페이지 번호는 화면 낭독기에 현재 페이지로 알려집니다.`}),`
`]}),`
`,(0,v.jsx)(t.h2,{id:`props`,children:`Props`}),`
`,(0,v.jsx)(t.h3,{id:`pagination-1`,children:`Pagination`}),`
`,(0,v.jsx)(o,{of:u}),`
`,(0,v.jsx)(t.h3,{id:`paginationitem--paginationcontrol`,children:`PaginationItem · PaginationControl`}),`
`,(0,v.jsxs)(t.p,{children:[(0,v.jsx)(t.code,{children:`Pagination`}),`이 안에서 그리는 부품입니다. 직접 쓰지 않고 `,(0,v.jsx)(t.code,{children:`Pagination`}),`을 씁니다.`]}),`
`,(0,v.jsx)(o,{of:d}),`
`,(0,v.jsx)(o,{of:l})]})}function _(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,v.jsx)(t,{...e,children:(0,v.jsx)(g,{...e})}):g(e)}var v;function y(){return(y=e((()=>{v=t(),r(),a(),p(),f()})))()}y();export{_ as default};