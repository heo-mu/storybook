import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{n}from"./iframe-Cz1xIMnm.js";import{n as r,t as i}from"./Button-DWR4XzVX.js";import{a,i as o,n as s,r as c,t as l}from"./Card-l_KO1iUb.js";var u=t({HeaderOnly:()=>m,Playground:()=>p,__namedExportsOrder:()=>h,default:()=>f}),d,f,p,m,h;function g(){return(g=e((()=>{a(),r(),d=n(),f={title:`Components/Card/Card`,id:`components-card-card`,component:l,tags:[`autodocs`],parameters:{docs:{description:{component:"관련 정보와 동작을 하나의 영역으로 묶습니다. 헤더·본문·푸터를 필요한 만큼 조합합니다.`CardFooter`(아래쪽 버튼)를 필요한 만큼 조합해 씁니다."}}},args:{children:null},argTypes:{children:{control:!1,description:"카드 안에 넣을 `CardHeader` · `CardContent` · `CardFooter`"}},render:()=>(0,d.jsxs)(l,{style:{width:320},children:[(0,d.jsx)(o,{title:`이번 달 사용량`,description:`10월 1일 – 16일`,action:(0,d.jsx)(i,{variant:`tertiary`,appearance:`outline`,size:`sm`,children:`상세`})}),(0,d.jsx)(s,{children:`1,284 kWh · 지난달보다 4% 적음`}),(0,d.jsxs)(c,{children:[(0,d.jsx)(i,{size:`md`,children:`보고서 보기`}),(0,d.jsx)(i,{variant:`tertiary`,appearance:`outline`,size:`md`,children:`닫기`})]})]})},p={name:`Playground`},m={name:`Header Only`,render:()=>(0,d.jsxs)(l,{style:{width:320},children:[(0,d.jsx)(o,{title:`설비 상태`,description:`정상 12 · 점검 1`}),(0,d.jsx)(s,{children:`최근 점검 2026.10.10`})]})},h=[`Playground`,`HeaderOnly`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "Playground"
}`,...p.parameters?.docs?.source},description:{story:`헤더 · 본문 · 푸터를 모두 넣은 카드입니다.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Header Only",
  render: () => <Card style={{
    width: 320
  }}>\r
      <CardHeader title="설비 상태" description="정상 12 · 점검 1" />\r
      <CardContent>최근 점검 2026.10.10</CardContent>\r
    </Card>
}`,...m.parameters?.docs?.source},description:{story:`푸터 없이 헤더와 본문만 넣은 카드입니다.`,...m.parameters?.docs?.description}}}})))()}export{p as n,g as r,u as t};