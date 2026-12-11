import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{p as t,r as n,w as r,y as i}from"./blocks-XJwmpuIs.js";import{t as a}from"./jsx-runtime-MKhVqBIO.js";import{i as o,r as s}from"./react-DITjJg24.js";import{er as c,n as l,r as u,tr as d}from"./iframe-C7glEa0_.js";import{r as f,t as p}from"./UsageGuidelines-xA3YIKGk.js";import{i as m,r as h,t as g}from"./SearchField.showcase.stories-hhLEqfLm.js";function _(e){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...o(),...e.components};return(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(t,{title:`Components/SearchField/Usage`,id:`components-searchfield-usage`,name:`Docs`}),`
`,(0,y.jsx)(r.h1,{id:`searchfield`,children:`SearchField`}),`
`,(0,y.jsx)(r.p,{children:`검색어를 입력하고 Enter 키로 검색을 요청합니다. 일반 텍스트 입력에는 Input을 사용합니다.`}),`
`,(0,y.jsx)(n,{of:g}),`
`,(0,y.jsx)(p,{names:[`search-field`]}),`
`,(0,y.jsx)(r.h2,{id:`사용-시점`,children:`사용 시점`}),`
`,(0,y.jsxs)(r.ul,{children:[`
`,(0,y.jsx)(r.li,{children:`목록이나 화면에서 원하는 항목을 찾을 때 사용합니다.`}),`
`,(0,y.jsxs)(r.li,{children:[`검색이 아닌 일반 글자를 입력받을 때는 `,(0,y.jsx)(r.code,{children:`Input`}),`을 사용합니다.`]}),`
`]}),`
`,(0,y.jsx)(r.h2,{id:`종류`,children:`종류`}),`
`,(0,y.jsxs)(r.ul,{children:[`
`,(0,y.jsxs)(r.li,{children:[(0,y.jsx)(r.code,{children:`appearance`}),`로 테두리 모양(`,(0,y.jsx)(r.code,{children:`outline`}),`)과 채운 모양(`,(0,y.jsx)(r.code,{children:`solid`}),`)을 고릅니다. 기본은 `,(0,y.jsx)(r.code,{children:`outline`}),`입니다.`]}),`
`,(0,y.jsxs)(r.li,{children:[`크기는 `,(0,y.jsx)(r.code,{children:`size`}),`(`,(0,y.jsx)(r.code,{children:`sm`}),` · `,(0,y.jsx)(r.code,{children:`md`}),` · `,(0,y.jsx)(r.code,{children:`lg`}),`)로 고릅니다. 기본은 `,(0,y.jsx)(r.code,{children:`sm`}),`입니다.`]}),`
`]}),`
`,(0,y.jsx)(r.h2,{id:`상태`,children:`상태`}),`
`,(0,y.jsx)(n,{of:h}),`
`,(0,y.jsxs)(r.ul,{children:[`
`,(0,y.jsx)(r.li,{children:`마우스를 올리거나 키보드 포커스를 받으면 모양이 바뀝니다.`}),`
`,(0,y.jsxs)(r.li,{children:[(0,y.jsx)(r.code,{children:`invalid`}),`이면 오류 테두리로 표시합니다.`]}),`
`,(0,y.jsxs)(r.li,{children:[(0,y.jsx)(r.code,{children:`disabled`}),`이면 입력할 수 없습니다.`]}),`
`,(0,y.jsxs)(r.li,{children:[`키보드 포커스가 있거나 오류 상태이면 지우기 버튼(X)이 나타납니다. 누르면 값이 비워지고 `,(0,y.jsx)(r.code,{children:`onClear`}),`가 호출되며, 입력 필드는 계속 선택된 채로 남습니다.`]}),`
`]}),`
`,(0,y.jsx)(r.h2,{id:`사용-예시`,children:`사용 예시`}),`
`,(0,y.jsx)(i,{language:`tsx`,code:`import { SearchField } from '@jhsolution0408/platform-design-system';

<SearchField label="입주민 검색" placeholder="이름 또는 동·호수" onSearch={(q) => runSearch(q)} />

// 라벨 없는 검색창
<SearchField aria-label="전체 검색" appearance="solid" size="md" />`}),`
`,(0,y.jsx)(r.h2,{id:`접근성`,children:`접근성`}),`
`,(0,y.jsxs)(r.ul,{children:[`
`,(0,y.jsxs)(r.li,{children:[(0,y.jsx)(r.code,{children:`label`}),`이 없으면 `,(0,y.jsx)(r.code,{children:`aria-label`}),`로 이름을 꼭 붙입니다.`]}),`
`,(0,y.jsx)(r.li,{children:`지우기 버튼은 마우스용이라 Tab 키로 이동하지 않습니다.`}),`
`]}),`
`,(0,y.jsx)(r.h2,{id:`사용-규칙`,children:`사용 규칙`}),`
`,(0,y.jsxs)(r.ul,{children:[`
`,(0,y.jsxs)(r.li,{children:[(0,y.jsx)(r.code,{children:`onSearch`}),`는 Enter 키를 누를 때만 호출됩니다. 입력할 때마다 값을 받으려면 `,(0,y.jsx)(r.code,{children:`onChange`}),`를 씁니다.`]}),`
`,(0,y.jsx)(r.li,{children:`값이 있을 때 Esc 키를 누르면 검색어가 지워집니다(모든 브라우저에서 같게 동작). 비어 있으면 Esc는 바깥으로 전달됩니다.`}),`
`,(0,y.jsxs)(r.li,{children:[`나머지 `,(0,y.jsx)(r.code,{children:`<input>`}),` 속성과 `,(0,y.jsx)(r.code,{children:`ref`}),`는 실제 입력 필드에 전달되고, `,(0,y.jsx)(r.code,{children:`className`}),` · `,(0,y.jsx)(r.code,{children:`style`}),`은 바깥 요소에 적용됩니다.`]}),`
`]}),`
`,(0,y.jsx)(r.h2,{id:`props`,children:`Props`}),`
`,(0,y.jsx)(l,{of:c})]})}function v(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,y.jsx)(t,{...e,children:(0,y.jsx)(_,{...e})}):_(e)}var y;function b(){return(b=e((()=>{y=a(),s(),r(),u(),m(),d(),f()})))()}b();export{v as default};