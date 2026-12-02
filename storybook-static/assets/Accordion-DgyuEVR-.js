import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,r as n,t as r}from"./Accordion-CaQrfQcM.js";import{n as i}from"./iframe-Cq_5q5OW.js";import{i as a,r as o}from"./react-DITjJg24.js";import{c as s,l as c,n as l,r as u,u as d}from"./blocks-BEAjVHaw.js";import{i as f,n as p,r as m}from"./Accordion.showcase.stories-NeJYV58U.js";import{r as h,t as g}from"./UsageGuidelines-Dc9Ru1EW.js";function _(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...a(),...e.components};return(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(s,{title:`Components/Accordion/Usage`,id:`components-accordion-usage`,name:`Docs`}),`
`,(0,y.jsx)(n.h1,{id:`accordion`,children:`Accordion`}),`
`,(0,y.jsx)(n.p,{children:`관련 콘텐츠를 접고 펼쳐 필요한 정보부터 확인할 수 있는 컴포넌트입니다.`}),`
`,(0,y.jsx)(u,{of:m}),`
`,(0,y.jsx)(g,{names:[`accordion`]}),`
`,(0,y.jsx)(n.h2,{id:`사용-시점`,children:`사용 시점`}),`
`,(0,y.jsxs)(n.table,{children:[(0,y.jsx)(n.thead,{children:(0,y.jsxs)(n.tr,{children:[(0,y.jsx)(n.th,{children:`컴포넌트`}),(0,y.jsx)(n.th,{children:`쓰임`})]})}),(0,y.jsxs)(n.tbody,{children:[(0,y.jsxs)(n.tr,{children:[(0,y.jsx)(n.td,{children:(0,y.jsx)(n.code,{children:`Accordion`})}),(0,y.jsx)(n.td,{children:`항목을 묶고 크기와 펼침을 함께 관리합니다.`})]}),(0,y.jsxs)(n.tr,{children:[(0,y.jsx)(n.td,{children:(0,y.jsx)(n.code,{children:`AccordionItem`})}),(0,y.jsx)(n.td,{children:`제목과 내용으로 된 항목 하나. 단독으로도 쓸 수 있습니다.`})]})]})]}),`
`,(0,y.jsx)(n.h2,{id:`종류`,children:`종류`}),`
`,(0,y.jsxs)(n.ul,{children:[`
`,(0,y.jsxs)(n.li,{children:[`크기는 `,(0,y.jsx)(n.code,{children:`Accordion`}),`의 `,(0,y.jsx)(n.code,{children:`size`}),`(`,(0,y.jsx)(n.code,{children:`md`}),` · `,(0,y.jsx)(n.code,{children:`sm`}),`)로 고릅니다. 모든 항목에 같이 적용됩니다.`]}),`
`,(0,y.jsxs)(n.li,{children:[`항목에 `,(0,y.jsx)(n.code,{children:`description`}),`을 넣으면 제목 아래에 설명이 보입니다.`]}),`
`,(0,y.jsxs)(n.li,{children:[`항목 아래 구분선은 기본으로 보이며 `,(0,y.jsx)(n.code,{children:`divider={false}`}),`로 숨깁니다. 펼친 항목은 내용 아래에도 구분선이 하나 더 보입니다.`]}),`
`]}),`
`,(0,y.jsx)(n.h2,{id:`상태`,children:`상태`}),`
`,(0,y.jsxs)(n.ul,{children:[`
`,(0,y.jsx)(n.li,{children:`마우스를 올리면 배경과 구분선 색이 바뀝니다.`}),`
`,(0,y.jsx)(n.li,{children:`펼친 항목은 화살표가 위를 향하고, 제목이 굵어지며 제목 아래 구분선이 진해집니다. 내용 아래 구분선은 기본 색 그대로입니다.`}),`
`,(0,y.jsxs)(n.li,{children:[(0,y.jsx)(n.code,{children:`disabled`}),`이면 펼칠 수 없고 키보드 포커스를 받지 않습니다.`]}),`
`,(0,y.jsx)(n.li,{children:`제목 영역의 모서리는 모든 상태에서 직각입니다. 배경이 칠해지는 마우스 올림 · 비활성 상태도 같습니다.`}),`
`,(0,y.jsx)(n.li,{children:`키보드 포커스를 받으면 제목 안쪽에 포커스 테두리가 보입니다.`}),`
`]}),`
`,(0,y.jsx)(n.h2,{id:`움직임`,children:`움직임`}),`
`,(0,y.jsx)(u,{of:p}),`
`,(0,y.jsxs)(n.ul,{children:[`
`,(0,y.jsx)(n.li,{children:`제목을 누르면 내용 영역이 실제 내용 높이만큼 부드럽게 펼쳐지고 접히며, 아래 항목이 함께 움직이고 화살표가 돌아갑니다.`}),`
`,(0,y.jsx)(n.li,{children:`짧은 움직임이라 연속으로 눌러도 마지막으로 누른 상태로 끝납니다. 내용 길이가 달라도, 펼친 뒤 내용이 바뀌어도 높이가 맞춰집니다.`}),`
`,(0,y.jsx)(n.li,{children:`비활성 항목은 반응하지 않습니다.`}),`
`,(0,y.jsx)(n.li,{children:`운영체제에서 움직임 줄이기를 설정하면 움직이지 않고 바로 펼치거나 접습니다.`}),`
`]}),`
`,(0,y.jsx)(n.h2,{id:`사용-예시`,children:`사용 예시`}),`
`,(0,y.jsx)(c,{language:`tsx`,code:`import { Accordion, AccordionItem } from '@jhsolution0408/platform-design-system';

<Accordion defaultExpandedKeys={['advanced']}>
<AccordionItem id="basic" title="기본 설정">…</AccordionItem>
<AccordionItem id="advanced" title="고급 설정" description="알림과 수집 조건을 설정합니다.">…</AccordionItem>
<AccordionItem id="lab" title="실험 기능" disabled>…</AccordionItem>
</Accordion>`}),`
`,(0,y.jsxs)(n.ul,{children:[`
`,(0,y.jsxs)(n.li,{children:[`처음에 펼칠 항목은 `,(0,y.jsx)(n.code,{children:`defaultExpandedKeys`}),`에 항목의 `,(0,y.jsx)(n.code,{children:`id`}),`로 넘깁니다.`]}),`
`,(0,y.jsx)(n.li,{children:`아코디언은 부모 너비를 채웁니다.`}),`
`]}),`
`,(0,y.jsx)(n.h2,{id:`접근성`,children:`접근성`}),`
`,(0,y.jsxs)(n.ul,{children:[`
`,(0,y.jsx)(n.li,{children:`제목은 버튼이라 Tab으로 이동하고, Enter 또는 Space로 펼치거나 접습니다. 비활성 항목은 건너뜁니다.`}),`
`,(0,y.jsxs)(n.li,{children:[`제목은 기본으로 `,(0,y.jsx)(n.code,{children:`h3`}),` 제목 요소이며, 페이지 구조에 맞게 `,(0,y.jsx)(n.code,{children:`headingLevel`}),`로 바꿀 수 있습니다.`]}),`
`]}),`
`,(0,y.jsx)(n.h2,{id:`사용-규칙`,children:`사용 규칙`}),`
`,(0,y.jsxs)(n.ul,{children:[`
`,(0,y.jsx)(n.li,{children:`기본은 한 번에 한 항목만 펼칩니다. 다른 항목을 펼치면 앞의 항목이 접힙니다.`}),`
`,(0,y.jsxs)(n.li,{children:[`여러 항목을 비교해야 하는 화면에서만 `,(0,y.jsx)(n.code,{children:`allowsMultipleExpanded`}),`로 여러 개를 펼칩니다.`]}),`
`,(0,y.jsxs)(n.li,{children:[`펼친 항목을 직접 관리하려면 `,(0,y.jsx)(n.code,{children:`expandedKeys`}),`와 `,(0,y.jsx)(n.code,{children:`onExpandedChange`}),`를 함께 씁니다. 초기 상태만 정하려면 `,(0,y.jsx)(n.code,{children:`defaultExpandedKeys`}),`를 씁니다.`]}),`
`,(0,y.jsxs)(n.li,{children:[(0,y.jsx)(n.code,{children:`AccordionItem`}),`을 단독으로 쓸 때는 `,(0,y.jsx)(n.code,{children:`expanded`}),` · `,(0,y.jsx)(n.code,{children:`defaultExpanded`}),`로 펼침을 정합니다.`]}),`
`]}),`
`,(0,y.jsx)(n.h2,{id:`props`,children:`Props`}),`
`,(0,y.jsx)(n.h3,{id:`accordion-1`,children:`Accordion`}),`
`,(0,y.jsx)(l,{of:r}),`
`,(0,y.jsx)(n.h3,{id:`accordionitem`,children:`AccordionItem`}),`
`,(0,y.jsx)(l,{of:t})]})}function v(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,y.jsx)(t,{...e,children:(0,y.jsx)(_,{...e})}):_(e)}var y;function b(){return(b=e((()=>{y=i(),o(),d(),f(),n(),h()})))()}b();export{v as default};