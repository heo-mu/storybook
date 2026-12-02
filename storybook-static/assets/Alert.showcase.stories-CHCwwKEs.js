import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{n}from"./iframe-Cz1xIMnm.js";import{n as r,t as i}from"./Button-DWR4XzVX.js";import{r as a,t as o}from"./FigmaMatrix-CLH7dv6S.js";import{n as s,t as c}from"./Alert.options-BozhR2FS.js";import{n as l,t as u}from"./Alert-BH7WhXOW.js";var d=t({Accessibility:()=>x,Interaction:()=>b,Matrix:()=>y,Overview:()=>v,__namedExportsOrder:()=>S,default:()=>h}),f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{l(),s(),r(),a(),f=n(),{expect:p,fn:m}=__STORYBOOK_MODULE_TEST__,h={title:`Components/Alert/Gallery`,id:`components-alert-showcase`,tags:[`!manifest`],parameters:{controls:{disable:!0}}},g={information:`Information`,success:`Success`,warning:`Warning`,error:`Error`},_=(0,f.jsx)(i,{variant:`tertiary`,appearance:`outline`,size:`xs`,children:`버튼`}),v={name:`Overview`,render:()=>(0,f.jsxs)(`div`,{style:{display:`grid`,gap:12,width:360},children:[(0,f.jsx)(u,{status:`information`,title:`점검 예정`,description:`7월 30일 02:00 – 04:00에 서비스를 점검합니다.`}),(0,f.jsx)(u,{status:`success`,title:`저장했습니다`,action:_}),(0,f.jsx)(u,{status:`error`,title:`연결이 끊겼습니다`,description:`네트워크를 확인한 뒤 다시 시도하세요.`,action:(0,f.jsx)(i,{variant:`tertiary`,appearance:`outline`,size:`xs`,children:`재시도`})})]})},y={name:`Variants`,render:()=>(0,f.jsx)(o,{cellWidth:320,columns:[`alert`],rows:c.map(e=>({label:g[e],cells:[{figma:`Status=${g[e]}`,node:(0,f.jsx)(u,{status:e,title:`알람 제목`,description:`서브 내용 최대 2줄`,action:_})}]}))})},b={name:`Interaction`,args:{onRetry:m()},render:e=>(0,f.jsx)(`div`,{style:{width:360},children:(0,f.jsx)(u,{status:`error`,title:`업로드 실패`,description:`파일 크기를 확인하세요.`,action:(0,f.jsx)(i,{variant:`tertiary`,appearance:`outline`,size:`xs`,onClick:()=>e.onRetry(),children:`재시도`})})}),play:async({args:e,canvas:t,userEvent:n})=>{await n.tab(),await p(t.getByRole(`button`,{name:`재시도`})).toHaveFocus(),await n.keyboard(`{Enter}`),await p(e.onRetry).toHaveBeenCalledTimes(1)}},x={name:`Accessibility`,render:()=>(0,f.jsxs)(`div`,{style:{display:`grid`,gap:12,width:360},children:[(0,f.jsx)(u,{status:`error`,title:`결제 실패`}),(0,f.jsx)(u,{status:`success`,title:`결제 완료`})]}),play:async({canvas:e})=>{await p(e.getByRole(`alert`)).toHaveTextContent(`결제 실패`),await p(e.getByRole(`status`)).toHaveTextContent(`결제 완료`)}},S=[`Overview`,`Matrix`,`Interaction`,`Accessibility`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: "Overview",
  render: () => <div style={{
    display: 'grid',
    gap: 12,
    width: 360
  }}>\r
      <Alert status="information" title="점검 예정" description="7월 30일 02:00 – 04:00에 서비스를 점검합니다." />\r
      <Alert status="success" title="저장했습니다" action={figmaButton} />\r
      <Alert status="error" title="연결이 끊겼습니다" description="네트워크를 확인한 뒤 다시 시도하세요." action={<Button variant="tertiary" appearance="outline" size="xs">\r
            재시도\r
          </Button>} />\r
    </div>
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: "Variants",
  render: () => <FigmaMatrix cellWidth={320} columns={['alert']} rows={ALERT_STATUSES.map(status => ({
    label: NAME[status],
    cells: [{
      figma: \`Status=\${NAME[status]}\`,
      node: <Alert status={status} title="알람 제목" description="서브 내용 최대 2줄" action={figmaButton} />
    }]
  }))} />
}`,...y.parameters?.docs?.source},description:{story:`지원하는 종류와 상태를 비교합니다.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: "Interaction",
  args: {
    onRetry: fn()
  },
  render: args => <div style={{
    width: 360
  }}>\r
      <Alert status="error" title="업로드 실패" description="파일 크기를 확인하세요." action={<Button variant="tertiary" appearance="outline" size="xs" onClick={() => args.onRetry()}>\r
            재시도\r
          </Button>} />\r
    </div>,
  play: async ({
    args,
    canvas,
    userEvent
  }) => {
    await userEvent.tab();
    await expect(canvas.getByRole('button', {
      name: '재시도'
    })).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(args.onRetry).toHaveBeenCalledTimes(1);
  }
}`,...b.parameters?.docs?.source},description:{story:`The action is an ordinary button in the Tab order.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: "Accessibility",
  render: () => <div style={{
    display: 'grid',
    gap: 12,
    width: 360
  }}>\r
      <Alert status="error" title="결제 실패" />\r
      <Alert status="success" title="결제 완료" />\r
    </div>,
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByRole('alert')).toHaveTextContent('결제 실패');
    await expect(canvas.getByRole('status')).toHaveTextContent('결제 완료');
  }
}`,...x.parameters?.docs?.source},description:{story:`Error → role="alert"; information / success → role="status".`,...x.parameters?.docs?.description}}}})))()}export{v as n,C as r,d as t};