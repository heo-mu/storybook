import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{p as t,r as n,w as r,y as i}from"./blocks-XJwmpuIs.js";import{t as a}from"./jsx-runtime-MKhVqBIO.js";import{i as o,r as s}from"./react-DITjJg24.js";import{fn as c,n as l,pn as u,r as d}from"./iframe-C7glEa0_.js";import{r as f,t as p}from"./UsageGuidelines-xA3YIKGk.js";import{i as m,n as h,r as g}from"./Link.showcase.stories-CzkWUoSJ.js";function _(e){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...o(),...e.components};return(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(t,{title:`Components/Link/Usage`,id:`components-link-usage`,name:`Docs`}),`
`,(0,y.jsx)(r.h1,{id:`link`,children:`Link`}),`
`,(0,y.jsx)(r.p,{children:`다른 페이지나 문서로 이동하는 텍스트 링크입니다. 현재 화면에서 동작을 실행할 때는 Button을 사용합니다.`}),`
`,(0,y.jsx)(n,{of:h}),`
`,(0,y.jsx)(p,{names:[`link`]}),`
`,(0,y.jsx)(r.h2,{id:`사용-시점`,children:`사용 시점`}),`
`,(0,y.jsxs)(r.ul,{children:[`
`,(0,y.jsx)(r.li,{children:`이용약관처럼 다른 페이지나 문서로 이동할 때 씁니다.`}),`
`,(0,y.jsxs)(r.li,{children:[`새 창으로 여는 링크에는 `,(0,y.jsx)(r.code,{children:`external`}),`을 켭니다.`]}),`
`]}),`
`,(0,y.jsx)(r.h2,{id:`종류`,children:`종류`}),`
`,(0,y.jsxs)(r.ul,{children:[`
`,(0,y.jsxs)(r.li,{children:[`크기는 `,(0,y.jsx)(r.code,{children:`size`}),`(`,(0,y.jsx)(r.code,{children:`sm`}),` · `,(0,y.jsx)(r.code,{children:`md`}),` · `,(0,y.jsx)(r.code,{children:`lg`}),`)로 고릅니다. 기본은 `,(0,y.jsx)(r.code,{children:`sm`}),`입니다.`]}),`
`,(0,y.jsxs)(r.li,{children:[(0,y.jsx)(r.code,{children:`external`}),`을 켜면 새 창으로 열리고, 글자 뒤에 새 창 아이콘이 붙습니다.`]}),`
`,(0,y.jsxs)(r.li,{children:[`새 창 아이콘은 새 창으로 여는 링크에만 씁니다. 아이콘을 따로 켜고 끄려면 `,(0,y.jsx)(r.code,{children:`showIcon`}),`을 씁니다.`]}),`
`]}),`
`,(0,y.jsx)(r.h2,{id:`상태`,children:`상태`}),`
`,(0,y.jsx)(n,{of:g}),`
`,(0,y.jsxs)(r.ul,{children:[`
`,(0,y.jsx)(r.li,{children:`마우스를 올리거나 누르면 배경과 글자색이 바뀝니다.`}),`
`,(0,y.jsx)(r.li,{children:`이미 방문한 링크는 보라색 글자로 보이고, 마우스를 올리거나 눌러도 글자색은 그대로 두고 배경만 바뀝니다. 방문한 링크에는 비활성 상태가 없습니다.`}),`
`,(0,y.jsxs)(r.li,{children:[(0,y.jsx)(r.code,{children:`disabled`}),`이면 누를 수 없고 키보드 포커스를 받지 않습니다.`]}),`
`,(0,y.jsx)(r.li,{children:`키보드 포커스를 받으면 포커스 테두리가 보입니다.`}),`
`]}),`
`,(0,y.jsx)(r.h2,{id:`사용-예시`,children:`사용 예시`}),`
`,(0,y.jsx)(i,{language:`tsx`,code:`import { Link } from '@jhsolution0408/platform-design-system';

<Link href="/terms">이용약관</Link>

// 새 창으로 열기 (아이콘이 붙고, 화면 낭독기는 "(새 창)"을 함께 읽습니다)
<Link href="https://www.figma.com" external>Figma 열기</Link>

// 라우터 링크처럼 다른 컴포넌트로 그려야 하면 클래스만 가져다 씁니다
<a className="ds-link" data-size="sm" href="/docs">문서</a>`}),`
`,(0,y.jsx)(r.h2,{id:`접근성`,children:`접근성`}),`
`,(0,y.jsxs)(r.ul,{children:[`
`,(0,y.jsxs)(r.li,{children:[(0,y.jsx)(r.code,{children:`external`}),` 링크는 화면 낭독기가 글자 뒤에 "(새 창)"을 함께 읽습니다. 다른 말이 필요하면 `,(0,y.jsx)(r.code,{children:`newTabLabel`}),`로 바꿉니다.`]}),`
`,(0,y.jsxs)(r.li,{children:[(0,y.jsx)(r.code,{children:`disabled`}),` 링크는 화면 낭독기에 비활성 링크로 알려집니다.`]}),`
`]}),`
`,(0,y.jsx)(r.h2,{id:`props`,children:`Props`}),`
`,(0,y.jsx)(l,{of:c})]})}function v(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,y.jsx)(t,{...e,children:(0,y.jsx)(_,{...e})}):_(e)}var y;function b(){return(b=e((()=>{y=a(),s(),r(),d(),m(),u(),f()})))()}b();export{v as default};