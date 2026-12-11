import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{p as t,r as n,w as r,y as i}from"./blocks-XJwmpuIs.js";import{t as a}from"./jsx-runtime-MKhVqBIO.js";import{i as o,r as s}from"./react-DITjJg24.js";import{Gt as c,Kt as l,Wt as u,n as d,r as f}from"./iframe-C7glEa0_.js";import{r as p,t as m}from"./UsageGuidelines-xA3YIKGk.js";import{i as h,n as g,r as _}from"./Breadcrumb.showcase.stories-C-FWSFpM.js";function v(e){let r={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...o(),...e.components};return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(t,{title:`Components/Breadcrumb/Usage`,id:`components-breadcrumb-usage`,name:`Docs`}),`
`,(0,b.jsx)(r.h1,{id:`breadcrumb`,children:`Breadcrumb`}),`
`,(0,b.jsx)(r.p,{children:`홈에서 현재 페이지까지의 계층 경로를 표시하고 상위 페이지로 이동할 수 있게 합니다.`}),`
`,(0,b.jsx)(n,{of:_}),`
`,(0,b.jsx)(m,{names:[`breadcrumb`]}),`
`,(0,b.jsx)(r.h2,{id:`사용-시점`,children:`사용 시점`}),`
`,(0,b.jsxs)(r.ul,{children:[`
`,(0,b.jsx)(r.li,{children:`메뉴 단계가 깊은 화면에서 지금 위치를 알려 줄 때 씁니다.`}),`
`,(0,b.jsx)(r.li,{children:`경로의 맨 앞은 홈 아이콘이고, 맨 끝은 현재 페이지입니다.`}),`
`]}),`
`,(0,b.jsx)(r.h2,{id:`종류`,children:`종류`}),`
`,(0,b.jsxs)(r.table,{children:[(0,b.jsx)(r.thead,{children:(0,b.jsxs)(r.tr,{children:[(0,b.jsx)(r.th,{children:(0,b.jsx)(r.code,{children:`layout`})}),(0,b.jsx)(r.th,{children:`모양`})]})}),(0,b.jsxs)(r.tbody,{children:[(0,b.jsxs)(r.tr,{children:[(0,b.jsxs)(r.td,{children:[(0,b.jsx)(r.code,{children:`full`}),` (기본)`]}),(0,b.jsx)(r.td,{children:`홈부터 현재 페이지까지 경로를 모두 보여 줍니다`})]}),(0,b.jsxs)(r.tr,{children:[(0,b.jsx)(r.td,{children:(0,b.jsx)(r.code,{children:`collapsed`})}),(0,b.jsx)(r.td,{children:`홈 · … · 상위 페이지 · 현재 페이지만 보여 주고, 나머지 경로는 … 메뉴에 넣습니다`})]})]})]}),`
`,(0,b.jsxs)(r.ul,{children:[`
`,(0,b.jsxs)(r.li,{children:[`크기는 `,(0,b.jsx)(r.code,{children:`size`}),`(`,(0,b.jsx)(r.code,{children:`md`}),` · `,(0,b.jsx)(r.code,{children:`sm`}),`)로 고릅니다. 기본은 `,(0,b.jsx)(r.code,{children:`md`}),`입니다.`]}),`
`,(0,b.jsxs)(r.li,{children:[(0,b.jsx)(r.code,{children:`collapsed`}),`에서 `,(0,b.jsx)(r.code,{children:`showParent`}),`를 끄면 상위 페이지도 … 메뉴로 들어갑니다.`]}),`
`,(0,b.jsxs)(r.li,{children:[(0,b.jsx)(r.code,{children:`full`}),`은 경로가 끊기지 않도록 항상 전체 경로를 보여 줍니다. `,(0,b.jsx)(r.code,{children:`showParent`}),`는 `,(0,b.jsx)(r.code,{children:`collapsed`}),`에만 적용됩니다.`]}),`
`]}),`
`,(0,b.jsx)(r.h2,{id:`상태`,children:`상태`}),`
`,(0,b.jsx)(n,{of:g}),`
`,(0,b.jsxs)(r.ul,{children:[`
`,(0,b.jsx)(r.li,{children:`마우스를 올리거나 누르면 항목의 모양이 바뀝니다.`}),`
`,(0,b.jsx)(r.li,{children:`현재 페이지 항목은 강조된 모양이고, 누를 수 없습니다.`}),`
`,(0,b.jsx)(r.li,{children:`키보드 포커스를 받으면 포커스 테두리가 보입니다.`}),`
`,(0,b.jsx)(r.li,{children:`접힌 경로 메뉴는 짧게 나타나며 열리고, 닫을 때도 짧게 사라집니다. 동작 줄이기를 켜면 바로 열리고 닫힙니다.`}),`
`]}),`
`,(0,b.jsx)(r.h2,{id:`사용-예시`,children:`사용 예시`}),`
`,(0,b.jsx)(i,{language:`tsx`,code:`import { Breadcrumb } from '@jhsolution0408/platform-design-system';

<Breadcrumb
homeHref="/"
items={[
  { label: '에너지 관리', href: '/energy' },
  { label: '에너지 절약', href: '/energy/saving' },
  { label: '프로그램 목록', href: '/energy/saving/programs' },
]}
current="프로그램 등록"
/>

// 경로가 길면 접습니다 — 홈 · … · 상위 페이지 · 지금 페이지
<Breadcrumb layout="collapsed" items={items} current="프로그램 등록" />`}),`
`,(0,b.jsxs)(r.ul,{children:[`
`,(0,b.jsxs)(r.li,{children:[(0,b.jsx)(r.code,{children:`items`}),`에는 맨 위 단계부터 현재 페이지의 바로 위 페이지까지 순서대로 넣습니다.`]}),`
`,(0,b.jsxs)(r.li,{children:[`현재 페이지 이름은 `,(0,b.jsx)(r.code,{children:`current`}),`로 넘깁니다.`]}),`
`,(0,b.jsxs)(r.li,{children:[(0,b.jsx)(r.code,{children:`href`}),`가 없는 경로는 버튼이 되고, 누르면 `,(0,b.jsx)(r.code,{children:`onAction`}),`이 그 경로의 `,(0,b.jsx)(r.code,{children:`id`}),`로 호출됩니다.`]}),`
`,(0,b.jsxs)(r.li,{children:[`… 메뉴는 버튼 바로 아래에 `,(0,b.jsx)(r.a,{href:`?path=/docs/components-dropdownmenu-usage--docs`,children:`DropdownMenu`}),`로 열립니다.`]}),`
`]}),`
`,(0,b.jsx)(r.h2,{id:`접근성`,children:`접근성`}),`
`,(0,b.jsxs)(r.ul,{children:[`
`,(0,b.jsxs)(r.li,{children:[`화면 낭독기는 전체를 "이동 경로" 영역으로 읽습니다. 다른 이름이 필요하면 `,(0,b.jsx)(r.code,{children:`aria-label`}),`로 바꿉니다.`]}),`
`,(0,b.jsxs)(r.li,{children:[`홈은 아이콘만 보이고, 화면 낭독기는 "홈"으로 읽습니다. 다른 말은 `,(0,b.jsx)(r.code,{children:`homeLabel`}),`로 바꿉니다.`]}),`
`,(0,b.jsxs)(r.li,{children:[`… 버튼은 "중간 경로 보기"로 읽습니다. 다른 말은 `,(0,b.jsx)(r.code,{children:`moreLabel`}),`로 바꿉니다.`]}),`
`,(0,b.jsx)(r.li,{children:`현재 페이지는 화면 낭독기에 현재 페이지로 알려집니다.`}),`
`]}),`
`,(0,b.jsx)(r.h2,{id:`props`,children:`Props`}),`
`,(0,b.jsx)(r.h3,{id:`breadcrumb-1`,children:`Breadcrumb`}),`
`,(0,b.jsx)(d,{of:u}),`
`,(0,b.jsx)(r.h3,{id:`breadcrumbitem`,children:`BreadcrumbItem`}),`
`,(0,b.jsxs)(r.p,{children:[(0,b.jsx)(r.code,{children:`Breadcrumb`}),`이 안에서 그리는 부품입니다. 직접 쓰지 않고 `,(0,b.jsx)(r.code,{children:`Breadcrumb`}),`을 씁니다.`]}),`
`,(0,b.jsx)(d,{of:c})]})}function y(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,b.jsx)(t,{...e,children:(0,b.jsx)(v,{...e})}):v(e)}var b;function x(){return(x=e((()=>{b=a(),s(),r(),f(),h(),l(),p()})))()}x();export{y as default};