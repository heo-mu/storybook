import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-Cz1xIMnm.js";import{i as n,r}from"./react-DITjJg24.js";import{c as i,l as a,n as o,r as s,s as c}from"./blocks-CwCsYssH.js";import{n as l,t as u}from"./Checkbox-COKuc4mA.js";import{n as d,t as f}from"./CheckboxGroup-BKT8BvYX.js";import{a as p,i as m,n as h,r as g}from"./Checkbox.showcase.stories-BhfRafsM.js";function _(e){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...n(),...e.components};return(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(c,{title:`Components/Checkbox/Usage`,id:`components-checkbox-usage`,name:`Docs`}),`
`,(0,y.jsx)(t.h1,{id:`checkbox`,children:`Checkbox`}),`
`,(0,y.jsx)(t.p,{children:`독립적인 옵션을 선택하거나 여러 옵션을 함께 선택할 때 사용합니다. CheckboxGroup으로 선택값을 함께 관리할 수 있습니다.`}),`
`,(0,y.jsx)(s,{of:g}),`
`,(0,y.jsx)(t.h2,{id:`사용-시점`,children:`사용 시점`}),`
`,(0,y.jsxs)(t.table,{children:[(0,y.jsx)(t.thead,{children:(0,y.jsxs)(t.tr,{children:[(0,y.jsx)(t.th,{children:`컴포넌트`}),(0,y.jsx)(t.th,{children:`쓰임`})]})}),(0,y.jsxs)(t.tbody,{children:[(0,y.jsxs)(t.tr,{children:[(0,y.jsx)(t.td,{children:(0,y.jsx)(t.code,{children:`Checkbox`})}),(0,y.jsx)(t.td,{children:`약관 동의처럼 하나를 켜고 끄거나, 옵션을 여러 개 고를 때`})]}),(0,y.jsxs)(t.tr,{children:[(0,y.jsx)(t.td,{children:(0,y.jsx)(t.code,{children:`CheckboxGroup`})}),(0,y.jsx)(t.td,{children:`여러 체크박스를 묶어 선택한 값 목록을 한 번에 관리할 때`})]})]})]}),`
`,(0,y.jsx)(t.h2,{id:`종류`,children:`종류`}),`
`,(0,y.jsxs)(t.ul,{children:[`
`,(0,y.jsxs)(t.li,{children:[`선택은 `,(0,y.jsx)(t.code,{children:`checked`}),` · `,(0,y.jsx)(t.code,{children:`defaultChecked`}),`로 정합니다. 일부만 선택된 상태는 `,(0,y.jsx)(t.code,{children:`indeterminate`}),`로 표시합니다.`]}),`
`,(0,y.jsxs)(t.li,{children:[`크기는 `,(0,y.jsx)(t.code,{children:`size`}),`(`,(0,y.jsx)(t.code,{children:`sm`}),` · `,(0,y.jsx)(t.code,{children:`md`}),` · `,(0,y.jsx)(t.code,{children:`lg`}),`)로 고릅니다. 기본은 `,(0,y.jsx)(t.code,{children:`sm`}),`이고, 그룹 안에서는 그룹의 `,(0,y.jsx)(t.code,{children:`size`}),`를 따릅니다.`]}),`
`,(0,y.jsxs)(t.li,{children:[(0,y.jsx)(t.code,{children:`label`}),`을 빼면 상자만 보입니다.`]}),`
`]}),`
`,(0,y.jsx)(t.h2,{id:`상태`,children:`상태`}),`
`,(0,y.jsx)(s,{of:m}),`
`,(0,y.jsxs)(t.ul,{children:[`
`,(0,y.jsx)(t.li,{children:`마우스를 올리거나 누르면 모양이 바뀝니다. 라벨 위에서도 똑같이 동작합니다.`}),`
`,(0,y.jsxs)(t.li,{children:[(0,y.jsx)(t.code,{children:`disabled`}),`이면 누를 수 없고 키보드 포커스를 받지 않습니다.`]}),`
`,(0,y.jsx)(t.li,{children:`키보드 포커스를 받으면 상자 둘레에 포커스 테두리가 보입니다.`}),`
`]}),`
`,(0,y.jsx)(t.h2,{id:`사용-예시`,children:`사용 예시`}),`
`,(0,y.jsx)(i,{language:`tsx`,code:`import { Checkbox, CheckboxGroup } from '@jhsolution0408/platform-design-system';

<Checkbox label="이용약관 동의" name="terms" required />

// 제어 컴포넌트
<Checkbox label="자동 로그인" checked={remember} onChange={(e) => setRemember(e.target.checked)} />

// 전체 선택 (일부만 선택되면 일부 선택 표시)
<Checkbox label="전체" checked={all} indeterminate={some && !all} onChange={toggleAll} />

// 그룹 — 선택된 value 배열을 관리
<CheckboxGroup aria-label="수신 채널" value={channels} onChange={setChannels} name="channel">
<Checkbox value="email" label="이메일" />
<Checkbox value="sms" label="SMS" />
</CheckboxGroup>`}),`
`,(0,y.jsx)(t.h2,{id:`checkboxgroup`,children:`CheckboxGroup`}),`
`,(0,y.jsxs)(t.ul,{children:[`
`,(0,y.jsxs)(t.li,{children:[(0,y.jsx)(t.code,{children:`value`}),`가 있는 체크박스들의 선택값을 배열로 관리합니다. `,(0,y.jsx)(t.code,{children:`value`}),` · `,(0,y.jsx)(t.code,{children:`onChange`}),`로 직접 관리하거나 `,(0,y.jsx)(t.code,{children:`defaultValue`}),`로 초깃값만 정합니다.`]}),`
`,(0,y.jsxs)(t.li,{children:[(0,y.jsx)(t.code,{children:`name`}),` · `,(0,y.jsx)(t.code,{children:`size`}),` · `,(0,y.jsx)(t.code,{children:`disabled`}),`를 주면 그룹 안의 모든 체크박스에 적용됩니다.`]}),`
`,(0,y.jsxs)(t.li,{children:[(0,y.jsx)(t.code,{children:`orientation`}),`으로 세로(`,(0,y.jsx)(t.code,{children:`vertical`}),`, 기본) 또는 가로(`,(0,y.jsx)(t.code,{children:`horizontal`}),`) 배치를 고릅니다. 항목 사이 간격은 자동으로 맞춰집니다.`]}),`
`]}),`
`,(0,y.jsx)(t.h2,{id:`그룹-오류`,children:`그룹 오류`}),`
`,(0,y.jsx)(s,{of:h}),`
`,(0,y.jsxs)(t.ul,{children:[`
`,(0,y.jsxs)(t.li,{children:[`필수 항목이 선택되지 않았으면 `,(0,y.jsx)(t.code,{children:`invalid`}),`와 `,(0,y.jsx)(t.code,{children:`message`}),`로 그룹 아래에 오류 메시지를 보여 줍니다. 체크박스 색은 바뀌지 않습니다.`]}),`
`,(0,y.jsxs)(t.li,{children:[`필수 동의처럼 체크박스가 하나여도 `,(0,y.jsx)(t.code,{children:`CheckboxGroup`}),`으로 감싸 오류 메시지를 붙입니다.`]}),`
`,(0,y.jsxs)(t.li,{children:[(0,y.jsx)(t.code,{children:`invalid`}),` 없이 `,(0,y.jsx)(t.code,{children:`message`}),`만 넣으면 회색 도움말로 보입니다.`]}),`
`,(0,y.jsx)(t.li,{children:`화면 낭독기는 각 체크박스를 오류 상태로 알리고 메시지를 설명으로 읽습니다.`}),`
`]}),`
`,(0,y.jsx)(i,{language:`tsx`,code:`<CheckboxGroup aria-label="약관 동의" value={agreed} onChange={setAgreed}
invalid={submitted && !agreed.includes('privacy')} message={submitted && !agreed.includes('privacy') ? '개인정보 수집 · 이용에 동의해야 저장할 수 있습니다.' : undefined}>
<Checkbox value="privacy" label="개인정보 수집 · 이용에 동의합니다" />
</CheckboxGroup>`}),`
`,(0,y.jsx)(t.h2,{id:`접근성`,children:`접근성`}),`
`,(0,y.jsxs)(t.ul,{children:[`
`,(0,y.jsxs)(t.li,{children:[(0,y.jsx)(t.code,{children:`label`}),`이 없는 체크박스에는 `,(0,y.jsx)(t.code,{children:`aria-label`}),`로 이름을 꼭 붙입니다.`]}),`
`,(0,y.jsxs)(t.li,{children:[(0,y.jsx)(t.code,{children:`CheckboxGroup`}),`에는 `,(0,y.jsx)(t.code,{children:`aria-label`}),` 또는 `,(0,y.jsx)(t.code,{children:`aria-labelledby`}),`로 그룹 이름을 붙입니다.`]}),`
`,(0,y.jsx)(t.li,{children:`Space 키로 선택하거나 해제합니다. 일부 선택 상태는 화면 낭독기에 "일부 선택"으로 전달됩니다.`}),`
`]}),`
`,(0,y.jsx)(t.h2,{id:`사용-규칙`,children:`사용 규칙`}),`
`,(0,y.jsxs)(t.ul,{children:[`
`,(0,y.jsxs)(t.li,{children:[`일부 선택 상태에서 누르면(클릭 · Space) 해제됩니다 — 전체 선택 체크박스라면 하위 항목이 모두 해제됩니다. `,(0,y.jsx)(t.code,{children:`onChange`}),`의 `,(0,y.jsx)(t.code,{children:`e.target.checked`}),`는 `,(0,y.jsx)(t.code,{children:`false`}),`로 전달되므로, 제어 컴포넌트는 그 값으로 하위 항목과 `,(0,y.jsx)(t.code,{children:`indeterminate`}),`를 다시 계산합니다.`]}),`
`,(0,y.jsxs)(t.li,{children:[`나머지 `,(0,y.jsx)(t.code,{children:`<input>`}),` 속성과 `,(0,y.jsx)(t.code,{children:`ref`}),`는 실제 체크박스에 전달되고, `,(0,y.jsx)(t.code,{children:`className`}),` · `,(0,y.jsx)(t.code,{children:`style`}),`은 라벨을 포함한 바깥 요소에 적용됩니다.`]}),`
`]}),`
`,(0,y.jsx)(t.h2,{id:`props`,children:`Props`}),`
`,(0,y.jsx)(o,{of:u}),`
`,(0,y.jsx)(t.h3,{id:`checkboxgroup-1`,children:`CheckboxGroup`}),`
`,(0,y.jsx)(o,{of:f})]})}function v(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,y.jsx)(t,{...e,children:(0,y.jsx)(_,{...e})}):_(e)}var y;function b(){return(b=e((()=>{y=t(),r(),a(),p(),l(),d()})))()}b();export{v as default};