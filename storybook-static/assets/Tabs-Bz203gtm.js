import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t,i as n,t as r}from"./Tabs-B8TKJnNq.js";import{n as i}from"./iframe-Cz1xIMnm.js";import{i as a,r as o}from"./react-DITjJg24.js";import{c as s,l as c,n as l,r as u,s as d}from"./blocks-CwCsYssH.js";import{i as f,n as p,t as m}from"./Tabs.showcase.stories-BN_uIOJC.js";function h(e){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...a(),...e.components};return(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(d,{title:`Components/Tabs/Usage`,id:`components-tabs-usage`,name:`Docs`}),`
`,(0,_.jsx)(t.h1,{id:`tabs`,children:`Tabs`}),`
`,(0,_.jsx)(t.p,{children:`같은 화면의 관련 콘텐츠를 구분하고 탭을 선택해 전환합니다.`}),`
`,(0,_.jsx)(u,{of:m}),`
`,(0,_.jsx)(t.h2,{id:`사용-시점`,children:`사용 시점`}),`
`,(0,_.jsxs)(t.ul,{children:[`
`,(0,_.jsx)(t.li,{children:`주문 상태처럼 같은 화면 안에서 내용을 나눠 보여 줄 때 씁니다.`}),`
`,(0,_.jsxs)(t.li,{children:[(0,_.jsx)(t.code,{children:`Tabs`}),` 안에 탭 목록 `,(0,_.jsx)(t.code,{children:`TabList`}),`와 탭 `,(0,_.jsx)(t.code,{children:`Tab`}),`, 탭마다 내용 `,(0,_.jsx)(t.code,{children:`TabPanel`}),`을 넣습니다.`]}),`
`]}),`
`,(0,_.jsx)(t.h2,{id:`종류`,children:`종류`}),`
`,(0,_.jsxs)(t.table,{children:[(0,_.jsx)(t.thead,{children:(0,_.jsxs)(t.tr,{children:[(0,_.jsx)(t.th,{children:(0,_.jsx)(t.code,{children:`appearance`})}),(0,_.jsx)(t.th,{children:`모양`})]})}),(0,_.jsxs)(t.tbody,{children:[(0,_.jsxs)(t.tr,{children:[(0,_.jsxs)(t.td,{children:[(0,_.jsx)(t.code,{children:`line`}),` (기본)`]}),(0,_.jsx)(t.td,{children:`탭 아래로 선이 이어지고, 선택된 탭의 밑줄이 강조됩니다`})]}),(0,_.jsxs)(t.tr,{children:[(0,_.jsx)(t.td,{children:(0,_.jsx)(t.code,{children:`filled`})}),(0,_.jsx)(t.td,{children:`탭마다 배경이 있고, 선택된 탭의 배경이 강조됩니다`})]})]})]}),`
`,(0,_.jsxs)(t.ul,{children:[`
`,(0,_.jsxs)(t.li,{children:[(0,_.jsx)(t.code,{children:`variant`}),`(`,(0,_.jsx)(t.code,{children:`primary`}),` · `,(0,_.jsx)(t.code,{children:`secondary`}),`)로 선택된 탭의 색을 고릅니다.`]}),`
`,(0,_.jsxs)(t.li,{children:[`크기는 `,(0,_.jsx)(t.code,{children:`size`}),`(`,(0,_.jsx)(t.code,{children:`sm`}),` · `,(0,_.jsx)(t.code,{children:`md`}),` · `,(0,_.jsx)(t.code,{children:`lg`}),`)로 고릅니다. 기본은 `,(0,_.jsx)(t.code,{children:`sm`}),`입니다.`]}),`
`,(0,_.jsxs)(t.li,{children:[(0,_.jsx)(t.code,{children:`filled`}),` 탭은 `,(0,_.jsx)(t.code,{children:`shape`}),`(`,(0,_.jsx)(t.code,{children:`square`}),` · `,(0,_.jsx)(t.code,{children:`rounded`}),`)로 모서리 모양을 고릅니다.`]}),`
`,(0,_.jsx)(t.li,{children:`탭은 간격 없이 나란히 놓입니다.`}),`
`]}),`
`,(0,_.jsx)(t.h2,{id:`상태`,children:`상태`}),`
`,(0,_.jsx)(u,{of:p}),`
`,(0,_.jsxs)(t.ul,{children:[`
`,(0,_.jsx)(t.li,{children:`마우스를 올리거나 누르면 모양이 바뀝니다.`}),`
`,(0,_.jsx)(t.li,{children:`선택된 탭은 배경 또는 밑줄로 강조합니다.`}),`
`,(0,_.jsxs)(t.li,{children:[(0,_.jsx)(t.code,{children:`Tab`}),`의 `,(0,_.jsx)(t.code,{children:`disabled`}),`이면 고를 수 없고, 방향키로 옮길 때도 건너뜁니다.`]}),`
`,(0,_.jsx)(t.li,{children:`키보드 포커스를 받으면 탭과 탭 패널에 포커스 테두리가 보입니다.`}),`
`]}),`
`,(0,_.jsx)(t.h2,{id:`사용-예시`,children:`사용 예시`}),`
`,(0,_.jsx)(s,{language:`tsx`,code:`import { Tabs, TabList, Tab, TabPanel } from '@jhsolution0408/platform-design-system';

<Tabs appearance="line" selectedKey={tab} onSelectionChange={setTab}>
<TabList aria-label="주문 상태">
  <Tab id="all">전체</Tab>
  <Tab id="paid">결제 완료</Tab>
  <Tab id="canceled" disabled>취소</Tab>
</TabList>
<TabPanel id="all">…</TabPanel>
<TabPanel id="paid">…</TabPanel>
<TabPanel id="canceled">…</TabPanel>
</Tabs>

// 채운 둥근 탭 (Secondary · md)
<Tabs appearance="filled" shape="rounded" variant="secondary" size="md">…</Tabs>`}),`
`,(0,_.jsxs)(t.ul,{children:[`
`,(0,_.jsxs)(t.li,{children:[(0,_.jsx)(t.code,{children:`Tab`}),`과 `,(0,_.jsx)(t.code,{children:`TabPanel`}),`은 같은 `,(0,_.jsx)(t.code,{children:`id`}),`로 짝을 짓습니다.`]}),`
`,(0,_.jsxs)(t.li,{children:[`처음 선택할 탭은 `,(0,_.jsx)(t.code,{children:`defaultSelectedKey`}),`로 정합니다. 선택을 바깥에서 관리하려면 `,(0,_.jsx)(t.code,{children:`selectedKey`}),`와 `,(0,_.jsx)(t.code,{children:`onSelectionChange`}),`를 씁니다.`]}),`
`,(0,_.jsxs)(t.li,{children:[(0,_.jsx)(t.code,{children:`TabPanel`}),`에는 따로 꾸밈이 없습니다. 내용의 여백 등은 직접 정합니다.`]}),`
`]}),`
`,(0,_.jsx)(t.h2,{id:`접근성`,children:`접근성`}),`
`,(0,_.jsxs)(t.ul,{children:[`
`,(0,_.jsxs)(t.li,{children:[(0,_.jsx)(t.code,{children:`TabList`}),`에는 `,(0,_.jsx)(t.code,{children:`aria-label`}),`로 탭 목록의 이름을 붙입니다.`]}),`
`,(0,_.jsx)(t.li,{children:`← → 방향키로 탭을 옮기고, Home · End로 처음과 끝 탭으로 갑니다.`}),`
`,(0,_.jsxs)(t.li,{children:[`방향키로 옮기면 바로 선택됩니다. 내용이 무거우면 `,(0,_.jsx)(t.code,{children:`keyboardActivation="manual"`}),`로 바꿔 Enter · Space를 눌러야 선택되게 합니다.`]}),`
`]}),`
`,(0,_.jsx)(t.h2,{id:`props`,children:`Props`}),`
`,(0,_.jsx)(t.h3,{id:`tabs-1`,children:`Tabs`}),`
`,(0,_.jsx)(l,{of:n}),`
`,(0,_.jsx)(t.h3,{id:`tab`,children:`Tab`}),`
`,(0,_.jsx)(l,{of:r})]})}function g(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,_.jsx)(t,{...e,children:(0,_.jsx)(h,{...e})}):h(e)}var _;function v(){return(v=e((()=>{_=i(),o(),c(),f(),t()})))()}v();export{g as default};