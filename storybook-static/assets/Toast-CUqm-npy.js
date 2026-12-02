import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,r as n,t as r}from"./Toast-nSVYrqrw.js";import{n as i}from"./iframe-Cq_5q5OW.js";import{i as a,r as o}from"./react-DITjJg24.js";import{c as s,l as c,n as l,r as u,u as d}from"./blocks-BEAjVHaw.js";import{r as f,t as p}from"./UsageGuidelines-Dc9Ru1EW.js";import{i as m,n as h,t as g}from"./Toast.showcase.stories-DVoY9GRk.js";function _(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...a(),...e.components};return(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(s,{title:`Components/Toast/Usage`,id:`components-toast-usage`,name:`Docs`}),`
`,(0,y.jsx)(n.h1,{id:`toast`,children:`Toast`}),`
`,(0,y.jsx)(n.p,{children:`작업 결과를 화면 아래 오른쪽에 잠깐 알립니다. 5초 뒤 자동으로 닫히고, "닫기"로 바로 닫을 수 있습니다.`}),`
`,(0,y.jsx)(u,{of:g}),`
`,(0,y.jsx)(p,{names:[`toast`]}),`
`,(0,y.jsx)(n.h2,{id:`사용-시점`,children:`사용 시점`}),`
`,(0,y.jsxs)(n.table,{children:[(0,y.jsx)(n.thead,{children:(0,y.jsxs)(n.tr,{children:[(0,y.jsx)(n.th,{children:`컴포넌트 · 함수`}),(0,y.jsx)(n.th,{children:`쓰임`})]})}),(0,y.jsxs)(n.tbody,{children:[(0,y.jsxs)(n.tr,{children:[(0,y.jsx)(n.td,{children:(0,y.jsx)(n.code,{children:`ToastRegion`})}),(0,y.jsx)(n.td,{children:`토스트가 나타나는 영역. 앱에 한 번만 둡니다.`})]}),(0,y.jsxs)(n.tr,{children:[(0,y.jsxs)(n.td,{children:[(0,y.jsx)(n.code,{children:`showToast()`}),` · `,(0,y.jsx)(n.code,{children:`closeToast()`})]}),(0,y.jsx)(n.td,{children:`어디서든 토스트를 띄우고 닫습니다.`})]}),(0,y.jsxs)(n.tr,{children:[(0,y.jsx)(n.td,{children:(0,y.jsx)(n.code,{children:`Toast`})}),(0,y.jsx)(n.td,{children:`같은 모양을 페이지 안에 고정으로 그릴 때 씁니다.`})]})]})]}),`
`,(0,y.jsx)(n.h2,{id:`종류`,children:`종류`}),`
`,(0,y.jsxs)(n.table,{children:[(0,y.jsx)(n.thead,{children:(0,y.jsxs)(n.tr,{children:[(0,y.jsx)(n.th,{children:(0,y.jsx)(n.code,{children:`status`})}),(0,y.jsx)(n.th,{children:`쓰임`})]})}),(0,y.jsxs)(n.tbody,{children:[(0,y.jsxs)(n.tr,{children:[(0,y.jsx)(n.td,{children:(0,y.jsx)(n.code,{children:`information`})}),(0,y.jsx)(n.td,{children:`안내`})]}),(0,y.jsxs)(n.tr,{children:[(0,y.jsx)(n.td,{children:(0,y.jsx)(n.code,{children:`success`})}),(0,y.jsx)(n.td,{children:`성공`})]}),(0,y.jsxs)(n.tr,{children:[(0,y.jsx)(n.td,{children:(0,y.jsx)(n.code,{children:`warning`})}),(0,y.jsx)(n.td,{children:`주의 — 작업은 계속할 수 있지만 확인이 필요할 때`})]}),(0,y.jsxs)(n.tr,{children:[(0,y.jsx)(n.td,{children:(0,y.jsx)(n.code,{children:`error`})}),(0,y.jsx)(n.td,{children:`오류 — 작업을 막는 문제`})]})]})]}),`
`,(0,y.jsxs)(n.ul,{children:[`
`,(0,y.jsx)(n.li,{children:`종류마다 테두리와 아이콘 색이 다릅니다.`}),`
`,(0,y.jsxs)(n.li,{children:[`제목(메시지) 아래에 `,(0,y.jsx)(n.code,{children:`description`}),`으로 짧은 설명을 붙일 수 있습니다. 제목만 있으면 40px, 설명이 있으면 54px 높이입니다.`]}),`
`,(0,y.jsxs)(n.li,{children:[`종류 아이콘은 `,(0,y.jsx)(n.code,{children:`showIcon={false}`}),`로 뺄 수 있습니다.`]}),`
`,(0,y.jsxs)(n.li,{children:[(0,y.jsx)(n.code,{children:`warning`}),`(주의)은 작업은 이어갈 수 있지만 확인이 필요한 일에 씁니다 — 예: 일부 데이터만 표시됨, 곧 만료되는 설정. 작업을 막는 문제는 `,(0,y.jsx)(n.code,{children:`error`}),`, 잘 끝난 일은 `,(0,y.jsx)(n.code,{children:`success`}),`, 참고할 내용은 `,(0,y.jsx)(n.code,{children:`information`}),`입니다. 무엇을 확인하면 되는지 한 문장으로 씁니다. 다른 종류와 같이 5초 뒤 닫히므로, 확인할 때까지 남겨야 하는 내용은 Alert로 보여 줍니다(Design System Rules 06 "주의").`]}),`
`,(0,y.jsxs)(n.li,{children:[`오른쪽 "닫기" 버튼은 글자와 원형 X 아이콘이 있는 텍스트 버튼입니다. `,(0,y.jsx)(n.code,{children:`ToastRegion`}),`의 토스트에는 항상 있고, 고정 `,(0,y.jsx)(n.code,{children:`Toast`}),`는 `,(0,y.jsx)(n.code,{children:`showClose`}),`로 정합니다.`]}),`
`]}),`
`,(0,y.jsx)(n.h2,{id:`사용-예시`,children:`사용 예시`}),`
`,(0,y.jsx)(c,{language:`tsx`,code:`import { ToastRegion, showToast, closeToast } from '@jhsolution0408/platform-design-system';

// 앱에 한 번
<ToastRegion />

// 어디서든
showToast('저장했습니다', { status: 'success' });
showToast('저장하지 못했습니다', { status: 'error', description: '네트워크 연결을 확인하세요' });

// 닫을 때까지 유지하고 코드에서 닫기: showToast가 돌려준 key
const key = showToast('업로드 중입니다', { timeout: null });
closeToast(key);`}),`
`,(0,y.jsx)(n.h2,{id:`쌓임`,children:`쌓임`}),`
`,(0,y.jsx)(u,{of:h}),`
`,(0,y.jsxs)(n.ul,{children:[`
`,(0,y.jsx)(n.li,{children:`최신 알림은 아래에 표시되며, 최대 3개까지 쌓입니다.`}),`
`,(0,y.jsx)(n.li,{children:`새 알림이 아래에서 올라오면 먼저 온 알림은 위로 올라가고, 4번째가 오면 가장 오래된 알림이 위로 밀려 사라집니다. 닫힌 알림의 자리는 남은 알림이 채웁니다.`}),`
`]}),`
`,(0,y.jsx)(n.h2,{id:`사용-규칙`,children:`사용 규칙`}),`
`,(0,y.jsxs)(n.ul,{children:[`
`,(0,y.jsx)(n.li,{children:`토스트는 화면 아래 오른쪽에 나타나고, 새 토스트가 아래에 붙으면서 먼저 온 토스트가 위로 밀려 올라갑니다.`}),`
`,(0,y.jsxs)(n.li,{children:[`모든 종류가 5초 뒤 자동으로 닫힙니다. `,(0,y.jsx)(n.code,{children:`timeout`}),`(ms)은 5000보다 짧게 정할 수 없고, `,(0,y.jsx)(n.code,{children:`null`}),`이면 닫을 때까지 남습니다.`]}),`
`,(0,y.jsx)(n.li,{children:`마우스를 올리거나 키보드 포커스가 있는 동안에는 자동으로 닫히지 않습니다.`}),`
`,(0,y.jsx)(n.li,{children:`한 번에 3개까지 보입니다. 네 번째 토스트가 오면 가장 오래된 토스트가 밀려 나가 사라집니다.`}),`
`,(0,y.jsx)(n.li,{children:`같은 문구와 종류를 다시 보내면 겹쳐 쌓지 않고 새로 바꿔 보여 줍니다.`}),`
`,(0,y.jsx)(n.li,{children:`제목과 설명은 각각 한 줄로 보이며, 길면 말줄임(…)으로 잘립니다.`}),`
`,(0,y.jsxs)(n.li,{children:[`위치는 `,(0,y.jsx)(n.code,{children:`ToastRegion`}),`의 `,(0,y.jsx)(n.code,{children:`className`}),`으로 바꿀 수 있습니다. 토스트는 `,(0,y.jsx)(n.code,{children:`showToast()`}),` · `,(0,y.jsx)(n.code,{children:`closeToast()`}),`로만 다루고, `,(0,y.jsx)(n.code,{children:`toastQueue`}),`는 내부용이므로 직접 쓰지 않습니다.`]}),`
`]}),`
`,(0,y.jsx)(n.h2,{id:`접근성`,children:`접근성`}),`
`,(0,y.jsxs)(n.ul,{children:[`
`,(0,y.jsx)(n.li,{children:`토스트가 나타나면 화면 낭독기가 제목과 설명을 읽어 줍니다.`}),`
`,(0,y.jsx)(n.li,{children:`Tab으로 토스트와 "닫기" 버튼 사이를 이동하고, "닫기"에서 Enter 또는 Space를 누르면 닫힙니다.`}),`
`,(0,y.jsxs)(n.li,{children:[`"닫기" 버튼의 낭독 이름은 "알림 닫기"이며 `,(0,y.jsx)(n.code,{children:`closeLabel`}),`로 바꿀 수 있습니다.`]}),`
`,(0,y.jsx)(n.li,{children:`새 알림이 와도 지금 포커스는 그대로입니다.`}),`
`,(0,y.jsx)(n.li,{children:`기기에서 동작 줄이기를 설정하면 알림이 움직이지 않고 바로 바뀝니다.`}),`
`]}),`
`,(0,y.jsx)(n.h2,{id:`props`,children:`Props`}),`
`,(0,y.jsx)(n.h3,{id:`toast-1`,children:`Toast`}),`
`,(0,y.jsx)(l,{of:r}),`
`,(0,y.jsx)(n.h3,{id:`toastregion`,children:`ToastRegion`}),`
`,(0,y.jsx)(l,{of:t})]})}function v(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,y.jsx)(t,{...e,children:(0,y.jsx)(_,{...e})}):_(e)}var y;function b(){return(b=e((()=>{y=i(),o(),d(),m(),n(),f()})))()}b();export{v as default};