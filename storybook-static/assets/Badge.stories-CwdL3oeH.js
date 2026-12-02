import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-Cq_5q5OW.js";import{i as n,n as r,r as i,t as a}from"./Badge-CT7IAfnU.js";import{a as o,i as s,n as c,r as l,t as u}from"./Badge.options-DWALq535.js";var d,f,p,m,h,g,_;function v(){return(v=e((()=>{n(),o(),d=t(),f={title:`Components/Badge/Badge`,id:`components-badge-badge`,component:a,tags:[`autodocs`],parameters:{docs:{description:{component:`상태나 개수를 간결하게 표시합니다. 사용자 동작을 실행하는 버튼과 구분해 사용합니다.`}}},args:{children:`진행 중`,status:`basic`,appearance:`filled`,size:`sm`,shape:`square`,dot:!0},argTypes:{status:{control:`select`,options:s,description:`종류 — 상태를 나타내는 색`,table:{defaultValue:{summary:`basic`}}},appearance:{control:`inline-radio`,options:u,description:`모양 — 채움(filled) · 테두리(outline)`,table:{defaultValue:{summary:`filled`}}},size:{control:`inline-radio`,options:l,description:`크기`,table:{defaultValue:{summary:`sm`}}},shape:{control:`inline-radio`,options:c,description:`모서리 모양`,table:{defaultValue:{summary:`square`}}}}},p={name:`Playground`},m={name:`Outline Rounded`,args:{children:`경고`,status:`warning`,appearance:`outline`,shape:`rounded`,size:`md`}},h={name:`점 없음`,args:{children:`정보`,status:`information`,dot:!1,size:`lg`}},g={name:`점 · 숫자 배지`,render:()=>(0,d.jsxs)(`div`,{style:{display:`flex`,gap:16,alignItems:`center`},children:[(0,d.jsxs)(`span`,{style:{display:`inline-flex`,gap:6,alignItems:`center`},children:[`공지사항 `,(0,d.jsx)(i,{status:`point`,size:`md`,"aria-label":`새 글`})]}),(0,d.jsxs)(`span`,{style:{display:`inline-flex`,gap:6,alignItems:`center`},children:[`알림 `,(0,d.jsx)(r,{count:7,status:`point`,"aria-label":`읽지 않은 알림 7개`})]}),(0,d.jsxs)(`span`,{style:{display:`inline-flex`,gap:6,alignItems:`center`},children:[`오류 `,(0,d.jsx)(r,{count:150,status:`danger`,"aria-label":`오류 150개`})]})]})},_=[`Playground`,`OutlineRounded`,`WithoutDot`,`DotAndCount`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "Playground"
}`,...p.parameters?.docs?.source},description:{story:`모든 Props를 직접 바꿔 볼 수 있습니다.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Outline Rounded",
  args: {
    children: '경고',
    status: 'warning',
    appearance: 'outline',
    shape: 'rounded',
    size: 'md'
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: '점 없음',
  args: {
    children: '정보',
    status: 'information',
    dot: false,
    size: 'lg'
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: '점 · 숫자 배지',
  render: () => <div style={{
    display: 'flex',
    gap: 16,
    alignItems: 'center'
  }}>\r
      <span style={{
      display: 'inline-flex',
      gap: 6,
      alignItems: 'center'
    }}>\r
        공지사항 <BadgeDot status="point" size="md" aria-label="새 글" />\r
      </span>\r
      <span style={{
      display: 'inline-flex',
      gap: 6,
      alignItems: 'center'
    }}>\r
        알림 <BadgeCount count={7} status="point" aria-label="읽지 않은 알림 7개" />\r
      </span>\r
      <span style={{
      display: 'inline-flex',
      gap: 6,
      alignItems: 'center'
    }}>\r
        오류 <BadgeCount count={150} status="danger" aria-label="오류 150개" />\r
      </span>\r
    </div>
}`,...g.parameters?.docs?.source},description:{story:"글자 옆에 `BadgeDot`과 `BadgeCount`를 둔 예입니다.",...g.parameters?.docs?.description}}}})))()}v();export{g as DotAndCount,m as OutlineRounded,p as Playground,h as WithoutDot,_ as __namedExportsOrder,f as default};