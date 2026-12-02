import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{i as t,m as n,n as r,o as i,s as a}from"./Table-BG6BasSE.js";import{n as o}from"./iframe-CkfmTWDH.js";import{i as s,r as c}from"./react-DITjJg24.js";import{c as l,l as u,n as d,r as f,u as p}from"./blocks-3vmpHj2W.js";import{r as m,t as h}from"./UsageGuidelines-RTp2rEGA.js";import{r as g,t as _}from"./Table.showcase.stories-U4PZH2vQ.js";import{i as v,n as y,t as b}from"./Table.stories-D48sx-xY.js";function x(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...s(),...e.components};return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(l,{title:`Components/Table/Usage`,id:`components-table-usage`,name:`Docs`}),`
`,(0,C.jsx)(n.h1,{id:`table`,children:`Table`}),`
`,(0,C.jsx)(n.p,{children:`여러 항목의 데이터를 비교하고 선택·정렬할 수 있는 표입니다. 단일 항목의 상세 정보는 KeyValueTable을 사용합니다.`}),`
`,(0,C.jsx)(f,{of:_}),`
`,(0,C.jsx)(h,{names:[`table`,`key-value-table`]}),`
`,(0,C.jsx)(n.h2,{id:`사용-시점`,children:`사용 시점`}),`
`,(0,C.jsxs)(n.table,{children:[(0,C.jsx)(n.thead,{children:(0,C.jsxs)(n.tr,{children:[(0,C.jsx)(n.th,{children:`컴포넌트`}),(0,C.jsx)(n.th,{children:`쓰임`})]})}),(0,C.jsxs)(n.tbody,{children:[(0,C.jsxs)(n.tr,{children:[(0,C.jsx)(n.td,{children:(0,C.jsx)(n.code,{children:`Table`})}),(0,C.jsx)(n.td,{children:`설비 목록처럼 여러 항목을 비교하고 선택 · 정렬 · 행 열기가 필요할 때`})]}),(0,C.jsxs)(n.tr,{children:[(0,C.jsx)(n.td,{children:(0,C.jsx)(n.code,{children:`KeyValueTable`})}),(0,C.jsx)(n.td,{children:`설비 상세처럼 한 항목의 속성을 이름과 값으로 보여 줄 때`})]})]})]}),`
`,(0,C.jsx)(n.h2,{id:`종류`,children:`종류`}),`
`,(0,C.jsx)(n.h3,{id:`데이터-표`,children:`데이터 표`}),`
`,(0,C.jsxs)(n.table,{children:[(0,C.jsx)(n.thead,{children:(0,C.jsxs)(n.tr,{children:[(0,C.jsx)(n.th,{children:`컴포넌트`}),(0,C.jsx)(n.th,{children:`쓰임`})]})}),(0,C.jsxs)(n.tbody,{children:[(0,C.jsxs)(n.tr,{children:[(0,C.jsx)(n.td,{children:(0,C.jsx)(n.code,{children:`TableColumn`})}),(0,C.jsxs)(n.td,{children:[`열 헤더. `,(0,C.jsx)(n.code,{children:`info`}),`를 주면 도움말 아이콘, `,(0,C.jsx)(n.code,{children:`allowsSorting`}),`을 주면 정렬 아이콘이 붙습니다.`]})]}),(0,C.jsxs)(n.tr,{children:[(0,C.jsxs)(n.td,{children:[(0,C.jsx)(n.code,{children:`TableSelectionColumn`}),` · `,(0,C.jsx)(n.code,{children:`TableSelectionCell`})]}),(0,C.jsx)(n.td,{children:`전체 선택 · 행 선택 체크박스 칸`})]}),(0,C.jsxs)(n.tr,{children:[(0,C.jsx)(n.td,{children:(0,C.jsx)(n.code,{children:`TableEmptyColumn`})}),(0,C.jsx)(n.td,{children:`제목이 보이지 않는 열(예: 편집 아이콘 열)`})]}),(0,C.jsxs)(n.tr,{children:[(0,C.jsx)(n.td,{children:(0,C.jsx)(n.code,{children:`TableCell`})}),(0,C.jsxs)(n.td,{children:[`본문 칸. `,(0,C.jsx)(n.code,{children:`variant`}),`로 보통 글자(`,(0,C.jsx)(n.code,{children:`text`}),`)와 굵은 글자(`,(0,C.jsx)(n.code,{children:`strong`}),`)를 고릅니다.`]})]}),(0,C.jsxs)(n.tr,{children:[(0,C.jsx)(n.td,{children:(0,C.jsx)(n.code,{children:`TableDragHandle`})}),(0,C.jsx)(n.td,{children:`행을 끌어서 순서를 바꾸는 손잡이`})]})]})]}),`
`,(0,C.jsxs)(n.ul,{children:[`
`,(0,C.jsxs)(n.li,{children:[`배지 · 버튼 · 스위치 · 아이콘이 필요하면 `,(0,C.jsx)(n.code,{children:`TableCell`}),` 안에 그 컴포넌트를 넣습니다.`]}),`
`,(0,C.jsxs)(n.li,{children:[`헤더와 본문 셀의 내용은 가운데 정렬합니다. 열 너비는 `,(0,C.jsx)(n.code,{children:`TableColumn`}),`의 `,(0,C.jsx)(n.code,{children:`style`}),`(예: `,(0,C.jsx)(n.code,{children:`{ width: 160 }`}),`)로 정합니다.`]}),`
`]}),`
`,(0,C.jsx)(n.h3,{id:`키-값-표`,children:`키-값 표`}),`
`,(0,C.jsx)(f,{of:b}),`
`,(0,C.jsxs)(n.ul,{children:[`
`,(0,C.jsxs)(n.li,{children:[(0,C.jsx)(n.code,{children:`KeyValueTable`}),` 안에 `,(0,C.jsx)(n.code,{children:`KeyValueItem`}),`을 넣습니다. `,(0,C.jsx)(n.code,{children:`label`}),`이 이름, 내용이 값입니다.`]}),`
`,(0,C.jsxs)(n.li,{children:[(0,C.jsx)(n.code,{children:`required`}),`를 주면 이름 뒤에 빨간 점이 붙습니다.`]}),`
`,(0,C.jsxs)(n.li,{children:[(0,C.jsx)(n.code,{children:`editable`}),`을 지정하면 값을 바로 수정할 수 있는 편집 셀이 됩니다. 아래 사용 예시를 참고하세요.`]}),`
`]}),`
`,(0,C.jsx)(n.h2,{id:`상태`,children:`상태`}),`
`,(0,C.jsxs)(n.ul,{children:[`
`,(0,C.jsxs)(n.li,{children:[(0,C.jsx)(n.code,{children:`onRowAction`}),`이 있으면 행을 누를 수 있고, 마우스를 올리거나 누르면 행 배경이 바뀝니다.`]}),`
`,(0,C.jsx)(n.li,{children:`선택된 행은 배경 강조 없이 체크박스로만 표시합니다.`}),`
`,(0,C.jsx)(n.li,{children:`정렬 중인 열은 정렬 아이콘 색이 바뀝니다.`}),`
`,(0,C.jsx)(n.li,{children:`키보드 포커스를 받으면 행 · 칸 · 헤더 안쪽에 포커스 테두리가 보입니다.`}),`
`,(0,C.jsx)(n.li,{children:`편집 칸은 평소에는 글자처럼 보이고, 마우스를 올리거나 편집하는 동안 입력 상자가 나타납니다.`}),`
`,(0,C.jsxs)(n.li,{children:[(0,C.jsx)(n.code,{children:`KeyValueItem`}),`의 `,(0,C.jsx)(n.code,{children:`disabled`}),`는 칸 배경을 비활성으로 바꿉니다. 안의 입력 컴포넌트에는 `,(0,C.jsx)(n.code,{children:`disabled`}),`를 따로 줍니다.`]}),`
`]}),`
`,(0,C.jsx)(n.h2,{id:`행-선택`,children:`행 선택`}),`
`,(0,C.jsx)(f,{of:y}),`
`,(0,C.jsxs)(n.ul,{children:[`
`,(0,C.jsx)(n.li,{children:`머리글의 전체 선택 체크박스는 아무 행도 선택되지 않았을 때 누르면 모두 선택하고, 모두 선택되었거나 일부만 선택되었을 때(일부 선택 표시) 누르면 모두 해제합니다. 마우스와 키보드(Space)가 같습니다.`}),`
`,(0,C.jsx)(n.li,{children:`행을 선택하거나 해제하면 머리글 체크박스가 따라 바뀝니다 — 선택이 없으면 빈 상자, 일부면 일부 선택 표시, 선택할 수 있는 행이 모두 선택되면 체크입니다.`}),`
`,(0,C.jsxs)(n.li,{children:[`비활성 행(`,(0,C.jsx)(n.code,{children:`disabledKeys`}),`)은 선택되지 않고 전체 선택에도 포함되지 않습니다.`]}),`
`,(0,C.jsxs)(n.li,{children:[`선택 상태를 앱에서 관리하려면 `,(0,C.jsx)(n.code,{children:`selectedKeys`}),`와 `,(0,C.jsx)(n.code,{children:`onSelectionChange`}),`를 함께 넘깁니다.`]}),`
`]}),`
`,(0,C.jsx)(n.h2,{id:`사용-예시`,children:`사용 예시`}),`
`,(0,C.jsx)(u,{language:`tsx`,code:`import { Table, TableHeader, TableColumn, TableSelectionColumn, TableBody, TableRow, TableCell, TableSelectionCell } from '@jhsolution0408/platform-design-system';

<Table aria-label="설비 목록" selectionMode="multiple" onRowAction={(id) => open(id)}
sortDescriptor={sort} onSortChange={setSort}>
<TableHeader>
  <TableSelectionColumn />
  <TableColumn id="name" isRowHeader allowsSorting>설비명</TableColumn>
  <TableColumn id="site" info="설비가 설치된 건물">위치</TableColumn>
</TableHeader>
<TableBody items={rows}>
  {(row) => (
    <TableRow id={row.id}>
      <TableSelectionCell />
      <TableCell variant="strong">{row.name}</TableCell>
      <TableCell>{row.site}</TableCell>
    </TableRow>
  )}
</TableBody>
</Table>

<KeyValueTable>
<KeyValueItem label="설비명" required>1호기 공조</KeyValueItem>
<KeyValueItem label="상태"><Badge size="md" dot={false}>운영</Badge></KeyValueItem>
</KeyValueTable>`}),`
`,(0,C.jsx)(n.h3,{id:`편집-칸`,children:`편집 칸`}),`
`,(0,C.jsxs)(n.p,{children:[`값 칸에 입력 컴포넌트를 넣고 `,(0,C.jsx)(n.code,{children:`editable`}),`을 주면 편집 칸이 됩니다. `,(0,C.jsx)(n.code,{children:`unit`}),`은 값 뒤에 붙는 단위 글자입니다.`]}),`
`,(0,C.jsx)(u,{language:`tsx`,code:`<KeyValueTable>
<KeyValueItem label="정격 용량" editable unit="kW"><Input size="sm" aria-label="정격 용량" /></KeyValueItem>
<KeyValueItem label="종류" editable><Select size="sm" aria-label="종류">…</Select></KeyValueItem>
<KeyValueItem label="점검 기간" editable>
  <DatePicker selectionMode="range" aria-label="기간" />
</KeyValueItem>
<KeyValueItem label="유형">
  <KeyValueGroup><FilterChip size="md" selected>선택유형: 옵션명, 옵션명</FilterChip><TextButton rightIcon={<ArrowCounterClockwiseIcon />}>초기화</TextButton></KeyValueGroup>
</KeyValueItem>
<KeyValueItem label="사용"><Switch size="md" aria-label="사용" /><span className="ds-kv__hint">설명</span></KeyValueItem>
<KeyValueItem label="대표 이미지" stack>
  <KeyValueGroup><Button variant="tertiary" appearance="outline" size="xs" style={{ minWidth: 80 }}>파일 선택</Button>
    <span className="ds-kv__hint">권장 비율 1:1, JPG/PNG, 최대 5MB</span></KeyValueGroup>
  <ImageUploadPreview src={url} alt="대표 이미지" onRemove={…} />
</KeyValueItem>
</KeyValueTable>`}),`
`,(0,C.jsxs)(n.table,{children:[(0,C.jsx)(n.thead,{children:(0,C.jsxs)(n.tr,{children:[(0,C.jsx)(n.th,{children:`값 종류`}),(0,C.jsx)(n.th,{children:`넣는 컴포넌트`})]})}),(0,C.jsxs)(n.tbody,{children:[(0,C.jsxs)(n.tr,{children:[(0,C.jsx)(n.td,{children:`텍스트 · 전화번호`}),(0,C.jsx)(n.td,{children:(0,C.jsx)(n.code,{children:`Input size="sm"`})})]}),(0,C.jsxs)(n.tr,{children:[(0,C.jsx)(n.td,{children:`선택`}),(0,C.jsx)(n.td,{children:(0,C.jsx)(n.code,{children:`Select size="sm"`})})]}),(0,C.jsxs)(n.tr,{children:[(0,C.jsx)(n.td,{children:`날짜 · 기간`}),(0,C.jsxs)(n.td,{children:[(0,C.jsx)(n.code,{children:`DatePicker`}),`. 기간은 `,(0,C.jsx)(n.code,{children:`selectionMode="range"`}),`를 사용하며, 달력 폭 296px과 내용 높이를 확보합니다.`]})]}),(0,C.jsxs)(n.tr,{children:[(0,C.jsx)(n.td,{children:`필터`}),(0,C.jsxs)(n.td,{children:[(0,C.jsx)(n.code,{children:`FilterChip size="md"`}),`. 여러 값을 목록에서 고르려면 `,(0,C.jsx)(n.code,{children:`FilterChipSelect`}),`를 씁니다. 값이 있으면 초기화 `,(0,C.jsx)(n.code,{children:`TextButton`}),`을 `,(0,C.jsx)(n.code,{children:`KeyValueGroup`}),`에 함께 넣습니다.`]})]}),(0,C.jsxs)(n.tr,{children:[(0,C.jsx)(n.td,{children:`스위치`}),(0,C.jsxs)(n.td,{children:[(0,C.jsx)(n.code,{children:`Switch size="md"`}),`와 안내 글자(`,(0,C.jsx)(n.code,{children:`ds-kv__hint`}),`)`]})]}),(0,C.jsxs)(n.tr,{children:[(0,C.jsx)(n.td,{children:`파일 첨부`}),(0,C.jsxs)(n.td,{children:[(0,C.jsx)(n.code,{children:`stack`}),`을 주고 파일 선택 버튼 · 안내 글자와 `,(0,C.jsx)(n.code,{children:`ImageUploadPreview`}),`를 넣습니다.`]})]})]})]}),`
`,(0,C.jsx)(n.p,{children:`현재 편집 셀은 한 줄 입력을 기준으로 제공합니다. 여러 줄 메모 편집은 지원하지 않으므로, 별도의 Textarea를 사용한 입력 영역에서 처리합니다.`}),`
`,(0,C.jsx)(n.h2,{id:`접근성`,children:`접근성`}),`
`,(0,C.jsxs)(n.ul,{children:[`
`,(0,C.jsxs)(n.li,{children:[(0,C.jsx)(n.code,{children:`Table`}),`에는 `,(0,C.jsx)(n.code,{children:`aria-label`}),`로 표 이름을 붙입니다.`]}),`
`,(0,C.jsx)(n.li,{children:`키보드 화살표로 칸 사이를 이동할 수 있습니다.`}),`
`,(0,C.jsx)(n.li,{children:`정렬 방향은 화면 낭독기에 전달됩니다.`}),`
`,(0,C.jsxs)(n.li,{children:[(0,C.jsx)(n.code,{children:`TableEmptyColumn`}),`에는 `,(0,C.jsx)(n.code,{children:`aria-label`}),`로 열 이름을 붙입니다. 화면에는 보이지 않고 화면 낭독기만 읽습니다.`]}),`
`,(0,C.jsxs)(n.li,{children:[`아이콘만 있는 칸은 아이콘에 `,(0,C.jsx)(n.code,{children:`aria-label`}),`로 이름을 붙입니다. 누를 수 있게 하려면 버튼으로 감쌉니다.`]}),`
`,(0,C.jsxs)(n.li,{children:[(0,C.jsx)(n.code,{children:`required`}),`의 빨간 점은 화면 낭독기가 "필수"로 읽습니다.`]}),`
`]}),`
`,(0,C.jsx)(n.h2,{id:`props`,children:`Props`}),`
`,(0,C.jsx)(n.h3,{id:`table-1`,children:`Table`}),`
`,(0,C.jsx)(d,{of:t}),`
`,(0,C.jsx)(n.h3,{id:`tablecolumn`,children:`TableColumn`}),`
`,(0,C.jsx)(d,{of:a}),`
`,(0,C.jsx)(n.h3,{id:`tablecell`,children:`TableCell`}),`
`,(0,C.jsx)(d,{of:i}),`
`,(0,C.jsx)(n.h3,{id:`keyvalueitem`,children:`KeyValueItem`}),`
`,(0,C.jsx)(d,{of:r})]})}function S(e={}){let{wrapper:t}={...s(),...e.components};return t?(0,C.jsx)(t,{...e,children:(0,C.jsx)(x,{...e})}):x(e)}var C;function w(){return(w=e((()=>{C=o(),c(),p(),g(),v(),n(),m()})))()}w();export{S as default};