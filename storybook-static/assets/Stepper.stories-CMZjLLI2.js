import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{n}from"./iframe-CkfmTWDH.js";import{n as r,t as i}from"./Button-BvOt7FUO.js";import{i as a,r as o,s,t as c}from"./Stepper.options-ChSTvzmY.js";var l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{l=t(),s(),o(),r(),u=n(),d={title:`Components/Stepper/Stepper`,id:`components-stepper-stepper`,component:a,tags:[`autodocs`],parameters:{docs:{description:{component:`여러 단계로 이루어진 과정의 현재 위치와 진행 상태를 표시합니다. 단계 이동 버튼으로 사용하지 않습니다.`}}},args:{"aria-label":`가입 절차`,orientation:`horizontal`,currentStep:1,steps:[{label:`약관 동의`,description:`필수 항목`},{label:`정보 입력`,description:`이름 · 연락처`},{label:`본인 확인`,description:`휴대폰 인증`},{label:`완료`,description:`가입 완료`}]},argTypes:{orientation:{control:`inline-radio`,options:c,description:`방향 — 가로(horizontal) · 세로(vertical)`,table:{defaultValue:{summary:`horizontal`}}},currentStep:{control:{type:`number`,min:0,max:3}}},decorators:[e=>(0,u.jsx)(`div`,{style:{padding:`16px 24px`},children:e()})]},f={name:`Playground`},p={name:`Vertical`,args:{orientation:`vertical`}},m={name:`오류 · 잠김`,args:{currentStep:2,steps:[{label:`기본 정보`,description:`설비 이름`},{label:`위치`,description:`건물 · 층`,status:`error`},{label:`센서 연결`,description:`게이트웨이`},{label:`승인`,description:`관리자 승인`,status:`locked`}]}},h={name:`Label Only`,args:{steps:[{label:`장바구니`},{label:`배송 정보`},{label:`결제`}]}},g={name:`단계 이동`,render:function(e){let[t,n]=(0,l.useState)(0),r=e.steps.length-1;return(0,u.jsxs)(`div`,{style:{display:`grid`,gap:24},children:[(0,u.jsx)(a,{...e,currentStep:t}),(0,u.jsxs)(`div`,{style:{display:`flex`,gap:8},children:[(0,u.jsx)(i,{variant:`secondary`,appearance:`outline`,onClick:()=>n(0),disabled:t===0,children:`처음`}),(0,u.jsx)(i,{variant:`secondary`,appearance:`outline`,onClick:()=>n(e=>Math.max(0,e-1)),disabled:t===0,children:`이전`}),(0,u.jsx)(i,{onClick:()=>n(e=>Math.min(r,e+1)),disabled:t===r,children:`다음`}),(0,u.jsx)(i,{variant:`secondary`,appearance:`outline`,onClick:()=>n(r),disabled:t===r,children:`마지막`})]})]})}},_=[`Playground`,`Vertical`,`ErrorAndLocked`,`LabelsOnly`,`Motion`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "Playground"
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "Vertical",
  args: {
    orientation: 'vertical'
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: '오류 · 잠김',
  args: {
    currentStep: 2,
    steps: [{
      label: '기본 정보',
      description: '설비 이름'
    }, {
      label: '위치',
      description: '건물 · 층',
      status: 'error'
    }, {
      label: '센서 연결',
      description: '게이트웨이'
    }, {
      label: '승인',
      description: '관리자 승인',
      status: 'locked'
    }]
  }
}`,...m.parameters?.docs?.source},description:{story:"단계의 `status`로 오류 단계와 잠긴 단계를 표시합니다.",...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: "Label Only",
  args: {
    steps: [{
      label: '장바구니'
    }, {
      label: '배송 정보'
    }, {
      label: '결제'
    }]
  }
}`,...h.parameters?.docs?.source},description:{story:`설명 없이 제목만 있는 단계입니다.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: '단계 이동',
  render: function Render(args) {
    const [current, setCurrent] = useState(0);
    const last = args.steps.length - 1;
    return <div style={{
      display: 'grid',
      gap: 24
    }}>\r
        <Stepper {...args} currentStep={current} />\r
        <div style={{
        display: 'flex',
        gap: 8
      }}>\r
          <Button variant="secondary" appearance="outline" onClick={() => setCurrent(0)} disabled={current === 0}>\r
            처음\r
          </Button>\r
          <Button variant="secondary" appearance="outline" onClick={() => setCurrent(c => Math.max(0, c - 1))} disabled={current === 0}>\r
            이전\r
          </Button>\r
          <Button onClick={() => setCurrent(c => Math.min(last, c + 1))} disabled={current === last}>\r
            다음\r
          </Button>\r
          <Button variant="secondary" appearance="outline" onClick={() => setCurrent(last)} disabled={current === last}>\r
            마지막\r
          </Button>\r
        </div>\r
      </div>;
  }
}`,...g.parameters?.docs?.source},description:{story:`단계를 옮기면 연결선이 한 단계씩 채워지며 현재 단계가 이동합니다. 여러 단계를 건너뛰면 차례로 채워지고, 이전으로 가면 거꾸로 비워집니다.\r
동작 줄이기 설정에서는 바로 바뀝니다.`,...g.parameters?.docs?.description}}}})))()}v();export{m as ErrorAndLocked,h as LabelsOnly,g as Motion,f as Playground,p as Vertical,_ as __namedExportsOrder,d as default};