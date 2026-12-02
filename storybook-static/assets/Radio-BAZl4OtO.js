import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-Cz1xIMnm.js";import{i as n,r}from"./react-DITjJg24.js";import{c as i,l as a,n as o,r as s,s as c}from"./blocks-CwCsYssH.js";import{n as l,t as u}from"./Radio-DZkbBJut.js";import{n as d,t as f}from"./RadioGroup-CatvnsWH.js";import{a as p,i as m,n as h,t as g}from"./Radio.showcase.stories-CSKFN6mx.js";function _(e){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...n(),...e.components};return(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(c,{title:`Components/Radio/Usage`,id:`components-radio-usage`,name:`Docs`}),`
`,(0,y.jsx)(t.h1,{id:`radio`,children:`Radio`}),`
`,(0,y.jsx)(t.p,{children:`여러 옵션 중 하나를 선택할 때 사용합니다. RadioGroup으로 관련 옵션을 묶어 선택값을 관리합니다.`}),`
`,(0,y.jsx)(s,{of:h}),`
`,(0,y.jsx)(t.h2,{id:`사용-시점`,children:`사용 시점`}),`
`,(0,y.jsxs)(t.table,{children:[(0,y.jsx)(t.thead,{children:(0,y.jsxs)(t.tr,{children:[(0,y.jsx)(t.th,{children:`컴포넌트`}),(0,y.jsx)(t.th,{children:`쓰임`})]})}),(0,y.jsxs)(t.tbody,{children:[(0,y.jsxs)(t.tr,{children:[(0,y.jsx)(t.td,{children:(0,y.jsx)(t.code,{children:`Radio`})}),(0,y.jsx)(t.td,{children:`고를 수 있는 옵션 하나`})]}),(0,y.jsxs)(t.tr,{children:[(0,y.jsx)(t.td,{children:(0,y.jsx)(t.code,{children:`RadioGroup`})}),(0,y.jsx)(t.td,{children:`라디오 버튼들을 묶어 선택한 값 하나를 관리할 때`})]})]})]}),`
`,(0,y.jsx)(t.h2,{id:`종류`,children:`종류`}),`
`,(0,y.jsxs)(t.ul,{children:[`
`,(0,y.jsxs)(t.li,{children:[`크기는 `,(0,y.jsx)(t.code,{children:`size`}),`(`,(0,y.jsx)(t.code,{children:`sm`}),` · `,(0,y.jsx)(t.code,{children:`md`}),` · `,(0,y.jsx)(t.code,{children:`lg`}),`)로 고릅니다. 기본은 `,(0,y.jsx)(t.code,{children:`sm`}),`이고, 그룹 안에서는 그룹의 `,(0,y.jsx)(t.code,{children:`size`}),`를 따릅니다.`]}),`
`,(0,y.jsxs)(t.li,{children:[(0,y.jsx)(t.code,{children:`RadioGroup`}),`의 `,(0,y.jsx)(t.code,{children:`orientation`}),`으로 세로(`,(0,y.jsx)(t.code,{children:`vertical`}),`, 기본) 또는 가로(`,(0,y.jsx)(t.code,{children:`horizontal`}),`) 배치를 고릅니다. 항목 사이 간격은 자동으로 맞춰집니다.`]}),`
`]}),`
`,(0,y.jsx)(t.h2,{id:`상태`,children:`상태`}),`
`,(0,y.jsx)(s,{of:m}),`
`,(0,y.jsxs)(t.ul,{children:[`
`,(0,y.jsx)(t.li,{children:`마우스를 올리거나 누르면 모양이 바뀝니다.`}),`
`,(0,y.jsxs)(t.li,{children:[(0,y.jsx)(t.code,{children:`disabled`}),`이면 누를 수 없습니다. 그룹 전체를 막으려면 `,(0,y.jsx)(t.code,{children:`RadioGroup`}),`에 `,(0,y.jsx)(t.code,{children:`disabled`}),`를 줍니다.`]}),`
`,(0,y.jsx)(t.li,{children:`키보드 포커스를 받으면 원 둘레에 포커스 테두리가 보입니다.`}),`
`]}),`
`,(0,y.jsx)(t.h2,{id:`사용-예시`,children:`사용 예시`}),`
`,(0,y.jsx)(i,{language:`tsx`,code:`import { Radio, RadioGroup } from '@jhsolution0408/platform-design-system';

<RadioGroup aria-label="배송 방법" defaultValue="normal" name="delivery">
<Radio value="normal" label="일반 배송" />
<Radio value="express" label="빠른 배송" />
</RadioGroup>

// 제어 컴포넌트
<RadioGroup aria-label="기간" value={period} onChange={setPeriod} orientation="horizontal">
<Radio value="7d" label="7일" />
<Radio value="30d" label="30일" />
</RadioGroup>`}),`
`,(0,y.jsx)(t.h2,{id:`그룹-오류`,children:`그룹 오류`}),`
`,(0,y.jsx)(s,{of:g}),`
`,(0,y.jsxs)(t.ul,{children:[`
`,(0,y.jsxs)(t.li,{children:[`필수 항목이 선택되지 않았으면 `,(0,y.jsx)(t.code,{children:`invalid`}),`와 `,(0,y.jsx)(t.code,{children:`message`}),`로 그룹 아래에 오류 메시지를 보여 줍니다. 라디오 버튼 색은 바뀌지 않습니다.`]}),`
`,(0,y.jsxs)(t.li,{children:[(0,y.jsx)(t.code,{children:`invalid`}),` 없이 `,(0,y.jsx)(t.code,{children:`message`}),`만 넣으면 회색 도움말로 보입니다.`]}),`
`,(0,y.jsx)(t.li,{children:`화면 낭독기는 그룹의 오류 상태를 알리고 메시지를 각 라디오 버튼의 설명으로 읽습니다.`}),`
`]}),`
`,(0,y.jsx)(i,{language:`tsx`,code:`<RadioGroup aria-label="구분" value={kind} onChange={setKind} required
invalid={submitted && !kind} message={submitted && !kind ? '구분을 고르세요.' : undefined}>
<Radio value="normal" label="일반" />
<Radio value="urgent" label="긴급" />
</RadioGroup>`}),`
`,(0,y.jsx)(t.h2,{id:`접근성`,children:`접근성`}),`
`,(0,y.jsxs)(t.ul,{children:[`
`,(0,y.jsxs)(t.li,{children:[(0,y.jsx)(t.code,{children:`RadioGroup`}),`에는 `,(0,y.jsx)(t.code,{children:`aria-label`}),` 또는 `,(0,y.jsx)(t.code,{children:`aria-labelledby`}),`로 그룹 이름을 붙입니다.`]}),`
`,(0,y.jsxs)(t.li,{children:[(0,y.jsx)(t.code,{children:`label`}),`이 없는 라디오 버튼에는 `,(0,y.jsx)(t.code,{children:`aria-label`}),`로 이름을 꼭 붙입니다.`]}),`
`,(0,y.jsx)(t.li,{children:`같은 그룹 안에서는 방향키로 선택이 이동합니다.`}),`
`]}),`
`,(0,y.jsx)(t.h2,{id:`사용-규칙`,children:`사용 규칙`}),`
`,(0,y.jsxs)(t.ul,{children:[`
`,(0,y.jsxs)(t.li,{children:[(0,y.jsx)(t.code,{children:`RadioGroup`}),` 안에서는 그룹의 `,(0,y.jsx)(t.code,{children:`value`}),` · `,(0,y.jsx)(t.code,{children:`defaultValue`}),` · `,(0,y.jsx)(t.code,{children:`onChange`}),`로 선택을 관리합니다.`]}),`
`,(0,y.jsxs)(t.li,{children:[`그룹 없이 단독으로 쓸 때는 `,(0,y.jsx)(t.code,{children:`name`}),`과 `,(0,y.jsx)(t.code,{children:`checked`}),` · `,(0,y.jsx)(t.code,{children:`defaultChecked`}),`를 직접 지정합니다.`]}),`
`,(0,y.jsxs)(t.li,{children:[(0,y.jsx)(t.code,{children:`RadioGroup`}),`의 `,(0,y.jsx)(t.code,{children:`name`}),`을 생략하면 자동으로 만들어집니다.`]}),`
`]}),`
`,(0,y.jsx)(t.h2,{id:`props`,children:`Props`}),`
`,(0,y.jsx)(o,{of:u}),`
`,(0,y.jsx)(t.h3,{id:`radiogroup`,children:`RadioGroup`}),`
`,(0,y.jsx)(o,{of:f})]})}function v(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,y.jsx)(t,{...e,children:(0,y.jsx)(_,{...e})}):_(e)}var y;function b(){return(b=e((()=>{y=t(),r(),a(),p(),l(),d()})))()}b();export{v as default};