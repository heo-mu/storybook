import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./Tooltip-BHZ4DAgU.js";import{n as r}from"./iframe-CkfmTWDH.js";import{i,r as a}from"./react-DITjJg24.js";import{c as o,l as s,n as c,r as l,u}from"./blocks-3vmpHj2W.js";import{r as d,t as f}from"./UsageGuidelines-RTp2rEGA.js";import{i as p,n as m,t as h}from"./Tooltip.showcase.stories-yFU9aYkk.js";function g(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...i(),...e.components};return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(o,{title:`Components/Tooltip/Usage`,id:`components-tooltip-usage`,name:`Docs`}),`
`,(0,v.jsx)(t.h1,{id:`tooltip`,children:`Tooltip`}),`
`,(0,v.jsx)(t.p,{children:`요소에 마우스를 올리거나 키보드 포커스를 두면 짧은 보충 설명을 표시합니다.`}),`
`,(0,v.jsx)(l,{of:m}),`
`,(0,v.jsx)(f,{names:[`tooltip`]}),`
`,(0,v.jsx)(t.h2,{id:`사용-시점`,children:`사용 시점`}),`
`,(0,v.jsxs)(t.ul,{children:[`
`,(0,v.jsx)(t.li,{children:`버튼이나 아이콘이 무엇을 하는지 짧게 설명할 때 씁니다.`}),`
`]}),`
`,(0,v.jsx)(t.h2,{id:`종류`,children:`종류`}),`
`,(0,v.jsxs)(t.ul,{children:[`
`,(0,v.jsxs)(t.li,{children:[(0,v.jsx)(t.code,{children:`placement`}),`로 툴팁이 나타날 쪽을 고릅니다: `,(0,v.jsx)(t.code,{children:`top`}),` · `,(0,v.jsx)(t.code,{children:`right`}),` · `,(0,v.jsx)(t.code,{children:`bottom`}),` · `,(0,v.jsx)(t.code,{children:`left`}),`. 공간이 없으면 반대쪽에 나타나고, 화면 밖으로 나가지 않게 안쪽으로 밀립니다.`]}),`
`,(0,v.jsx)(t.li,{children:`화살표 끝은 요소에서 2px 떨어집니다(화살표를 포함해 10px). 네 방향 모두 같습니다.`}),`
`,(0,v.jsxs)(t.li,{children:[`화살표는 `,(0,v.jsx)(t.code,{children:`showArrow={false}`}),`로 숨길 수 있습니다.`]}),`
`]}),`
`,(0,v.jsx)(t.h2,{id:`상태`,children:`상태`}),`
`,(0,v.jsxs)(t.ul,{children:[`
`,(0,v.jsxs)(t.li,{children:[`마우스를 올리면 0.5초 뒤에 나타납니다. 시간은 `,(0,v.jsx)(t.code,{children:`delay`}),`로 바꿀 수 있습니다.`]}),`
`,(0,v.jsx)(t.li,{children:`키보드 포커스를 받으면 바로 나타납니다.`}),`
`,(0,v.jsxs)(t.li,{children:[`마우스나 포커스가 떠나거나 Esc를 누르면 닫힙니다. 닫히기까지의 시간은 `,(0,v.jsx)(t.code,{children:`closeDelay`}),`로 바꿀 수 있습니다.`]}),`
`]}),`
`,(0,v.jsx)(t.h2,{id:`움직임`,children:`움직임`}),`
`,(0,v.jsx)(l,{of:h}),`
`,(0,v.jsxs)(t.ul,{children:[`
`,(0,v.jsx)(t.li,{children:`나타날 때는 화살표 쪽에서 살짝 커지며 서서히 나타나고(0.15초), 사라질 때는 살짝 줄어들며 흐려집니다(0.1초). 튕기지 않습니다.`}),`
`,(0,v.jsx)(t.li,{children:`위 · 아래 · 왼쪽 · 오른쪽 어느 쪽에 열려도 요소를 향한 가장자리에서 커집니다. 공간이 없어 반대쪽에 열리면 실제로 열린 쪽을 따릅니다.`}),`
`,(0,v.jsx)(t.li,{children:`움직임이 끝난 모습과 위치는 디자인과 같습니다. 화살표 끝과 요소 사이 2px도 그대로입니다.`}),`
`,(0,v.jsx)(t.li,{children:`툴팁이 떠 있는 동안 다른 요소로 옮겨 가면 다시 기다리지 않고 바로 바뀝니다. 이전 툴팁은 바로 사라져 두 개가 함께 보이지 않습니다.`}),`
`,(0,v.jsx)(t.li,{children:`운영체제에서 움직임 줄이기를 설정하면 움직이지 않고 바로 나타나고 사라집니다.`}),`
`]}),`
`,(0,v.jsx)(t.h2,{id:`사용-예시`,children:`사용 예시`}),`
`,(0,v.jsx)(s,{language:`tsx`,code:`import { Button, IconButton, Tooltip } from '@jhsolution0408/platform-design-system';

<Tooltip content="변경 사항을 저장합니다">
<Button>저장</Button>
</Tooltip>

<Tooltip content="설정" placement="bottom">
<IconButton aria-label="설정" icon={<GearIcon />} />
</Tooltip>`}),`
`,(0,v.jsxs)(t.ul,{children:[`
`,(0,v.jsxs)(t.li,{children:[`툴팁을 띄울 요소를 `,(0,v.jsx)(t.code,{children:`Tooltip`}),`으로 감싸고, 설명은 `,(0,v.jsx)(t.code,{children:`content`}),`에 넣습니다.`]}),`
`]}),`
`,(0,v.jsx)(t.h2,{id:`접근성`,children:`접근성`}),`
`,(0,v.jsxs)(t.ul,{children:[`
`,(0,v.jsx)(t.li,{children:`툴팁 글자는 감싼 요소의 설명으로 화면 낭독기가 읽습니다.`}),`
`,(0,v.jsx)(t.li,{children:`Tab으로 요소에 포커스를 두면 툴팁이 나타나고, Esc로 닫습니다.`}),`
`]}),`
`,(0,v.jsx)(t.h2,{id:`사용-규칙`,children:`사용 규칙`}),`
`,(0,v.jsxs)(t.ul,{children:[`
`,(0,v.jsxs)(t.li,{children:[`감싸는 요소는 ref와 props를 전달하는 컴포넌트여야 합니다. `,(0,v.jsx)(t.code,{children:`Button`}),` · `,(0,v.jsx)(t.code,{children:`IconButton`}),` · `,(0,v.jsx)(t.code,{children:`TextButton`}),` · `,(0,v.jsx)(t.code,{children:`Link`}),`를 쓸 수 있습니다.`]}),`
`]}),`
`,(0,v.jsx)(t.h2,{id:`props`,children:`Props`}),`
`,(0,v.jsx)(c,{of:n})]})}function _(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,v.jsx)(t,{...e,children:(0,v.jsx)(g,{...e})}):g(e)}var v;function y(){return(y=e((()=>{v=r(),a(),u(),p(),t(),d()})))()}y();export{_ as default};