import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{n,t as r}from"./Tooltip-DHweESBZ.js";import{n as i}from"./iframe-Cq_5q5OW.js";import{n as a,t as o}from"./Button-BPRM3zjj.js";import{n as s,t as c}from"./IconButton-DZ35JiUj.js";import{n as l,t as u}from"./motion-BI_pf9me.js";import{L as d,O as f,R as p,k as m}from"./icons-DIXK6qj6.js";import{n as h,t as g}from"./Tooltip.options-Bro4gg56.js";var _=t({Edge:()=>M,Interaction:()=>j,Matrix:()=>k,Multiple:()=>N,Overview:()=>O,__namedExportsOrder:()=>P,default:()=>E});async function v(e,t){let n=[],r=performance.now();return await new Promise(i=>{let a=()=>{let o=getComputedStyle(e);n.push({opacity:Number(o.opacity),scale:o.transform===`none`?1:new DOMMatrix(o.transform).a,entering:e.hasAttribute(`data-entering`),exiting:e.hasAttribute(`data-exiting`),inDom:e.isConnected}),performance.now()-r<t?requestAnimationFrame(a):i()};a()}),n}function y(e){let[t,n]=getComputedStyle(e).transformOrigin.split(` `).map(parseFloat),r=e.getBoundingClientRect(),i=e.querySelector(`.ds-tooltip__arrow > svg`).getBoundingClientRect(),a=e.getAttribute(`data-placement`),o=a===`top`||a===`bottom`,s={top:[null,e.offsetHeight],bottom:[null,0],left:[e.offsetWidth,null],right:[0,null]}[a],c=o?i.left+i.width/2-r.left:i.top+i.height/2-r.top;return{side:a,onEdge:o?n===s[1]:t===s[0],atArrow:Math.abs((o?t:n)-c)<.6}}function b(e,t){let n=t.getBoundingClientRect(),r=e.querySelector(`.ds-tooltip__arrow > svg`).getBoundingClientRect(),i={top:n.top-r.bottom,bottom:r.top-n.bottom,left:n.left-r.right,right:r.left-n.right}[e.getAttribute(`data-placement`)];return Math.round(i*100)/100}var x,S,C,w,T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{n(),h(),a(),s(),p(),u(),x=i(),{expect:S,waitFor:C,within:w}=__STORYBOOK_MODULE_TEST__,T=()=>new Promise(e=>setTimeout(e,600)),E={title:`Components/Tooltip/Gallery`,id:`components-tooltip-showcase`,tags:[`!manifest`],parameters:{controls:{disable:!0}}},D=e=>e[0].toUpperCase()+e.slice(1),O={name:`Overview`,render:()=>(0,x.jsx)(`div`,{style:{padding:64},children:(0,x.jsx)(r,{content:`툴팁 내용`,defaultOpen:!0,children:(0,x.jsx)(o,{variant:`secondary`,appearance:`outline`,children:`도움말`})})})},k={name:`Variants`,render:()=>(0,x.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(4, 200px)`,gap:24,padding:80},children:g.map(e=>(0,x.jsx)(`div`,{style:{display:`flex`,justifyContent:`center`,alignItems:`center`,height:120},children:(0,x.jsx)(r,{content:`툴팁 내용`,placement:e,open:!0,"data-figma":`Placement=${D(e)}`,children:(0,x.jsx)(o,{size:`sm`,style:{width:80},children:e})})},e))}),play:async({canvasElement:e})=>{let t=e.ownerDocument.body;await C(()=>S(t.querySelectorAll(`[role=tooltip]`)).toHaveLength(4)),await l();for(let n of g){let r=t.querySelector(`[role=tooltip][data-figma="Placement=${D(n)}"]`);await S(getComputedStyle(r).transform).toBe(`none`),await S(b(r,w(e).getByRole(`button`,{name:n}))).toBe(2)}}},A=[[`위쪽`,`top`],[`아래쪽`,`bottom`],[`오른쪽`,`right`],[`왼쪽`,`left`]],j={name:`Interaction`,render:()=>(0,x.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(2, 240px)`,justifyItems:`center`,rowGap:96,padding:`64px 40px`},children:A.map(([e,t])=>(0,x.jsx)(r,{content:`${e}에 나타납니다`,placement:t,children:(0,x.jsx)(o,{size:`sm`,style:{width:80},children:e})},t))}),play:async({canvas:e,canvasElement:t,userEvent:n,step:r})=>{let i=w(t.ownerDocument.body);await T();for(let[t,a]of A)await r(`${a}: focus shows it with fade + scale from the edge facing the trigger; Escape hides it the same way`,async()=>{await n.tab();let r=e.getByRole(`button`,{name:t});await S(r).toHaveFocus();let o=await i.findByRole(`tooltip`);await S(o).toHaveTextContent(`${t}에 나타납니다`),await S(r).toHaveAttribute(`aria-describedby`,o.id);let s=await v(o,260);await S(s[0].entering).toBe(!0),await S(s[0].opacity).toBeLessThan(1),await S(s[0].scale).toBeLessThan(1),await S(s[0].scale).toBeGreaterThanOrEqual(.9499),await S(s.filter((e,t)=>t&&(e.opacity<s[t-1].opacity-.001||e.scale<s[t-1].scale-1e-4||e.scale>1))).toEqual([]),await S(s.at(-1)).toMatchObject({opacity:1,scale:1,entering:!1}),await S(y(o)).toEqual({side:a,onEdge:!0,atArrow:!0}),await l(),await S(b(o,r)).toBe(2);let c=v(o,300);await n.keyboard(`{Escape}`);let u=await c;await S(r).not.toHaveAttribute(`aria-describedby`),await S(r).toHaveFocus();let d=u.filter(e=>e.exiting&&e.inDom);await S(d.length).toBeGreaterThanOrEqual(2),await S(d.filter((e,t)=>e.scale<.9499||e.scale>1||t&&e.opacity>d[t-1].opacity+.001)).toEqual([]),await S(u.at(-1).inDom).toBe(!1),await S(i.queryByRole(`tooltip`)).not.toBeInTheDocument(),await T()})}},M={name:`화면 가장자리`,render:()=>(0,x.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`,padding:`4px 4px 120px`},children:[(0,x.jsx)(r,{content:`변경 사항을 저장합니다`,placement:`top`,open:!0,"data-testid":`edge-top`,children:(0,x.jsx)(o,{size:`sm`,children:`저장`})}),(0,x.jsx)(r,{content:`변경 사항을 저장합니다`,placement:`right`,open:!0,"data-testid":`edge-right`,children:(0,x.jsx)(o,{size:`sm`,children:`저장`})})]}),play:async({canvasElement:e})=>{let t=e.ownerDocument.body;await C(()=>S(t.querySelectorAll(`[role=tooltip]`)).toHaveLength(2));let n=w(e).getAllByRole(`button`,{name:`저장`}),r=t.querySelector(`[data-testid="edge-top"]`);await S(r).toHaveAttribute(`data-placement`,`bottom`),await S(r.getBoundingClientRect().top).toBeGreaterThan(n[0].getBoundingClientRect().bottom);let i=t.querySelector(`[data-testid="edge-right"]`);await S(i).toHaveAttribute(`data-placement`,`left`),await S(i.getBoundingClientRect().right).toBeLessThan(n[1].getBoundingClientRect().left);for(let e of[r,i]){let t=e.getBoundingClientRect();await S(t.left).toBeGreaterThanOrEqual(0),await S(t.right).toBeLessThanOrEqual(window.innerWidth)}await l(),await S(y(r)).toEqual({side:`bottom`,onEdge:!0,atArrow:!0}),await S(y(i)).toEqual({side:`left`,onEdge:!0,atArrow:!0})}},N={name:`여러 툴팁`,render:()=>(0,x.jsxs)(`div`,{style:{display:`flex`,gap:8,padding:64},children:[(0,x.jsx)(r,{content:`추가`,delay:0,closeDelay:0,children:(0,x.jsx)(c,{variant:`tertiary`,appearance:`outline`,size:`sm`,icon:(0,x.jsx)(m,{}),"aria-label":`추가`})}),(0,x.jsx)(r,{content:`수정`,delay:0,closeDelay:0,children:(0,x.jsx)(c,{variant:`tertiary`,appearance:`outline`,size:`sm`,icon:(0,x.jsx)(f,{}),"aria-label":`수정`})}),(0,x.jsx)(r,{content:`삭제`,delay:0,closeDelay:0,children:(0,x.jsx)(c,{variant:`tertiary`,appearance:`outline`,size:`sm`,icon:(0,x.jsx)(d,{}),"aria-label":`삭제`})})]}),play:async({canvas:e,canvasElement:t,userEvent:n})=>{let r=t.ownerDocument,i=w(r.body);await T();let a=0,o=new MutationObserver(()=>{a=Math.max(a,r.querySelectorAll(`[role=tooltip]`).length)});o.observe(r.body,{childList:!0,subtree:!0});for(let[t,r]of[`추가`,`수정`,`삭제`].entries()){await n.tab(),await S(e.getByRole(`button`,{name:r})).toHaveFocus(),await C(()=>S(i.getAllByRole(`tooltip`)).toHaveLength(1));let a=i.getByRole(`tooltip`);await S(a).toHaveTextContent(r);let[o]=await v(a,0);t===0?await S({entering:o.entering,fadingIn:o.opacity<1}).toEqual({entering:!0,fadingIn:!0}):await S(o).toMatchObject({entering:!1,opacity:1,scale:1}),await l()}let s=v(i.getByRole(`tooltip`),300);await n.tab();let c=await s;await S(c.filter(e=>e.exiting&&e.inDom&&e.opacity<1).length).toBeGreaterThanOrEqual(2),await C(()=>S(i.queryByRole(`tooltip`)).not.toBeInTheDocument()),o.disconnect(),await S(a).toBe(1)}},P=[`Overview`,`Matrix`,`Interaction`,`Edge`,`Multiple`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: "Overview",
  render: () => <div style={{
    padding: 64
  }}>\r
      <Tooltip content="툴팁 내용" defaultOpen>\r
        <Button variant="secondary" appearance="outline">\r
          도움말\r
        </Button>\r
      </Tooltip>\r
    </div>
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: "Variants",
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 200px)',
    gap: 24,
    padding: 80
  }}>\r
      {TOOLTIP_PLACEMENTS.map(placement => <div key={placement} style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: 120
    }}>\r
          <Tooltip content="툴팁 내용" placement={placement} open data-figma={\`Placement=\${cap(placement)}\`}>\r
            {/* Fixed width keeps the centred trigger on whole pixels, so the 2px gap is measured without sub-pixel snapping (the parity harness uses the same 80px). */}\r
            <Button size="sm" style={{
          width: 80
        }}>\r
              {placement}\r
            </Button>\r
          </Tooltip>\r
        </div>)}\r
    </div>,
  // Rules 05 (2026-10-29): the arrow tip sits 2px from the trigger (arrow 8px + 2px = 10px offset) on every side —
  // measured at rest, after the show motion (tooltips open on mount here).
  play: async ({
    canvasElement
  }) => {
    const body = canvasElement.ownerDocument.body;
    await waitFor(() => expect(body.querySelectorAll('[role=tooltip]')).toHaveLength(4));
    await motionSettled();
    for (const placement of TOOLTIP_PLACEMENTS) {
      const tip = body.querySelector<HTMLElement>(\`[role=tooltip][data-figma="Placement=\${cap(placement)}"]\`)!;
      await expect(getComputedStyle(tip).transform).toBe('none');
      await expect(arrowGap(tip, within(canvasElement).getByRole('button', {
        name: placement
      }))).toBe(2);
    }
  }
}`,...k.parameters?.docs?.source},description:{story:`지원하는 종류와 상태를 비교합니다.`,...k.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: "Interaction",
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 240px)',
    justifyItems: 'center',
    rowGap: 96,
    padding: '64px 40px'
  }}>\r
      {SIDES.map(([name, placement]) => <Tooltip key={placement} content={\`\${name}에 나타납니다\`} placement={placement}>\r
          {/* Fixed width keeps the centred trigger on whole pixels (react-aria floors the tooltip position), as in Variants. */}\r
          <Button size="sm" style={{
        width: 80
      }}>\r
            {name}\r
          </Button>\r
        </Tooltip>)}\r
    </div>,
  play: async ({
    canvas,
    canvasElement,
    userEvent,
    step
  }) => {
    const body = within(canvasElement.ownerDocument.body);
    await coolDown();
    for (const [name, placement] of SIDES) {
      await step(\`\${placement}: focus shows it with fade + scale from the edge facing the trigger; Escape hides it the same way\`, async () => {
        await userEvent.tab();
        const trigger = canvas.getByRole('button', {
          name
        });
        await expect(trigger).toHaveFocus();
        const tip = await body.findByRole('tooltip');
        await expect(tip).toHaveTextContent(\`\${name}에 나타납니다\`);
        await expect(trigger).toHaveAttribute('aria-describedby', tip.id);
        const show = await recordTip(tip, 260);
        // starts small and transparent, grows and fades in without overshoot, ends exactly at rest
        await expect(show[0].entering).toBe(true);
        await expect(show[0].opacity).toBeLessThan(1);
        await expect(show[0].scale).toBeLessThan(1);
        await expect(show[0].scale).toBeGreaterThanOrEqual(0.9499);
        await expect(show.filter((f, i) => i && (f.opacity < show[i - 1].opacity - 1e-3 || f.scale < show[i - 1].scale - 1e-4 || f.scale > 1))).toEqual([]);
        await expect(show.at(-1)).toMatchObject({
          opacity: 1,
          scale: 1,
          entering: false
        });
        await expect(motionOrigin(tip)).toEqual({
          side: placement,
          onEdge: true,
          atArrow: true
        });
        await motionSettled();
        await expect(arrowGap(tip, trigger)).toBe(2);
        const hiding = recordTip(tip, 300);
        await userEvent.keyboard('{Escape}');
        const hide = await hiding;
        await expect(trigger).not.toHaveAttribute('aria-describedby');
        await expect(trigger).toHaveFocus();
        const fading = hide.filter(f => f.exiting && f.inDom);
        await expect(fading.length).toBeGreaterThanOrEqual(2);
        await expect(fading.filter((f, i) => f.scale < 0.9499 || f.scale > 1 || i && f.opacity > fading[i - 1].opacity + 1e-3)).toEqual([]);
        await expect(hide.at(-1)!.inDom).toBe(false);
        await expect(body.queryByRole('tooltip')).not.toBeInTheDocument();
        await coolDown();
      });
    }
  }
}`,...j.parameters?.docs?.source},description:{story:`나타날 때는 화살표 쪽에서 커지며 서서히 나타나고(0.15초), 사라질 때는 줄어들며 흐려집니다(0.1초) — shadcn/ui Base Tooltip 참고.\r
Hover after the delay or keyboard focus at once; Escape hides it; the motion starts from the edge facing the trigger on every side.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: '화면 가장자리',
  render: () => <div style={{
    display: 'flex',
    justifyContent: 'space-between',
    padding: '4px 4px 120px'
  }}>\r
      <Tooltip content="변경 사항을 저장합니다" placement="top" open data-testid="edge-top">\r
        <Button size="sm">저장</Button>\r
      </Tooltip>\r
      <Tooltip content="변경 사항을 저장합니다" placement="right" open data-testid="edge-right">\r
        <Button size="sm">저장</Button>\r
      </Tooltip>\r
    </div>,
  play: async ({
    canvasElement
  }) => {
    const body = canvasElement.ownerDocument.body;
    await waitFor(() => expect(body.querySelectorAll('[role=tooltip]')).toHaveLength(2));
    const buttons = within(canvasElement).getAllByRole('button', {
      name: '저장'
    });
    const top = body.querySelector<HTMLElement>('[data-testid="edge-top"]')!;
    await expect(top).toHaveAttribute('data-placement', 'bottom');
    await expect(top.getBoundingClientRect().top).toBeGreaterThan(buttons[0].getBoundingClientRect().bottom);
    const right = body.querySelector<HTMLElement>('[data-testid="edge-right"]')!;
    await expect(right).toHaveAttribute('data-placement', 'left');
    await expect(right.getBoundingClientRect().right).toBeLessThan(buttons[1].getBoundingClientRect().left);
    for (const tip of [top, right]) {
      const r = tip.getBoundingClientRect();
      await expect(r.left).toBeGreaterThanOrEqual(0);
      await expect(r.right).toBeLessThanOrEqual(window.innerWidth);
    }
    // the show motion follows the side it actually opened on: flipped to bottom it grows from its top edge, flipped to left from its right edge
    await motionSettled();
    await expect(motionOrigin(top)).toEqual({
      side: 'bottom',
      onEdge: true,
      atArrow: true
    });
    await expect(motionOrigin(right)).toEqual({
      side: 'left',
      onEdge: true,
      atArrow: true
    });
  }
}`,...M.parameters?.docs?.source},description:{story:'화면 위쪽 가장자리: `placement="top"`이어도 공간이 없으면 아래쪽에 열립니다(화살표는 계속 트리거를 가리킴).',...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: '여러 툴팁',
  render: () => <div style={{
    display: 'flex',
    gap: 8,
    padding: 64
  }}>\r
      <Tooltip content="추가" delay={0} closeDelay={0}>\r
        <IconButton variant="tertiary" appearance="outline" size="sm" icon={<PlusIcon />} aria-label="추가" />\r
      </Tooltip>\r
      <Tooltip content="수정" delay={0} closeDelay={0}>\r
        <IconButton variant="tertiary" appearance="outline" size="sm" icon={<NotePencilIcon />} aria-label="수정" />\r
      </Tooltip>\r
      <Tooltip content="삭제" delay={0} closeDelay={0}>\r
        <IconButton variant="tertiary" appearance="outline" size="sm" icon={<XIcon />} aria-label="삭제" />\r
      </Tooltip>\r
    </div>,
  // react-aria only reacts to real pointer events, so the play walks the buttons with the keyboard: each focus shows
  // exactly one tooltip (the previous one closes), and leaving the last button closes it. Only the first tooltip of the
  // walk animates in; while tooltips are warmed up the next one replaces the previous at once (no fade, never two).
  play: async ({
    canvas,
    canvasElement,
    userEvent
  }) => {
    const doc = canvasElement.ownerDocument;
    const body = within(doc.body);
    await coolDown();
    let most = 0;
    const count = new MutationObserver(() => {
      most = Math.max(most, doc.querySelectorAll('[role=tooltip]').length);
    });
    count.observe(doc.body, {
      childList: true,
      subtree: true
    });
    for (const [i, name] of ['추가', '수정', '삭제'].entries()) {
      await userEvent.tab();
      await expect(canvas.getByRole('button', {
        name
      })).toHaveFocus();
      await waitFor(() => expect(body.getAllByRole('tooltip')).toHaveLength(1));
      const tip = body.getByRole('tooltip');
      await expect(tip).toHaveTextContent(name);
      const [first] = await recordTip(tip, 0);
      if (i === 0) await expect({
        entering: first.entering,
        fadingIn: first.opacity < 1
      }).toEqual({
        entering: true,
        fadingIn: true
      });else await expect(first).toMatchObject({
        entering: false,
        opacity: 1,
        scale: 1
      });
      await motionSettled();
    }
    const tip = body.getByRole('tooltip');
    const hiding = recordTip(tip, 300);
    await userEvent.tab();
    const hide = await hiding;
    await expect(hide.filter(f => f.exiting && f.inDom && f.opacity < 1).length).toBeGreaterThanOrEqual(2);
    await waitFor(() => expect(body.queryByRole('tooltip')).not.toBeInTheDocument());
    count.disconnect();
    await expect(most).toBe(1);
  }
}`,...N.parameters?.docs?.source},description:{story:"툴팁이 여러 개인 화면: 포커스(또는 포인터)가 머무는 하나만 보입니다. 빠른 포인터 이동은 `verify:interaction`이 실제 마우스로 검사합니다.",...N.parameters?.docs?.description}}}})))()}export{F as i,O as n,_ as r,j as t};