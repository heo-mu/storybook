import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{p as t,r as n,w as r,y as i}from"./blocks-XJwmpuIs.js";import{t as a}from"./jsx-runtime-MKhVqBIO.js";import{i as o,r as s}from"./react-DITjJg24.js";import{Bt as c,Ft as l,It as u,Lt as d,n as f,r as p,zt as m}from"./iframe-C7glEa0_.js";import{r as h,t as g}from"./UsageGuidelines-xA3YIKGk.js";import{i as _,r as v,t as y}from"./Navigation.showcase.stories-Br7X06db.js";function b(e){let r={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...o(),...e.components};return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(t,{title:`Components/Navigation/Usage`,id:`components-navigation-usage`,name:`Docs`}),`
`,(0,S.jsx)(r.h1,{id:`navigation`,children:`Navigation`}),`
`,(0,S.jsx)(r.p,{children:`화면의 주요 페이지로 이동하는 사이드 내비게이션입니다. 링크와 펼칠 수 있는 메뉴 그룹으로 구성합니다.`}),`
`,(0,S.jsx)(n,{of:v}),`
`,(0,S.jsx)(g,{names:[`navigation`]}),`
`,(0,S.jsx)(r.h2,{id:`사용-시점`,children:`사용 시점`}),`
`,(0,S.jsxs)(r.table,{children:[(0,S.jsx)(r.thead,{children:(0,S.jsxs)(r.tr,{children:[(0,S.jsx)(r.th,{children:`컴포넌트`}),(0,S.jsx)(r.th,{children:`쓰임`})]})}),(0,S.jsxs)(r.tbody,{children:[(0,S.jsxs)(r.tr,{children:[(0,S.jsx)(r.td,{children:(0,S.jsx)(r.code,{children:`Navigation`})}),(0,S.jsxs)(r.td,{children:[`메뉴 전체를 감싸는 틀. 메뉴 위에 로고 등을 `,(0,S.jsx)(r.code,{children:`header`}),`로 둘 수 있습니다`]})]}),(0,S.jsxs)(r.tr,{children:[(0,S.jsx)(r.td,{children:(0,S.jsx)(r.code,{children:`NavLink`})}),(0,S.jsx)(r.td,{children:`누르면 바로 페이지로 이동하는 첫 단계 메뉴`})]}),(0,S.jsxs)(r.tr,{children:[(0,S.jsx)(r.td,{children:(0,S.jsx)(r.code,{children:`NavGroup`})}),(0,S.jsx)(r.td,{children:`눌러서 펼치고 접는 메뉴 그룹`})]}),(0,S.jsxs)(r.tr,{children:[(0,S.jsx)(r.td,{children:(0,S.jsx)(r.code,{children:`NavChild`})}),(0,S.jsxs)(r.td,{children:[(0,S.jsx)(r.code,{children:`NavGroup`}),` 안의 하위 메뉴`]})]})]})]}),`
`,(0,S.jsx)(r.h2,{id:`상태`,children:`상태`}),`
`,(0,S.jsxs)(r.ul,{children:[`
`,(0,S.jsx)(r.li,{children:`마우스를 올리면 모양이 바뀝니다. 누를 때의 모양은 마우스를 올렸을 때와 같습니다.`}),`
`,(0,S.jsxs)(r.li,{children:[(0,S.jsx)(r.code,{children:`NavLink`}),` · `,(0,S.jsx)(r.code,{children:`NavChild`}),`에 `,(0,S.jsx)(r.code,{children:`selected`}),`를 주면 현재 페이지로 강조됩니다.`]}),`
`,(0,S.jsxs)(r.li,{children:[(0,S.jsx)(r.code,{children:`NavGroup`}),`을 펼치면 화살표가 위쪽으로 바뀌고 하위 메뉴가 보입니다.`]}),`
`,(0,S.jsx)(r.li,{children:`키보드 포커스를 받으면 항목 안쪽에 포커스 테두리가 보입니다.`}),`
`,(0,S.jsx)(r.li,{children:`긴 메뉴 이름은 줄을 바꿔 보여 줍니다.`}),`
`]}),`
`,(0,S.jsx)(r.h2,{id:`움직임`,children:`움직임`}),`
`,(0,S.jsx)(n,{of:y}),`
`,(0,S.jsxs)(r.ul,{children:[`
`,(0,S.jsx)(r.li,{children:`메뉴 그룹을 누르면 하위 메뉴가 실제 높이만큼 아래로 펼쳐지고, 아래쪽 메뉴가 함께 내려갑니다. 다시 누르면 위로 접히고 아래 메뉴가 올라옵니다.`}),`
`,(0,S.jsx)(r.li,{children:`화살표는 펼치는 동안 위쪽으로, 접는 동안 아래쪽으로 함께 돕니다. 짧고 부드러운 움직임이며 튕기거나 커지지 않습니다.`}),`
`,(0,S.jsx)(r.li,{children:`빠르게 여러 번 누르거나 펼치는 도중에 다시 눌러도 지금 높이에서 방향을 바꿔 마지막으로 누른 상태로 끝납니다. 긴 메뉴 이름이 줄을 바꿔도 높이가 맞춰집니다.`}),`
`,(0,S.jsx)(r.li,{children:`접히기 시작하면 하위 메뉴는 Tab으로 들어갈 수 없고, 하위 메뉴에 있던 포커스는 그룹 버튼으로 옮겨집니다. 다 접히면 화면과 화면 낭독기에서 숨겨집니다.`}),`
`,(0,S.jsx)(r.li,{children:`운영체제에서 움직임 줄이기를 설정하면 움직이지 않고 바로 펼치고 접습니다.`}),`
`]}),`
`,(0,S.jsx)(r.h2,{id:`사용-예시`,children:`사용 예시`}),`
`,(0,S.jsx)(i,{language:`tsx`,code:`import { Navigation, NavGroup, NavChild, NavLink } from '@jhsolution0408/platform-design-system';

<Navigation aria-label="주 메뉴" header={<Logo />} style={{ width: 240 }}>
<NavGroup label="에너지 관리" icon={<ChartIcon />} defaultExpanded>
  <NavChild href="/energy/usage">사용량</NavChild>
  <NavChild href="/energy/saving" selected>에너지 절약</NavChild>
</NavGroup>
<NavLink href="/dashboard" icon={<HomeIcon />}>대시보드</NavLink>
</Navigation>`}),`
`,(0,S.jsxs)(r.ul,{children:[`
`,(0,S.jsxs)(r.li,{children:[`메뉴 항목은 `,(0,S.jsx)(r.code,{children:`Navigation`}),`의 너비를 꽉 채웁니다. 너비는 화면 배치에서 정합니다(예시는 240px).`]}),`
`,(0,S.jsxs)(r.li,{children:[`메뉴 앞 아이콘은 `,(0,S.jsx)(r.code,{children:`icon`}),`으로 넘깁니다.`]}),`
`,(0,S.jsxs)(r.li,{children:[`그룹을 처음부터 펼쳐 두려면 `,(0,S.jsx)(r.code,{children:`defaultExpanded`}),`를 씁니다. 펼침을 바깥에서 관리하려면 `,(0,S.jsx)(r.code,{children:`expanded`}),`와 `,(0,S.jsx)(r.code,{children:`onExpandedChange`}),`를 씁니다.`]}),`
`]}),`
`,(0,S.jsx)(r.h2,{id:`접근성`,children:`접근성`}),`
`,(0,S.jsxs)(r.ul,{children:[`
`,(0,S.jsxs)(r.li,{children:[(0,S.jsx)(r.code,{children:`Navigation`}),`에 `,(0,S.jsx)(r.code,{children:`aria-label`}),`로 메뉴 이름(예: "주 메뉴")을 붙이면 화면 낭독기가 메뉴를 구분할 수 있습니다.`]}),`
`,(0,S.jsxs)(r.li,{children:[(0,S.jsx)(r.code,{children:`selected`}),` 항목은 화면 낭독기에 현재 페이지로 알려집니다.`]}),`
`,(0,S.jsx)(r.li,{children:`메뉴 그룹은 버튼이며, 펼침 여부가 화면 낭독기에 알려집니다.`}),`
`]}),`
`,(0,S.jsxs)(r.table,{children:[(0,S.jsx)(r.thead,{children:(0,S.jsxs)(r.tr,{children:[(0,S.jsx)(r.th,{children:`키`}),(0,S.jsx)(r.th,{children:`동작`})]})}),(0,S.jsxs)(r.tbody,{children:[(0,S.jsxs)(r.tr,{children:[(0,S.jsx)(r.td,{children:`Tab · Shift+Tab`}),(0,S.jsx)(r.td,{children:`메뉴 항목 사이 이동(접힌 그룹의 하위 메뉴는 건너뜀)`})]}),(0,S.jsxs)(r.tr,{children:[(0,S.jsx)(r.td,{children:`Enter · Space (그룹)`}),(0,S.jsx)(r.td,{children:`펼치기 · 접기`})]}),(0,S.jsxs)(r.tr,{children:[(0,S.jsx)(r.td,{children:`Enter (링크)`}),(0,S.jsx)(r.td,{children:`페이지 이동`})]})]})]}),`
`,(0,S.jsx)(r.h2,{id:`props`,children:`Props`}),`
`,(0,S.jsx)(r.h3,{id:`navigation-1`,children:`Navigation`}),`
`,(0,S.jsx)(f,{of:m}),`
`,(0,S.jsx)(r.h3,{id:`navlink--navgroup--navchild`,children:`NavLink · NavGroup · NavChild`}),`
`,(0,S.jsx)(f,{of:d}),`
`,(0,S.jsx)(f,{of:u}),`
`,(0,S.jsx)(f,{of:l})]})}function x(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,S.jsx)(t,{...e,children:(0,S.jsx)(b,{...e})}):b(e)}var S;function C(){return(C=e((()=>{S=a(),s(),r(),p(),_(),c(),h()})))()}C();export{x as default};