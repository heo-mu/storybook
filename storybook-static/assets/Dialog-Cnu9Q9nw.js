import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{p as t,r as n,w as r,y as i}from"./blocks-XJwmpuIs.js";import{t as a}from"./jsx-runtime-MKhVqBIO.js";import{i as o,r as s}from"./react-DITjJg24.js";import{n as c,nt as l,r as u,tt as d}from"./iframe-C7glEa0_.js";import{r as f,t as p}from"./UsageGuidelines-xA3YIKGk.js";import{r as m,t as h}from"./Dialog.stories-BkvjoZPh.js";function g(e){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...o(),...e.components};return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(t,{title:`Components/Dialog/Usage`,id:`components-dialog-usage`,name:`Docs`}),`
`,(0,v.jsx)(r.h1,{id:`dialog`,children:`Dialog`}),`
`,(0,v.jsx)(r.p,{children:`사용자의 확인이나 선택이 필요할 때 여는 모달 대화상자입니다. 열린 동안 배경 화면의 조작을 제한합니다.`}),`
`,(0,v.jsx)(n,{of:h}),`
`,(0,v.jsx)(p,{names:[`dialog`]}),`
`,(0,v.jsx)(r.h2,{id:`사용-시점`,children:`사용 시점`}),`
`,(0,v.jsxs)(r.ul,{children:[`
`,(0,v.jsx)(r.li,{children:`다음으로 넘어가기 전에 사용자의 확인이나 선택이 필요할 때 씁니다.`}),`
`,(0,v.jsxs)(r.li,{children:[`삭제처럼 사용자의 흐름을 멈추고 확인받아야 할 때는 `,(0,v.jsx)(r.code,{children:`role="alertdialog"`}),`를 씁니다.`]}),`
`]}),`
`,(0,v.jsx)(r.h2,{id:`사용-예시`,children:`사용 예시`}),`
`,(0,v.jsx)(i,{language:`tsx`,code:`import { Button, Dialog } from '@jhsolution0408/platform-design-system';

<Dialog
trigger={<Button>삭제</Button>}
role="alertdialog"
title="파일을 삭제할까요?"
description="삭제한 파일은 되돌릴 수 없습니다."
actions={(close) => (
  <>
    <Button variant="tertiary" appearance="solid" size="lg" onClick={close}>취소</Button>
    <Button size="lg" onClick={() => { remove(); close(); }}>삭제</Button>
  </>
)}
/>

// 직접 열고 닫기
<Dialog open={open} onOpenChange={setOpen} title="…" actions={…} />`}),`
`,(0,v.jsxs)(r.ul,{children:[`
`,(0,v.jsxs)(r.li,{children:[(0,v.jsx)(r.code,{children:`trigger`}),`로 넘긴 요소를 누르면 열립니다. 직접 열고 닫으려면 `,(0,v.jsx)(r.code,{children:`open`}),`과 `,(0,v.jsx)(r.code,{children:`onOpenChange`}),`를 씁니다.`]}),`
`,(0,v.jsxs)(r.li,{children:[`버튼은 `,(0,v.jsx)(r.code,{children:`actions`}),`에 넣으며, 같은 너비로 나란히 놓입니다. 함수로 넘기면 대화상자를 닫는 `,(0,v.jsx)(r.code,{children:`close`}),`를 받습니다.`]}),`
`,(0,v.jsxs)(r.li,{children:[`버튼은 취소에 `,(0,v.jsx)(r.code,{children:`Button`}),`의 `,(0,v.jsx)(r.code,{children:`tertiary`}),` · `,(0,v.jsx)(r.code,{children:`solid`}),` · `,(0,v.jsx)(r.code,{children:`lg`}),`, 주 행동에 `,(0,v.jsx)(r.code,{children:`primary`}),` · `,(0,v.jsx)(r.code,{children:`solid`}),` · `,(0,v.jsx)(r.code,{children:`lg`}),`를 씁니다.`]}),`
`,(0,v.jsxs)(r.li,{children:[`제목과 버튼 사이에 내용이 필요하면 `,(0,v.jsx)(r.code,{children:`children`}),`으로 넣습니다.`]}),`
`]}),`
`,(0,v.jsx)(r.h2,{id:`접근성`,children:`접근성`}),`
`,(0,v.jsxs)(r.ul,{children:[`
`,(0,v.jsx)(r.li,{children:`열리면 포커스가 대화상자 안으로 옮겨지고, Tab · Shift+Tab은 대화상자 안에서만 움직입니다.`}),`
`,(0,v.jsx)(r.li,{children:`닫히면 대화상자를 연 요소로 포커스가 돌아갑니다.`}),`
`,(0,v.jsxs)(r.li,{children:[(0,v.jsx)(r.code,{children:`title`}),`은 대화상자의 이름, `,(0,v.jsx)(r.code,{children:`description`}),`은 설명으로 화면 낭독기가 읽습니다.`]}),`
`]}),`
`,(0,v.jsx)(r.h2,{id:`사용-규칙`,children:`사용 규칙`}),`
`,(0,v.jsxs)(r.ul,{children:[`
`,(0,v.jsxs)(r.li,{children:[`Esc를 누르면 닫힙니다. 막으려면 `,(0,v.jsx)(r.code,{children:`keyboardDismissDisabled`}),`를 씁니다.`]}),`
`,(0,v.jsxs)(r.li,{children:[`바깥을 눌러 닫는 것은 `,(0,v.jsx)(r.code,{children:`dismissable`}),`일 때만 됩니다. 입력한 내용을 잃지 않도록 기본으로 꺼져 있습니다.`]}),`
`,(0,v.jsxs)(r.li,{children:[`닫기(X) 버튼은 없습니다. 닫는 버튼은 `,(0,v.jsx)(r.code,{children:`actions`}),`에 넣습니다.`]}),`
`,(0,v.jsx)(r.li,{children:`크기는 한 가지(420px)입니다. 확인 · 선택처럼 짧은 내용에 쓰고, 안에 넣는 입력 필드는 1–2개까지로 합니다. 입력할 항목이 많으면 대화상자 대신 화면으로 만듭니다.`}),`
`]}),`
`,(0,v.jsx)(r.h2,{id:`props`,children:`Props`}),`
`,(0,v.jsx)(c,{of:d})]})}function _(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,v.jsx)(t,{...e,children:(0,v.jsx)(g,{...e})}):g(e)}var v;function y(){return(y=e((()=>{v=a(),s(),r(),u(),m(),l(),f()})))()}y();export{_ as default};