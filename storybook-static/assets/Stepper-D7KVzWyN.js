import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{p as t,r as n,w as r,y as i}from"./blocks-XJwmpuIs.js";import{t as a}from"./jsx-runtime-MKhVqBIO.js";import{i as o,r as s}from"./react-DITjJg24.js";import{Mt as c,Nt as l,Pt as u,jt as d,n as f,r as p}from"./iframe-C7glEa0_.js";import{r as m,t as h}from"./UsageGuidelines-xA3YIKGk.js";import{i as g,n as _,t as v}from"./Stepper.showcase.stories-Dww_oBC0.js";function y(e){let r={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...o(),...e.components};return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(t,{title:`Components/Stepper/Usage`,id:`components-stepper-usage`,name:`Docs`}),`
`,(0,x.jsx)(r.h1,{id:`stepper`,children:`Stepper`}),`
`,(0,x.jsx)(r.p,{children:`여러 단계로 이루어진 과정의 현재 위치와 진행 상태를 표시합니다. 단계 이동 버튼으로 사용하지 않습니다.`}),`
`,(0,x.jsx)(n,{of:_}),`
`,(0,x.jsx)(h,{names:[`stepper`]}),`
`,(0,x.jsx)(r.h2,{id:`사용-시점`,children:`사용 시점`}),`
`,(0,x.jsxs)(r.ul,{children:[`
`,(0,x.jsx)(r.li,{children:`가입 절차처럼 여러 단계를 차례로 거치는 과정에서 진행 상황을 보여 줄 때 씁니다.`}),`
`]}),`
`,(0,x.jsx)(r.h2,{id:`종류`,children:`종류`}),`
`,(0,x.jsxs)(r.ul,{children:[`
`,(0,x.jsxs)(r.li,{children:[`방향은 `,(0,x.jsx)(r.code,{children:`orientation`}),`(`,(0,x.jsx)(r.code,{children:`horizontal`}),` · `,(0,x.jsx)(r.code,{children:`vertical`}),`)으로 고릅니다. 기본은 `,(0,x.jsx)(r.code,{children:`horizontal`}),`입니다.`]}),`
`,(0,x.jsxs)(r.li,{children:[`단계마다 제목 `,(0,x.jsx)(r.code,{children:`label`}),`과 설명 `,(0,x.jsx)(r.code,{children:`description`}),`을 붙일 수 있습니다.`]}),`
`,(0,x.jsx)(r.li,{children:`단계 수에는 제한이 없습니다.`}),`
`]}),`
`,(0,x.jsx)(r.h2,{id:`상태`,children:`상태`}),`
`,(0,x.jsx)(n,{of:v}),`
`,(0,x.jsxs)(r.table,{children:[(0,x.jsx)(r.thead,{children:(0,x.jsxs)(r.tr,{children:[(0,x.jsx)(r.th,{children:`단계 상태`}),(0,x.jsx)(r.th,{children:`뜻`})]})}),(0,x.jsxs)(r.tbody,{children:[(0,x.jsxs)(r.tr,{children:[(0,x.jsx)(r.td,{children:(0,x.jsx)(r.code,{children:`completed`})}),(0,x.jsx)(r.td,{children:`끝난 단계. 체크 아이콘이 보입니다`})]}),(0,x.jsxs)(r.tr,{children:[(0,x.jsx)(r.td,{children:(0,x.jsx)(r.code,{children:`current`})}),(0,x.jsx)(r.td,{children:`현재 단계`})]}),(0,x.jsxs)(r.tr,{children:[(0,x.jsx)(r.td,{children:(0,x.jsx)(r.code,{children:`upcoming`})}),(0,x.jsx)(r.td,{children:`진행 예정 단계`})]}),(0,x.jsxs)(r.tr,{children:[(0,x.jsx)(r.td,{children:(0,x.jsx)(r.code,{children:`locked`})}),(0,x.jsx)(r.td,{children:`잠긴 단계`})]}),(0,x.jsxs)(r.tr,{children:[(0,x.jsx)(r.td,{children:(0,x.jsx)(r.code,{children:`error`})}),(0,x.jsx)(r.td,{children:`오류가 있는 단계. 경고 아이콘이 보입니다`})]})]})]}),`
`,(0,x.jsxs)(r.ul,{children:[`
`,(0,x.jsxs)(r.li,{children:[`단계 상태는 `,(0,x.jsx)(r.code,{children:`currentStep`}),`에 따라 정해집니다. 앞 단계는 `,(0,x.jsx)(r.code,{children:`completed`}),`, 뒤 단계는 `,(0,x.jsx)(r.code,{children:`upcoming`}),`입니다.`]}),`
`,(0,x.jsxs)(r.li,{children:[`잠김 · 오류는 단계의 `,(0,x.jsx)(r.code,{children:`status`}),`로 직접 정합니다.`]}),`
`,(0,x.jsx)(r.li,{children:`완료된 단계 뒤의 연결선은 완료 모양으로 바뀝니다.`}),`
`,(0,x.jsx)(r.li,{children:`단계를 옮기면 연결선이 한 단계씩 채워지며 현재 단계가 이동합니다. 여러 단계를 건너뛰면 차례로 채워지고, 이전 단계로 가면 거꾸로 비워집니다. 동작 줄이기를 켜면 바로 바뀝니다.`}),`
`]}),`
`,(0,x.jsx)(r.h2,{id:`사용-예시`,children:`사용 예시`}),`
`,(0,x.jsx)(i,{language:`tsx`,code:`import { Stepper } from '@jhsolution0408/platform-design-system';

<Stepper
aria-label="가입 절차"
currentStep={step}          // 0부터 셉니다 — 앞 단계는 완료, 뒤 단계는 예정
steps={[
  { label: '약관 동의', description: '필수 항목' },
  { label: '정보 입력', description: '이름 · 연락처', status: hasError ? 'error' : undefined },
  { label: '완료' },
]}
/>

<Stepper orientation="vertical" steps={steps} currentStep={2} />`}),`
`,(0,x.jsxs)(r.ul,{children:[`
`,(0,x.jsxs)(r.li,{children:[(0,x.jsx)(r.code,{children:`currentStep`}),`은 0부터 셉니다.`]}),`
`,(0,x.jsx)(r.li,{children:`가로 Stepper에 너비를 주면 연결선이 남는 폭을 채웁니다. 세로 연결선은 길이가 정해져 있습니다.`}),`
`]}),`
`,(0,x.jsx)(r.h2,{id:`접근성`,children:`접근성`}),`
`,(0,x.jsxs)(r.ul,{children:[`
`,(0,x.jsxs)(r.li,{children:[(0,x.jsx)(r.code,{children:`aria-label`}),`로 과정 이름(예: "가입 절차")을 붙이면 화면 낭독기가 무엇의 단계인지 알려 줍니다.`]}),`
`,(0,x.jsx)(r.li,{children:`화면 낭독기는 각 단계를 "2단계, 완료"처럼 번호와 상태를 함께 읽습니다. 색과 아이콘으로만 보이는 상태도 말로 전달됩니다.`}),`
`,(0,x.jsx)(r.li,{children:`현재 단계는 화면 낭독기에 현재 단계로 알려집니다.`}),`
`]}),`
`,(0,x.jsx)(r.h2,{id:`사용-규칙`,children:`사용 규칙`}),`
`,(0,x.jsxs)(r.ul,{children:[`
`,(0,x.jsx)(r.li,{children:`라벨은 단계 아이콘을 기준으로 정렬되며 아이콘보다 넓게 표시될 수 있습니다.`}),`
`,(0,x.jsx)(r.li,{children:`가로 Stepper는 양 끝 글자가 잘리지 않도록 바깥에 글자 폭의 절반만큼 여백을 둡니다.`}),`
`]}),`
`,(0,x.jsx)(r.h2,{id:`props`,children:`Props`}),`
`,(0,x.jsx)(r.h3,{id:`stepper-1`,children:`Stepper`}),`
`,(0,x.jsx)(f,{of:d}),`
`,(0,x.jsx)(r.h3,{id:`stepperindicator--stepperconnector`,children:`StepperIndicator · StepperConnector`}),`
`,(0,x.jsxs)(r.p,{children:[(0,x.jsx)(r.code,{children:`Stepper`}),`가 안에서 그리는 부품입니다. 직접 쓰지 않고 `,(0,x.jsx)(r.code,{children:`Stepper`}),`를 씁니다.`]}),`
`,(0,x.jsx)(f,{of:l}),`
`,(0,x.jsx)(f,{of:c})]})}function b(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,x.jsx)(t,{...e,children:(0,x.jsx)(y,{...e})}):y(e)}var x;function S(){return(S=e((()=>{x=a(),s(),r(),p(),g(),u(),m()})))()}S();export{b as default};