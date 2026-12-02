import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{a as n,i as r,n as i,o as a,r as o,t as s}from"./Toast-B9PPjWD2.js";import{n as c}from"./iframe-Cz1xIMnm.js";import{n as l,t as u}from"./Button-DWR4XzVX.js";import{n as d,t as f}from"./Alert.options-BozhR2FS.js";function p(){let e=(0,m.useRef)(null);return(0,h.jsxs)(`div`,{style:{display:`flex`,gap:8},children:[(0,h.jsx)(u,{onClick:()=>e.current=a(`업로드 중입니다`,{timeout:null}),children:`업로드 시작`}),(0,h.jsx)(u,{variant:`tertiary`,appearance:`outline`,onClick:()=>e.current&&r(e.current),children:`업로드 완료`}),(0,h.jsx)(i,{})]})}var m,h,g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{m=t(),o(),n(),d(),l(),h=c(),{expect:g,fn:_,waitFor:v,within:y}=__STORYBOOK_MODULE_TEST__,b={title:`Components/Toast/Toast`,id:`components-toast-toast`,component:s,tags:[`autodocs`],parameters:{docs:{description:{component:`작업 결과를 화면 아래 오른쪽에 잠깐 알립니다. 5초 뒤 자동으로 닫히고, "닫기"로 바로 닫을 수 있습니다.`}}},args:{children:`저장했습니다`,description:`변경 내용이 서버에 저장되었습니다`,status:`success`,showIcon:!0,showClose:!0,onClose:_()},argTypes:{status:{control:`inline-radio`,options:f,description:`종류 — 안내 · 성공 · 주의 · 오류`,table:{defaultValue:{summary:`information`}}},description:{control:`text`,description:`제목 아래 설명`},showIcon:{control:`boolean`,description:`종류 아이콘 표시 여부`}}},x={name:`Playground`},S={name:`토스트 영역`,render:()=>(0,h.jsxs)(`div`,{style:{display:`flex`,gap:8},children:[(0,h.jsx)(u,{onClick:()=>a(`새 버전이 있습니다`,{description:`새로 고치면 적용됩니다`}),children:`안내`}),(0,h.jsx)(u,{onClick:()=>a(`저장했습니다`,{status:`success`}),children:`성공`}),(0,h.jsx)(u,{onClick:()=>a(`저장하지 못했습니다`,{status:`error`,description:`네트워크 연결을 확인하세요`}),children:`오류`}),(0,h.jsx)(u,{onClick:()=>a(`업로드 중입니다`,{timeout:null}),children:`닫을 때까지 유지`}),(0,h.jsx)(i,{})]})},C={name:`코드로 닫기`,render:()=>(0,h.jsx)(p,{}),play:async({canvasElement:e,userEvent:t})=>{let n=y(e),r=y(e.ownerDocument.body);await t.click(n.getByRole(`button`,{name:`업로드 시작`})),await g(await r.findByText(`업로드 중입니다`)).toBeVisible(),await t.click(n.getByRole(`button`,{name:`업로드 완료`})),await v(()=>g(r.queryByText(`업로드 중입니다`)).toBeNull())}},w={name:`제목만`,args:{description:void 0,children:`저장했습니다`}},T={name:`주의`,args:{status:`warning`,children:`일부 항목만 저장했습니다`,description:`2개 항목은 다시 확인하세요`}},E=[`Playground`,`WithRegion`,`CloseFromCode`,`TitleOnly`,`Warning`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: "Playground"
}`,...x.parameters?.docs?.source},description:{story:`모든 Props를 직접 바꿔 볼 수 있습니다.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: '토스트 영역',
  render: () => <div style={{
    display: 'flex',
    gap: 8
  }}>\r
      <Button onClick={() => showToast('새 버전이 있습니다', {
      description: '새로 고치면 적용됩니다'
    })}>안내</Button>\r
      <Button onClick={() => showToast('저장했습니다', {
      status: 'success'
    })}>성공</Button>\r
      <Button onClick={() => showToast('저장하지 못했습니다', {
      status: 'error',
      description: '네트워크 연결을 확인하세요'
    })}>오류</Button>\r
      <Button onClick={() => showToast('업로드 중입니다', {
      timeout: null
    })}>닫을 때까지 유지</Button>\r
      <ToastRegion />\r
    </div>
}`,...S.parameters?.docs?.source},description:{story:"`ToastRegion`을 두고 `showToast()`로 토스트를 띄웁니다. 모든 종류가 5초 뒤 닫히고, `timeout: null`이면 닫을 때까지 남습니다.",...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: '코드로 닫기',
  render: () => <CloseFromCodeDemo />,
  play: async ({
    canvasElement,
    userEvent
  }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole('button', {
      name: '업로드 시작'
    }));
    await expect(await body.findByText('업로드 중입니다')).toBeVisible();
    await userEvent.click(canvas.getByRole('button', {
      name: '업로드 완료'
    }));
    await waitFor(() => expect(body.queryByText('업로드 중입니다')).toBeNull());
  }
}`,...C.parameters?.docs?.source},description:{story:"`showToast()`가 돌려준 key를 `closeToast(key)`에 넘기면 코드에서 토스트를 닫습니다. 예: 업로드가 끝났을 때.",...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: '제목만',
  args: {
    description: undefined,
    children: '저장했습니다'
  }
}`,...w.parameters?.docs?.source},description:{story:`제목만 있는 토스트는 40px, 설명이 있으면 54px 높이입니다.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: '주의',
  args: {
    status: 'warning',
    children: '일부 항목만 저장했습니다',
    description: '2개 항목은 다시 확인하세요'
  }
}`,...T.parameters?.docs?.source},description:{story:`주의 토스트. 다른 종류처럼 5초 뒤 닫힙니다.`,...T.parameters?.docs?.description}}}})))()}D();export{C as CloseFromCode,x as Playground,w as TitleOnly,T as Warning,S as WithRegion,E as __namedExportsOrder,b as default};