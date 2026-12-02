import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-Cq_5q5OW.js";import{i as n,r}from"./react-DITjJg24.js";import{c as i,l as a,n as o,r as s,u as c}from"./blocks-BEAjVHaw.js";import{r as l,t as u}from"./UsageGuidelines-Dc9Ru1EW.js";import{a as d,i as f,n as p,o as m,r as h,t as g}from"./Chart-q-Tjsu4o.js";import{a as _,i as v,n as y,o as b,r as x}from"./Chart.stories-CmIni4ly.js";function S(e){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...n(),...e.components};return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(i,{title:`Components/Chart/Usage`,id:`components-chart-usage`,name:`Docs`}),`
`,(0,w.jsx)(t.h1,{id:`chart`,children:`Chart`}),`
`,(0,w.jsx)(t.p,{children:`수치의 추이와 항목 간 차이를 선 또는 막대 차트로 보여 줍니다. 툴팁으로 개별 값을 확인할 수 있습니다.`}),`
`,(0,w.jsx)(s,{of:v}),`
`,(0,w.jsx)(u,{names:[`chart`]}),`
`,(0,w.jsx)(t.h2,{id:`사용-시점`,children:`사용 시점`}),`
`,(0,w.jsxs)(t.table,{children:[(0,w.jsx)(t.thead,{children:(0,w.jsxs)(t.tr,{children:[(0,w.jsx)(t.th,{children:`컴포넌트`}),(0,w.jsx)(t.th,{children:`쓰임`})]})}),(0,w.jsxs)(t.tbody,{children:[(0,w.jsxs)(t.tr,{children:[(0,w.jsx)(t.td,{children:(0,w.jsx)(t.code,{children:`Chart`})}),(0,w.jsx)(t.td,{children:`차트 전체. 범례와 툴팁도 함께 그립니다.`})]}),(0,w.jsxs)(t.tr,{children:[(0,w.jsx)(t.td,{children:(0,w.jsx)(t.code,{children:`ChartLegendItem`})}),(0,w.jsx)(t.td,{children:`차트 밖에 범례를 따로 만들 때`})]}),(0,w.jsxs)(t.tr,{children:[(0,w.jsx)(t.td,{children:(0,w.jsx)(t.code,{children:`ChartTooltip`})}),(0,w.jsx)(t.td,{children:`차트 툴팁 모양을 따로 쓸 때`})]})]})]}),`
`,(0,w.jsx)(t.h2,{id:`종류`,children:`종류`}),`
`,(0,w.jsxs)(t.table,{children:[(0,w.jsx)(t.thead,{children:(0,w.jsxs)(t.tr,{children:[(0,w.jsx)(t.th,{children:(0,w.jsx)(t.code,{children:`type`})}),(0,w.jsx)(t.th,{children:`모양`})]})}),(0,w.jsxs)(t.tbody,{children:[(0,w.jsxs)(t.tr,{children:[(0,w.jsx)(t.td,{children:(0,w.jsx)(t.code,{children:`bar-vertical`})}),(0,w.jsx)(t.td,{children:`세로 막대 차트(기본)`})]}),(0,w.jsxs)(t.tr,{children:[(0,w.jsx)(t.td,{children:(0,w.jsx)(t.code,{children:`bar-horizontal`})}),(0,w.jsx)(t.td,{children:`가로 막대 차트`})]}),(0,w.jsxs)(t.tr,{children:[(0,w.jsx)(t.td,{children:(0,w.jsx)(t.code,{children:`line`})}),(0,w.jsx)(t.td,{children:`선 차트`})]})]})]}),`
`,(0,w.jsxs)(t.table,{children:[(0,w.jsx)(t.thead,{children:(0,w.jsxs)(t.tr,{children:[(0,w.jsx)(t.th,{children:(0,w.jsx)(t.code,{children:`variant`})}),(0,w.jsx)(t.th,{children:`모양`})]})}),(0,w.jsxs)(t.tbody,{children:[(0,w.jsxs)(t.tr,{children:[(0,w.jsx)(t.td,{children:(0,w.jsx)(t.code,{children:`default`})}),(0,w.jsx)(t.td,{children:`축 이름 · 값 눈금 · 범례가 있는 기본 차트`})]}),(0,w.jsxs)(t.tr,{children:[(0,w.jsx)(t.td,{children:(0,w.jsx)(t.code,{children:`simple`})}),(0,w.jsx)(t.td,{children:`축과 범례를 생략한 160px 높이의 차트`})]})]})]}),`
`,(0,w.jsx)(s,{of:_}),`
`,(0,w.jsxs)(t.ul,{children:[`
`,(0,w.jsxs)(t.li,{children:[(0,w.jsx)(t.code,{children:`categories`}),`에 항목 이름을, `,(0,w.jsx)(t.code,{children:`series`}),`의 `,(0,w.jsx)(t.code,{children:`data`}),`에 항목 순서대로 값을 넣습니다.`]}),`
`,(0,w.jsxs)(t.li,{children:[(0,w.jsx)(t.code,{children:`series`}),`에는 계열을 1개 또는 2개 넣습니다. 두 번째 계열은 비교 계열이고, 세 번째부터는 표시하지 않습니다.`]}),`
`,(0,w.jsxs)(t.li,{children:[`기본 차트의 축 이름은 `,(0,w.jsx)(t.code,{children:`yAxisLabel`}),` · `,(0,w.jsx)(t.code,{children:`xAxisLabel`}),`, 값 눈금은 `,(0,w.jsx)(t.code,{children:`ticks`}),`로 정합니다. `,(0,w.jsx)(t.code,{children:`ticks`}),`가 없으면 0부터 4칸으로 나눕니다.`]}),`
`,(0,w.jsxs)(t.li,{children:[`기본 스타일 선 차트는 첫 계열의 가장 큰 값에 "최고" 배지를 붙입니다. `,(0,w.jsx)(t.code,{children:`maxLabel={false}`}),`로 숨깁니다.`]}),`
`]}),`
`,(0,w.jsx)(t.h2,{id:`상태`,children:`상태`}),`
`,(0,w.jsxs)(t.ul,{children:[`
`,(0,w.jsxs)(t.li,{children:[(0,w.jsx)(t.code,{children:`highlightedIndex`}),`는 툴팁 없이 선택 영역의 배경만 강조합니다. 선·막대와 비교 계열의 색상은 유지합니다.`]}),`
`,(0,w.jsx)(t.li,{children:`Hover 또는 키보드 탐색 중에는 탐색 중인 항목을 우선 표시하고, 탐색을 마치면 지정한 강조 위치로 돌아옵니다.`}),`
`,(0,w.jsx)(t.li,{children:`마우스를 올리면 가장 가까운 항목이 강조되고 툴팁에 값이 보입니다. 선 차트는 안내선과 빈 원, 막대 차트는 강조 영역으로 표시합니다.`}),`
`,(0,w.jsx)(t.li,{children:`터치 화면에서는 탭한 항목이 표시되고, 차트 밖을 누르면 닫힙니다.`}),`
`,(0,w.jsx)(t.li,{children:`툴팁은 차트 안에 표시됩니다. 오른쪽 공간이 모자라면 왼쪽에 표시됩니다.`}),`
`,(0,w.jsx)(t.li,{children:`키보드 포커스를 받으면 그림 영역에 포커스 테두리가 보입니다.`}),`
`]}),`
`,(0,w.jsx)(t.h2,{id:`움직임`,children:`움직임`}),`
`,(0,w.jsx)(s,{of:y}),`
`,(0,w.jsxs)(t.ul,{children:[`
`,(0,w.jsx)(t.li,{children:`차트는 화면에 처음 보일 때 데이터가 그려지는 방향으로 나타납니다. 선은 첫 점부터 오른쪽으로 그려지고, 막대는 기준선에서 값까지 항목 순서대로 자랍니다. 축 · 눈금 · 범례는 처음부터 보입니다.`}),`
`,(0,w.jsx)(t.li,{children:`선은 0.7초, 막대는 하나에 0.5초씩 항목마다 0.05초 차이를 두고 채워지며 전체 0.8초를 넘지 않습니다. 끝으로 갈수록 느려집니다.`}),`
`,(0,w.jsx)(t.li,{children:`화면 아래에 있는 차트는 스크롤해서 보일 때 그려집니다. 한 번 그린 뒤에는 화면 밖에 나갔다 들어와도, 마우스를 올리거나 데이터가 바뀌어도 다시 그리지 않습니다.`}),`
`,(0,w.jsx)(t.li,{children:`그리는 중에 마우스를 올리거나 키보드로 항목을 고르면 바로 완성된 차트와 툴팁을 보여 줍니다.`}),`
`,(0,w.jsxs)(t.li,{children:[`다시 그리려면 차트를 새로 표시합니다. 예를 들어 React `,(0,w.jsx)(t.code,{children:`key`}),`를 바꿉니다.`]}),`
`,(0,w.jsx)(t.li,{children:`운영체제에서 움직임 줄이기를 설정하면 움직이지 않고 완성된 차트를 바로 표시합니다.`}),`
`]}),`
`,(0,w.jsx)(t.h2,{id:`색`,children:`색`}),`
`,(0,w.jsxs)(t.ul,{children:[`
`,(0,w.jsx)(t.li,{children:`첫 계열은 브랜드 색, 두 번째 계열은 구분되는 다른 색으로 그립니다.`}),`
`,(0,w.jsx)(t.li,{children:`Simple을 포함한 모든 스타일에서 같은 계열의 색상은 동일합니다. 선택 상태는 색상 변경 대신 배경으로 구분합니다.`}),`
`,(0,w.jsxs)(t.li,{children:[`색은 차트 전용 토큰(`,(0,w.jsx)(t.code,{children:`colors/chart/*`}),`)을 씁니다.`]}),`
`]}),`
`,(0,w.jsx)(t.h2,{id:`사용-예시`,children:`사용 예시`}),`
`,(0,w.jsx)(s,{of:x}),`
`,(0,w.jsx)(a,{language:`tsx`,code:`import { Chart } from '@jhsolution0408/platform-design-system';

<Chart
aria-label="동별 전력 사용량"
type="bar-vertical"
yAxisLabel="Y축: 전력 사용량 (kWh)"
xAxisLabel="X축: 동별 구분"
categories={['101동', '102동', '103동', '104동', '105동']}
series={[
  { label: '조회 기간', data: [320, 265, 301, 305, 384] },
  { label: '이전 기간', data: [330, 273, 311, 314, 396] },
]}
/>

<Chart variant="simple" type="line" aria-label="월별 사용량"
categories={['6월', '7월', '8월', '9월', '10월']}
series={[{ label: '사용량', data: [148, 198, 136, 224, 184] }]} />`}),`
`,(0,w.jsx)(t.h2,{id:`접근성`,children:`접근성`}),`
`,(0,w.jsxs)(t.ul,{children:[`
`,(0,w.jsxs)(t.li,{children:[`차트에는 `,(0,w.jsx)(t.code,{children:`aria-label`}),`로 이름을 붙입니다.`]}),`
`,(0,w.jsxs)(t.li,{children:[`그림은 화면 낭독기가 읽지 않는 대신, 모든 값을 화면 낭독기용 표로 제공합니다. 표의 제목은 `,(0,w.jsx)(t.code,{children:`aria-label`}),`입니다.`]}),`
`,(0,w.jsx)(t.li,{children:`그림 영역은 키보드로 포커스를 이동할 수 있습니다. ← → (↑ ↓)로 항목을 옮기고, Home · End로 처음 · 마지막 항목, Esc로 툴팁을 닫습니다.`}),`
`,(0,w.jsxs)(t.li,{children:[`키보드로 옮긴 항목의 값은 화면 낭독기가 읽어 줍니다. 그림 영역의 이름은 `,(0,w.jsx)(t.code,{children:`plotLabel`}),`로 바꿀 수 있습니다.`]}),`
`]}),`
`,(0,w.jsx)(t.h2,{id:`사용-규칙`,children:`사용 규칙`}),`
`,(0,w.jsxs)(t.ul,{children:[`
`,(0,w.jsx)(t.li,{children:`0 이상의 값만 지원합니다. 눈금 범위를 벗어난 값은 범위 끝에 그립니다.`}),`
`,(0,w.jsx)(t.li,{children:`차트 너비는 감싼 영역에 맞춰집니다.`}),`
`,(0,w.jsxs)(t.li,{children:[`툴팁 항목을 직접 정하려면 `,(0,w.jsx)(t.code,{children:`activeIndex`}),`와 `,(0,w.jsx)(t.code,{children:`onActiveIndexChange`}),`를 함께 씁니다. `,(0,w.jsx)(t.code,{children:`null`}),`이면 툴팁을 숨깁니다. 초깃값만 정하려면 `,(0,w.jsx)(t.code,{children:`defaultActiveIndex`}),`를 씁니다.`]}),`
`]}),`
`,(0,w.jsx)(t.h2,{id:`props`,children:`Props`}),`
`,(0,w.jsx)(t.h3,{id:`chart-1`,children:`Chart`}),`
`,(0,w.jsx)(o,{of:g}),`
`,(0,w.jsx)(t.h3,{id:`chartlegenditem`,children:`ChartLegendItem`}),`
`,(0,w.jsx)(o,{of:d}),`
`,(0,w.jsx)(t.h3,{id:`charttooltip`,children:`ChartTooltip`}),`
`,(0,w.jsx)(o,{of:h})]})}function C(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,w.jsx)(t,{...e,children:(0,w.jsx)(S,{...e})}):S(e)}var w;function T(){return(T=e((()=>{w=t(),r(),c(),b(),p(),m(),f(),l()})))()}T();export{C as default};