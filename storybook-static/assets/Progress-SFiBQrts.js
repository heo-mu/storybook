import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-Cq_5q5OW.js";import{i as n,r}from"./react-DITjJg24.js";import{c as i,l as a,n as o,r as s,u as c}from"./blocks-BEAjVHaw.js";import{r as l,t as u}from"./UsageGuidelines-Dc9Ru1EW.js";import{n as d,t as f}from"./Progress-D-QkmnvL.js";import{r as p,t as m}from"./Progress.showcase.stories-DjZlCV7R.js";function h(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...n(),...e.components};return(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(i,{title:`Components/Progress/Usage`,id:`components-progress-usage`,name:`Docs`}),`
`,(0,_.jsx)(t.h1,{id:`progress`,children:`Progress`}),`
`,(0,_.jsx)(t.p,{children:`작업의 진행률을 막대로 표시합니다. 진행률을 알 수 없는 작업에는 Loading을 사용합니다.`}),`
`,(0,_.jsx)(s,{of:m}),`
`,(0,_.jsx)(u,{names:[`progress`]}),`
`,(0,_.jsx)(t.h2,{id:`사용-시점`,children:`사용 시점`}),`
`,(0,_.jsxs)(t.ul,{children:[`
`,(0,_.jsx)(t.li,{children:`업로드처럼 진행률을 알 수 있는 작업에 씁니다.`}),`
`,(0,_.jsx)(t.li,{children:`진행률을 알 수 없으면 진행 막대 대신 Loading을 씁니다.`}),`
`]}),`
`,(0,_.jsx)(t.h2,{id:`사용-예시`,children:`사용 예시`}),`
`,(0,_.jsx)(a,{language:`tsx`,code:`import { Progress } from '@jhsolution0408/platform-design-system';

<Progress aria-label="업로드" value={percent} />
<Progress aria-labelledby="job-title" value={done} maxValue={total} valueLabel={\`\${total}개 중 \${done}개\`} />`}),`
`,(0,_.jsxs)(t.ul,{children:[`
`,(0,_.jsxs)(t.li,{children:[(0,_.jsx)(t.code,{children:`value`}),`는 `,(0,_.jsx)(t.code,{children:`minValue`}),`와 `,(0,_.jsx)(t.code,{children:`maxValue`}),` 사이의 값입니다. 기본 범위는 0 – 100입니다.`]}),`
`,(0,_.jsx)(t.li,{children:`막대는 부모 너비를 채웁니다.`}),`
`]}),`
`,(0,_.jsx)(t.h2,{id:`접근성`,children:`접근성`}),`
`,(0,_.jsxs)(t.ul,{children:[`
`,(0,_.jsxs)(t.li,{children:[(0,_.jsx)(t.code,{children:`aria-label`}),` 또는 `,(0,_.jsx)(t.code,{children:`aria-labelledby`}),`로 이름을 꼭 붙입니다.`]}),`
`,(0,_.jsxs)(t.li,{children:[`막대에는 라벨이나 수치가 보이지 않습니다. 화면 낭독기가 읽을 수치 설명은 `,(0,_.jsx)(t.code,{children:`valueLabel`}),`로 전합니다.`]}),`
`]}),`
`,(0,_.jsx)(t.h2,{id:`props`,children:`Props`}),`
`,(0,_.jsx)(o,{of:f})]})}function g(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,_.jsx)(t,{...e,children:(0,_.jsx)(h,{...e})}):h(e)}var _;function v(){return(v=e((()=>{_=t(),r(),c(),p(),d(),l()})))()}v();export{g as default};