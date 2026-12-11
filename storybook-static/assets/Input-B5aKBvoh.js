import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{p as t,r as n,w as r,y as i}from"./blocks-XJwmpuIs.js";import{t as a}from"./jsx-runtime-MKhVqBIO.js";import{i as o,r as s}from"./react-DITjJg24.js";import{n as c,or as l,r as u,sr as d}from"./iframe-C7glEa0_.js";import{r as f,t as p}from"./UsageGuidelines-xA3YIKGk.js";import{a as m,c as h,i as g,o as _,r as v,s as y,t as b}from"./Input.showcase.stories-rHP4K8M9.js";function x(e){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...o(),...e.components};return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(t,{title:`Components/Input/Usage`,id:`components-input-usage`,name:`Docs`}),`
`,(0,C.jsx)(r.h1,{id:`input`,children:`Input`}),`
`,(0,C.jsx)(r.p,{children:`이름·이메일 등 한 줄의 텍스트를 입력받습니다. 라벨, 도움말, 오류 메시지와 비밀번호 표시 기능을 제공합니다.`}),`
`,(0,C.jsx)(n,{of:v}),`
`,(0,C.jsx)(p,{names:[`input`]}),`
`,(0,C.jsx)(r.h2,{id:`사용-시점`,children:`사용 시점`}),`
`,(0,C.jsxs)(r.ul,{children:[`
`,(0,C.jsx)(r.li,{children:`이름 · 이메일 · 전화번호처럼 짧은 글자를 한 줄로 입력받을 때 사용합니다.`}),`
`,(0,C.jsxs)(r.li,{children:[`여러 줄을 입력받을 때는 `,(0,C.jsx)(r.code,{children:`Textarea`}),`, 검색어를 입력받을 때는 `,(0,C.jsx)(r.code,{children:`SearchField`}),`를 사용합니다.`]}),`
`]}),`
`,(0,C.jsx)(r.h2,{id:`종류`,children:`종류`}),`
`,(0,C.jsxs)(r.ul,{children:[`
`,(0,C.jsxs)(r.li,{children:[`크기는 `,(0,C.jsx)(r.code,{children:`size`}),`(`,(0,C.jsx)(r.code,{children:`sm`}),` · `,(0,C.jsx)(r.code,{children:`md`}),` · `,(0,C.jsx)(r.code,{children:`lg`}),`)로 고릅니다. 기본은 `,(0,C.jsx)(r.code,{children:`sm`}),`입니다.`]}),`
`,(0,C.jsxs)(r.li,{children:[(0,C.jsx)(r.code,{children:`message`}),`를 넣으면 입력 필드 아래에 메시지가 보입니다. 메시지 종류는 `,(0,C.jsx)(r.code,{children:`messageType`}),`(`,(0,C.jsx)(r.code,{children:`helper`}),` · `,(0,C.jsx)(r.code,{children:`info`}),` · `,(0,C.jsx)(r.code,{children:`success`}),` · `,(0,C.jsx)(r.code,{children:`error`}),`)으로 고릅니다.`]}),`
`,(0,C.jsxs)(r.li,{children:[(0,C.jsx)(r.code,{children:`messageType`}),`을 지정하지 않으면 `,(0,C.jsx)(r.code,{children:`invalid`}),`일 때 `,(0,C.jsx)(r.code,{children:`error`}),`, 아니면 회색 도움말(`,(0,C.jsx)(r.code,{children:`helper`}),`)로 보입니다.`]}),`
`,(0,C.jsxs)(r.li,{children:[(0,C.jsx)(r.code,{children:`type="password"`}),`이면 눈 아이콘 버튼으로 비밀번호를 보이거나 숨길 수 있습니다. 필요 없으면 `,(0,C.jsx)(r.code,{children:`revealable={false}`}),`로 끕니다.`]}),`
`]}),`
`,(0,C.jsx)(r.h2,{id:`비밀번호`,children:`비밀번호`}),`
`,(0,C.jsx)(n,{of:g}),`
`,(0,C.jsxs)(r.ul,{children:[`
`,(0,C.jsxs)(r.li,{children:[`Figma `,(0,C.jsx)(r.code,{children:`password_field`}),`와 같습니다. 라벨 · 테두리 · 메시지는 일반 Input과 같은 규칙이고, 오른쪽에 눈 아이콘 버튼만 다릅니다.`]}),`
`,(0,C.jsx)(r.li,{children:`눈 아이콘은 기본 상태에서는 숨겨져 있다가 마우스를 올리거나 포커스를 받으면 나타나고, 값이 있으면 계속 보입니다. 비밀번호를 보이는 동안은 눈 가림 아이콘으로 바뀝니다.`}),`
`,(0,C.jsxs)(r.li,{children:[`비밀번호 칸에는 지우기 버튼(X)이 없습니다. 꼭 필요하면 `,(0,C.jsx)(r.code,{children:`clearable`}),`로 켤 수 있습니다.`]}),`
`]}),`
`,(0,C.jsx)(r.h2,{id:`필수-입력`,children:`필수 입력`}),`
`,(0,C.jsx)(n,{of:_}),`
`,(0,C.jsxs)(r.ul,{children:[`
`,(0,C.jsxs)(r.li,{children:[(0,C.jsx)(r.code,{children:`required`}),`를 주면 라벨 뒤에 점이 붙어 꼭 입력해야 하는 칸임을 알립니다. 점은 라벨이 있을 때만 보입니다.`]}),`
`,(0,C.jsxs)(r.li,{children:[`점은 표의 필수 항목(`,(0,C.jsx)(r.code,{children:`KeyValueItem required`}),`)과 같은 색 · 크기입니다.`]}),`
`]}),`
`,(0,C.jsx)(r.h2,{id:`도움말`,children:`도움말`}),`
`,(0,C.jsx)(n,{of:b}),`
`,(0,C.jsxs)(r.ul,{children:[`
`,(0,C.jsxs)(r.li,{children:[`입력 방법이나 형식은 입력 필드 아래 회색 도움말로 미리 알려 줍니다. `,(0,C.jsx)(r.code,{children:`message`}),`만 넣으면 도움말로 보입니다.`]}),`
`,(0,C.jsxs)(r.li,{children:[`도움말에는 아이콘이 없습니다. 상태를 알릴 때만 안내(`,(0,C.jsx)(r.code,{children:`info`}),`) · 성공(`,(0,C.jsx)(r.code,{children:`success`}),`) · 오류(`,(0,C.jsx)(r.code,{children:`error`}),`)를 씁니다.`]}),`
`,(0,C.jsx)(r.li,{children:`오류가 나면 같은 자리에 오류 메시지를 보여 줍니다. 비활성 칸의 도움말은 흐린 색입니다.`}),`
`,(0,C.jsx)(r.li,{children:`도움말은 입력 필드 설명으로 화면 낭독기가 함께 읽습니다.`}),`
`]}),`
`,(0,C.jsx)(r.h2,{id:`상태`,children:`상태`}),`
`,(0,C.jsx)(n,{of:y}),`
`,(0,C.jsxs)(r.ul,{children:[`
`,(0,C.jsx)(r.li,{children:`마우스를 올리거나 키보드 포커스를 받으면 테두리가 바뀝니다.`}),`
`,(0,C.jsxs)(r.li,{children:[(0,C.jsx)(r.code,{children:`invalid`}),`이면 빨간 테두리로 오류를 표시합니다. 키보드 포커스를 받아도 오류 테두리가 유지됩니다.`]}),`
`,(0,C.jsxs)(r.li,{children:[(0,C.jsx)(r.code,{children:`disabled`}),`이면 입력할 수 없고, `,(0,C.jsx)(r.code,{children:`readOnly`}),`이면 값을 볼 수만 있습니다(아래 읽기 전용).`]}),`
`,(0,C.jsxs)(r.li,{children:[`마우스를 올리거나 키보드 포커스를 받으면 오른쪽에 지우기 버튼(X)이 나타납니다. 누르면 값이 비워지고 `,(0,C.jsx)(r.code,{children:`onClear`}),`가 호출됩니다.`]}),`
`,(0,C.jsxs)(r.li,{children:[`지우기 버튼이 필요 없으면 `,(0,C.jsx)(r.code,{children:`clearable={false}`}),`로 끕니다. 비밀번호 칸은 기본으로 꺼져 있습니다.`]}),`
`]}),`
`,(0,C.jsx)(r.h2,{id:`읽기-전용`,children:`읽기 전용`}),`
`,(0,C.jsx)(n,{of:m}),`
`,(0,C.jsxs)(r.ul,{children:[`
`,(0,C.jsxs)(r.li,{children:[(0,C.jsx)(r.code,{children:`readOnly`}),`는 값을 보여 주기만 하는 칸입니다. 눌러도, 라벨을 눌러도 포커스를 받지 않고, Tab 키는 다음 칸으로 건너뜁니다. 코드에서 `,(0,C.jsx)(r.code,{children:`focus()`}),`를 불러도 포커스는 원래 있던 곳으로 돌아갑니다.`]}),`
`,(0,C.jsx)(r.li,{children:`글자 입력 · 커서 · 글자 선택이 없고, 마우스를 올려도 모습이 바뀌지 않으며 화살표 커서로 보입니다.`}),`
`,(0,C.jsx)(r.li,{children:`지우기 버튼(X)은 나오지 않습니다. 비밀번호 칸의 눈 아이콘은 읽기 전용 색으로 보이지만 누를 수 없습니다.`}),`
`,(0,C.jsxs)(r.li,{children:[(0,C.jsx)(r.code,{children:`disabled`}),`와 다릅니다 — 흐리게 보이지 않고, 값은 폼과 함께 제출되며, 화면 낭독기는 라벨 · 값 · 읽기 전용 상태를 읽습니다.`]}),`
`,(0,C.jsx)(r.li,{children:`키보드로 값을 선택해 복사할 수 없습니다. 복사해야 하는 값이면 Input 대신 글자로 보여 주세요.`}),`
`]}),`
`,(0,C.jsx)(r.h2,{id:`사용-예시`,children:`사용 예시`}),`
`,(0,C.jsx)(i,{language:`tsx`,code:`import { Input } from '@jhsolution0408/platform-design-system';

<Input label="이메일" type="email" name="email" placeholder="example@domain.com" />

// 제어 컴포넌트
const [value, setValue] = useState('');
<Input label="이름" value={value} onChange={(e) => setValue(e.target.value)} />

// 필수 입력 — 라벨 뒤에 점
<Input label="이름" name="name" required />

// 검증 메시지
<Input label="전화번호" value={phone} invalid={!valid} message={valid ? undefined : '전화번호 형식이 아닙니다.'} />

// 비밀번호 (눈 아이콘으로 표시/숨김)
<Input label="비밀번호" type="password" autoComplete="current-password" />`}),`
`,(0,C.jsx)(r.h2,{id:`접근성`,children:`접근성`}),`
`,(0,C.jsxs)(r.ul,{children:[`
`,(0,C.jsxs)(r.li,{children:[(0,C.jsx)(r.code,{children:`label`}),`이 없으면 `,(0,C.jsx)(r.code,{children:`aria-label`}),`로 이름을 꼭 붙입니다.`]}),`
`,(0,C.jsxs)(r.li,{children:[(0,C.jsx)(r.code,{children:`invalid`}),`이면 화면 낭독기에도 오류 상태가 전달되고, 도움말 메시지는 입력 필드 설명으로 함께 읽힙니다.`]}),`
`,(0,C.jsxs)(r.li,{children:[(0,C.jsx)(r.code,{children:`required`}),`이면 입력 필드가 "필수"로 읽힙니다(점은 장식이라 읽지 않습니다). 폼을 보낼 때 브라우저가 빈 칸을 막으며, 직접 검사할 때는 폼에 `,(0,C.jsx)(r.code,{children:`noValidate`}),`를 주고 `,(0,C.jsx)(r.code,{children:`invalid`}),` · `,(0,C.jsx)(r.code,{children:`message`}),`로 알려 줍니다.`]}),`
`,(0,C.jsx)(r.li,{children:`지우기 버튼은 마우스용이라 Tab 키로 이동하지 않습니다. 키보드에서는 글자를 모두 선택한 뒤 지웁니다.`}),`
`,(0,C.jsx)(r.li,{children:`비밀번호 보기 버튼은 Tab 키로 이동해 Enter · Space로 누를 수 있고, 지금 비밀번호가 보이는지 화면 낭독기에 알려 줍니다.`}),`
`,(0,C.jsxs)(r.li,{children:[`읽기 전용 칸은 Tab 순서에서 빠지지만 접근성 트리에는 그대로 남습니다 — 화면 낭독기의 읽기 모드에서 라벨 · 값 · 설명과 "읽기 전용" 상태가 읽힙니다(네이티브 `,(0,C.jsx)(r.code,{children:`readonly`}),`). 읽기 전용 비밀번호 칸의 눈 버튼은 "사용할 수 없음"으로 읽힙니다.`]}),`
`]}),`
`,(0,C.jsx)(r.h2,{id:`사용-규칙`,children:`사용 규칙`}),`
`,(0,C.jsxs)(r.ul,{children:[`
`,(0,C.jsxs)(r.li,{children:[(0,C.jsx)(r.code,{children:`value`}),`, `,(0,C.jsx)(r.code,{children:`onChange`}),`, `,(0,C.jsx)(r.code,{children:`name`}),`, `,(0,C.jsx)(r.code,{children:`type`}),`, `,(0,C.jsx)(r.code,{children:`autoComplete`}),` 같은 나머지 `,(0,C.jsx)(r.code,{children:`<input>`}),` 속성과 `,(0,C.jsx)(r.code,{children:`ref`}),`는 실제 입력 필드에 전달됩니다.`]}),`
`,(0,C.jsxs)(r.li,{children:[(0,C.jsx)(r.code,{children:`className`}),` · `,(0,C.jsx)(r.code,{children:`style`}),`은 라벨과 메시지를 감싸는 바깥 요소에 적용됩니다.`]}),`
`]}),`
`,(0,C.jsx)(r.h2,{id:`props`,children:`Props`}),`
`,(0,C.jsx)(c,{of:l})]})}function S(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,C.jsx)(t,{...e,children:(0,C.jsx)(x,{...e})}):x(e)}var C;function w(){return(w=e((()=>{C=a(),s(),r(),u(),h(),d(),f()})))()}w();export{S as default};