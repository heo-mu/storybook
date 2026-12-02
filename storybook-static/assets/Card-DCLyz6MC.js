import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-Cz1xIMnm.js";import{i as n,r}from"./react-DITjJg24.js";import{c as i,l as a,n as o,r as s,s as c}from"./blocks-CwCsYssH.js";import{a as l,i as u,r as d,t as f}from"./Card-l_KO1iUb.js";import{n as p,r as m}from"./Card.stories-DHVpQ9IP.js";function h(e){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...n(),...e.components};return(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(c,{title:`Components/Card/Usage`,id:`components-card-usage`,name:`Docs`}),`
`,(0,_.jsx)(t.h1,{id:`card`,children:`Card`}),`
`,(0,_.jsx)(t.p,{children:`관련 정보와 동작을 하나의 영역으로 묶습니다. 헤더·본문·푸터를 필요한 만큼 조합합니다.`}),`
`,(0,_.jsx)(s,{of:p}),`
`,(0,_.jsx)(t.h2,{id:`사용-시점`,children:`사용 시점`}),`
`,(0,_.jsxs)(t.table,{children:[(0,_.jsx)(t.thead,{children:(0,_.jsxs)(t.tr,{children:[(0,_.jsx)(t.th,{children:`컴포넌트`}),(0,_.jsx)(t.th,{children:`쓰임`})]})}),(0,_.jsxs)(t.tbody,{children:[(0,_.jsxs)(t.tr,{children:[(0,_.jsx)(t.td,{children:(0,_.jsx)(t.code,{children:`Card`})}),(0,_.jsx)(t.td,{children:`헤더·본문·푸터를 감싸는 컨테이너`})]}),(0,_.jsxs)(t.tr,{children:[(0,_.jsx)(t.td,{children:(0,_.jsx)(t.code,{children:`CardHeader`})}),(0,_.jsx)(t.td,{children:`제목 · 설명 · 오른쪽 버튼`})]}),(0,_.jsxs)(t.tr,{children:[(0,_.jsx)(t.td,{children:(0,_.jsx)(t.code,{children:`CardContent`})}),(0,_.jsx)(t.td,{children:`본문 내용`})]}),(0,_.jsxs)(t.tr,{children:[(0,_.jsx)(t.td,{children:(0,_.jsx)(t.code,{children:`CardFooter`})}),(0,_.jsx)(t.td,{children:`하단 동작 영역. 버튼을 동일한 너비로 배치합니다.`})]})]})]}),`
`,(0,_.jsxs)(t.ul,{children:[`
`,(0,_.jsx)(t.li,{children:`필요한 부분만 넣습니다. 예를 들어 푸터 없이 헤더와 본문만 써도 됩니다.`}),`
`,(0,_.jsxs)(t.li,{children:[`하단 버튼은 기본적으로 세로로 쌓입니다. 나란히 배치하려면 `,(0,_.jsx)(t.code,{children:`CardFooter layout="horizontal"`}),`을 사용합니다. 버튼 하나만 넣으면 전체 너비를 채웁니다.`]}),`
`,(0,_.jsxs)(t.li,{children:[`헤더의 `,(0,_.jsx)(t.code,{children:`action`}),`에는 버튼 등 필요한 보조 동작을 넣을 수 있습니다.`]}),`
`]}),`
`,(0,_.jsx)(t.h2,{id:`사용-예시`,children:`사용 예시`}),`
`,(0,_.jsx)(i,{language:`tsx`,code:`import { Button, Card, CardHeader, CardContent, CardFooter } from '@jhsolution0408/platform-design-system';

<Card>
<CardHeader title="이번 달 사용량" description="10월 1일 – 16일"
  action={<Button variant="tertiary" appearance="outline" size="sm">상세</Button>} />
<CardContent>…</CardContent>
<CardFooter>
  <Button size="md">보고서 보기</Button>
  <Button variant="tertiary" appearance="outline" size="md">닫기</Button>
</CardFooter>
</Card>`}),`
`,(0,_.jsx)(t.h2,{id:`접근성`,children:`접근성`}),`
`,(0,_.jsxs)(t.ul,{children:[`
`,(0,_.jsxs)(t.li,{children:[`카드 제목은 제목 요소(기본 `,(0,_.jsx)(t.code,{children:`<h3>`}),`)입니다. 페이지 구조에 맞게 `,(0,_.jsx)(t.code,{children:`headingLevel`}),`로 바꿉니다.`]}),`
`]}),`
`,(0,_.jsx)(t.h2,{id:`사용-규칙`,children:`사용 규칙`}),`
`,(0,_.jsxs)(t.ul,{children:[`
`,(0,_.jsx)(t.li,{children:`카드는 부모 너비를 채웁니다. 너비는 카드를 감싼 영역에서 정합니다.`}),`
`,(0,_.jsx)(t.li,{children:`설명이 길면 줄바꿈되며 잘리지 않습니다.`}),`
`]}),`
`,(0,_.jsx)(t.h2,{id:`props`,children:`Props`}),`
`,(0,_.jsx)(t.h3,{id:`card-1`,children:`Card`}),`
`,(0,_.jsx)(o,{of:f}),`
`,(0,_.jsx)(t.h3,{id:`cardheader`,children:`CardHeader`}),`
`,(0,_.jsx)(o,{of:u}),`
`,(0,_.jsx)(t.h3,{id:`cardfooter`,children:`CardFooter`}),`
`,(0,_.jsx)(o,{of:d})]})}function g(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,_.jsx)(t,{...e,children:(0,_.jsx)(h,{...e})}):h(e)}var _;function v(){return(v=e((()=>{_=t(),r(),a(),m(),l()})))()}v();export{g as default};