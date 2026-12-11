import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{p as t,r as n,w as r,y as i}from"./blocks-XJwmpuIs.js";import{t as a}from"./jsx-runtime-MKhVqBIO.js";import{i as o,r as s}from"./react-DITjJg24.js";import{Bn as c,Vn as l,n as u,r as d}from"./iframe-C7glEa0_.js";import{r as f,t as p}from"./UsageGuidelines-xA3YIKGk.js";import{i as m,r as h,t as g}from"./Slider.showcase.stories-CtJArvki.js";function _(e){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...o(),...e.components};return(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(t,{title:`Components/Slider/Usage`,id:`components-slider-usage`,name:`Docs`}),`
`,(0,y.jsx)(r.h1,{id:`slider`,children:`Slider`}),`
`,(0,y.jsx)(r.p,{children:`정해진 범위에서 수치를 조절합니다. 드래그와 키보드를 지원하며 숫자 입력 필드를 함께 사용할 수 있습니다.`}),`
`,(0,y.jsx)(n,{of:g}),`
`,(0,y.jsx)(p,{names:[`slider`]}),`
`,(0,y.jsx)(r.h2,{id:`사용-시점`,children:`사용 시점`}),`
`,(0,y.jsxs)(r.ul,{children:[`
`,(0,y.jsx)(r.li,{children:`인원 · 투명도처럼 최솟값과 최댓값이 정해진 숫자를 고를 때 사용합니다.`}),`
`]}),`
`,(0,y.jsx)(r.h2,{id:`종류`,children:`종류`}),`
`,(0,y.jsxs)(r.ul,{children:[`
`,(0,y.jsxs)(r.li,{children:[`범위는 `,(0,y.jsx)(r.code,{children:`minValue`}),` · `,(0,y.jsx)(r.code,{children:`maxValue`}),`로 정합니다. 기본은 0부터 100까지입니다.`]}),`
`,(0,y.jsxs)(r.li,{children:[`값 사이 간격은 `,(0,y.jsx)(r.code,{children:`step`}),`으로 정합니다. 기본은 1입니다.`]}),`
`,(0,y.jsxs)(r.li,{children:[(0,y.jsx)(r.code,{children:`showInput`}),`을 켜면 오른쪽에 숫자 입력 필드가 보입니다. 기본은 켜짐입니다.`]}),`
`,(0,y.jsxs)(r.li,{children:[(0,y.jsx)(r.code,{children:`unit`}),`을 주면 숫자 입력 필드 오른쪽과 값 라벨에 단위가 붙습니다.`]}),`
`,(0,y.jsxs)(r.li,{children:[(0,y.jsx)(r.code,{children:`valueLabel`}),`을 켜면 손잡이 위에 현재 값이 보입니다. 기본은 켜짐입니다.`]}),`
`,(0,y.jsxs)(r.li,{children:[`숫자 형식은 `,(0,y.jsx)(r.code,{children:`formatOptions`}),`로 바꿉니다.`]}),`
`]}),`
`,(0,y.jsx)(r.h2,{id:`상태`,children:`상태`}),`
`,(0,y.jsx)(n,{of:h}),`
`,(0,y.jsxs)(r.ul,{children:[`
`,(0,y.jsx)(r.li,{children:`마우스를 올리거나 드래그하거나 키보드 포커스를 받으면 손잡이 위에 값 라벨이 보입니다.`}),`
`,(0,y.jsx)(r.li,{children:`드래그하는 동안 손잡이 주위에 반투명한 원이 보입니다.`}),`
`,(0,y.jsx)(r.li,{children:`키보드 포커스를 받으면 손잡이에 포커스 테두리가 보입니다.`}),`
`,(0,y.jsxs)(r.li,{children:[(0,y.jsx)(r.code,{children:`disabled`}),`이면 값을 바꿀 수 없습니다.`]}),`
`]}),`
`,(0,y.jsx)(r.h2,{id:`사용-예시`,children:`사용 예시`}),`
`,(0,y.jsx)(i,{language:`tsx`,code:`import { Slider } from '@jhsolution0408/platform-design-system';

<Slider aria-label="인원" minValue={1} maxValue={200} defaultValue={100} unit="명" />

// 제어 컴포넌트 + 변경 완료 시점에만 저장
<Slider aria-label="투명도" value={opacity} onChange={setOpacity} onChangeEnd={save} step={10} unit="%" />

// 숫자 입력 칸 없이
<Slider aria-label="볼륨" defaultValue={70} showInput={false} />`}),`
`,(0,y.jsx)(r.h2,{id:`접근성`,children:`접근성`}),`
`,(0,y.jsxs)(r.ul,{children:[`
`,(0,y.jsxs)(r.li,{children:[`화면에 보이는 라벨이 없으므로 `,(0,y.jsx)(r.code,{children:`aria-label`}),` 또는 `,(0,y.jsx)(r.code,{children:`aria-labelledby`}),`로 이름을 꼭 붙입니다.`]}),`
`,(0,y.jsxs)(r.li,{children:[`숫자 입력 필드의 이름은 `,(0,y.jsx)(r.code,{children:`inputLabel`}),`로 정합니다. 기본은 `,(0,y.jsx)(r.code,{children:`값 입력`}),`입니다.`]}),`
`,(0,y.jsx)(r.li,{children:`키보드로 이렇게 조작합니다.`}),`
`]}),`
`,(0,y.jsxs)(r.table,{children:[(0,y.jsx)(r.thead,{children:(0,y.jsxs)(r.tr,{children:[(0,y.jsx)(r.th,{children:`키`}),(0,y.jsx)(r.th,{children:`동작`})]})}),(0,y.jsxs)(r.tbody,{children:[(0,y.jsxs)(r.tr,{children:[(0,y.jsx)(r.td,{children:`← · → · ↑ · ↓`}),(0,y.jsxs)(r.td,{children:[`한 `,(0,y.jsx)(r.code,{children:`step`}),`만큼 이동`]})]}),(0,y.jsxs)(r.tr,{children:[(0,y.jsx)(r.td,{children:`Page Up · Page Down`}),(0,y.jsx)(r.td,{children:`크게 이동`})]}),(0,y.jsxs)(r.tr,{children:[(0,y.jsx)(r.td,{children:`Home · End`}),(0,y.jsx)(r.td,{children:`최솟값 · 최댓값으로 이동`})]}),(0,y.jsxs)(r.tr,{children:[(0,y.jsx)(r.td,{children:`숫자 입력 필드에서 ↑ · ↓`}),(0,y.jsxs)(r.td,{children:[`한 `,(0,y.jsx)(r.code,{children:`step`}),`만큼 이동`]})]})]})]}),`
`,(0,y.jsx)(r.h2,{id:`사용-규칙`,children:`사용 규칙`}),`
`,(0,y.jsxs)(r.ul,{children:[`
`,(0,y.jsxs)(r.li,{children:[(0,y.jsx)(r.code,{children:`onChange`}),`는 값이 바뀌는 동안 계속 호출됩니다. 저장처럼 한 번만 할 일은 `,(0,y.jsx)(r.code,{children:`onChangeEnd`}),`에서 처리합니다.`]}),`
`,(0,y.jsxs)(r.li,{children:[(0,y.jsx)(r.code,{children:`onChangeEnd`}),`는 드래그를 마치거나, 키를 누르거나, 숫자 입력 필드의 값을 확정할 때 호출됩니다.`]}),`
`,(0,y.jsxs)(r.li,{children:[`숫자 입력 필드의 값은 Enter를 누르거나 다른 곳을 선택하면 확정됩니다. 범위를 벗어난 값은 범위 안으로, `,(0,y.jsx)(r.code,{children:`step`}),`에 맞게 바뀝니다.`]}),`
`]}),`
`,(0,y.jsx)(r.h2,{id:`props`,children:`Props`}),`
`,(0,y.jsx)(u,{of:c})]})}function v(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,y.jsx)(t,{...e,children:(0,y.jsx)(_,{...e})}):_(e)}var y;function b(){return(b=e((()=>{y=a(),s(),r(),d(),m(),l(),f()})))()}b();export{v as default};