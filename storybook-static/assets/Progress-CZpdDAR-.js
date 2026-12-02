import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-Cz1xIMnm.js";import{i as n,r}from"./react-DITjJg24.js";import{c as i,l as a,n as o,r as s,s as c}from"./blocks-CwCsYssH.js";import{n as l,t as u}from"./Progress-D9o7El2A.js";import{r as d,t as f}from"./Progress.showcase.stories-CvyEyFNr.js";function p(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...n(),...e.components};return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(c,{title:`Components/Progress/Usage`,id:`components-progress-usage`,name:`Docs`}),`
`,(0,h.jsx)(t.h1,{id:`progress`,children:`Progress`}),`
`,(0,h.jsx)(t.p,{children:`작업의 진행률을 막대로 표시합니다. 진행률을 알 수 없는 작업에는 Loading을 사용합니다.`}),`
`,(0,h.jsx)(s,{of:f}),`
`,(0,h.jsx)(t.h2,{id:`사용-시점`,children:`사용 시점`}),`
`,(0,h.jsxs)(t.ul,{children:[`
`,(0,h.jsx)(t.li,{children:`업로드처럼 진행률을 알 수 있는 작업에 씁니다.`}),`
`,(0,h.jsx)(t.li,{children:`진행률을 알 수 없으면 진행 막대 대신 Loading을 씁니다.`}),`
`]}),`
`,(0,h.jsx)(t.h2,{id:`사용-예시`,children:`사용 예시`}),`
`,(0,h.jsx)(i,{language:`tsx`,code:`import { Progress } from '@jhsolution0408/platform-design-system';

<Progress aria-label="업로드" value={percent} />
<Progress aria-labelledby="job-title" value={done} maxValue={total} valueLabel={\`\${total}개 중 \${done}개\`} />`}),`
`,(0,h.jsxs)(t.ul,{children:[`
`,(0,h.jsxs)(t.li,{children:[(0,h.jsx)(t.code,{children:`value`}),`는 `,(0,h.jsx)(t.code,{children:`minValue`}),`와 `,(0,h.jsx)(t.code,{children:`maxValue`}),` 사이의 값입니다. 기본 범위는 0 – 100입니다.`]}),`
`,(0,h.jsx)(t.li,{children:`막대는 부모 너비를 채웁니다.`}),`
`]}),`
`,(0,h.jsx)(t.h2,{id:`접근성`,children:`접근성`}),`
`,(0,h.jsxs)(t.ul,{children:[`
`,(0,h.jsxs)(t.li,{children:[(0,h.jsx)(t.code,{children:`aria-label`}),` 또는 `,(0,h.jsx)(t.code,{children:`aria-labelledby`}),`로 이름을 꼭 붙입니다.`]}),`
`,(0,h.jsxs)(t.li,{children:[`막대에는 라벨이나 수치가 보이지 않습니다. 화면 낭독기가 읽을 수치 설명은 `,(0,h.jsx)(t.code,{children:`valueLabel`}),`로 전합니다.`]}),`
`]}),`
`,(0,h.jsx)(t.h2,{id:`props`,children:`Props`}),`
`,(0,h.jsx)(o,{of:u})]})}function m(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,h.jsx)(t,{...e,children:(0,h.jsx)(p,{...e})}):p(e)}var h;function g(){return(g=e((()=>{h=t(),r(),a(),d(),l()})))()}g();export{m as default};