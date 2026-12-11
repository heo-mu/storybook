import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{p as t,r as n,w as r,y as i}from"./blocks-XJwmpuIs.js";import{t as a}from"./jsx-runtime-MKhVqBIO.js";import{i as o,r as s}from"./react-DITjJg24.js";import{dt as c,n as l,r as u,ut as d}from"./iframe-C7glEa0_.js";import{r as f,t as p}from"./UsageGuidelines-xA3YIKGk.js";import{i as m,n as h,t as g}from"./Tooltip.showcase.stories-DIac1BZD.js";function _(e){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...o(),...e.components};return(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(t,{title:`Components/Tooltip/Usage`,id:`components-tooltip-usage`,name:`Docs`}),`
`,(0,y.jsx)(r.h1,{id:`tooltip`,children:`Tooltip`}),`
`,(0,y.jsx)(r.p,{children:`요소에 마우스를 올리거나 키보드 포커스를 두면 짧은 보충 설명을 표시합니다.`}),`
`,(0,y.jsx)(n,{of:h}),`
`,(0,y.jsx)(p,{names:[`tooltip`]}),`
`,(0,y.jsx)(r.h2,{id:`사용-시점`,children:`사용 시점`}),`
`,(0,y.jsxs)(r.ul,{children:[`
`,(0,y.jsx)(r.li,{children:`버튼이나 아이콘이 무엇을 하는지 짧게 설명할 때 씁니다.`}),`
`]}),`
`,(0,y.jsx)(r.h2,{id:`종류`,children:`종류`}),`
`,(0,y.jsxs)(r.ul,{children:[`
`,(0,y.jsxs)(r.li,{children:[(0,y.jsx)(r.code,{children:`placement`}),`로 툴팁이 나타날 쪽을 고릅니다: `,(0,y.jsx)(r.code,{children:`top`}),` · `,(0,y.jsx)(r.code,{children:`right`}),` · `,(0,y.jsx)(r.code,{children:`bottom`}),` · `,(0,y.jsx)(r.code,{children:`left`}),`. 공간이 없으면 반대쪽에 나타나고, 화면 밖으로 나가지 않게 안쪽으로 밀립니다.`]}),`
`,(0,y.jsx)(r.li,{children:`화살표 끝은 요소에서 2px 떨어집니다(화살표를 포함해 10px). 네 방향 모두 같습니다.`}),`
`,(0,y.jsxs)(r.li,{children:[`화살표는 `,(0,y.jsx)(r.code,{children:`showArrow={false}`}),`로 숨길 수 있습니다.`]}),`
`]}),`
`,(0,y.jsx)(r.h2,{id:`상태`,children:`상태`}),`
`,(0,y.jsxs)(r.ul,{children:[`
`,(0,y.jsxs)(r.li,{children:[`마우스를 올리면 0.5초 뒤에 나타납니다. 시간은 `,(0,y.jsx)(r.code,{children:`delay`}),`로 바꿀 수 있습니다.`]}),`
`,(0,y.jsx)(r.li,{children:`키보드 포커스를 받으면 바로 나타납니다.`}),`
`,(0,y.jsxs)(r.li,{children:[`마우스나 포커스가 떠나거나 Esc를 누르면 닫힙니다. 닫히기까지의 시간은 `,(0,y.jsx)(r.code,{children:`closeDelay`}),`로 바꿀 수 있습니다.`]}),`
`]}),`
`,(0,y.jsx)(r.h2,{id:`움직임`,children:`움직임`}),`
`,(0,y.jsx)(n,{of:g}),`
`,(0,y.jsxs)(r.ul,{children:[`
`,(0,y.jsx)(r.li,{children:`나타날 때는 화살표 쪽에서 살짝 커지며 서서히 나타나고(0.15초), 사라질 때는 살짝 줄어들며 흐려집니다(0.1초). 튕기지 않습니다.`}),`
`,(0,y.jsx)(r.li,{children:`위 · 아래 · 왼쪽 · 오른쪽 어느 쪽에 열려도 요소를 향한 가장자리에서 커집니다. 공간이 없어 반대쪽에 열리면 실제로 열린 쪽을 따릅니다.`}),`
`,(0,y.jsx)(r.li,{children:`움직임이 끝난 모습과 위치는 디자인과 같습니다. 화살표 끝과 요소 사이 2px도 그대로입니다.`}),`
`,(0,y.jsx)(r.li,{children:`툴팁이 떠 있는 동안 다른 요소로 옮겨 가면 다시 기다리지 않고 바로 바뀝니다. 이전 툴팁은 바로 사라져 두 개가 함께 보이지 않습니다.`}),`
`,(0,y.jsx)(r.li,{children:`운영체제에서 움직임 줄이기를 설정하면 움직이지 않고 바로 나타나고 사라집니다.`}),`
`]}),`
`,(0,y.jsx)(r.h2,{id:`사용-예시`,children:`사용 예시`}),`
`,(0,y.jsx)(i,{language:`tsx`,code:`import { Button, IconButton, Tooltip } from '@jhsolution0408/platform-design-system';

<Tooltip content="변경 사항을 저장합니다">
<Button>저장</Button>
</Tooltip>

<Tooltip content="설정" placement="bottom">
<IconButton aria-label="설정" icon={<GearIcon />} />
</Tooltip>`}),`
`,(0,y.jsxs)(r.ul,{children:[`
`,(0,y.jsxs)(r.li,{children:[`툴팁을 띄울 요소를 `,(0,y.jsx)(r.code,{children:`Tooltip`}),`으로 감싸고, 설명은 `,(0,y.jsx)(r.code,{children:`content`}),`에 넣습니다.`]}),`
`]}),`
`,(0,y.jsx)(r.h2,{id:`접근성`,children:`접근성`}),`
`,(0,y.jsxs)(r.ul,{children:[`
`,(0,y.jsx)(r.li,{children:`툴팁 글자는 감싼 요소의 설명으로 화면 낭독기가 읽습니다.`}),`
`,(0,y.jsx)(r.li,{children:`Tab으로 요소에 포커스를 두면 툴팁이 나타나고, Esc로 닫습니다.`}),`
`]}),`
`,(0,y.jsx)(r.h2,{id:`사용-규칙`,children:`사용 규칙`}),`
`,(0,y.jsxs)(r.ul,{children:[`
`,(0,y.jsxs)(r.li,{children:[`감싸는 요소는 ref와 props를 전달하는 컴포넌트여야 합니다. `,(0,y.jsx)(r.code,{children:`Button`}),` · `,(0,y.jsx)(r.code,{children:`IconButton`}),` · `,(0,y.jsx)(r.code,{children:`TextButton`}),` · `,(0,y.jsx)(r.code,{children:`Link`}),`를 쓸 수 있습니다.`]}),`
`]}),`
`,(0,y.jsx)(r.h2,{id:`props`,children:`Props`}),`
`,(0,y.jsx)(l,{of:d})]})}function v(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,y.jsx)(t,{...e,children:(0,y.jsx)(_,{...e})}):_(e)}var y;function b(){return(b=e((()=>{y=a(),s(),r(),u(),m(),c(),f()})))()}b();export{v as default};