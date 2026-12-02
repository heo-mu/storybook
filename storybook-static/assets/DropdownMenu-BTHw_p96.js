import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-Cz1xIMnm.js";import{i as n,r}from"./react-DITjJg24.js";import{c as i,l as a,n as o,r as s,s as c}from"./blocks-CwCsYssH.js";import{n as l,o as u,r as d,t as f}from"./DropdownMenu-DmD1rXgV.js";import{n as p,r as m}from"./DropdownMenu.showcase.stories-Df7lznz0.js";function h(e){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...n(),...e.components};return(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(c,{title:`Components/DropdownMenu/Usage`,id:`components-dropdownmenu-usage`,name:`Docs`}),`
`,(0,_.jsx)(t.h1,{id:`dropdownmenu`,children:`DropdownMenu`}),`
`,(0,_.jsx)(t.p,{children:`버튼을 누르면 관련 동작 목록이 열립니다. 이동·복제·삭제처럼 같은 대상에 적용할 작업을 모아 제공합니다.`}),`
`,(0,_.jsx)(s,{of:p}),`
`,(0,_.jsx)(t.h2,{id:`사용-시점`,children:`사용 시점`}),`
`,(0,_.jsxs)(t.table,{children:[(0,_.jsx)(t.thead,{children:(0,_.jsxs)(t.tr,{children:[(0,_.jsx)(t.th,{children:`컴포넌트`}),(0,_.jsx)(t.th,{children:`쓰임`})]})}),(0,_.jsxs)(t.tbody,{children:[(0,_.jsxs)(t.tr,{children:[(0,_.jsx)(t.td,{children:(0,_.jsx)(t.code,{children:`DropdownMenu`})}),(0,_.jsxs)(t.td,{children:[`메뉴를 여는 버튼(`,(0,_.jsx)(t.code,{children:`trigger`}),`)과 메뉴`]})]}),(0,_.jsxs)(t.tr,{children:[(0,_.jsx)(t.td,{children:(0,_.jsx)(t.code,{children:`DropdownMenuItem`})}),(0,_.jsx)(t.td,{children:`메뉴 항목 하나`})]}),(0,_.jsxs)(t.tr,{children:[(0,_.jsx)(t.td,{children:(0,_.jsx)(t.code,{children:`DropdownMenuSection`})}),(0,_.jsx)(t.td,{children:`제목을 붙인 항목 묶음`})]}),(0,_.jsxs)(t.tr,{children:[(0,_.jsx)(t.td,{children:(0,_.jsx)(t.code,{children:`DropdownMenuSeparator`})}),(0,_.jsx)(t.td,{children:`묶음 사이의 구분선`})]})]})]}),`
`,(0,_.jsx)(t.h2,{id:`종류`,children:`종류`}),`
`,(0,_.jsxs)(t.ul,{children:[`
`,(0,_.jsxs)(t.li,{children:[(0,_.jsx)(t.code,{children:`icon`}),`으로 항목 앞에 아이콘을 붙입니다.`]}),`
`,(0,_.jsxs)(t.li,{children:[(0,_.jsx)(t.code,{children:`description`}),`으로 항목 이름 아래에 설명을 붙입니다.`]}),`
`,(0,_.jsxs)(t.li,{children:[(0,_.jsx)(t.code,{children:`chevron`}),`을 켜면 오른쪽 화살표가 붙습니다. 다른 화면으로 이동하는 항목이라는 표시입니다.`]}),`
`,(0,_.jsxs)(t.li,{children:[(0,_.jsx)(t.code,{children:`DropdownMenuSub`}),`로 2단계 메뉴를 둡니다. 항목에 마우스를 올리거나 →를 누르면 옆에 글자만 있는 좁은 메뉴가 열리고, ←나 Esc로 닫힙니다. 하위 메뉴 안에 다시 하위 메뉴를 두지 않습니다(한 단계까지 — Rules 05 "하위 메뉴").`]}),`
`,(0,_.jsx)(t.li,{children:`하위 메뉴는 여는 항목 바로 옆에 붙어서 열리고, 위쪽이 그 항목과 같은 높이입니다. 오른쪽에 공간이 없으면 왼쪽에 열립니다.`}),`
`,(0,_.jsxs)(t.li,{children:[(0,_.jsx)(t.code,{children:`danger`}),`는 삭제처럼 위험한 작업에 씁니다.`]}),`
`]}),`
`,(0,_.jsx)(t.h2,{id:`상태`,children:`상태`}),`
`,(0,_.jsxs)(t.ul,{children:[`
`,(0,_.jsx)(t.li,{children:`마우스를 올리거나 키보드 포커스를 받으면 항목의 모양이 바뀝니다. 두 경우의 모양은 같습니다.`}),`
`,(0,_.jsxs)(t.li,{children:[(0,_.jsx)(t.code,{children:`disabled`}),`이면 고를 수 없고, 방향키로 옮길 때도 건너뜁니다.`]}),`
`,(0,_.jsx)(t.li,{children:`메뉴가 열려도 트리거 버튼의 모양은 바뀌지 않습니다.`}),`
`]}),`
`,(0,_.jsx)(t.h2,{id:`사용-예시`,children:`사용 예시`}),`
`,(0,_.jsx)(i,{language:`tsx`,code:`import { Button, DropdownMenu, DropdownMenuItem, DropdownMenuSection, DropdownMenuSeparator } from '@jhsolution0408/platform-design-system';

<DropdownMenu trigger={<Button>작업</Button>} aria-label="작업" onAction={(key) => run(key)}>
<DropdownMenuSection title="파일">
  <DropdownMenuItem id="new" icon={<FolderIcon />}>새 폴더</DropdownMenuItem>
  <DropdownMenuItem id="move" icon={<FolderIcon />} chevron description="다른 위치로">이동</DropdownMenuItem>
  <DropdownMenuItem id="lock" disabled>잠금</DropdownMenuItem>
</DropdownMenuSection>
<DropdownMenuSeparator />
<DropdownMenuItem id="delete" danger>삭제</DropdownMenuItem>
</DropdownMenu>`}),`
`,(0,_.jsxs)(t.ul,{children:[`
`,(0,_.jsxs)(t.li,{children:[`항목을 고르면 `,(0,_.jsx)(t.code,{children:`onAction`}),`이 그 항목의 `,(0,_.jsx)(t.code,{children:`id`}),`로 호출되고 메뉴가 닫힙니다.`]}),`
`,(0,_.jsxs)(t.li,{children:[(0,_.jsx)(t.code,{children:`trigger`}),`에는 `,(0,_.jsx)(t.code,{children:`Button`}),`이나 `,(0,_.jsx)(t.code,{children:`FilterChip`}),`처럼 누를 수 있는 요소를 넘깁니다.`]}),`
`,(0,_.jsxs)(t.li,{children:[`메뉴는 트리거 아래에 열리고, 화면 밖으로 나가면 반대쪽으로 열립니다. 위치는 `,(0,_.jsx)(t.code,{children:`placement`}),`, 트리거와의 간격은 `,(0,_.jsx)(t.code,{children:`offset`}),`으로 바꿉니다.`]}),`
`,(0,_.jsxs)(t.li,{children:[`메뉴 너비는 내용에 맞춰집니다. 너비를 정하려면 `,(0,_.jsx)(t.code,{children:`className`}),`을 씁니다.`]}),`
`,(0,_.jsx)(t.li,{children:`메뉴와 하위 메뉴는 연 쪽에서 살짝 커지며 서서히 나타나고(0.15초), 닫힐 때는 살짝 줄어들며 흐려집니다(0.1초). 움직임이 끝난 위치는 디자인과 같고, 닫히는 동안에는 누를 수 없습니다.`}),`
`,(0,_.jsx)(t.li,{children:`하위 메뉴는 여는 항목의 오른쪽 끝에 붙어 열리고(위 끝도 같은 높이), 오른쪽에 공간이 없으면 왼쪽에 열립니다. 항목에서 하위 메뉴로 옮겨 가는 동안 닫히지 않습니다.`}),`
`,(0,_.jsx)(t.li,{children:`운영체제에서 움직임 줄이기를 설정하면 움직이지 않고 바로 열리고 닫힙니다.`}),`
`]}),`
`,(0,_.jsx)(i,{language:`tsx`,code:`import { DropdownMenu, DropdownMenuItem, DropdownMenuSub } from '@jhsolution0408/platform-design-system';

<DropdownMenu trigger={<Button>파일</Button>} aria-label="파일 작업" onAction={(key) => run(key)}>
<DropdownMenuItem id="new">새 폴더</DropdownMenuItem>
<DropdownMenuSub label="내보내기" onAction={(key) => exportAs(key)}>
  <DropdownMenuItem id="pdf">PDF</DropdownMenuItem>
  <DropdownMenuItem id="csv">CSV</DropdownMenuItem>
</DropdownMenuSub>
</DropdownMenu>`}),`
`,(0,_.jsxs)(t.ul,{children:[`
`,(0,_.jsxs)(t.li,{children:[`2단계 메뉴의 항목을 고르면 `,(0,_.jsx)(t.code,{children:`DropdownMenuSub`}),`의 `,(0,_.jsx)(t.code,{children:`onAction`}),`이 호출되고 두 메뉴가 모두 닫힙니다.`]}),`
`]}),`
`,(0,_.jsx)(t.h2,{id:`접근성`,children:`접근성`}),`
`,(0,_.jsxs)(t.ul,{children:[`
`,(0,_.jsxs)(t.li,{children:[(0,_.jsx)(t.code,{children:`aria-label`}),`로 메뉴 이름을 붙입니다.`]}),`
`,(0,_.jsxs)(t.li,{children:[`제목이 없는 `,(0,_.jsx)(t.code,{children:`DropdownMenuSection`}),`에는 `,(0,_.jsx)(t.code,{children:`aria-label`}),`로 이름을 붙입니다.`]}),`
`,(0,_.jsx)(t.li,{children:`화면 낭독기는 항목 이름과 설명을 함께 읽습니다.`}),`
`,(0,_.jsx)(t.li,{children:`트리거는 메뉴가 열렸는지를 화면 낭독기에 알립니다.`}),`
`]}),`
`,(0,_.jsxs)(t.table,{children:[(0,_.jsx)(t.thead,{children:(0,_.jsxs)(t.tr,{children:[(0,_.jsx)(t.th,{children:`키`}),(0,_.jsx)(t.th,{children:`동작`})]})}),(0,_.jsxs)(t.tbody,{children:[(0,_.jsxs)(t.tr,{children:[(0,_.jsx)(t.td,{children:`Enter · Space · ↓ (트리거)`}),(0,_.jsx)(t.td,{children:`메뉴를 열고 첫 항목으로 이동(↑는 마지막 항목)`})]}),(0,_.jsxs)(t.tr,{children:[(0,_.jsx)(t.td,{children:`↑ · ↓ · Home · End`}),(0,_.jsx)(t.td,{children:`항목 이동(비활성 항목은 건너뜀)`})]}),(0,_.jsxs)(t.tr,{children:[(0,_.jsx)(t.td,{children:`글자 입력`}),(0,_.jsx)(t.td,{children:`그 글자로 시작하는 항목으로 이동`})]}),(0,_.jsxs)(t.tr,{children:[(0,_.jsx)(t.td,{children:`Enter · Space`}),(0,_.jsx)(t.td,{children:`항목을 실행하고 닫기`})]}),(0,_.jsxs)(t.tr,{children:[(0,_.jsx)(t.td,{children:`Esc`}),(0,_.jsx)(t.td,{children:`닫고 트리거로 돌아가기`})]}),(0,_.jsxs)(t.tr,{children:[(0,_.jsx)(t.td,{children:`바깥 누르기`}),(0,_.jsx)(t.td,{children:`닫기`})]})]})]}),`
`,(0,_.jsx)(t.h2,{id:`props`,children:`Props`}),`
`,(0,_.jsx)(t.h3,{id:`dropdownmenu-1`,children:`DropdownMenu`}),`
`,(0,_.jsx)(o,{of:f}),`
`,(0,_.jsx)(t.h3,{id:`dropdownmenuitem--dropdownmenusection`,children:`DropdownMenuItem · DropdownMenuSection`}),`
`,(0,_.jsx)(o,{of:l}),`
`,(0,_.jsx)(o,{of:d})]})}function g(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,_.jsx)(t,{...e,children:(0,_.jsx)(h,{...e})}):h(e)}var _;function v(){return(v=e((()=>{_=t(),r(),a(),m(),u()})))()}v();export{g as default};