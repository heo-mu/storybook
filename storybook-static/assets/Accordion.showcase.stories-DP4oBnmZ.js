import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{n as r,r as i,t as a}from"./Accordion-CYpQaf-X.js";import{n as o}from"./iframe-Cz1xIMnm.js";import{n as s,t as c}from"./TextButton-Cyk0mAIO.js";import{n as l,t as u}from"./motion-BI_pf9me.js";import{n as d,t as f}from"./Accordion.options-DpbUYCQe.js";import{r as p,t as m}from"./FigmaMatrix-CLH7dv6S.js";import{i as h,n as g,t as _}from"./pseudo-Dvf3Oq_a.js";var v=t({Accessibility:()=>A,Interaction:()=>k,Matrix:()=>O,Motion:()=>M,Overview:()=>E,__namedExportsOrder:()=>N,default:()=>w});function y(e,t,n){return new Promise(r=>{let i=[],a=performance.now(),o=e.querySelector(`.ds-accordion__panel`),s=e.querySelector(`.ds-accordion__icon`),c=()=>{let e=getComputedStyle(s).transform,l=new DOMMatrix(e===`none`?void 0:e);i.push({h:o.getBoundingClientRect().height,next:t?.getBoundingClientRect().top??0,angle:Math.round(Math.atan2(l.b,l.a)*180/Math.PI+360)%360,hidden:o.hasAttribute(`hidden`)}),performance.now()-a<n?requestAnimationFrame(c):r(i)};requestAnimationFrame(c)})}var b,x,S,C,w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{b=n(),s(),u(),i(),d(),p(),h(),x=o(),{expect:S,fn:C}=__STORYBOOK_MODULE_TEST__,w={title:`Components/Accordion/Gallery`,id:`components-accordion-showcase`,tags:[`!manifest`],parameters:{...g,controls:{disable:!0}}},T=`조건을 변경하면 다음 수집 주기부터 적용됩니다. 현재 화면의 조회 결과는 변경되지 않습니다.`,E={name:`Overview`,render:()=>(0,x.jsx)(`div`,{style:{width:360},children:(0,x.jsxs)(a,{defaultExpandedKeys:[`advanced`],children:[(0,x.jsx)(r,{id:`basic`,title:`기본 설정`,children:`수집 주기와 대상 설비를 고릅니다.`}),(0,x.jsx)(r,{id:`advanced`,title:`고급 설정`,description:`알림과 수집 조건을 설정합니다.`,children:T}),(0,x.jsx)(r,{id:`lab`,title:`실험 기능`,disabled:!0,children:`준비 중입니다.`})]})})},D=[{state:`Default`,expanded:!1},{state:`Hover`,expanded:!1},{state:`Disabled`,expanded:!1},{state:`Default`,expanded:!0},{state:`Hover`,expanded:!0}],O={name:`Variants`,render:()=>(0,x.jsx)(m,{cellWidth:320,columns:D.map(e=>`${e.state}${e.expanded?` · open`:``}`),rows:f.map(e=>({label:e,cells:D.map(({state:t,expanded:n})=>({figma:`Size=${e}, State=${t}, Expanded=${n?`True`:`False`}`,node:(0,x.jsx)(a,{size:e,defaultExpandedKeys:n?[`item`]:[],children:(0,x.jsx)(r,{id:`item`,title:`고급 설정`,disabled:t===`Disabled`,className:t===`Hover`?_.hoverAll:void 0,children:T})})}))}))}),play:async({canvasElement:e})=>{for(let t of e.querySelectorAll(`.ds-accordion__item`)){let e=t.querySelector(`.ds-accordion__trigger`),n=t.hasAttribute(`data-disabled`),r=t.dataset.size===`sm`,i=getComputedStyle(e,`::after`);await S(i.opacity).toBe(n?`0`:`1`),await S(i.height).toBe(`1px`),await S(getComputedStyle(e).borderRadius).toBe(`0px`),await S(e.getBoundingClientRect().height).toBe(r?36:44),await S(t.getBoundingClientRect().height).toBe((r?36:44)+(t.hasAttribute(`data-expanded`)?64:0));let a=t.querySelector(`.ds-accordion__panel`),o=a?getComputedStyle(a,`::after`):null;t.hasAttribute(`data-expanded`)?(await S(o?.height).toBe(`1px`),await S(o?.backgroundColor).toBe(`rgb(214, 218, 224)`),await S(Math.round(a.getBoundingClientRect().bottom)).toBe(Math.round(t.getBoundingClientRect().bottom))):await S(o?.content??`none`).toBe(`none`)}}},k={name:`Interaction`,args:{onExpandedChange:C()},render:e=>(0,x.jsx)(`div`,{style:{width:360},children:(0,x.jsxs)(a,{onExpandedChange:e.onExpandedChange,children:[(0,x.jsx)(r,{id:`a`,title:`첫째`,children:`첫째 내용`}),(0,x.jsx)(r,{id:`b`,title:`둘째`,children:`둘째 내용`}),(0,x.jsx)(r,{id:`c`,title:`셋째`,disabled:!0,children:`셋째 내용`})]})}),play:async({args:e,canvas:t,userEvent:n,step:r})=>{let i=t.getByRole(`button`,{name:`첫째`}),a=t.getByRole(`button`,{name:`둘째`});await r(`Enter opens the first item`,async()=>{await n.tab(),await S(i).toHaveFocus(),await S(getComputedStyle(i,`::before`).borderRadius).toBe(`4px`),await n.keyboard(`{Enter}`),await S(i).toHaveAttribute(`aria-expanded`,`true`),await S(t.getByText(`첫째 내용`)).toBeVisible()}),await r(`Space on the second item opens it and closes the first`,async()=>{await n.tab(),await S(a).toHaveFocus(),await n.keyboard(` `),await S(a).toHaveAttribute(`aria-expanded`,`true`),await S(i).toHaveAttribute(`aria-expanded`,`false`),await S(e.onExpandedChange).toHaveBeenLastCalledWith(new Set([`b`]))}),await r(`the disabled item is not focusable`,async()=>{await n.tab(),await S(t.getByRole(`button`,{name:`셋째`})).not.toHaveFocus()})}},A={name:`Accessibility`,render:()=>(0,x.jsx)(`div`,{style:{width:360},children:(0,x.jsx)(r,{title:`고급 설정`,defaultExpanded:!0,children:T})}),play:async({canvas:e})=>{let t=e.getByRole(`button`,{name:`고급 설정`});await S(e.getByRole(`heading`,{level:3,name:`고급 설정`})).toBeInTheDocument(),await S(t).toHaveAttribute(`aria-expanded`,`true`),await S(document.getElementById(t.getAttribute(`aria-controls`)??``)).toHaveTextContent(T)}},j=[`수집 주기를 바꾸면 다음 주기부터 새 값으로 수집합니다. 이미 수집한 값은 그대로 남습니다.`,`알림 조건은 설비마다 다르게 정할 수 있습니다. 같은 조건을 여러 설비에 적용하려면 설비 목록에서 함께 고릅니다.`,`임계값을 넘은 상태가 정해진 시간 동안 이어질 때만 알림을 보냅니다. 짧은 순간의 변화로는 알림이 가지 않습니다.`],M={name:`펼침 · 접힘 움직임`,render:function(){let[e,t]=(0,b.useState)(1);return(0,x.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(2, 360px)`,gap:32,alignItems:`start`},children:[(0,x.jsxs)(a,{allowsMultipleExpanded:!0,children:[(0,x.jsx)(r,{id:`short`,title:`짧은 내용`,children:`수집 주기와 대상 설비를 고릅니다.`}),(0,x.jsx)(r,{id:`long`,title:`긴 내용`,description:`여러 줄로 된 설명`,children:j.map(e=>(0,x.jsx)(`p`,{style:{margin:`0 0 8px`},children:e},e))}),(0,x.jsx)(r,{id:`nested`,title:`안에 든 아코디언`,children:(0,x.jsxs)(a,{size:`sm`,children:[(0,x.jsx)(r,{id:`inner-a`,title:`알림 대상`,children:`운영 담당자와 설비 관리자에게 보냅니다.`}),(0,x.jsx)(r,{id:`inner-b`,title:`알림 시간`,children:`평일 오전 9시부터 오후 6시까지 보냅니다.`})]})}),(0,x.jsxs)(r,{id:`grow`,title:`내용이 바뀌는 항목`,children:[Array.from({length:e},(e,t)=>(0,x.jsxs)(`p`,{style:{margin:`0 0 8px`},children:[t+1,`번째 줄`]},t)),(0,x.jsx)(c,{onClick:()=>t(e=>e+1),children:`줄 추가`})]}),(0,x.jsx)(r,{id:`off`,title:`비활성 항목`,disabled:!0,children:`준비 중입니다.`})]}),(0,x.jsxs)(a,{children:[(0,x.jsx)(r,{id:`x`,title:`다른 아코디언 — 첫째`,children:`이 아코디언은 왼쪽 아코디언과 따로 열고 닫힙니다.`}),(0,x.jsx)(r,{id:`y`,title:`다른 아코디언 — 둘째`,children:`한 번에 한 항목만 펼칩니다.`})]})]})},play:async({canvas:e,canvasElement:t,userEvent:n,step:r})=>{let i=t=>e.getByRole(`button`,{name:RegExp(`^${t}`)}).closest(`.ds-accordion__item`),a=e=>i(e).querySelector(`.ds-accordion__panel`),o=e=>i(e).querySelector(`.ds-accordion__body`).getBoundingClientRect().height;await r(`opening: the height grows from 0 to the content, the caret turns, the item below follows`,async()=>{let t=y(i(`긴 내용`),i(`안에 든 아코디언`),450);await n.click(e.getByRole(`button`,{name:/^긴 내용/}));let r=await t,a=o(`긴 내용`),s=r.filter(e=>e.h>.5&&e.h<a-.5);await S(s.length).toBeGreaterThanOrEqual(3),await S(r.every((e,t)=>!t||e.h>=r[t-1].h-.01)).toBe(!0),await S(r.filter(e=>e.angle>0&&e.angle<180).length).toBeGreaterThanOrEqual(2),await S(r.every((e,t)=>!t||e.next>=r[t-1].next-.01)).toBe(!0),await S(r.at(-1).h).toBeCloseTo(a,0),await S(r.at(-1).angle).toBe(180),await S(e.getByRole(`button`,{name:/^긴 내용/})).toHaveAttribute(`aria-expanded`,`true`)}),await r(`closing: the height shrinks to 0 and the panel is hidden only at the end`,async()=>{let t=y(i(`긴 내용`),i(`안에 든 아코디언`),450);await n.click(e.getByRole(`button`,{name:/^긴 내용/}));let r=await t,a=r.filter(e=>e.h>.5);await S(a.length).toBeGreaterThanOrEqual(3),await S(a.every(e=>!e.hidden)).toBe(!0),await S(r.every((e,t)=>!t||e.h<=r[t-1].h+.01)).toBe(!0),await S(r.at(-1)).toMatchObject({h:0,hidden:!0,angle:0})}),await r(`nested: opening an inner item grows the outer panel`,async()=>{await n.click(e.getByRole(`button`,{name:`안에 든 아코디언`})),await l();let t=a(`안에 든 아코디언`).getBoundingClientRect().height;await n.click(e.getByRole(`button`,{name:`알림 대상`})),await l(),await S(a(`안에 든 아코디언`).getBoundingClientRect().height).toBeGreaterThan(t),await S(a(`안에 든 아코디언`).getBoundingClientRect().height).toBeCloseTo(o(`안에 든 아코디언`),0)}),await r(`content that changes while open: the panel follows at once`,async()=>{await n.click(e.getByRole(`button`,{name:`내용이 바뀌는 항목`})),await l();let t=a(`내용이 바뀌는 항목`).getBoundingClientRect().height;await n.click(e.getByRole(`button`,{name:`줄 추가`})),await S(a(`내용이 바뀌는 항목`).getBoundingClientRect().height).toBeGreaterThan(t),await S(a(`내용이 바뀌는 항목`).getBoundingClientRect().height).toBeCloseTo(o(`내용이 바뀌는 항목`),0)}),await r(`rapid clicks end in the state of the last click`,async()=>{let t=e.getByRole(`button`,{name:`짧은 내용`});for(let e=0;e<3;e++)await n.click(t);await l(),await S(t).toHaveAttribute(`aria-expanded`,`true`),await S(a(`짧은 내용`).getBoundingClientRect().height).toBeCloseTo(o(`짧은 내용`),0),await n.click(t),await l(),await S(a(`짧은 내용`)).toHaveAttribute(`hidden`)}),await r(`disabled: no motion, not opened, square corners`,async()=>{let t=e.getByRole(`button`,{name:`비활성 항목`});await n.click(t),await S(t).toHaveAttribute(`aria-expanded`,`false`),await S(i(`비활성 항목`).getAnimations({subtree:!0})).toHaveLength(0),await S(getComputedStyle(t).borderRadius).toBe(`0px`)}),await r(`the other accordion is independent`,async()=>{let r=e.getByRole(`button`,{name:`안에 든 아코디언`});await n.click(e.getByRole(`button`,{name:`다른 아코디언 — 첫째`})),await l(),await S(r).toHaveAttribute(`aria-expanded`,`true`),await S(t.querySelectorAll(`.ds-accordion__item[data-expanded]`).length).toBeGreaterThanOrEqual(3)})}},N=[`Overview`,`Matrix`,`Interaction`,`Accessibility`,`Motion`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: "Overview",
  render: () => <div style={{
    width: 360
  }}>\r
      <Accordion defaultExpandedKeys={['advanced']}>\r
        <AccordionItem id="basic" title="기본 설정">\r
          수집 주기와 대상 설비를 고릅니다.\r
        </AccordionItem>\r
        <AccordionItem id="advanced" title="고급 설정" description="알림과 수집 조건을 설정합니다.">\r
          {BODY}\r
        </AccordionItem>\r
        <AccordionItem id="lab" title="실험 기능" disabled>\r
          준비 중입니다.\r
        </AccordionItem>\r
      </Accordion>\r
    </div>
}`,...E.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: "Variants",
  render: () => <FigmaMatrix cellWidth={320} columns={CELLS.map(c => \`\${c.state}\${c.expanded ? ' · open' : ''}\`)} rows={ACCORDION_SIZES.map(size => ({
    label: size,
    cells: CELLS.map(({
      state,
      expanded
    }) => ({
      figma: \`Size=\${size}, State=\${state}, Expanded=\${expanded ? 'True' : 'False'}\`,
      node: <Accordion size={size} defaultExpandedKeys={expanded ? ['item'] : []}>\r
              <AccordionItem id="item" title="고급 설정" disabled={state === 'Disabled'} className={state === 'Hover' ? PSEUDO.hoverAll : undefined}>\r
                {BODY}\r
              </AccordionItem>\r
            </Accordion>
    }))
  }))} />,
  play: async ({
    canvasElement
  }) => {
    for (const item of canvasElement.querySelectorAll<HTMLElement>('.ds-accordion__item')) {
      const trigger = item.querySelector<HTMLElement>('.ds-accordion__trigger')!;
      const disabled = item.hasAttribute('data-disabled');
      const small = item.dataset.size === 'sm';
      const divider = getComputedStyle(trigger, '::after');
      await expect(divider.opacity).toBe(disabled ? '0' : '1');
      await expect(divider.height).toBe('1px');
      // Figma Trigger corners: border-radius/accordion/default → rounded-none — square in every state, Disabled and Hover included (2026-11-02).
      await expect(getComputedStyle(trigger).borderRadius).toBe('0px');
      await expect(trigger.getBoundingClientRect().height).toBe(small ? 36 : 44);
      await expect(item.getBoundingClientRect().height).toBe((small ? 36 : 44) + (item.hasAttribute('data-expanded') ? 64 : 0));
      // Figma 2026-10-28: an expanded item ends with a second divider (border/default) under the body; collapsed items have none.
      const panel = item.querySelector<HTMLElement>('.ds-accordion__panel');
      const bottom = panel ? getComputedStyle(panel, '::after') : null;
      if (item.hasAttribute('data-expanded')) {
        await expect(bottom?.height).toBe('1px');
        await expect(bottom?.backgroundColor).toBe('rgb(214, 218, 224)');
        await expect(Math.round(panel!.getBoundingClientRect().bottom)).toBe(Math.round(item.getBoundingClientRect().bottom));
      } else {
        await expect(bottom?.content ?? 'none').toBe('none');
      }
    }
  }
}`,...O.parameters?.docs?.source},description:{story:`지원하는 종류와 상태를 비교합니다.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: "Interaction",
  args: {
    onExpandedChange: fn()
  },
  render: args => <div style={{
    width: 360
  }}>\r
      <Accordion onExpandedChange={args.onExpandedChange}>\r
        <AccordionItem id="a" title="첫째">\r
          첫째 내용\r
        </AccordionItem>\r
        <AccordionItem id="b" title="둘째">\r
          둘째 내용\r
        </AccordionItem>\r
        <AccordionItem id="c" title="셋째" disabled>\r
          셋째 내용\r
        </AccordionItem>\r
      </Accordion>\r
    </div>,
  play: async ({
    args,
    canvas,
    userEvent,
    step
  }) => {
    const first = canvas.getByRole('button', {
      name: '첫째'
    });
    const second = canvas.getByRole('button', {
      name: '둘째'
    });
    await step('Enter opens the first item', async () => {
      await userEvent.tab();
      await expect(first).toHaveFocus();
      await expect(getComputedStyle(first, '::before').borderRadius).toBe('4px');
      await userEvent.keyboard('{Enter}');
      await expect(first).toHaveAttribute('aria-expanded', 'true');
      await expect(canvas.getByText('첫째 내용')).toBeVisible();
    });
    await step('Space on the second item opens it and closes the first', async () => {
      await userEvent.tab();
      await expect(second).toHaveFocus();
      await userEvent.keyboard(' ');
      await expect(second).toHaveAttribute('aria-expanded', 'true');
      await expect(first).toHaveAttribute('aria-expanded', 'false');
      await expect(args.onExpandedChange).toHaveBeenLastCalledWith(new Set(['b']));
    });
    await step('the disabled item is not focusable', async () => {
      await userEvent.tab();
      await expect(canvas.getByRole('button', {
        name: '셋째'
      })).not.toHaveFocus();
    });
  }
}`,...k.parameters?.docs?.source},description:{story:"Enter / Space toggle; one item open at a time unless `allowsMultipleExpanded`; disabled items are skipped.",...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: "Accessibility",
  render: () => <div style={{
    width: 360
  }}>\r
      <AccordionItem title="고급 설정" defaultExpanded>\r
        {BODY}\r
      </AccordionItem>\r
    </div>,
  play: async ({
    canvas
  }) => {
    const trigger = canvas.getByRole('button', {
      name: '고급 설정'
    });
    await expect(canvas.getByRole('heading', {
      level: 3,
      name: '고급 설정'
    })).toBeInTheDocument();
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await expect(document.getElementById(trigger.getAttribute('aria-controls') ?? '')).toHaveTextContent(BODY);
  }
}`,...A.parameters?.docs?.source},description:{story:`Heading + button with aria-expanded / aria-controls; the panel is a region named by the button.`,...A.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: '펼침 · 접힘 움직임',
  render: function Render() {
    const [lines, setLines] = useState(1);
    return <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 360px)',
      gap: 32,
      alignItems: 'start'
    }}>\r
        <Accordion allowsMultipleExpanded>\r
          <AccordionItem id="short" title="짧은 내용">\r
            수집 주기와 대상 설비를 고릅니다.\r
          </AccordionItem>\r
          <AccordionItem id="long" title="긴 내용" description="여러 줄로 된 설명">\r
            {LONG.map(p => <p key={p} style={{
            margin: '0 0 8px'
          }}>\r
                {p}\r
              </p>)}\r
          </AccordionItem>\r
          <AccordionItem id="nested" title="안에 든 아코디언">\r
            <Accordion size="sm">\r
              <AccordionItem id="inner-a" title="알림 대상">\r
                운영 담당자와 설비 관리자에게 보냅니다.\r
              </AccordionItem>\r
              <AccordionItem id="inner-b" title="알림 시간">\r
                평일 오전 9시부터 오후 6시까지 보냅니다.\r
              </AccordionItem>\r
            </Accordion>\r
          </AccordionItem>\r
          <AccordionItem id="grow" title="내용이 바뀌는 항목">\r
            {Array.from({
            length: lines
          }, (_, i) => <p key={i} style={{
            margin: '0 0 8px'
          }}>\r
                {i + 1}번째 줄\r
              </p>)}\r
            <TextButton onClick={() => setLines(n => n + 1)}>줄 추가</TextButton>\r
          </AccordionItem>\r
          <AccordionItem id="off" title="비활성 항목" disabled>\r
            준비 중입니다.\r
          </AccordionItem>\r
        </Accordion>\r
        <Accordion>\r
          <AccordionItem id="x" title="다른 아코디언 — 첫째">\r
            이 아코디언은 왼쪽 아코디언과 따로 열고 닫힙니다.\r
          </AccordionItem>\r
          <AccordionItem id="y" title="다른 아코디언 — 둘째">\r
            한 번에 한 항목만 펼칩니다.\r
          </AccordionItem>\r
        </Accordion>\r
      </div>;
  },
  play: async ({
    canvas,
    canvasElement,
    userEvent,
    step
  }) => {
    const item = (title: string) => canvas.getByRole('button', {
      name: new RegExp(\`^\${title}\`)
    }).closest('.ds-accordion__item')!;
    const panelOf = (title: string) => item(title).querySelector('.ds-accordion__panel')!;
    const contentOf = (title: string) => item(title).querySelector('.ds-accordion__body')!.getBoundingClientRect().height;
    await step('opening: the height grows from 0 to the content, the caret turns, the item below follows', async () => {
      const recording = recordFrames(item('긴 내용'), item('안에 든 아코디언'), 450);
      await userEvent.click(canvas.getByRole('button', {
        name: /^긴 내용/
      }));
      const frames = await recording;
      const content = contentOf('긴 내용');
      const between = frames.filter(f => f.h > 0.5 && f.h < content - 0.5);
      await expect(between.length).toBeGreaterThanOrEqual(3);
      await expect(frames.every((f, i) => !i || f.h >= frames[i - 1].h - 0.01)).toBe(true);
      await expect(frames.filter(f => f.angle > 0 && f.angle < 180).length).toBeGreaterThanOrEqual(2);
      await expect(frames.every((f, i) => !i || f.next >= frames[i - 1].next - 0.01)).toBe(true);
      await expect(frames.at(-1)!.h).toBeCloseTo(content, 0);
      await expect(frames.at(-1)!.angle).toBe(180);
      await expect(canvas.getByRole('button', {
        name: /^긴 내용/
      })).toHaveAttribute('aria-expanded', 'true');
    });
    await step('closing: the height shrinks to 0 and the panel is hidden only at the end', async () => {
      const recording = recordFrames(item('긴 내용'), item('안에 든 아코디언'), 450);
      await userEvent.click(canvas.getByRole('button', {
        name: /^긴 내용/
      }));
      const frames = await recording;
      const between = frames.filter(f => f.h > 0.5);
      await expect(between.length).toBeGreaterThanOrEqual(3);
      await expect(between.every(f => !f.hidden)).toBe(true);
      await expect(frames.every((f, i) => !i || f.h <= frames[i - 1].h + 0.01)).toBe(true);
      await expect(frames.at(-1)).toMatchObject({
        h: 0,
        hidden: true,
        angle: 0
      });
    });
    await step('nested: opening an inner item grows the outer panel', async () => {
      await userEvent.click(canvas.getByRole('button', {
        name: '안에 든 아코디언'
      }));
      await motionSettled();
      const outer = panelOf('안에 든 아코디언').getBoundingClientRect().height;
      await userEvent.click(canvas.getByRole('button', {
        name: '알림 대상'
      }));
      await motionSettled();
      await expect(panelOf('안에 든 아코디언').getBoundingClientRect().height).toBeGreaterThan(outer);
      await expect(panelOf('안에 든 아코디언').getBoundingClientRect().height).toBeCloseTo(contentOf('안에 든 아코디언'), 0);
    });
    await step('content that changes while open: the panel follows at once', async () => {
      await userEvent.click(canvas.getByRole('button', {
        name: '내용이 바뀌는 항목'
      }));
      await motionSettled();
      const before = panelOf('내용이 바뀌는 항목').getBoundingClientRect().height;
      await userEvent.click(canvas.getByRole('button', {
        name: '줄 추가'
      }));
      await expect(panelOf('내용이 바뀌는 항목').getBoundingClientRect().height).toBeGreaterThan(before);
      await expect(panelOf('내용이 바뀌는 항목').getBoundingClientRect().height).toBeCloseTo(contentOf('내용이 바뀌는 항목'), 0);
    });
    await step('rapid clicks end in the state of the last click', async () => {
      const trigger = canvas.getByRole('button', {
        name: '짧은 내용'
      });
      for (let i = 0; i < 3; i++) await userEvent.click(trigger);
      await motionSettled();
      await expect(trigger).toHaveAttribute('aria-expanded', 'true');
      await expect(panelOf('짧은 내용').getBoundingClientRect().height).toBeCloseTo(contentOf('짧은 내용'), 0);
      await userEvent.click(trigger);
      await motionSettled();
      await expect(panelOf('짧은 내용')).toHaveAttribute('hidden');
    });
    await step('disabled: no motion, not opened, square corners', async () => {
      const off = canvas.getByRole('button', {
        name: '비활성 항목'
      });
      await userEvent.click(off);
      await expect(off).toHaveAttribute('aria-expanded', 'false');
      await expect(item('비활성 항목').getAnimations({
        subtree: true
      })).toHaveLength(0);
      await expect(getComputedStyle(off).borderRadius).toBe('0px');
    });
    await step('the other accordion is independent', async () => {
      const left = canvas.getByRole('button', {
        name: '안에 든 아코디언'
      });
      await userEvent.click(canvas.getByRole('button', {
        name: '다른 아코디언 — 첫째'
      }));
      await motionSettled();
      await expect(left).toHaveAttribute('aria-expanded', 'true');
      await expect(canvasElement.querySelectorAll('.ds-accordion__item[data-expanded]').length).toBeGreaterThanOrEqual(3);
    });
  }
}`,...M.parameters?.docs?.source},description:{story:`제목을 누르면 내용 영역이 실제 내용 높이만큼 펼쳐지고 접히며, 아래 항목이 함께 움직이고 화살표가 돌아갑니다.\r
긴 내용 · 안에 든 아코디언 · 펼친 뒤 내용이 바뀌는 항목 · 비활성 항목, 그리고 서로 독립인 두 아코디언입니다.`,...M.parameters?.docs?.description}}}})))()}export{P as i,M as n,E as r,v as t};