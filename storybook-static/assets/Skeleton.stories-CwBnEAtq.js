import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{n}from"./iframe-CkfmTWDH.js";import{n as r,t as i}from"./Skeleton-DLaWTKp3.js";var a;function o(){return(o=e((()=>{a=[`line`,`shape4`,`block`,`circle`]})))()}var s=t({CustomSize:()=>f,ListRow:()=>d,Playground:()=>u,__namedExportsOrder:()=>p,default:()=>l}),c,l,u,d,f,p;function m(){return(m=e((()=>{r(),o(),c=n(),l={title:`Components/Skeleton/Skeleton`,id:`components-skeleton-skeleton`,component:i,tags:[`autodocs`],parameters:{docs:{description:{component:`콘텐츠를 불러오는 동안 표시할 영역의 형태를 미리 보여 줍니다.`}}},args:{shape:`line`},argTypes:{shape:{control:`inline-radio`,options:a,description:`모양과 기본 크기 — line(60 × 8) · shape4(100 × 10) · block(140 × 12) · circle(24 × 24)`,table:{defaultValue:{summary:`line`}}}}},u={name:`Playground`},d={name:`목록 행`,render:()=>(0,c.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:12},children:[(0,c.jsx)(i,{shape:`circle`}),(0,c.jsxs)(`div`,{style:{display:`grid`,gap:4},children:[(0,c.jsx)(i,{shape:`block`}),(0,c.jsx)(i,{shape:`line`})]})]})},f={name:`Custom Size`,args:{shape:`block`,style:{width:240,height:12}}},p=[`Playground`,`ListRow`,`CustomSize`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "Playground"
}`,...u.parameters?.docs?.source},description:{story:`모양을 바꿔 볼 수 있습니다.`,...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: '목록 행',
  render: () => <div style={{
    display: 'flex',
    alignItems: 'center',
    gap: 12
  }}>\r
      <Skeleton shape="circle" />\r
      <div style={{
      display: 'grid',
      gap: 4
    }}>\r
        <Skeleton shape="block" />\r
        <Skeleton shape="line" />\r
      </div>\r
    </div>
}`,...d.parameters?.docs?.source},description:{story:`도형을 조합해 만든 목록 행 자리 표시입니다.`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "Custom Size",
  args: {
    shape: 'block',
    style: {
      width: 240,
      height: 12
    }
  }
}`,...f.parameters?.docs?.source},description:{story:"`style`로 크기를 바꾼 예입니다. 색과 모서리는 그대로입니다.",...f.parameters?.docs?.description}}}})))()}export{s as n,m as r,d as t};