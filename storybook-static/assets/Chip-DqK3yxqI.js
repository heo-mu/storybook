import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-Cq_5q5OW.js";import{i as n,r}from"./react-DITjJg24.js";import{c as i,l as a,n as o,r as s,u as c}from"./blocks-BEAjVHaw.js";import{r as l,t as u}from"./UsageGuidelines-Dc9Ru1EW.js";import{n as d,t as f}from"./Chip-DKDIjl5W.js";import{n as p,t as m}from"./InputChip-BHsQ9CMD.js";import{n as h,t as g}from"./FilterChip-DacfVQUl.js";import{i as _,n as v,r as y}from"./Chip.showcase.stories-DVMdCW29.js";import{n as b,t as x}from"./FilterChipSelect-B5-ouurM.js";import{a as S,i as C,r as w,t as T}from"./FilterChipSelect.showcase.stories-CgFyAfX0.js";function E(e){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...n(),...e.components};return(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(i,{title:`Components/Chip/Usage`,id:`components-chip-usage`,name:`Docs`}),`
`,(0,O.jsx)(t.h1,{id:`chip`,children:`Chip`}),`
`,(0,O.jsx)(t.p,{children:`필터 선택, 입력된 태그 삭제, 옵션 목록 열기에 사용하는 컴포넌트입니다. 목적에 따라 Chip·InputChip·FilterChip·FilterChipSelect를 선택합니다.`}),`
`,(0,O.jsx)(s,{of:v}),`
`,(0,O.jsx)(u,{names:[`chip`,`input-chip`,`filter-chip`,`filter-chip-select`]}),`
`,(0,O.jsx)(t.h2,{id:`사용-시점`,children:`사용 시점`}),`
`,(0,O.jsxs)(t.table,{children:[(0,O.jsx)(t.thead,{children:(0,O.jsxs)(t.tr,{children:[(0,O.jsx)(t.th,{children:`컴포넌트`}),(0,O.jsx)(t.th,{children:`쓰임`})]})}),(0,O.jsxs)(t.tbody,{children:[(0,O.jsxs)(t.tr,{children:[(0,O.jsx)(t.td,{children:(0,O.jsx)(t.code,{children:`Chip`})}),(0,O.jsx)(t.td,{children:`여러 개를 켜고 끄는 필터`})]}),(0,O.jsxs)(t.tr,{children:[(0,O.jsx)(t.td,{children:(0,O.jsx)(t.code,{children:`InputChip`})}),(0,O.jsx)(t.td,{children:`입력한 값(태그)을 보여 주고 지울 수 있는 칩`})]}),(0,O.jsxs)(t.tr,{children:[(0,O.jsx)(t.td,{children:(0,O.jsx)(t.code,{children:`FilterChip`})}),(0,O.jsx)(t.td,{children:`필터 메뉴나 패널을 여는 칩. 메뉴는 직접 연결합니다`})]}),(0,O.jsxs)(t.tr,{children:[(0,O.jsx)(t.td,{children:(0,O.jsx)(t.code,{children:`FilterChipSelect`})}),(0,O.jsx)(t.td,{children:`필터 칩과 옵션 목록이 함께 있는 완성된 필터`})]})]})]}),`
`,(0,O.jsx)(t.h2,{id:`종류`,children:`종류`}),`
`,(0,O.jsxs)(t.ul,{children:[`
`,(0,O.jsxs)(t.li,{children:[`크기는 `,(0,O.jsx)(t.code,{children:`size`}),`(`,(0,O.jsx)(t.code,{children:`xs`}),` · `,(0,O.jsx)(t.code,{children:`sm`}),` · `,(0,O.jsx)(t.code,{children:`md`}),`)로 고릅니다. 기본은 `,(0,O.jsx)(t.code,{children:`xs`}),`이고, `,(0,O.jsx)(t.code,{children:`FilterChipSelect`}),`만 `,(0,O.jsx)(t.code,{children:`md`}),`입니다.`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.code,{children:`Chip`}),`은 선택되면 글자 뒤에 체크 아이콘이 붙습니다.`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.code,{children:`InputChip`}),`은 글자 뒤에 지우기(X) 아이콘이 붙습니다.`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.code,{children:`FilterChip`}),`은 글자 뒤에 화살표가 붙고, 펼치면 위쪽 화살표로 바뀝니다.`]}),`
`]}),`
`,(0,O.jsx)(t.h2,{id:`상태`,children:`상태`}),`
`,(0,O.jsx)(s,{of:y}),`
`,(0,O.jsxs)(t.ul,{children:[`
`,(0,O.jsx)(t.li,{children:`마우스를 올리거나 누르면 모양이 바뀝니다.`}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.code,{children:`selected`}),`이면 선택 상태입니다. 필터 칩에서는 값이 적용되었다는 뜻이며, 테두리와 글자가 브랜드 색이 됩니다.`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.code,{children:`expanded`}),`이면 필터 칩이 펼침 모양이 됩니다.`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.code,{children:`FilterChipSelect`}),`의 목록은 짧게 나타나며 열리고, 닫을 때도 짧게 사라집니다. 동작 줄이기를 켜면 바로 열리고 닫힙니다.`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.code,{children:`disabled`}),`이면 누를 수 없습니다.`]}),`
`,(0,O.jsx)(t.li,{children:`키보드 포커스를 받으면 포커스 테두리가 보입니다.`}),`
`]}),`
`,(0,O.jsx)(t.h2,{id:`사용-예시`,children:`사용 예시`}),`
`,(0,O.jsx)(t.h3,{id:`chip--inputchip--filterchip`,children:`Chip · InputChip · FilterChip`}),`
`,(0,O.jsx)(a,{language:`tsx`,code:`import { Chip, InputChip, FilterChip } from '@jhsolution0408/platform-design-system';

// 여러 개를 고르는 필터
<div role="group" aria-label="상태">
{statuses.map((s) => (
  <Chip key={s} size="sm" selected={selected.includes(s)} onSelectedChange={(on) => toggle(s, on)}>{s}</Chip>
))}
</div>

// 입력한 태그
{tags.map((t) => <InputChip key={t} size="sm" onRemove={() => remove(t)}>{t}</InputChip>)}

// 필터 메뉴를 여는 칩 (MenuTrigger 안에서는 펼침 상태와 화살표가 자동으로 바뀝니다)
<MenuTrigger>
<FilterChip size="sm" selected={!!owner}>{owner ? \`담당자: \${owner}\` : '담당자'}</FilterChip>
<Popover>…</Popover>
</MenuTrigger>`}),`
`,(0,O.jsxs)(t.ul,{children:[`
`,(0,O.jsxs)(t.li,{children:[`칩 여러 개는 `,(0,O.jsx)(t.code,{children:`role="group"`}),`과 `,(0,O.jsx)(t.code,{children:`aria-label`}),`로 묶습니다.`]}),`
`,(0,O.jsxs)(t.li,{children:[`칩 사이 간격은 `,(0,O.jsx)(t.code,{children:`gap: var(--spacing-margin-m-1)`}),`로 줍니다. 줄이 바뀌어도 같은 간격을 씁니다.`]}),`
`]}),`
`,(0,O.jsx)(t.h3,{id:`filterchipselect`,children:`FilterChipSelect`}),`
`,(0,O.jsxs)(t.p,{children:[`칩을 누르면 칩 아래에 옵션 목록이 열립니다. 필터를 적용하면 칩이 강조되고 글자가 선택 개수에 따라 바뀝니다 — 0개 "필터명", 1개 "필터명: 값", 2개 이상 "필터명: 첫 값 외 n개"(예: 지역 → 지역: 서울 → 지역: 서울 외 1개 → 지역: 서울 외 2개). 첫 값은 옵션 목록 순서 기준이고, 선택을 바꾸면 즉시 갱신됩니다. 이름을 더 나열하려면 `,(0,O.jsx)(t.code,{children:`maxDisplayed`}),`를 늘립니다.`]}),`
`,(0,O.jsxs)(t.table,{children:[(0,O.jsx)(t.thead,{children:(0,O.jsxs)(t.tr,{children:[(0,O.jsx)(t.th,{children:`선택 방식`}),(0,O.jsx)(t.th,{children:`쓰임`}),(0,O.jsx)(t.th,{children:`동작`})]})}),(0,O.jsxs)(t.tbody,{children:[(0,O.jsxs)(t.tr,{children:[(0,O.jsxs)(t.td,{children:[`다중 선택(`,(0,O.jsx)(t.code,{children:`selectionMode="multiple"`}),`, 기본)`]}),(0,O.jsx)(t.td,{children:`동 · 설비 종류처럼 여러 값으로 거르는 필터`}),(0,O.jsx)(t.td,{children:`목록이 열린 채로 옵션을 켜고 끕니다. 목록을 닫을 때 적용됩니다. 모든 옵션을 해제하고 닫으면 필터가 초기화됩니다.`})]}),(0,O.jsxs)(t.tr,{children:[(0,O.jsxs)(t.td,{children:[`단일 선택(`,(0,O.jsx)(t.code,{children:`selectionMode="single"`}),`)`]}),(0,O.jsx)(t.td,{children:`기간 · 상태처럼 하나만 고르는 필터`}),(0,O.jsxs)(t.td,{children:[`고르면 바로 적용되고 목록이 닫힙니다. 첫 옵션 "전체"(`,(0,O.jsx)(t.code,{children:`clearLabel`}),`)를 고르면 필터가 초기화됩니다.`]})]})]})]}),`
`,(0,O.jsx)(s,{of:w}),`
`,(0,O.jsx)(s,{of:C}),`
`,(0,O.jsx)(t.p,{children:`필터 여러 개로 목록을 거르고, 결과 수와 "필터 초기화" 버튼을 함께 둔 예시입니다.`}),`
`,(0,O.jsx)(s,{of:T}),`
`,(0,O.jsx)(a,{language:`tsx`,code:`import { FilterChipSelect } from '@jhsolution0408/platform-design-system';

const [buildings, setBuildings] = useState<Key[]>([]);   // 여러 개 고르기: Key[]
const [status, setStatus] = useState<Key | null>(null);  // 하나 고르기: Key | null

<div role="group" aria-label="필터" style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--spacing-margin-m-1)' }}>
<FilterChipSelect label="동" options={[{ id: '101동', label: '101동' }, …]} value={buildings} onChange={setBuildings} />
<FilterChipSelect label="상태" selectionMode="single" options={…} value={status} onChange={setStatus} />
</div>`}),`
`,(0,O.jsx)(t.h2,{id:`접근성`,children:`접근성`}),`
`,(0,O.jsxs)(t.ul,{children:[`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.code,{children:`InputChip`}),`은 칩 전체가 지우기 버튼입니다. Enter · Space · Delete · Backspace로도 지울 수 있습니다.`]}),`
`,(0,O.jsxs)(t.li,{children:[`화면 낭독기는 `,(0,O.jsx)(t.code,{children:`InputChip`}),`을 "라벨 삭제"로 읽습니다. 다른 말이 필요하면 `,(0,O.jsx)(t.code,{children:`removeLabel`}),`로 바꿉니다.`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.code,{children:`FilterChipSelect`}),`는 Enter · Space · ↓로 목록을 열고, 방향키나 글자 입력으로 옵션을 옮깁니다.`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.code,{children:`FilterChipSelect`}),`는 Space · Enter로 옵션을 고르고, Esc로 닫습니다. 닫으면 키보드 위치가 칩으로 돌아옵니다.`]}),`
`,(0,O.jsx)(t.li,{children:`화면 낭독기는 필터 칩을 지금 보이는 글자(예: "동: 101동 외 1개")로 읽습니다.`}),`
`]}),`
`,(0,O.jsx)(t.h2,{id:`사용-규칙`,children:`사용 규칙`}),`
`,(0,O.jsxs)(t.ul,{children:[`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.code,{children:`Chip`}),`에 `,(0,O.jsx)(t.code,{children:`selected`}),`를 넘기면 선택 상태를 바깥에서 관리합니다. 넘기지 않으면 `,(0,O.jsx)(t.code,{children:`defaultSelected`}),`로 시작해 칩이 스스로 관리합니다.`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.code,{children:`FilterChipSelect`}),`의 여러 개 고르기는 목록을 닫을 때(Esc · 바깥 누르기 · 칩 누르기) 한 번만 `,(0,O.jsx)(t.code,{children:`onChange`}),`를 호출합니다.`]}),`
`,(0,O.jsxs)(t.li,{children:[(0,O.jsx)(t.code,{children:`FilterChip`}),`은 `,(0,O.jsx)(t.code,{children:`MenuTrigger`}),` · `,(0,O.jsx)(t.code,{children:`DialogTrigger`}),` 안에서만 펼침 상태가 자동으로 바뀝니다. 그 밖에서는 `,(0,O.jsx)(t.code,{children:`expanded`}),`를 직접 넘깁니다.`]}),`
`]}),`
`,(0,O.jsx)(t.h2,{id:`props`,children:`Props`}),`
`,(0,O.jsx)(t.h3,{id:`chip-1`,children:`Chip`}),`
`,(0,O.jsx)(o,{of:f}),`
`,(0,O.jsx)(t.h3,{id:`inputchip`,children:`InputChip`}),`
`,(0,O.jsx)(o,{of:m}),`
`,(0,O.jsx)(t.h3,{id:`filterchip`,children:`FilterChip`}),`
`,(0,O.jsx)(o,{of:g}),`
`,(0,O.jsx)(t.h3,{id:`filterchipselect-1`,children:`FilterChipSelect`}),`
`,(0,O.jsx)(o,{of:x})]})}function D(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,O.jsx)(t,{...e,children:(0,O.jsx)(E,{...e})}):E(e)}var O;function k(){return(k=e((()=>{O=t(),r(),c(),_(),S(),d(),p(),h(),b(),l()})))()}k();export{D as default};