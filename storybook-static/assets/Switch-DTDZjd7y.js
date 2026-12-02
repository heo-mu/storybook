import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-CkfmTWDH.js";import{i as n,r}from"./react-DITjJg24.js";import{c as i,l as a,n as o,r as s,u as c}from"./blocks-3vmpHj2W.js";import{r as l,t as u}from"./UsageGuidelines-RTp2rEGA.js";import{n as d,t as f}from"./Switch-DoHOV-he.js";import{a as p,n as m,r as h,t as g}from"./Switch.showcase.stories-DbKnMGZi.js";function _(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...n(),...e.components};return(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(i,{title:`Components/Switch/Usage`,id:`components-switch-usage`,name:`Docs`}),`
`,(0,y.jsx)(t.h1,{id:`switch`,children:`Switch`}),`
`,(0,y.jsx)(t.p,{children:`알림·자동 저장 등 두 상태를 갖는 설정을 켜거나 끕니다.`}),`
`,(0,y.jsx)(s,{of:m}),`
`,(0,y.jsx)(u,{names:[`switch`]}),`
`,(0,y.jsx)(t.h2,{id:`사용-시점`,children:`사용 시점`}),`
`,(0,y.jsxs)(t.ul,{children:[`
`,(0,y.jsx)(t.li,{children:`알림 받기 · 자동 저장처럼 켜거나 끄는 설정에 사용합니다.`}),`
`]}),`
`,(0,y.jsx)(t.h2,{id:`종류`,children:`종류`}),`
`,(0,y.jsxs)(t.ul,{children:[`
`,(0,y.jsxs)(t.li,{children:[`켜짐은 `,(0,y.jsx)(t.code,{children:`checked`}),` · `,(0,y.jsx)(t.code,{children:`defaultChecked`}),`로 정합니다.`]}),`
`,(0,y.jsxs)(t.li,{children:[`크기는 `,(0,y.jsx)(t.code,{children:`size`}),`(`,(0,y.jsx)(t.code,{children:`sm`}),` · `,(0,y.jsx)(t.code,{children:`md`}),`)로 고릅니다. 기본은 `,(0,y.jsx)(t.code,{children:`sm`}),`입니다.`]}),`
`,(0,y.jsxs)(t.li,{children:[(0,y.jsx)(t.code,{children:`label`}),`을 빼면 스위치만 보입니다.`]}),`
`]}),`
`,(0,y.jsx)(t.h2,{id:`상태`,children:`상태`}),`
`,(0,y.jsx)(s,{of:h}),`
`,(0,y.jsxs)(t.ul,{children:[`
`,(0,y.jsx)(t.li,{children:`마우스를 올리거나 누르면 모양이 바뀝니다.`}),`
`,(0,y.jsxs)(t.li,{children:[(0,y.jsx)(t.code,{children:`disabled`}),`이면 누를 수 없고 키보드 포커스를 받지 않습니다.`]}),`
`,(0,y.jsx)(t.li,{children:`키보드 포커스를 받으면 스위치 둘레에 포커스 테두리가 보입니다.`}),`
`]}),`
`,(0,y.jsx)(t.h2,{id:`움직임`,children:`움직임`}),`
`,(0,y.jsx)(s,{of:g}),`
`,(0,y.jsxs)(t.ul,{children:[`
`,(0,y.jsx)(t.li,{children:`누르는 동안 스위치가 살짝 줄어들고, 손을 떼면 원래 크기로 돌아옵니다. 누른 채로 포인터가 스위치 밖으로 나가도 돌아옵니다. Space를 누르고 있는 동안도 같습니다.`}),`
`,(0,y.jsx)(t.li,{children:`켜거나 끄면 썸이 반대쪽 끝으로 미끄러지듯 움직여 튕김 없이 멈추고, 트랙 색도 함께 바뀝니다. 멈춘 모습은 디자인과 같습니다.`}),`
`,(0,y.jsxs)(t.li,{children:[`빠르게 여러 번 눌러도 썸은 지금 있는 자리에서 방향을 바꾸고, 마지막으로 누른 상태에서 멈춥니다. `,(0,y.jsx)(t.code,{children:`checked`}),`를 밖에서 바꿔도 같은 움직임으로 바뀝니다.`]}),`
`,(0,y.jsx)(t.li,{children:`비활성 스위치는 반응하지 않습니다.`}),`
`,(0,y.jsx)(t.li,{children:`운영체제에서 움직임 줄이기를 설정하면 스위치가 줄어들지 않고, 썸과 색이 바로 바뀝니다.`}),`
`]}),`
`,(0,y.jsx)(t.h2,{id:`사용-예시`,children:`사용 예시`}),`
`,(0,y.jsx)(a,{language:`tsx`,code:`import { Switch } from '@jhsolution0408/platform-design-system';

<Switch label="알림 받기" name="notify" defaultChecked />

// 제어 컴포넌트
<Switch label="자동 저장" checked={autoSave} onChange={(e) => setAutoSave(e.target.checked)} size="md" />`}),`
`,(0,y.jsx)(t.h2,{id:`접근성`,children:`접근성`}),`
`,(0,y.jsxs)(t.ul,{children:[`
`,(0,y.jsxs)(t.li,{children:[(0,y.jsx)(t.code,{children:`label`}),`이 없으면 `,(0,y.jsx)(t.code,{children:`aria-label`}),`로 이름을 꼭 붙입니다.`]}),`
`,(0,y.jsx)(t.li,{children:`Space 키로 켜고 끕니다. 화면 낭독기에는 "켜짐" 또는 "꺼짐"으로 전달됩니다.`}),`
`]}),`
`,(0,y.jsx)(t.h2,{id:`사용-규칙`,children:`사용 규칙`}),`
`,(0,y.jsxs)(t.ul,{children:[`
`,(0,y.jsxs)(t.li,{children:[`나머지 `,(0,y.jsx)(t.code,{children:`<input>`}),` 속성과 `,(0,y.jsx)(t.code,{children:`ref`}),`는 실제 스위치에 전달되고, `,(0,y.jsx)(t.code,{children:`className`}),` · `,(0,y.jsx)(t.code,{children:`style`}),`은 라벨을 포함한 바깥 요소에 적용됩니다.`]}),`
`]}),`
`,(0,y.jsx)(t.h2,{id:`props`,children:`Props`}),`
`,(0,y.jsx)(o,{of:f})]})}function v(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,y.jsx)(t,{...e,children:(0,y.jsx)(_,{...e})}):_(e)}var y;function b(){return(b=e((()=>{y=t(),r(),c(),p(),d(),l()})))()}b();export{v as default};