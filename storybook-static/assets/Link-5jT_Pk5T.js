import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-CkfmTWDH.js";import{i as n,r}from"./react-DITjJg24.js";import{c as i,l as a,n as o,r as s,u as c}from"./blocks-3vmpHj2W.js";import{r as l,t as u}from"./UsageGuidelines-RTp2rEGA.js";import{n as d,t as f}from"./Link-DTmgp5vS.js";import{i as p,n as m,r as h}from"./Link.showcase.stories-Brfn22um.js";function g(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...n(),...e.components};return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(i,{title:`Components/Link/Usage`,id:`components-link-usage`,name:`Docs`}),`
`,(0,v.jsx)(t.h1,{id:`link`,children:`Link`}),`
`,(0,v.jsx)(t.p,{children:`다른 페이지나 문서로 이동하는 텍스트 링크입니다. 현재 화면에서 동작을 실행할 때는 Button을 사용합니다.`}),`
`,(0,v.jsx)(s,{of:m}),`
`,(0,v.jsx)(u,{names:[`link`]}),`
`,(0,v.jsx)(t.h2,{id:`사용-시점`,children:`사용 시점`}),`
`,(0,v.jsxs)(t.ul,{children:[`
`,(0,v.jsx)(t.li,{children:`이용약관처럼 다른 페이지나 문서로 이동할 때 씁니다.`}),`
`,(0,v.jsxs)(t.li,{children:[`새 창으로 여는 링크에는 `,(0,v.jsx)(t.code,{children:`external`}),`을 켭니다.`]}),`
`]}),`
`,(0,v.jsx)(t.h2,{id:`종류`,children:`종류`}),`
`,(0,v.jsxs)(t.ul,{children:[`
`,(0,v.jsxs)(t.li,{children:[`크기는 `,(0,v.jsx)(t.code,{children:`size`}),`(`,(0,v.jsx)(t.code,{children:`sm`}),` · `,(0,v.jsx)(t.code,{children:`md`}),` · `,(0,v.jsx)(t.code,{children:`lg`}),`)로 고릅니다. 기본은 `,(0,v.jsx)(t.code,{children:`sm`}),`입니다.`]}),`
`,(0,v.jsxs)(t.li,{children:[(0,v.jsx)(t.code,{children:`external`}),`을 켜면 새 창으로 열리고, 글자 뒤에 새 창 아이콘이 붙습니다.`]}),`
`,(0,v.jsxs)(t.li,{children:[`새 창 아이콘은 새 창으로 여는 링크에만 씁니다. 아이콘을 따로 켜고 끄려면 `,(0,v.jsx)(t.code,{children:`showIcon`}),`을 씁니다.`]}),`
`]}),`
`,(0,v.jsx)(t.h2,{id:`상태`,children:`상태`}),`
`,(0,v.jsx)(s,{of:h}),`
`,(0,v.jsxs)(t.ul,{children:[`
`,(0,v.jsx)(t.li,{children:`마우스를 올리거나 누르면 배경과 글자색이 바뀝니다.`}),`
`,(0,v.jsx)(t.li,{children:`이미 방문한 링크는 보라색 글자로 보이고, 마우스를 올리거나 눌러도 글자색은 그대로 두고 배경만 바뀝니다. 방문한 링크에는 비활성 상태가 없습니다.`}),`
`,(0,v.jsxs)(t.li,{children:[(0,v.jsx)(t.code,{children:`disabled`}),`이면 누를 수 없고 키보드 포커스를 받지 않습니다.`]}),`
`,(0,v.jsx)(t.li,{children:`키보드 포커스를 받으면 포커스 테두리가 보입니다.`}),`
`]}),`
`,(0,v.jsx)(t.h2,{id:`사용-예시`,children:`사용 예시`}),`
`,(0,v.jsx)(a,{language:`tsx`,code:`import { Link } from '@jhsolution0408/platform-design-system';

<Link href="/terms">이용약관</Link>

// 새 창으로 열기 (아이콘이 붙고, 화면 낭독기는 "(새 창)"을 함께 읽습니다)
<Link href="https://www.figma.com" external>Figma 열기</Link>

// 라우터 링크처럼 다른 컴포넌트로 그려야 하면 클래스만 가져다 씁니다
<a className="ds-link" data-size="sm" href="/docs">문서</a>`}),`
`,(0,v.jsx)(t.h2,{id:`접근성`,children:`접근성`}),`
`,(0,v.jsxs)(t.ul,{children:[`
`,(0,v.jsxs)(t.li,{children:[(0,v.jsx)(t.code,{children:`external`}),` 링크는 화면 낭독기가 글자 뒤에 "(새 창)"을 함께 읽습니다. 다른 말이 필요하면 `,(0,v.jsx)(t.code,{children:`newTabLabel`}),`로 바꿉니다.`]}),`
`,(0,v.jsxs)(t.li,{children:[(0,v.jsx)(t.code,{children:`disabled`}),` 링크는 화면 낭독기에 비활성 링크로 알려집니다.`]}),`
`]}),`
`,(0,v.jsx)(t.h2,{id:`props`,children:`Props`}),`
`,(0,v.jsx)(o,{of:f})]})}function _(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,v.jsx)(t,{...e,children:(0,v.jsx)(g,{...e})}):g(e)}var v;function y(){return(y=e((()=>{v=t(),r(),c(),p(),d(),l()})))()}y();export{_ as default};