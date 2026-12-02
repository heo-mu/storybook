import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-Cq_5q5OW.js";import{i as n,r}from"./react-DITjJg24.js";import{c as i,l as a,n as o,r as s,u as c}from"./blocks-BEAjVHaw.js";import{r as l,t as u}from"./UsageGuidelines-Dc9Ru1EW.js";import{i as d,r as f}from"./SearchField.options-DpRA_GGD.js";import{i as p,r as m,t as h}from"./SearchField.showcase.stories-C9qh5p2m.js";function g(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...n(),...e.components};return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(i,{title:`Components/SearchField/Usage`,id:`components-searchfield-usage`,name:`Docs`}),`
`,(0,v.jsx)(t.h1,{id:`searchfield`,children:`SearchField`}),`
`,(0,v.jsx)(t.p,{children:`검색어를 입력하고 Enter 키로 검색을 요청합니다. 일반 텍스트 입력에는 Input을 사용합니다.`}),`
`,(0,v.jsx)(s,{of:h}),`
`,(0,v.jsx)(u,{names:[`search-field`]}),`
`,(0,v.jsx)(t.h2,{id:`사용-시점`,children:`사용 시점`}),`
`,(0,v.jsxs)(t.ul,{children:[`
`,(0,v.jsx)(t.li,{children:`목록이나 화면에서 원하는 항목을 찾을 때 사용합니다.`}),`
`,(0,v.jsxs)(t.li,{children:[`검색이 아닌 일반 글자를 입력받을 때는 `,(0,v.jsx)(t.code,{children:`Input`}),`을 사용합니다.`]}),`
`]}),`
`,(0,v.jsx)(t.h2,{id:`종류`,children:`종류`}),`
`,(0,v.jsxs)(t.ul,{children:[`
`,(0,v.jsxs)(t.li,{children:[(0,v.jsx)(t.code,{children:`appearance`}),`로 테두리 모양(`,(0,v.jsx)(t.code,{children:`outline`}),`)과 채운 모양(`,(0,v.jsx)(t.code,{children:`solid`}),`)을 고릅니다. 기본은 `,(0,v.jsx)(t.code,{children:`outline`}),`입니다.`]}),`
`,(0,v.jsxs)(t.li,{children:[`크기는 `,(0,v.jsx)(t.code,{children:`size`}),`(`,(0,v.jsx)(t.code,{children:`sm`}),` · `,(0,v.jsx)(t.code,{children:`md`}),` · `,(0,v.jsx)(t.code,{children:`lg`}),`)로 고릅니다. 기본은 `,(0,v.jsx)(t.code,{children:`sm`}),`입니다.`]}),`
`]}),`
`,(0,v.jsx)(t.h2,{id:`상태`,children:`상태`}),`
`,(0,v.jsx)(s,{of:m}),`
`,(0,v.jsxs)(t.ul,{children:[`
`,(0,v.jsx)(t.li,{children:`마우스를 올리거나 키보드 포커스를 받으면 모양이 바뀝니다.`}),`
`,(0,v.jsxs)(t.li,{children:[(0,v.jsx)(t.code,{children:`invalid`}),`이면 오류 테두리로 표시합니다.`]}),`
`,(0,v.jsxs)(t.li,{children:[(0,v.jsx)(t.code,{children:`disabled`}),`이면 입력할 수 없습니다.`]}),`
`,(0,v.jsxs)(t.li,{children:[`키보드 포커스가 있거나 오류 상태이면 지우기 버튼(X)이 나타납니다. 누르면 값이 비워지고 `,(0,v.jsx)(t.code,{children:`onClear`}),`가 호출되며, 입력 필드는 계속 선택된 채로 남습니다.`]}),`
`]}),`
`,(0,v.jsx)(t.h2,{id:`사용-예시`,children:`사용 예시`}),`
`,(0,v.jsx)(a,{language:`tsx`,code:`import { SearchField } from '@jhsolution0408/platform-design-system';

<SearchField label="입주민 검색" placeholder="이름 또는 동·호수" onSearch={(q) => runSearch(q)} />

// 라벨 없는 검색창
<SearchField aria-label="전체 검색" appearance="solid" size="md" />`}),`
`,(0,v.jsx)(t.h2,{id:`접근성`,children:`접근성`}),`
`,(0,v.jsxs)(t.ul,{children:[`
`,(0,v.jsxs)(t.li,{children:[(0,v.jsx)(t.code,{children:`label`}),`이 없으면 `,(0,v.jsx)(t.code,{children:`aria-label`}),`로 이름을 꼭 붙입니다.`]}),`
`,(0,v.jsx)(t.li,{children:`지우기 버튼은 마우스용이라 Tab 키로 이동하지 않습니다.`}),`
`]}),`
`,(0,v.jsx)(t.h2,{id:`사용-규칙`,children:`사용 규칙`}),`
`,(0,v.jsxs)(t.ul,{children:[`
`,(0,v.jsxs)(t.li,{children:[(0,v.jsx)(t.code,{children:`onSearch`}),`는 Enter 키를 누를 때만 호출됩니다. 입력할 때마다 값을 받으려면 `,(0,v.jsx)(t.code,{children:`onChange`}),`를 씁니다.`]}),`
`,(0,v.jsx)(t.li,{children:`값이 있을 때 Esc 키를 누르면 검색어가 지워집니다(모든 브라우저에서 같게 동작). 비어 있으면 Esc는 바깥으로 전달됩니다.`}),`
`,(0,v.jsxs)(t.li,{children:[`나머지 `,(0,v.jsx)(t.code,{children:`<input>`}),` 속성과 `,(0,v.jsx)(t.code,{children:`ref`}),`는 실제 입력 필드에 전달되고, `,(0,v.jsx)(t.code,{children:`className`}),` · `,(0,v.jsx)(t.code,{children:`style`}),`은 바깥 요소에 적용됩니다.`]}),`
`]}),`
`,(0,v.jsx)(t.h2,{id:`props`,children:`Props`}),`
`,(0,v.jsx)(o,{of:f})]})}function _(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,v.jsx)(t,{...e,children:(0,v.jsx)(g,{...e})}):g(e)}var v;function y(){return(y=e((()=>{v=t(),r(),c(),p(),d(),l()})))()}y();export{_ as default};