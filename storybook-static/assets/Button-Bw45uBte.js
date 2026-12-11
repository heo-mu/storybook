import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{p as t,r as n,w as r,y as i}from"./blocks-XJwmpuIs.js";import{t as a}from"./jsx-runtime-MKhVqBIO.js";import{i as o,r as s}from"./react-DITjJg24.js";import{n as c,t as l}from"./TextButton-BViFesEZ.js";import{dr as u,fr as d,mr as f,n as p,pr as m,r as h}from"./iframe-C7glEa0_.js";import{r as g,t as _}from"./UsageGuidelines-xA3YIKGk.js";import{r as v,t as y}from"./Overview.stories-lMKLfixj.js";import{r as b,t as x}from"./States.stories-qbllgRxj.js";import{r as S,t as C}from"./TextButton.stories-CYqo1Yk_.js";function w(e){let r={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...o(),...e.components};return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(t,{title:`Components/Button/Usage`,id:`components-button-usage`,name:`Docs`}),`
`,(0,E.jsx)(r.h1,{id:`button`,children:`Button`}),`
`,(0,E.jsx)(r.p,{children:`저장·조회·다음 단계 이동 등 사용자 동작을 실행합니다. 동작의 중요도에 맞춰 종류를 선택합니다.`}),`
`,(0,E.jsx)(n,{of:y}),`
`,(0,E.jsx)(_,{names:[`button`,`icon-button`,`text-button`]}),`
`,(0,E.jsx)(r.h2,{id:`사용-시점`,children:`사용 시점`}),`
`,(0,E.jsxs)(r.table,{children:[(0,E.jsx)(r.thead,{children:(0,E.jsxs)(r.tr,{children:[(0,E.jsx)(r.th,{children:`컴포넌트`}),(0,E.jsx)(r.th,{children:`쓰임`})]})}),(0,E.jsxs)(r.tbody,{children:[(0,E.jsxs)(r.tr,{children:[(0,E.jsx)(r.td,{children:(0,E.jsx)(r.code,{children:`Button`})}),(0,E.jsx)(r.td,{children:`저장 · 조회 · 다음처럼 글자로 행동을 알려 주는 버튼`})]}),(0,E.jsxs)(r.tr,{children:[(0,E.jsx)(r.td,{children:(0,E.jsx)(r.code,{children:`IconButton`})}),(0,E.jsx)(r.td,{children:`추가 · 닫기 · 새로고침처럼 아이콘만으로 뜻이 분명한 버튼`})]}),(0,E.jsxs)(r.tr,{children:[(0,E.jsx)(r.td,{children:(0,E.jsx)(r.code,{children:`TextButton`})}),(0,E.jsx)(r.td,{children:`더보기처럼 배경 없이 글자로만 보이는 가벼운 버튼`})]})]})]}),`
`,(0,E.jsx)(r.h2,{id:`종류`,children:`종류`}),`
`,(0,E.jsxs)(r.table,{children:[(0,E.jsx)(r.thead,{children:(0,E.jsxs)(r.tr,{children:[(0,E.jsx)(r.th,{children:(0,E.jsx)(r.code,{children:`variant`})}),(0,E.jsx)(r.th,{children:`쓰임`})]})}),(0,E.jsxs)(r.tbody,{children:[(0,E.jsxs)(r.tr,{children:[(0,E.jsx)(r.td,{children:(0,E.jsx)(r.code,{children:`primary`})}),(0,E.jsx)(r.td,{children:`가장 강조할 행동`})]}),(0,E.jsxs)(r.tr,{children:[(0,E.jsx)(r.td,{children:(0,E.jsx)(r.code,{children:`secondary`})}),(0,E.jsx)(r.td,{children:`보조 행동`})]}),(0,E.jsxs)(r.tr,{children:[(0,E.jsx)(r.td,{children:(0,E.jsx)(r.code,{children:`tertiary`})}),(0,E.jsx)(r.td,{children:`덜 강조할 행동`})]})]})]}),`
`,(0,E.jsxs)(r.ul,{children:[`
`,(0,E.jsxs)(r.li,{children:[(0,E.jsx)(r.code,{children:`appearance`}),`로 채운 모양(`,(0,E.jsx)(r.code,{children:`solid`}),`)과 테두리 모양(`,(0,E.jsx)(r.code,{children:`outline`}),`)을 고릅니다. 지정하지 않으면 Secondary는 테두리 모양, 나머지는 채운 모양입니다.`]}),`
`,(0,E.jsxs)(r.li,{children:[`크기는 `,(0,E.jsx)(r.code,{children:`size`}),`(`,(0,E.jsx)(r.code,{children:`xs`}),` · `,(0,E.jsx)(r.code,{children:`sm`}),` · `,(0,E.jsx)(r.code,{children:`md`}),` · `,(0,E.jsx)(r.code,{children:`lg`}),`), 모서리는 `,(0,E.jsx)(r.code,{children:`shape`}),`(`,(0,E.jsx)(r.code,{children:`square`}),` · `,(0,E.jsx)(r.code,{children:`rounded`}),`)로 고릅니다.`]}),`
`,(0,E.jsxs)(r.li,{children:[(0,E.jsx)(r.code,{children:`TextButton`}),`은 `,(0,E.jsx)(r.code,{children:`primary`}),` · `,(0,E.jsx)(r.code,{children:`secondary`}),` 두 종류와 `,(0,E.jsx)(r.code,{children:`sm`}),` · `,(0,E.jsx)(r.code,{children:`md`}),` 크기가 있습니다.`]}),`
`]}),`
`,(0,E.jsx)(r.h2,{id:`상태`,children:`상태`}),`
`,(0,E.jsx)(n,{of:x}),`
`,(0,E.jsxs)(r.ul,{children:[`
`,(0,E.jsx)(r.li,{children:`Secondary / Solid는 Hover와 Pressed에서 배경이 같은 초록 계열 안에서 한 단계씩 밝아져요(기본 brand/700 → Hover brand/600 → Pressed brand/500, Primary / Solid와 같은 방향). 라벨과 아이콘은 Default와 같은 흰색을 유지해요. Button과 IconButton에 동일하게 적용돼요.`}),`
`,(0,E.jsx)(r.li,{children:`흰 글자 대비율은 Default 5.14:1, Hover 3.51:1, Pressed 2.46:1이에요. Hover와 Pressed는 WCAG AA 글자 기준(4.5:1)에 못 미치고, Pressed는 아이콘 기준(3:1)에도 못 미쳐요. 상태가 진행될수록 밝아지는 디자인을 우선한 결정이에요.`}),`
`,(0,E.jsx)(r.li,{children:`마우스를 올리거나 누르면 모양이 바뀝니다.`}),`
`,(0,E.jsxs)(r.li,{children:[(0,E.jsx)(r.code,{children:`disabled`}),`이면 누를 수 없고 키보드 포커스를 받지 않습니다.`]}),`
`,(0,E.jsx)(r.li,{children:`키보드 포커스를 받으면 포커스 테두리가 보입니다.`}),`
`,(0,E.jsxs)(r.li,{children:[`저장처럼 시간이 걸리는 동작은 끝날 때까지 버튼을 `,(0,E.jsx)(r.code,{children:`loading`}),`으로 바꿉니다(Figma Form 사용 예시 "저장 중"). 글자 자리에 16px 회전 표시가 보이고 버튼의 크기 · 색은 그대로이며, 다시 누르거나 Enter · Space를 눌러도 실행되지 않습니다. 포커스는 유지되고 화면 낭독기에는 `,(0,E.jsx)(r.code,{children:`loadingLabel`}),`(기본 "처리 중")이 상태로 전달됩니다. 끝나면 `,(0,E.jsx)(r.code,{children:`loading`}),`을 끄고 완료 · 실패 메시지를 보여 줍니다.`]}),`
`]}),`
`,(0,E.jsx)(r.h2,{id:`사용-예시`,children:`사용 예시`}),`
`,(0,E.jsx)(i,{language:`tsx`,code:`// 앱 진입점에서 한 번만
import '@jhsolution0408/platform-design-system/fonts.css';
import '@jhsolution0408/platform-design-system/styles.css';

import { Button, IconButton, TextButton } from '@jhsolution0408/platform-design-system';

<Button variant="primary" size="md" leftIcon={<MyIcon />}>저장</Button>
<IconButton variant="tertiary" appearance="outline" icon={<PlusIcon />} aria-label="추가" />
<TextButton size="md" rightIcon={<CaretRightIcon />}>더보기</TextButton>
<TextButton rightIcon={<ArrowCounterClockwiseIcon />}>초기화</TextButton>`}),`
`,(0,E.jsx)(r.h2,{id:`아이콘`,children:`아이콘`}),`
`,(0,E.jsxs)(r.ul,{children:[`
`,(0,E.jsxs)(r.li,{children:[(0,E.jsx)(r.code,{children:`leftIcon`}),` · `,(0,E.jsx)(r.code,{children:`rightIcon`}),` · `,(0,E.jsx)(r.code,{children:`icon`}),`에 아이콘 요소를 넘기면 버튼 크기에 맞게 표시됩니다.`]}),`
`,(0,E.jsxs)(r.li,{children:[`아이콘은 텍스트 색을 따르므로 SVG에 `,(0,E.jsx)(r.code,{children:`fill="currentColor"`}),`를 씁니다.`]}),`
`]}),`
`,(0,E.jsx)(r.h3,{id:`textbutton의-아이콘과-여백`,children:`TextButton의 아이콘과 여백`}),`
`,(0,E.jsx)(n,{of:C}),`
`,(0,E.jsxs)(r.ul,{children:[`
`,(0,E.jsxs)(r.li,{children:[`아이콘이 없는 `,(0,E.jsx)(r.code,{children:`TextButton`}),`의 좌우 여백은 `,(0,E.jsx)(r.code,{children:`sm`}),` 4px, `,(0,E.jsx)(r.code,{children:`md`}),` 6px입니다.`]}),`
`,(0,E.jsxs)(r.li,{children:[(0,E.jsx)(r.code,{children:`rightIcon`}),`을 넣으면 아이콘이 있는 오른쪽 여백만 한 단계 좁아집니다(`,(0,E.jsx)(r.code,{children:`sm`}),` 2px, `,(0,E.jsx)(r.code,{children:`md`}),` 4px). 아이콘은 글자보다 둘레에 빈 공간이 있어 같은 여백이면 오른쪽이 더 넓어 보이기 때문에 눈으로 보기에 균형이 맞도록 줄인 값입니다.`]}),`
`,(0,E.jsxs)(r.li,{children:[(0,E.jsx)(r.code,{children:`leftIcon`}),`도 같은 규칙으로 왼쪽 여백이 한 단계 좁아지고, 양쪽에 아이콘이 있으면 양쪽 모두 좁아집니다.`]}),`
`,(0,E.jsx)(r.li,{children:`높이와 글자 크기는 아이콘 유무와 관계없이 같습니다.`}),`
`,(0,E.jsxs)(r.li,{children:[`오른쪽 아이콘은 동작을 보충합니다. 예: 더보기 · 설정 확인처럼 다음 내용으로 이어지면 `,(0,E.jsx)(r.code,{children:`CaretRightIcon`}),`, 필터 초기화는 `,(0,E.jsx)(r.code,{children:`ArrowCounterClockwiseIcon`}),`.`]}),`
`]}),`
`,(0,E.jsx)(r.h2,{id:`접근성`,children:`접근성`}),`
`,(0,E.jsxs)(r.ul,{children:[`
`,(0,E.jsxs)(r.li,{children:[`아이콘만 있는 `,(0,E.jsx)(r.code,{children:`IconButton`}),`에는 `,(0,E.jsx)(r.code,{children:`aria-label`}),`로 이름을 꼭 붙입니다.`]}),`
`,(0,E.jsx)(r.li,{children:`버튼 안의 아이콘은 꾸밈으로 처리되어 화면 낭독기가 읽지 않습니다.`}),`
`]}),`
`,(0,E.jsx)(r.h2,{id:`props`,children:`Props`}),`
`,(0,E.jsx)(r.h3,{id:`button-1`,children:`Button`}),`
`,(0,E.jsx)(p,{of:m}),`
`,(0,E.jsx)(r.h3,{id:`iconbutton`,children:`IconButton`}),`
`,(0,E.jsx)(p,{of:u}),`
`,(0,E.jsx)(r.h3,{id:`textbutton`,children:`TextButton`}),`
`,(0,E.jsx)(p,{of:l})]})}function T(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,E.jsx)(t,{...e,children:(0,E.jsx)(w,{...e})}):w(e)}var E;function D(){return(D=e((()=>{E=a(),s(),r(),h(),v(),b(),S(),f(),d(),c(),g()})))()}D();export{T as default};