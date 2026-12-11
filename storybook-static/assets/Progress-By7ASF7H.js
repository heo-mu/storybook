import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{p as t,r as n,w as r,y as i}from"./blocks-XJwmpuIs.js";import{t as a}from"./jsx-runtime-MKhVqBIO.js";import{i as o,r as s}from"./react-DITjJg24.js";import{St as c,n as l,r as u,xt as d}from"./iframe-C7glEa0_.js";import{r as f,t as p}from"./UsageGuidelines-xA3YIKGk.js";import{r as m,t as h}from"./Progress.showcase.stories-D6YgBlvi.js";function g(e){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...o(),...e.components};return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(t,{title:`Components/Progress/Usage`,id:`components-progress-usage`,name:`Docs`}),`
`,(0,v.jsx)(r.h1,{id:`progress`,children:`Progress`}),`
`,(0,v.jsx)(r.p,{children:`작업의 진행률을 막대로 표시합니다. 진행률을 알 수 없는 작업에는 Loading을 사용합니다.`}),`
`,(0,v.jsx)(n,{of:h}),`
`,(0,v.jsx)(p,{names:[`progress`]}),`
`,(0,v.jsx)(r.h2,{id:`사용-시점`,children:`사용 시점`}),`
`,(0,v.jsxs)(r.ul,{children:[`
`,(0,v.jsx)(r.li,{children:`업로드처럼 진행률을 알 수 있는 작업에 씁니다.`}),`
`,(0,v.jsx)(r.li,{children:`진행률을 알 수 없으면 진행 막대 대신 Loading을 씁니다.`}),`
`]}),`
`,(0,v.jsx)(r.h2,{id:`사용-예시`,children:`사용 예시`}),`
`,(0,v.jsx)(i,{language:`tsx`,code:`import { Progress } from '@jhsolution0408/platform-design-system';

<Progress aria-label="업로드" value={percent} />
<Progress aria-labelledby="job-title" value={done} maxValue={total} valueLabel={\`\${total}개 중 \${done}개\`} />`}),`
`,(0,v.jsxs)(r.ul,{children:[`
`,(0,v.jsxs)(r.li,{children:[(0,v.jsx)(r.code,{children:`value`}),`는 `,(0,v.jsx)(r.code,{children:`minValue`}),`와 `,(0,v.jsx)(r.code,{children:`maxValue`}),` 사이의 값입니다. 기본 범위는 0 – 100입니다.`]}),`
`,(0,v.jsx)(r.li,{children:`막대는 부모 너비를 채웁니다.`}),`
`]}),`
`,(0,v.jsx)(r.h2,{id:`접근성`,children:`접근성`}),`
`,(0,v.jsxs)(r.ul,{children:[`
`,(0,v.jsxs)(r.li,{children:[(0,v.jsx)(r.code,{children:`aria-label`}),` 또는 `,(0,v.jsx)(r.code,{children:`aria-labelledby`}),`로 이름을 꼭 붙입니다.`]}),`
`,(0,v.jsxs)(r.li,{children:[`막대에는 라벨이나 수치가 보이지 않습니다. 화면 낭독기가 읽을 수치 설명은 `,(0,v.jsx)(r.code,{children:`valueLabel`}),`로 전합니다.`]}),`
`]}),`
`,(0,v.jsx)(r.h2,{id:`props`,children:`Props`}),`
`,(0,v.jsx)(l,{of:d})]})}function _(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,v.jsx)(t,{...e,children:(0,v.jsx)(g,{...e})}):g(e)}var v;function y(){return(y=e((()=>{v=a(),s(),r(),u(),m(),c(),f()})))()}y();export{_ as default};