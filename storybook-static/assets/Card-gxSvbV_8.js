import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{p as t,r as n,w as r,y as i}from"./blocks-XJwmpuIs.js";import{t as a}from"./jsx-runtime-MKhVqBIO.js";import{i as o,r as s}from"./react-DITjJg24.js";import{B as c,I as l,R as u,n as d,r as f,z as p}from"./iframe-C7glEa0_.js";import{r as m,t as h}from"./UsageGuidelines-xA3YIKGk.js";import{n as g,r as _}from"./Card.stories--L545A0g.js";function v(e){let r={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...o(),...e.components};return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(t,{title:`Components/Card/Usage`,id:`components-card-usage`,name:`Docs`}),`
`,(0,b.jsx)(r.h1,{id:`card`,children:`Card`}),`
`,(0,b.jsx)(r.p,{children:`관련 정보와 동작을 하나의 영역으로 묶습니다. 헤더·본문·푸터를 필요한 만큼 조합합니다.`}),`
`,(0,b.jsx)(n,{of:g}),`
`,(0,b.jsx)(h,{names:[`card`]}),`
`,(0,b.jsx)(r.h2,{id:`사용-시점`,children:`사용 시점`}),`
`,(0,b.jsxs)(r.table,{children:[(0,b.jsx)(r.thead,{children:(0,b.jsxs)(r.tr,{children:[(0,b.jsx)(r.th,{children:`컴포넌트`}),(0,b.jsx)(r.th,{children:`쓰임`})]})}),(0,b.jsxs)(r.tbody,{children:[(0,b.jsxs)(r.tr,{children:[(0,b.jsx)(r.td,{children:(0,b.jsx)(r.code,{children:`Card`})}),(0,b.jsx)(r.td,{children:`헤더·본문·푸터를 감싸는 컨테이너`})]}),(0,b.jsxs)(r.tr,{children:[(0,b.jsx)(r.td,{children:(0,b.jsx)(r.code,{children:`CardHeader`})}),(0,b.jsx)(r.td,{children:`제목 · 설명 · 오른쪽 버튼`})]}),(0,b.jsxs)(r.tr,{children:[(0,b.jsx)(r.td,{children:(0,b.jsx)(r.code,{children:`CardContent`})}),(0,b.jsx)(r.td,{children:`본문 내용`})]}),(0,b.jsxs)(r.tr,{children:[(0,b.jsx)(r.td,{children:(0,b.jsx)(r.code,{children:`CardFooter`})}),(0,b.jsx)(r.td,{children:`하단 동작 영역. 버튼을 동일한 너비로 배치합니다.`})]})]})]}),`
`,(0,b.jsxs)(r.ul,{children:[`
`,(0,b.jsx)(r.li,{children:`필요한 부분만 넣습니다. 예를 들어 푸터 없이 헤더와 본문만 써도 됩니다.`}),`
`,(0,b.jsxs)(r.li,{children:[`하단 버튼은 기본적으로 세로로 쌓입니다. 나란히 배치하려면 `,(0,b.jsx)(r.code,{children:`CardFooter layout="horizontal"`}),`을 사용합니다. 버튼 하나만 넣으면 전체 너비를 채웁니다.`]}),`
`,(0,b.jsxs)(r.li,{children:[`헤더의 `,(0,b.jsx)(r.code,{children:`action`}),`에는 버튼 등 필요한 보조 동작을 넣을 수 있습니다.`]}),`
`]}),`
`,(0,b.jsx)(r.h2,{id:`사용-예시`,children:`사용 예시`}),`
`,(0,b.jsx)(i,{language:`tsx`,code:`import { Button, Card, CardHeader, CardContent, CardFooter } from '@jhsolution0408/platform-design-system';

<Card>
<CardHeader title="이번 달 사용량" description="10월 1일 – 16일"
  action={<Button variant="tertiary" appearance="outline" size="sm">상세</Button>} />
<CardContent>…</CardContent>
<CardFooter>
  <Button size="md">보고서 보기</Button>
  <Button variant="tertiary" appearance="outline" size="md">닫기</Button>
</CardFooter>
</Card>`}),`
`,(0,b.jsx)(r.h2,{id:`접근성`,children:`접근성`}),`
`,(0,b.jsxs)(r.ul,{children:[`
`,(0,b.jsxs)(r.li,{children:[`카드 제목은 제목 요소(기본 `,(0,b.jsx)(r.code,{children:`<h3>`}),`)입니다. 페이지 구조에 맞게 `,(0,b.jsx)(r.code,{children:`headingLevel`}),`로 바꿉니다.`]}),`
`]}),`
`,(0,b.jsx)(r.h2,{id:`사용-규칙`,children:`사용 규칙`}),`
`,(0,b.jsxs)(r.ul,{children:[`
`,(0,b.jsx)(r.li,{children:`카드는 부모 너비를 채웁니다. 너비는 카드를 감싼 영역에서 정합니다.`}),`
`,(0,b.jsx)(r.li,{children:`설명이 길면 줄바꿈되며 잘리지 않습니다.`}),`
`]}),`
`,(0,b.jsx)(r.h2,{id:`props`,children:`Props`}),`
`,(0,b.jsx)(r.h3,{id:`card-1`,children:`Card`}),`
`,(0,b.jsx)(d,{of:l}),`
`,(0,b.jsx)(r.h3,{id:`cardheader`,children:`CardHeader`}),`
`,(0,b.jsx)(d,{of:p}),`
`,(0,b.jsx)(r.h3,{id:`cardfooter`,children:`CardFooter`}),`
`,(0,b.jsx)(d,{of:u})]})}function y(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,b.jsx)(t,{...e,children:(0,b.jsx)(v,{...e})}):v(e)}var b;function x(){return(x=e((()=>{b=a(),s(),r(),f(),_(),c(),m()})))()}x();export{y as default};