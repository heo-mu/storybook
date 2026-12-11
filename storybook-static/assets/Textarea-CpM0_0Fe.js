import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{p as t,r as n,w as r,y as i}from"./blocks-XJwmpuIs.js";import{t as a}from"./jsx-runtime-MKhVqBIO.js";import{i as o,r as s}from"./react-DITjJg24.js";import{ar as c,ir as l,n as u,r as d}from"./iframe-C7glEa0_.js";import{r as f,t as p}from"./UsageGuidelines-xA3YIKGk.js";import{i as m,n as h,o as g,r as _,t as v}from"./Textarea.showcase.stories-B-Go2l8e.js";function y(e){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...o(),...e.components};return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(t,{title:`Components/Textarea/Usage`,id:`components-textarea-usage`,name:`Docs`}),`
`,(0,x.jsx)(r.h1,{id:`textarea`,children:`Textarea`}),`
`,(0,x.jsx)(r.p,{children:`요청 사항·사유 등 여러 줄의 텍스트를 입력받습니다. 글자 수 제한과 현재 입력량을 표시할 수 있습니다.`}),`
`,(0,x.jsx)(n,{of:h}),`
`,(0,x.jsx)(p,{names:[`textarea`]}),`
`,(0,x.jsx)(r.h2,{id:`사용-시점`,children:`사용 시점`}),`
`,(0,x.jsxs)(r.ul,{children:[`
`,(0,x.jsx)(r.li,{children:`요청 사항 · 사유처럼 여러 줄로 길게 입력받을 때 사용합니다.`}),`
`,(0,x.jsxs)(r.li,{children:[`한 줄만 입력받을 때는 `,(0,x.jsx)(r.code,{children:`Input`}),`을 사용합니다.`]}),`
`]}),`
`,(0,x.jsx)(r.h2,{id:`종류`,children:`종류`}),`
`,(0,x.jsxs)(r.ul,{children:[`
`,(0,x.jsxs)(r.li,{children:[`크기는 `,(0,x.jsx)(r.code,{children:`size`}),`(`,(0,x.jsx)(r.code,{children:`sm`}),` · `,(0,x.jsx)(r.code,{children:`md`}),`)로 고릅니다. 기본은 `,(0,x.jsx)(r.code,{children:`sm`}),`입니다.`]}),`
`,(0,x.jsxs)(r.li,{children:[(0,x.jsx)(r.code,{children:`maxLength`}),`를 정하면 오른쪽 아래에 `,(0,x.jsx)(r.code,{children:`입력한 글자 수/최대 글자 수`}),`가 보입니다. 숨기려면 `,(0,x.jsx)(r.code,{children:`showCount={false}`}),`로 끕니다.`]}),`
`,(0,x.jsxs)(r.li,{children:[(0,x.jsx)(r.code,{children:`message`}),`를 넣으면 입력 필드 아래에 메시지가 보입니다. 메시지 종류는 `,(0,x.jsx)(r.code,{children:`messageType`}),`(`,(0,x.jsx)(r.code,{children:`helper`}),` · `,(0,x.jsx)(r.code,{children:`info`}),` · `,(0,x.jsx)(r.code,{children:`success`}),` · `,(0,x.jsx)(r.code,{children:`error`}),`)으로 고르고, 지정하지 않으면 오류일 때 `,(0,x.jsx)(r.code,{children:`error`}),`, 아니면 회색 도움말(`,(0,x.jsx)(r.code,{children:`helper`}),`)입니다.`]}),`
`]}),`
`,(0,x.jsx)(r.h2,{id:`필수-입력`,children:`필수 입력`}),`
`,(0,x.jsx)(n,{of:_}),`
`,(0,x.jsxs)(r.ul,{children:[`
`,(0,x.jsxs)(r.li,{children:[(0,x.jsx)(r.code,{children:`required`}),`를 주면 라벨 뒤에 점이 붙어 꼭 입력해야 하는 칸임을 알립니다. 점은 라벨이 있을 때만 보입니다.`]}),`
`,(0,x.jsxs)(r.li,{children:[`점은 표의 필수 항목(`,(0,x.jsx)(r.code,{children:`KeyValueItem required`}),`)과 같은 색 · 크기입니다.`]}),`
`]}),`
`,(0,x.jsx)(r.h2,{id:`도움말`,children:`도움말`}),`
`,(0,x.jsx)(n,{of:v}),`
`,(0,x.jsxs)(r.ul,{children:[`
`,(0,x.jsxs)(r.li,{children:[`입력 방법이나 형식은 입력 필드 아래 회색 도움말로 미리 알려 줍니다. `,(0,x.jsx)(r.code,{children:`message`}),`만 넣으면 도움말로 보입니다.`]}),`
`,(0,x.jsxs)(r.li,{children:[`도움말에는 아이콘이 없습니다. 상태를 알릴 때만 안내(`,(0,x.jsx)(r.code,{children:`info`}),`) · 성공(`,(0,x.jsx)(r.code,{children:`success`}),`) · 오류(`,(0,x.jsx)(r.code,{children:`error`}),`)를 씁니다.`]}),`
`,(0,x.jsx)(r.li,{children:`오류가 나면 같은 자리에 오류 메시지를 보여 줍니다. 비활성 칸의 도움말은 흐린 색입니다.`}),`
`,(0,x.jsx)(r.li,{children:`도움말은 입력 필드 설명으로 화면 낭독기가 함께 읽습니다.`}),`
`]}),`
`,(0,x.jsx)(r.h2,{id:`상태`,children:`상태`}),`
`,(0,x.jsx)(n,{of:m}),`
`,(0,x.jsxs)(r.ul,{children:[`
`,(0,x.jsx)(r.li,{children:`마우스를 올리거나 키보드 포커스를 받으면 테두리가 바뀝니다.`}),`
`,(0,x.jsxs)(r.li,{children:[(0,x.jsx)(r.code,{children:`invalid`}),`이면 오류 테두리로 표시합니다.`]}),`
`,(0,x.jsxs)(r.li,{children:[(0,x.jsx)(r.code,{children:`disabled`}),`이면 입력할 수 없고, `,(0,x.jsx)(r.code,{children:`readOnly`}),`이면 값을 볼 수만 있습니다.`]}),`
`]}),`
`,(0,x.jsx)(r.h2,{id:`사용-예시`,children:`사용 예시`}),`
`,(0,x.jsx)(i,{language:`tsx`,code:`import { Textarea } from '@jhsolution0408/platform-design-system';

<Textarea label="요청 사항" name="memo" maxLength={100} placeholder="내용 입력" />

// 필수 입력 — 라벨 뒤에 점
<Textarea label="신청 사유" name="reason" required />

<Textarea label="사유" value={reason} onChange={(e) => setReason(e.target.value)}
maxLength={200} invalid={reason.length < 10} message={reason.length < 10 ? '10자 이상 입력하세요.' : undefined} />`}),`
`,(0,x.jsx)(r.h2,{id:`접근성`,children:`접근성`}),`
`,(0,x.jsxs)(r.ul,{children:[`
`,(0,x.jsxs)(r.li,{children:[(0,x.jsx)(r.code,{children:`label`}),`이 없으면 `,(0,x.jsx)(r.code,{children:`aria-label`}),`로 이름을 꼭 붙입니다.`]}),`
`,(0,x.jsxs)(r.li,{children:[(0,x.jsx)(r.code,{children:`required`}),`이면 입력 필드가 "필수"로 읽힙니다(점은 장식이라 읽지 않습니다).`]}),`
`,(0,x.jsx)(r.li,{children:`도움말 메시지와 글자 수는 입력 필드 설명으로 화면 낭독기가 함께 읽습니다.`}),`
`]}),`
`,(0,x.jsx)(r.h2,{id:`사용-규칙`,children:`사용 규칙`}),`
`,(0,x.jsxs)(r.ul,{children:[`
`,(0,x.jsx)(r.li,{children:`입력 필드 높이는 고정되어 있습니다. 내용이 넘치면 입력 필드 안에서 스크롤되고, 크기를 조절하는 손잡이는 없습니다.`}),`
`,(0,x.jsxs)(r.li,{children:[(0,x.jsx)(r.code,{children:`maxLength`}),`보다 길게는 입력되지 않습니다.`]}),`
`,(0,x.jsxs)(r.li,{children:[`나머지 `,(0,x.jsx)(r.code,{children:`<textarea>`}),` 속성과 `,(0,x.jsx)(r.code,{children:`ref`}),`는 실제 입력 필드에 전달되고, `,(0,x.jsx)(r.code,{children:`className`}),` · `,(0,x.jsx)(r.code,{children:`style`}),`은 바깥 요소에 적용됩니다.`]}),`
`]}),`
`,(0,x.jsx)(r.h2,{id:`props`,children:`Props`}),`
`,(0,x.jsx)(u,{of:l})]})}function b(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,x.jsx)(t,{...e,children:(0,x.jsx)(y,{...e})}):y(e)}var x;function S(){return(S=e((()=>{x=a(),s(),r(),d(),g(),c(),f()})))()}S();export{b as default};