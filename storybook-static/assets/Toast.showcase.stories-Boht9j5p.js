import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{a as r,c as i,i as a,l as o,n as s,o as c,r as l,s as u,t as d}from"./Toast-B9PPjWD2.js";import{n as f}from"./iframe-Cz1xIMnm.js";import{n as p,t as m}from"./Button-DWR4XzVX.js";import{n as h,t as g}from"./motion-BI_pf9me.js";import{n as _,r as v,t as y}from"./FigmaMatrix-CLH7dv6S.js";import{n as b,t as x}from"./Alert.options-BozhR2FS.js";var S=t({Accessibility:()=>B,Interaction:()=>F,Matrix:()=>N,Overview:()=>M,Policy:()=>I,Stacking:()=>z,__namedExportsOrder:()=>V,default:()=>A});function C(){let[e,t]=(0,T.useState)(()=>u.visibleToasts.length),n=(0,T.useRef)(0);return(0,T.useEffect)(()=>u.subscribe(()=>t(u.visibleToasts.length)),[]),(0,E.jsxs)(`div`,{style:{display:`grid`,gap:24,paddingBottom:200},children:[(0,E.jsx)(_,{title:`중복 — 같은 문구 · 종류는 겹치지 않고 다시 표시됩니다`,children:(0,E.jsx)(m,{onClick:()=>c(`저장했습니다`,{status:`success`}),children:`같은 알림 보내기`})}),(0,E.jsx)(_,{title:`개수 — 한 번에 3개까지, 4번째가 오면 가장 오래된 알림이 사라집니다`,children:(0,E.jsx)(m,{onClick:()=>c(`${++n.current}번 알림`),children:`새 알림 보내기`})}),(0,E.jsxs)(_,{title:`시간 — 모든 종류가 5초 뒤 닫히고, 닫을 때까지 남길 수도 있습니다`,children:[(0,E.jsx)(m,{onClick:()=>c(`저장하지 못했습니다`,{status:`error`}),children:`오류 알림(5초)`}),(0,E.jsx)(m,{onClick:()=>c(`일부 항목만 저장했습니다`,{status:`warning`}),children:`주의 알림(5초)`}),(0,E.jsx)(m,{variant:`secondary`,appearance:`outline`,onClick:()=>c(`업로드 중입니다`,{timeout:null}),children:`닫을 때까지 남는 알림`})]}),(0,E.jsxs)(`p`,{"data-testid":`visible-count`,style:{margin:0},children:[`지금 보이는 알림: `,e,`개`]}),(0,E.jsx)(s,{})]})}function w(){let e=(0,T.useRef)(0),[t,n]=(0,T.useState)(()=>u.visibleToasts);(0,T.useEffect)(()=>u.subscribe(()=>n(u.visibleToasts)),[]);let r=(t,n)=>{let r=++e.current,i=t??L[(r-1)%L.length];c(`${r}번 알림`,{status:i,description:r%2==0?`${R[i]} 알림입니다`:void 0,...n})},i=[...t].reverse().map(e=>e.content.message);return(0,E.jsxs)(`div`,{style:{display:`grid`,gap:8,paddingBottom:220},children:[(0,E.jsxs)(_,{title:`추가 — 최신 알림은 아래에 붙고, 먼저 온 알림은 위로 올라갑니다(최대 3개)`,children:[(0,E.jsx)(m,{onClick:()=>r(),children:`알림 1개 추가`}),(0,E.jsx)(m,{onClick:()=>{for(let e=0;e<3;e++)r()},children:`3개 연속 추가`}),(0,E.jsx)(m,{onClick:()=>{for(let e=0;e<5;e++)r()},children:`5개 빠르게 추가`})]}),(0,E.jsxs)(_,{title:`종류 섞기 · 닫기`,children:[L.map(e=>(0,E.jsx)(m,{variant:`secondary`,appearance:`outline`,onClick:()=>r(e),children:R[e]},e)),(0,E.jsx)(m,{variant:`tertiary`,appearance:`outline`,onClick:()=>r(`information`,{timeout:null}),children:`닫을 때까지 남는 알림`}),(0,E.jsx)(m,{variant:`tertiary`,appearance:`outline`,onClick:()=>u.visibleToasts.forEach(e=>a(e.key)),children:`모두 닫기`})]}),(0,E.jsxs)(`p`,{"data-testid":`stack-order`,style:{margin:0},children:[`화면의 알림(위 → 아래): `,i.length?i.join(` · `):`없음`]}),(0,E.jsx)(s,{})]})}var T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V;function H(){return(H=e((()=>{T=n(),o(),l(),r(),b(),p(),v(),g(),E=f(),{expect:D,waitFor:O,within:k}=__STORYBOOK_MODULE_TEST__,A={title:`Components/Toast/Gallery`,id:`components-toast-showcase`,tags:[`!manifest`],parameters:{controls:{disable:!0}}},j={information:`Information`,success:`Success`,warning:`Warning`,error:`Error`},M={name:`Overview`,render:()=>(0,E.jsxs)(`div`,{children:[(0,E.jsxs)(_,{title:`Status (title + description)`,children:[(0,E.jsx)(d,{status:`information`,description:`잠시 후 다시 시도할 수 있습니다`,children:`새 버전이 있습니다`}),(0,E.jsx)(d,{status:`success`,description:`변경 내용이 서버에 저장되었습니다`,children:`저장했습니다`}),(0,E.jsx)(d,{status:`warning`,description:`2개 항목은 다시 확인하세요`,children:`일부 항목만 저장했습니다`}),(0,E.jsx)(d,{status:`error`,description:`네트워크 연결을 확인하세요`,children:`저장하지 못했습니다`})]}),(0,E.jsxs)(_,{title:`Title only · without icon`,children:[(0,E.jsx)(d,{status:`success`,children:`저장했습니다`}),(0,E.jsx)(d,{status:`information`,showIcon:!1,children:`새 버전이 있습니다`})]})]})},N={name:`Variants`,render:()=>(0,E.jsx)(y,{columns:[`toast`],rows:x.map(e=>({label:j[e],cells:[{figma:`Status=${j[e]}`,node:(0,E.jsx)(d,{status:e,description:`설명 텍스트`,children:`Alert 내용`})}]}))}),play:async({canvasElement:e})=>{await D(e.querySelectorAll(`[data-figma]`)).toHaveLength(4);for(let t of e.querySelectorAll(`[data-figma]`)){let e=t.querySelector(`.ds-toast`).getBoundingClientRect();await D([e.width,e.height]).toEqual([320,54]),await D(t.querySelector(`.ds-toast__close`).textContent).toBe(`닫기`)}}},P=new i({maxVisibleToasts:5}),F={name:`Interaction`,render:()=>(0,E.jsxs)(`div`,{style:{display:`flex`,gap:8},children:[(0,E.jsx)(m,{onClick:()=>P.add({status:`success`,message:`저장했습니다`}),children:`저장`}),(0,E.jsx)(m,{onClick:()=>P.add({status:`error`,message:`저장하지 못했습니다`,description:`네트워크 연결을 확인하세요`}),children:`오류`}),(0,E.jsx)(s,{queue:P})]}),play:async({canvas:e,canvasElement:t,userEvent:n,step:r})=>{let i=t.ownerDocument,a=k(i.body),o=i.defaultView;await r(`a toast appears bottom right, 320 × 40 with a title only`,async()=>{await n.click(e.getByRole(`button`,{name:`저장`}));let t=await a.findByRole(`region`,{name:`알림`}),r=(await k(t).findByText(`저장했습니다`)).closest(`.ds-toast`);await h();let i=r.getBoundingClientRect();await D([i.width,i.height]).toEqual([320,40]),await D(Math.round(o.innerWidth-i.right)).toBe(20),await D(Math.round(o.innerHeight-i.bottom)).toBe(20)}),await r(`a toast with a description is 54px high and the newest sits at the bottom`,async()=>{await n.click(e.getByRole(`button`,{name:`오류`}));let t=a.getByRole(`region`,{name:`알림`}),r=(await k(t).findByText(`저장하지 못했습니다`)).closest(`.ds-toast`),i=k(t).getByText(`저장했습니다`).closest(`.ds-toast`);await h(),await D(r.getBoundingClientRect().height).toBe(54),await D(r.getBoundingClientRect().top).toBeGreaterThan(i.getBoundingClientRect().bottom),await D(Math.round(i.getBoundingClientRect().bottom-r.getBoundingClientRect().top)).toBe(-8)}),await r(`Tab reaches the toast and its close button`,async()=>{let e=a.getByRole(`region`,{name:`알림`});for(let t=0;t<3&&!e.contains(i.activeElement);t++)await n.tab();await D(e.contains(i.activeElement)).toBe(!0)}),await r(`the "닫기" button removes its toast only`,async()=>{let e=a.getAllByRole(`button`,{name:`알림 닫기`});await D(e[0].textContent).toBe(`닫기`);let t=k(a.getByText(`저장하지 못했습니다`).closest(`.ds-toast`)).getByRole(`button`,{name:`알림 닫기`});await n.click(t),await O(()=>D(a.queryByText(`저장하지 못했습니다`)).not.toBeInTheDocument()),await D(a.getByText(`저장했습니다`)).toBeVisible(),await n.click(a.getByRole(`button`,{name:`알림 닫기`})),await O(()=>D(a.queryByText(`저장했습니다`)).not.toBeInTheDocument()),await O(()=>D(i.querySelectorAll(`.ds-toast, .ds-toast-region`)).toHaveLength(0))})}},I={name:`표시 규칙(개수 · 시간 · 중복)`,render:()=>(0,E.jsx)(C,{}),play:async({canvas:e,canvasElement:t,userEvent:n,step:r})=>{let i=k(t.ownerDocument.body),o=()=>u.visibleToasts,s=()=>{for(let e=0;e<10&&u.visibleToasts.length;e++)u.visibleToasts.forEach(e=>a(e.key))};s(),await r(`showing the same text again replaces the visible toast (no duplicate)`,async()=>{await n.click(e.getByRole(`button`,{name:`같은 알림 보내기`})),await n.click(e.getByRole(`button`,{name:`같은 알림 보내기`})),await O(()=>D(i.getAllByText(`저장했습니다`)).toHaveLength(1)),await D(o()).toHaveLength(1),await D(e.getByTestId(`visible-count`)).toHaveTextContent(`1개`)}),await r(`at most 3 toasts on screen; a 4th pushes the oldest out`,async()=>{s();for(let t=0;t<3;t++)await n.click(e.getByRole(`button`,{name:`새 알림 보내기`}));await O(()=>D(o()).toHaveLength(3)),await D(e.getByTestId(`visible-count`)).toHaveTextContent(`3개`),await n.click(e.getByRole(`button`,{name:`새 알림 보내기`})),await O(()=>D(i.queryByText(`1번 알림`)).not.toBeInTheDocument()),await D(o().map(e=>e.content.message)).toEqual([`4번 알림`,`3번 알림`,`2번 알림`]),await D(i.getByText(`4번 알림`)).toBeVisible()}),await r(`every status closes after 5 s; timeout: null keeps a toast until closed`,async()=>{s(),await n.click(e.getByRole(`button`,{name:`오류 알림(5초)`})),await n.click(e.getByRole(`button`,{name:`주의 알림(5초)`})),await n.click(e.getByRole(`button`,{name:`닫을 때까지 남는 알림`})),await O(()=>D(o().length).toBe(3)),await D(o().find(e=>e.content.message===`저장하지 못했습니다`)?.timeout).toBe(5e3),await D(o().find(e=>e.content.message===`일부 항목만 저장했습니다`)?.timeout).toBe(5e3),await D(o().find(e=>e.content.message===`업로드 중입니다`)?.timeout).toBeUndefined(),await D(c(`짧게`,{timeout:1e3})).toBeTruthy(),await D(o()[0].timeout).toBe(5e3)})}},L=[`information`,`success`,`warning`,`error`],R={information:`안내`,success:`성공`,warning:`주의`,error:`오류`},z={name:`Stacking`,render:()=>(0,E.jsx)(w,{}),play:async({canvas:e,canvasElement:t,userEvent:n,step:r})=>{let i=t.ownerDocument,o=i.defaultView,s=()=>[...i.querySelectorAll(`.ds-toast-region [data-toast-key]`)].sort((e,t)=>e.getBoundingClientRect().top-t.getBoundingClientRect().top),c=()=>s().map(e=>e.querySelector(`.ds-toast__message`).textContent),l=()=>i.querySelectorAll(`[data-toast-exit]`).length,d=()=>n.click(e.getByRole(`button`,{name:`알림 1개 추가`})),f=async()=>{await h();let e=s().map(e=>e.getBoundingClientRect());for(let t=1;t<e.length;t++)await D(Math.round(e[t].top-e[t-1].bottom)).toBe(8);e.length&&(await D(Math.round(o.innerHeight-e[e.length-1].bottom)).toBe(20),await D(Math.round(o.innerWidth-e[e.length-1].right)).toBe(20)),await D(l()).toBe(0)};u.visibleToasts.forEach(e=>a(e.key)),await h(),await r(`1 → 2 → 3 toasts: each new one is added at the bottom`,async()=>{await d(),await f(),await D(c()).toEqual([`1번 알림`]),await d(),await d(),await f(),await D(c()).toEqual([`1번 알림`,`2번 알림`,`3번 알림`]),await D(e.getByTestId(`stack-order`)).toHaveTextContent(`1번 알림 · 2번 알림 · 3번 알림`)}),await r(`a 4th toast pushes the oldest out: it leaves the queue and the DOM at once and only its exit copy rises away`,async()=>{await d(),await D(c()).toEqual([`2번 알림`,`3번 알림`,`4번 알림`]),await D(u.visibleToasts).toHaveLength(3);let e=i.querySelector(`[data-toast-exit]`);await D(e).not.toBeNull(),await D(e).toHaveAttribute(`aria-hidden`,`true`),await D(e.hasAttribute(`inert`)).toBe(!0),await D(e.querySelector(`[id]`)).toBeNull(),await f(),await D(c()).toEqual([`2번 알림`,`3번 알림`,`4번 알림`])}),await r(`rapid clicks: the latest 3 stay, in order, with no duplicates or leftovers`,async()=>{for(let e=0;e<5;e++)await d();await f(),await D(c()).toEqual([`7번 알림`,`8번 알림`,`9번 알림`]),await D(new Set(s().map(e=>e.dataset.toastKey)).size).toBe(3),await D(i.querySelectorAll(`.ds-toast`)).toHaveLength(3)}),await r(`closing one toast removes only it; the others keep their place in line and their timers`,async()=>{let e=new Map(u.visibleToasts.map(e=>[e.key,e.timer])),t=new Map([...e].map(([e,t])=>[e,t.startTime])),r=s()[1];await n.click(k(r).getByRole(`button`,{name:`알림 닫기`})),await f(),await D(c()).toEqual([`7번 알림`,`9번 알림`]);for(let n of u.visibleToasts)await D(n.timer).toBe(e.get(n.key)),await D(n.timer.startTime).toBe(t.get(n.key))}),await r(`mixed statuses stack the same way`,async()=>{for(let t of[`안내`,`성공`,`주의`,`오류`])await n.click(e.getByRole(`button`,{name:t}));await f(),await D(s().map(e=>e.dataset.status)).toEqual([`success`,`warning`,`error`])}),await r(`each toast closes on its own 5 s timer (the deployed policy) and the stack empties`,async()=>{u.visibleToasts.forEach(e=>a(e.key)),await h(),await d(),await O(()=>D(s()).toHaveLength(1)),await O(()=>D(s()).toHaveLength(0),{timeout:7e3,interval:100}),await h(),await D(l()).toBe(0),await D(i.querySelector(`.ds-toast-region`)).toBeNull(),await D(e.getByTestId(`stack-order`)).toHaveTextContent(`없음`)})}},B={name:`Accessibility`,render:()=>(0,E.jsx)(d,{status:`error`,description:`네트워크 연결을 확인하세요`,children:`업로드에 실패했습니다`}),play:async({canvas:e})=>{let t=e.getByRole(`status`);await D(t).toHaveTextContent(`업로드에 실패했습니다`),await D(t).toHaveTextContent(`네트워크 연결을 확인하세요`);let n=e.getByRole(`button`,{name:`알림 닫기`});await D(n).toHaveTextContent(`닫기`)}},V=[`Overview`,`Matrix`,`Interaction`,`Policy`,`Stacking`,`Accessibility`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: "Overview",
  render: () => <div>\r
      <StorySection title="Status (title + description)">\r
        <Toast status="information" description="잠시 후 다시 시도할 수 있습니다">새 버전이 있습니다</Toast>\r
        <Toast status="success" description="변경 내용이 서버에 저장되었습니다">저장했습니다</Toast>\r
        <Toast status="warning" description="2개 항목은 다시 확인하세요">일부 항목만 저장했습니다</Toast>\r
        <Toast status="error" description="네트워크 연결을 확인하세요">저장하지 못했습니다</Toast>\r
      </StorySection>\r
      <StorySection title="Title only · without icon">\r
        <Toast status="success">저장했습니다</Toast>\r
        <Toast status="information" showIcon={false}>새 버전이 있습니다</Toast>\r
      </StorySection>\r
    </div>
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: "Variants",
  render: () => <FigmaMatrix columns={['toast']} rows={ALERT_STATUSES.map(status => ({
    label: NAME[status],
    cells: [{
      figma: \`Status=\${NAME[status]}\`,
      node: <Toast status={status} description="설명 텍스트">Alert 내용</Toast>
    }]
  }))} />,
  play: async ({
    canvasElement
  }) => {
    await expect(canvasElement.querySelectorAll('[data-figma]')).toHaveLength(4);
    for (const cell of canvasElement.querySelectorAll<HTMLElement>('[data-figma]')) {
      const box = cell.querySelector('.ds-toast')!.getBoundingClientRect();
      await expect([box.width, box.height]).toEqual([320, 54]);
      await expect(cell.querySelector('.ds-toast__close')!.textContent).toBe('닫기');
    }
  }
}`,...N.parameters?.docs?.source},description:{story:'Figma `toast` (4): Status × title "Alert 내용" + Sub Text "설명 텍스트", Show Icon on, "닫기" button.',...N.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: "Interaction",
  render: () => <div style={{
    display: 'flex',
    gap: 8
  }}>\r
      <Button onClick={() => storyQueue.add({
      status: 'success',
      message: '저장했습니다'
    })}>저장</Button>\r
      <Button onClick={() => storyQueue.add({
      status: 'error',
      message: '저장하지 못했습니다',
      description: '네트워크 연결을 확인하세요'
    })}>오류</Button>\r
      <ToastRegion queue={storyQueue} />\r
    </div>,
  play: async ({
    canvas,
    canvasElement,
    userEvent,
    step
  }) => {
    const doc = canvasElement.ownerDocument;
    const body = within(doc.body);
    const win = doc.defaultView!;
    await step('a toast appears bottom right, 320 × 40 with a title only', async () => {
      await userEvent.click(canvas.getByRole('button', {
        name: '저장'
      }));
      const region = await body.findByRole('region', {
        name: '알림'
      });
      const toast = (await within(region).findByText('저장했습니다')).closest('.ds-toast')!;
      // measure the resting place, after the toast has slid in (Rules 09 stack motion)
      await motionSettled();
      const box = toast.getBoundingClientRect();
      await expect([box.width, box.height]).toEqual([320, 40]);
      await expect(Math.round(win.innerWidth - box.right)).toBe(20);
      await expect(Math.round(win.innerHeight - box.bottom)).toBe(20);
    });
    await step('a toast with a description is 54px high and the newest sits at the bottom', async () => {
      await userEvent.click(canvas.getByRole('button', {
        name: '오류'
      }));
      const region = body.getByRole('region', {
        name: '알림'
      });
      const error = (await within(region).findByText('저장하지 못했습니다')).closest('.ds-toast')!;
      const success = within(region).getByText('저장했습니다').closest('.ds-toast')!;
      await motionSettled();
      await expect(error.getBoundingClientRect().height).toBe(54);
      await expect(error.getBoundingClientRect().top).toBeGreaterThan(success.getBoundingClientRect().bottom);
      await expect(Math.round(success.getBoundingClientRect().bottom - error.getBoundingClientRect().top)).toBe(-8);
    });
    await step('Tab reaches the toast and its close button', async () => {
      const region = body.getByRole('region', {
        name: '알림'
      });
      for (let i = 0; i < 3 && !region.contains(doc.activeElement); i++) await userEvent.tab();
      await expect(region.contains(doc.activeElement)).toBe(true);
    });
    await step('the "닫기" button removes its toast only', async () => {
      const buttons = body.getAllByRole('button', {
        name: '알림 닫기'
      });
      await expect(buttons[0].textContent).toBe('닫기');
      const errorClose = within(body.getByText('저장하지 못했습니다').closest('.ds-toast') as HTMLElement).getByRole('button', {
        name: '알림 닫기'
      });
      await userEvent.click(errorClose);
      await waitFor(() => expect(body.queryByText('저장하지 못했습니다')).not.toBeInTheDocument());
      await expect(body.getByText('저장했습니다')).toBeVisible();
      await userEvent.click(body.getByRole('button', {
        name: '알림 닫기'
      }));
      await waitFor(() => expect(body.queryByText('저장했습니다')).not.toBeInTheDocument());
      // react-aria unmounts the region once the last toast is gone — nothing is left behind.
      await waitFor(() => expect(doc.querySelectorAll('.ds-toast, .ds-toast-region')).toHaveLength(0));
    });
  }
}`,...F.parameters?.docs?.source},description:{story:'`ToastRegion`: toasts appear bottom right, the newest at the bottom; "닫기" removes one; focus is managed by react-aria.',...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: '표시 규칙(개수 · 시간 · 중복)',
  render: () => <PolicyDemo />,
  play: async ({
    canvas,
    canvasElement,
    userEvent,
    step
  }) => {
    const body = within(canvasElement.ownerDocument.body);
    const visible = () => toastQueue.visibleToasts;
    const clear = () => {
      for (let i = 0; i < 10 && toastQueue.visibleToasts.length; i++) toastQueue.visibleToasts.forEach(t => closeToast(t.key));
    };
    clear();
    await step('showing the same text again replaces the visible toast (no duplicate)', async () => {
      await userEvent.click(canvas.getByRole('button', {
        name: '같은 알림 보내기'
      }));
      await userEvent.click(canvas.getByRole('button', {
        name: '같은 알림 보내기'
      }));
      await waitFor(() => expect(body.getAllByText('저장했습니다')).toHaveLength(1));
      await expect(visible()).toHaveLength(1);
      await expect(canvas.getByTestId('visible-count')).toHaveTextContent('1개');
    });
    await step('at most 3 toasts on screen; a 4th pushes the oldest out', async () => {
      clear();
      for (let i = 0; i < 3; i++) await userEvent.click(canvas.getByRole('button', {
        name: '새 알림 보내기'
      }));
      await waitFor(() => expect(visible()).toHaveLength(3));
      await expect(canvas.getByTestId('visible-count')).toHaveTextContent('3개');
      await userEvent.click(canvas.getByRole('button', {
        name: '새 알림 보내기'
      }));
      await waitFor(() => expect(body.queryByText('1번 알림')).not.toBeInTheDocument());
      await expect(visible().map(t => t.content.message)).toEqual(['4번 알림', '3번 알림', '2번 알림']);
      await expect(body.getByText('4번 알림')).toBeVisible();
    });
    await step('every status closes after 5 s; timeout: null keeps a toast until closed', async () => {
      clear();
      await userEvent.click(canvas.getByRole('button', {
        name: '오류 알림(5초)'
      }));
      await userEvent.click(canvas.getByRole('button', {
        name: '주의 알림(5초)'
      }));
      await userEvent.click(canvas.getByRole('button', {
        name: '닫을 때까지 남는 알림'
      }));
      await waitFor(() => expect(visible().length).toBe(3));
      await expect(visible().find(t => t.content.message === '저장하지 못했습니다')?.timeout).toBe(5000);
      await expect(visible().find(t => t.content.message === '일부 항목만 저장했습니다')?.timeout).toBe(5000);
      await expect(visible().find(t => t.content.message === '업로드 중입니다')?.timeout).toBeUndefined();
      // a timeout shorter than the rule is raised to 5 s
      await expect(showToast('짧게', {
        timeout: 1000
      })).toBeTruthy();
      await expect(visible()[0].timeout).toBe(5000);
    });
    // The sticky toast and the buttons stay on screen so the rules can be tried by hand.
  }
}`,...I.parameters?.docs?.source},description:{story:`Design System Rules 06 (2026-10-28): every toast closes after 5 s, at most 3 on screen — a 4th pushes the oldest out,\r
duplicates replace. The buttons let you try each rule; the play below checks them.`,...I.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: "Stacking",
  render: () => <StackingDemo />,
  play: async ({
    canvas,
    canvasElement,
    userEvent,
    step
  }) => {
    const doc = canvasElement.ownerDocument;
    const win = doc.defaultView!;
    const live = () => [...doc.querySelectorAll<HTMLElement>('.ds-toast-region [data-toast-key]')].sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top);
    const stack = () => live().map(el => el.querySelector('.ds-toast__message')!.textContent);
    const exiting = () => doc.querySelectorAll('[data-toast-exit]').length;
    const add = () => userEvent.click(canvas.getByRole('button', {
      name: '알림 1개 추가'
    }));
    // the stack hangs from 20 px above the bottom edge, toasts 8 px apart, the newest at the bottom
    const restsInPlace = async () => {
      await motionSettled();
      const boxes = live().map(el => el.getBoundingClientRect());
      for (let i = 1; i < boxes.length; i++) await expect(Math.round(boxes[i].top - boxes[i - 1].bottom)).toBe(8);
      if (boxes.length) {
        await expect(Math.round(win.innerHeight - boxes[boxes.length - 1].bottom)).toBe(20);
        await expect(Math.round(win.innerWidth - boxes[boxes.length - 1].right)).toBe(20);
      }
      await expect(exiting()).toBe(0);
    };
    toastQueue.visibleToasts.forEach(t => closeToast(t.key));
    await motionSettled();
    await step('1 → 2 → 3 toasts: each new one is added at the bottom', async () => {
      await add();
      await restsInPlace();
      await expect(stack()).toEqual(['1번 알림']);
      await add();
      await add();
      await restsInPlace();
      await expect(stack()).toEqual(['1번 알림', '2번 알림', '3번 알림']);
      await expect(canvas.getByTestId('stack-order')).toHaveTextContent('1번 알림 · 2번 알림 · 3번 알림');
    });
    await step('a 4th toast pushes the oldest out: it leaves the queue and the DOM at once and only its exit copy rises away', async () => {
      await add();
      await expect(stack()).toEqual(['2번 알림', '3번 알림', '4번 알림']);
      await expect(toastQueue.visibleToasts).toHaveLength(3);
      const copy = doc.querySelector<HTMLElement>('[data-toast-exit]');
      await expect(copy).not.toBeNull();
      await expect(copy).toHaveAttribute('aria-hidden', 'true');
      await expect(copy!.hasAttribute('inert')).toBe(true);
      await expect(copy!.querySelector('[id]')).toBeNull();
      await restsInPlace();
      await expect(stack()).toEqual(['2번 알림', '3번 알림', '4번 알림']);
    });
    await step('rapid clicks: the latest 3 stay, in order, with no duplicates or leftovers', async () => {
      for (let i = 0; i < 5; i++) await add();
      await restsInPlace();
      await expect(stack()).toEqual(['7번 알림', '8번 알림', '9번 알림']);
      await expect(new Set(live().map(el => el.dataset.toastKey)).size).toBe(3);
      await expect(doc.querySelectorAll('.ds-toast')).toHaveLength(3);
    });
    await step('closing one toast removes only it; the others keep their place in line and their timers', async () => {
      const timers = new Map(toastQueue.visibleToasts.map(t => [t.key, t.timer]));
      const started = new Map([...timers].map(([key, timer]) => [key, (timer as unknown as {
        startTime: number;
      }).startTime]));
      const middle = live()[1];
      await userEvent.click(within(middle).getByRole('button', {
        name: '알림 닫기'
      }));
      await restsInPlace();
      await expect(stack()).toEqual(['7번 알림', '9번 알림']);
      for (const t of toastQueue.visibleToasts) {
        await expect(t.timer).toBe(timers.get(t.key));
        await expect((t.timer as unknown as {
          startTime: number;
        }).startTime).toBe(started.get(t.key));
      }
    });
    await step('mixed statuses stack the same way', async () => {
      for (const label of ['안내', '성공', '주의', '오류']) await userEvent.click(canvas.getByRole('button', {
        name: label
      }));
      await restsInPlace();
      await expect(live().map(el => el.dataset.status)).toEqual(['success', 'warning', 'error']);
    });
    await step('each toast closes on its own 5 s timer (the deployed policy) and the stack empties', async () => {
      toastQueue.visibleToasts.forEach(t => closeToast(t.key));
      await motionSettled();
      await add();
      await waitFor(() => expect(live()).toHaveLength(1));
      await waitFor(() => expect(live()).toHaveLength(0), {
        timeout: 7000,
        interval: 100
      });
      await motionSettled();
      await expect(exiting()).toBe(0);
      await expect(doc.querySelector('.ds-toast-region')).toBeNull();
      await expect(canvas.getByTestId('stack-order')).toHaveTextContent('없음');
    });
  }
}`,...z.parameters?.docs?.source},description:{story:`Rules 06 · 09 stacking: the newest toast rises from below and pushes the others up; at most 3 stay — a 4th pushes the\r
oldest up and out. Closing one lets the rest close the gap; each toast closes on its own 5 s timer.`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: "Accessibility",
  render: () => <Toast status="error" description="네트워크 연결을 확인하세요">\r
      업로드에 실패했습니다\r
    </Toast>,
  play: async ({
    canvas
  }) => {
    const status = canvas.getByRole('status');
    await expect(status).toHaveTextContent('업로드에 실패했습니다');
    await expect(status).toHaveTextContent('네트워크 연결을 확인하세요');
    const close = canvas.getByRole('button', {
      name: '알림 닫기'
    });
    await expect(close).toHaveTextContent('닫기');
  }
}`,...B.parameters?.docs?.source}}}})))()}export{H as i,z as n,S as r,M as t};