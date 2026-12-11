import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{f as r,p as i}from"./iframe-C7glEa0_.js";var a=t({Accessibility:()=>f,Figma:()=>d,LoadingAccessibility:()=>p,__namedExportsOrder:()=>m,default:()=>l}),o,s,c,l,u,d,f,p,m;function h(){return(h=e((()=>{i(),o=n(),{expect:s,fn:c}=__STORYBOOK_MODULE_TEST__,l={title:`Components/DataState/Gallery`,id:`components-datastate-showcase`,tags:[`!manifest`],parameters:{controls:{disable:!0}}},u=()=>{},d={name:`Variants`,render:()=>(0,o.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(3, 460px)`,gap:20,alignItems:`start`},children:[(0,o.jsx)(r,{"data-figma":`State=Loading`,state:`loading`}),(0,o.jsx)(r,{"data-figma":`State=Empty`,state:`empty`,onAction:u}),(0,o.jsx)(r,{"data-figma":`State=No-results`,state:`no-results`,onAction:u}),(0,o.jsx)(r,{"data-figma":`State=Error`,state:`error`,onAction:u}),(0,o.jsx)(r,{"data-figma":`State=No-access`,state:`no-access`,onAction:u}),(0,o.jsx)(r,{"data-figma":`State=Partial`,state:`partial`,description:`130대 중 128대 수신 · 누락된 2대를 확인하세요.`,onAction:u})]}),play:async({canvasElement:e})=>{for(let t of e.querySelectorAll(`[data-figma]`)){let e=t.dataset.figma===`State=Loading`;await s(t.getBoundingClientRect().height).toBe(e?90:120);let n=t.querySelector(`.ds-empty-state`);if(n){await s(getComputedStyle(n).paddingTop).toBe(`12px`),await s(getComputedStyle(n).paddingBottom).toBe(`12px`);let e=n.querySelector(`.ds-empty-state__text`);await s(e.getBoundingClientRect().top-n.getBoundingClientRect().top).toBe(12)}}}},f={name:`Accessibility`,args:{onAction:c()},render:e=>(0,o.jsx)(`div`,{style:{width:460},children:(0,o.jsx)(r,{state:`error`,onAction:e.onAction})}),play:async({args:e,canvas:t,userEvent:n})=>{await s(t.getByRole(`status`)).toHaveTextContent(`데이터를 불러오지 못했습니다`),await n.click(t.getByRole(`button`,{name:`다시 시도`})),await s(e.onAction).toHaveBeenCalledOnce()}},p={name:`로딩 접근성`,render:()=>(0,o.jsx)(r,{state:`loading`}),play:async({canvas:e})=>{let t=e.getByRole(`status`);await s(t).toHaveAttribute(`aria-busy`,`true`),await s(t).toHaveTextContent(`데이터를 불러오는 중입니다`)}},m=[`Figma`,`Accessibility`,`LoadingAccessibility`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "Variants",
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 460px)',
    gap: 20,
    alignItems: 'start'
  }}>\r
      <DataState data-figma="State=Loading" state="loading" />\r
      <DataState data-figma="State=Empty" state="empty" onAction={noop} />\r
      <DataState data-figma="State=No-results" state="no-results" onAction={noop} />\r
      <DataState data-figma="State=Error" state="error" onAction={noop} />\r
      <DataState data-figma="State=No-access" state="no-access" onAction={noop} />\r
      <DataState data-figma="State=Partial" state="partial" description="130대 중 128대 수신 · 누락된 2대를 확인하세요." onAction={noop} />\r
    </div>,
  play: async ({
    canvasElement
  }) => {
    for (const state of canvasElement.querySelectorAll<HTMLElement>('[data-figma]')) {
      const loading = state.dataset.figma === 'State=Loading';
      await expect(state.getBoundingClientRect().height).toBe(loading ? 90 : 120);
      const content = state.querySelector<HTMLElement>('.ds-empty-state');
      if (content) {
        await expect(getComputedStyle(content).paddingTop).toBe('12px');
        await expect(getComputedStyle(content).paddingBottom).toBe('12px');
        const text = content.querySelector<HTMLElement>('.ds-empty-state__text')!;
        await expect(text.getBoundingClientRect().top - content.getBoundingClientRect().top).toBe(12);
      }
    }
  }
}`,...d.parameters?.docs?.source},description:{story:`지원하는 구성과 상태를 비교합니다.`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "Accessibility",
  args: {
    onAction: fn()
  },
  render: args => <div style={{
    width: 460
  }}>\r
      <DataState state="error" onAction={args.onAction} />\r
    </div>,
  play: async ({
    args,
    canvas,
    userEvent
  }) => {
    await expect(canvas.getByRole('status')).toHaveTextContent('데이터를 불러오지 못했습니다');
    await userEvent.click(canvas.getByRole('button', {
      name: '다시 시도'
    }));
    await expect(args.onAction).toHaveBeenCalledOnce();
  }
}`,...f.parameters?.docs?.source},description:{story:"A polite live region; the button calls `onAction`.",...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: '로딩 접근성',
  render: () => <DataState state="loading" />,
  play: async ({
    canvas
  }) => {
    const status = canvas.getByRole('status');
    await expect(status).toHaveAttribute('aria-busy', 'true');
    await expect(status).toHaveTextContent('데이터를 불러오는 중입니다');
  }
}`,...p.parameters?.docs?.source},description:{story:`Loading: the label is announced, the skeletons are hidden.`,...p.parameters?.docs?.description}}}})))()}export{d as n,h as r,a as t};