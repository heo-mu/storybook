import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{n as r,t as i}from"./TextButton-BViFesEZ.js";import{o as a,p as o,z as s}from"./icons-BBhgUJaS.js";import{n as c,t as l}from"./EmptyState-B6Xa-3E3.js";var u=t({Accessibility:()=>y,Figma:()=>_,Interaction:()=>v,Overview:()=>g,__namedExportsOrder:()=>b,default:()=>m}),d,f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{c(),r(),s(),d=n(),{expect:f,fn:p}=__STORYBOOK_MODULE_TEST__,m={title:`Components/EmptyState/Gallery`,id:`components-emptystate-showcase`,tags:[`!manifest`],parameters:{controls:{disable:!0}}},h=(0,d.jsx)(i,{rightIcon:(0,d.jsx)(a,{}),children:`수집 설정 확인`}),g={name:`Overview`,render:()=>(0,d.jsxs)(`div`,{style:{display:`grid`,gap:40,justifyItems:`center`},children:[(0,d.jsx)(l,{icon:(0,d.jsx)(o,{}),title:`아직 수집된 데이터가 없습니다`,description:`수집 설정과 데이터 연결을 확인하세요.`,action:h}),(0,d.jsx)(l,{title:`검색 결과가 없습니다`,description:`다른 검색어를 입력해 보세요.`})]})},_={name:`Variants`,render:()=>(0,d.jsx)(`div`,{"data-figma":`empty-state`,style:{display:`flex`,width:`fit-content`},children:(0,d.jsx)(l,{icon:(0,d.jsx)(o,{}),title:`아직 수집된 데이터가 없습니다`,description:`수집 설정과 데이터 연결을 확인하세요.`,action:h})})},v={name:`Interaction`,args:{onAction:p()},render:e=>(0,d.jsx)(l,{icon:(0,d.jsx)(o,{}),title:`아직 수집된 데이터가 없습니다`,action:(0,d.jsx)(i,{rightIcon:(0,d.jsx)(a,{}),onClick:()=>e.onAction(),children:`수집 설정 확인`})}),play:async({args:e,canvas:t,userEvent:n})=>{await n.click(t.getByRole(`button`,{name:`수집 설정 확인`})),await f(e.onAction).toHaveBeenCalledTimes(1)}},y={name:`Accessibility`,render:()=>(0,d.jsx)(l,{icon:(0,d.jsx)(o,{}),title:`아직 수집된 데이터가 없습니다`,description:`수집 설정과 데이터 연결을 확인하세요.`}),play:async({canvas:e,canvasElement:t})=>{await f(e.getByText(`아직 수집된 데이터가 없습니다`)).toBeVisible(),await f(t.querySelector(`.ds-empty-state__icon`)).toHaveAttribute(`aria-hidden`,`true`)}},b=[`Overview`,`Figma`,`Interaction`,`Accessibility`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: "Overview",
  render: () => <div style={{
    display: 'grid',
    gap: 40,
    justifyItems: 'center'
  }}>\r
      <EmptyState icon={<DatabaseIcon />} title="아직 수집된 데이터가 없습니다" description="수집 설정과 데이터 연결을 확인하세요." action={figmaAction} />\r
      <EmptyState title="검색 결과가 없습니다" description="다른 검색어를 입력해 보세요." />\r
    </div>
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: "Variants",
  render: () => <div data-figma="empty-state" style={{
    display: 'flex',
    width: 'fit-content'
  }}>\r
      <EmptyState icon={<DatabaseIcon />} title="아직 수집된 데이터가 없습니다" description="수집 설정과 데이터 연결을 확인하세요." action={figmaAction} />\r
    </div>
}`,..._.parameters?.docs?.source},description:{story:`지원하는 구성과 상태를 비교합니다.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: "Interaction",
  args: {
    onAction: fn()
  },
  render: args => <EmptyState icon={<DatabaseIcon />} title="아직 수집된 데이터가 없습니다" action={<TextButton rightIcon={<CaretRightIcon />} onClick={() => args.onAction()}>\r
          수집 설정 확인\r
        </TextButton>} />,
  play: async ({
    args,
    canvas,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole('button', {
      name: '수집 설정 확인'
    }));
    await expect(args.onAction).toHaveBeenCalledTimes(1);
  }
}`,...v.parameters?.docs?.source},description:{story:`The action is an ordinary button.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: "Accessibility",
  render: () => <EmptyState icon={<DatabaseIcon />} title="아직 수집된 데이터가 없습니다" description="수집 설정과 데이터 연결을 확인하세요." />,
  play: async ({
    canvas,
    canvasElement
  }) => {
    await expect(canvas.getByText('아직 수집된 데이터가 없습니다')).toBeVisible();
    await expect(canvasElement.querySelector('.ds-empty-state__icon')).toHaveAttribute('aria-hidden', 'true');
  }
}`,...y.parameters?.docs?.source},description:{story:`Title and description are text; the icon is decorative.`,...y.parameters?.docs?.description}}}})))()}export{g as n,x as r,u as t};