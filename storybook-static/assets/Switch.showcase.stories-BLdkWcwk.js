import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{n as r}from"./iframe-Cq_5q5OW.js";import{n as i,t as a}from"./TextButton-ChbcDBrj.js";import{n as o,t as s}from"./motion-BI_pf9me.js";import{i as c,r as l}from"./useWholePixelCaptions-v0USQLbc.js";import{n as u,r as d,t as f}from"./FigmaMatrix-NpXjmftN.js";import{i as p,n as m,t as h}from"./pseudo-Dvf3Oq_a.js";import{n as g,t as _}from"./Switch-Dl00dMv_.js";import{n as v,t as y}from"./Switch.options-vbW1hppk.js";var b=t({Accessibility:()=>I,Interaction:()=>F,Overview:()=>A,States:()=>M,VariantMatrix:()=>j,__namedExportsOrder:()=>L,default:()=>D});function x(e,t,n){return{size:e,label:`라벨명`,defaultChecked:n===`True`,disabled:t===`Disabled`,className:t===`Hover`?h.hover:t===`Pressed`?h.pressed:void 0}}async function S({input:e,thumb:t},n,r=600){let i=[],a=!0,o=()=>{let n=e.getBoundingClientRect(),r=t.getBoundingClientRect(),s=n.width/e.offsetWidth,c=t.getAnimations().find(e=>!(e instanceof CSSTransition));i.push({x:e.offsetWidth/2+(r.left+r.width/2-(n.left+n.width/2))/s-t.offsetWidth/2,at:c?Number(c.currentTime):null,on:parseFloat(getComputedStyle(e).getPropertyValue(`--ds-switch-on`))}),a&&requestAnimationFrame(o)};return requestAnimationFrame(o),await n(),await new Promise(e=>setTimeout(e,r)),a=!1,i}var C,w,T,E,D,O,k,A,j,M,N,P,F,I,L;function R(){return(R=e((()=>{C=n(),g(),v(),i(),d(),s(),p(),l(),w=r(),{expect:T,waitFor:E}=__STORYBOOK_MODULE_TEST__,D={title:`Components/Switch/Gallery`,id:`components-switch-showcase`,tags:[`!manifest`],parameters:{...m,controls:{disable:!0}}},O=[`Default`,`Hover`,`Pressed`,`Disabled`],k=[`False`,`True`],A={name:`Overview`,render:()=>(0,w.jsxs)(`div`,{children:[(0,w.jsx)(u,{title:`Size (sm · md)`,children:y.map(e=>(0,w.jsx)(_,{size:e,label:`스위치 ${e}`,defaultChecked:!0},e))}),(0,w.jsxs)(u,{title:`Checked · Disabled`,children:[(0,w.jsx)(_,{label:`꺼짐`}),(0,w.jsx)(_,{label:`켜짐`,defaultChecked:!0}),(0,w.jsx)(_,{label:`꺼짐 (비활성)`,disabled:!0}),(0,w.jsx)(_,{label:`켜짐 (비활성)`,defaultChecked:!0,disabled:!0})]})]})},j={name:`Variants`,render:()=>(0,w.jsx)(f,{columns:[...O],rows:k.flatMap(e=>y.map(t=>({label:`Checked ${e} · ${t}`,cells:O.map(n=>({figma:`Size=${t}, State=${n}, Checked=${e}`,node:(0,w.jsx)(_,{...x(t,n,e)})}))})))}),play:async({canvasElement:e})=>{await T(e.querySelectorAll(`[data-figma]`)).toHaveLength(16)}},M={name:`States`,render:()=>(0,w.jsx)(`div`,{children:k.map(e=>(0,w.jsx)(u,{title:`Checked ${e}`,children:O.map(t=>(0,w.jsx)(_,{...x(`md`,t,e),label:c(t)},t))},e))})},N=Math.sqrt(800),P=e=>Math.exp(-N*e)*(1+N*e),F={name:`Interaction`,render:function(){let[e,t]=(0,C.useState)(!1);return(0,w.jsxs)(`div`,{children:[(0,w.jsxs)(u,{title:`크기 (sm · md)`,children:[(0,w.jsx)(_,{size:`sm`,label:`알림 받기 (sm)`}),(0,w.jsx)(_,{size:`md`,label:`알림 받기 (md)`})]}),(0,w.jsxs)(u,{title:`제어 컴포넌트`,children:[(0,w.jsx)(_,{size:`md`,label:`자동 저장`,checked:e,onChange:e=>t(e.target.checked)}),(0,w.jsx)(a,{onClick:()=>t(e=>!e),children:`밖에서 바꾸기`})]}),(0,w.jsxs)(u,{title:`비활성`,children:[(0,w.jsx)(_,{label:`꺼짐 (비활성)`,disabled:!0}),(0,w.jsx)(_,{label:`켜짐 (비활성)`,defaultChecked:!0,disabled:!0})]})]})},play:async({canvas:e,userEvent:t,step:n})=>{let r=t=>{let n=e.getByRole(`switch`,{name:t}),r=n.closest(`.ds-switch`);return{input:n,root:r,thumb:r.querySelector(`.ds-switch__thumb`)}},i=async({input:e,thumb:t},n)=>{await o(),await T(t.getBoundingClientRect().left-e.getBoundingClientRect().left).toBe(n),await T(t.getBoundingClientRect().top-e.getBoundingClientRect().top).toBe(2),await T(getComputedStyle(t).transform).toBe(`none`),await T(getComputedStyle(e).scale).toBe(`none`)},a=r(`알림 받기 (sm)`),s=r(`알림 받기 (md)`);await n(`pressing shrinks track and thumb to 0.96; letting go restores them and toggles`,async()=>{await t.pointer({keys:`[MouseLeft>]`,target:e.getByText(`알림 받기 (sm)`)}),await T(a.root).toHaveAttribute(`data-pressed`),await E(()=>T(getComputedStyle(a.input).scale).toBe(`0.96`)),await T(getComputedStyle(a.thumb).scale).toBe(`0.96`),await T(a.input).not.toBeChecked(),await t.pointer({keys:`[/MouseLeft]`,target:e.getByText(`알림 받기 (sm)`)}),await T(a.root).not.toHaveAttribute(`data-pressed`),await T(a.input).toBeChecked(),await T(getComputedStyle(a.thumb).left).toBe(`18px`),await i(a,18)}),await n(`the thumb slides on the spring (no overshoot) while the track colour blends`,async()=>{let n=await S(s,()=>t.click(e.getByText(`알림 받기 (md)`)));await T(s.input).toBeChecked();let r=n.filter(e=>e.at!==null&&e.at>0),a=n.filter(e=>e.x>2.01&&e.x<19.99);await T(a.length).toBeGreaterThanOrEqual(6);for(let e of r)await T(Math.abs(e.x-(20-18*P(e.at/1e3)))).toBeLessThan(.35);await T(n.every((e,t)=>e.x>=1.98&&e.x<=20.02&&(!t||e.x>=n[t-1].x-.02))).toBe(!0);let o=n.filter(e=>e.on>.001&&e.on<.999);await T(o.length).toBeGreaterThanOrEqual(4),await T(n.at(-1).on).toBe(1),await i(s,20)}),await n(`Space: held is pressed, released toggles`,async()=>{s.input.focus(),await t.keyboard(`[Space>]`),await T(s.root).toHaveAttribute(`data-pressed`),await t.keyboard(`[/Space]`),await T(s.root).not.toHaveAttribute(`data-pressed`),await T(s.input).not.toBeChecked(),await i(s,2)}),await n(`rapid clicks turn back from where the thumb is and end on the last state`,async()=>{let n=await S(s,async()=>{for(let n=0;n<5;n++)await t.click(e.getByText(`알림 받기 (md)`))});await T(s.input).toBeChecked(),await T(n.every(e=>e.x>=1.98&&e.x<=20.02)).toBe(!0),await i(s,20)}),await n("a controlled `checked` changed from outside slides too",async()=>{let n=r(`자동 저장`);await t.click(e.getByRole(`button`,{name:`밖에서 바꾸기`})),await T(n.input).toBeChecked(),await T(n.thumb.getAnimations().length).toBe(1),await i(n,20),await t.click(e.getByText(`자동 저장`)),await T(n.input).not.toBeChecked(),await i(n,2)}),await n(`disabled: no press, no toggle, nothing moves`,async()=>{for(let[n,a]of[[`꺼짐 (비활성)`,2],[`켜짐 (비활성)`,18]]){let o=r(n);await t.pointer({keys:`[MouseLeft>]`,target:e.getByText(n)}),await T(o.root).not.toHaveAttribute(`data-pressed`),await t.pointer({keys:`[/MouseLeft]`,target:e.getByText(n)}),await T(o.input.checked).toBe(a===18),await T(o.root.getAnimations({subtree:!0}).length).toBe(0),await i(o,a)}})}},I={name:`Accessibility`,render:()=>(0,w.jsxs)(`div`,{style:{display:`grid`,gap:8},children:[(0,w.jsx)(_,{label:`자동 저장`,defaultChecked:!0}),(0,w.jsx)(_,{label:`베타 기능`,disabled:!0}),(0,w.jsx)(_,{"aria-label":`라벨 없는 스위치`})]}),play:async({canvas:e})=>{await T(e.getByRole(`switch`,{name:`자동 저장`})).toBeChecked(),await T(e.getByRole(`switch`,{name:`베타 기능`})).toBeDisabled(),await T(e.getByRole(`switch`,{name:`라벨 없는 스위치`})).not.toBeChecked()}},L=[`Overview`,`VariantMatrix`,`States`,`Interaction`,`Accessibility`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: "Overview",
  render: () => <div>\r
      <StorySection title="Size (sm · md)">\r
        {SWITCH_SIZES.map(size => <Switch key={size} size={size} label={\`스위치 \${size}\`} defaultChecked />)}\r
      </StorySection>\r
      <StorySection title="Checked · Disabled">\r
        <Switch label="꺼짐" />\r
        <Switch label="켜짐" defaultChecked />\r
        <Switch label="꺼짐 (비활성)" disabled />\r
        <Switch label="켜짐 (비활성)" defaultChecked disabled />\r
      </StorySection>\r
    </div>
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: "Variants",
  render: () => <FigmaMatrix columns={[...STATES]} rows={CHECKED.flatMap(checked => SWITCH_SIZES.map(size => ({
    label: \`Checked \${checked} · \${size}\`,
    cells: STATES.map(state => ({
      figma: \`Size=\${size}, State=\${state}, Checked=\${checked}\`,
      node: <Switch {...figmaVariant(size, state, checked)} />
    }))
  })))} />,
  play: async ({
    canvasElement
  }) => {
    await expect(canvasElement.querySelectorAll('[data-figma]')).toHaveLength(16);
  }
}`,...j.parameters?.docs?.source},description:{story:`크기와 상태별 표현을 비교합니다.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: "States",
  render: () => <div>\r
      {CHECKED.map(checked => <StorySection key={checked} title={\`Checked \${checked}\`}>\r
          {STATES.map(state => <Switch key={state} {...figmaVariant('md', state, checked)} label={koLabel(state)} />)}\r
        </StorySection>)}\r
    </div>
}`,...M.parameters?.docs?.source},description:{story:`Every state at size md.`,...M.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: "Interaction",
  render: function Render() {
    const [autoSave, setAutoSave] = useState(false);
    return <div>\r
        <StorySection title="크기 (sm · md)">\r
          <Switch size="sm" label="알림 받기 (sm)" />\r
          <Switch size="md" label="알림 받기 (md)" />\r
        </StorySection>\r
        <StorySection title="제어 컴포넌트">\r
          <Switch size="md" label="자동 저장" checked={autoSave} onChange={event => setAutoSave(event.target.checked)} />\r
          <TextButton onClick={() => setAutoSave(on => !on)}>밖에서 바꾸기</TextButton>\r
        </StorySection>\r
        <StorySection title="비활성">\r
          <Switch label="꺼짐 (비활성)" disabled />\r
          <Switch label="켜짐 (비활성)" defaultChecked disabled />\r
        </StorySection>\r
      </div>;
  },
  play: async ({
    canvas,
    userEvent,
    step
  }) => {
    const parts = (name: string): Parts => {
      const input = canvas.getByRole<HTMLInputElement>('switch', {
        name
      });
      const root = input.closest<HTMLElement>('.ds-switch')!;
      return {
        input,
        root,
        thumb: root.querySelector<HTMLElement>('.ds-switch__thumb')!
      };
    };
    // At rest the thumb sits on whole pixels at its end — the Figma variant (2px padding) — with no motion left on it.
    const expectRest = async ({
      input,
      thumb
    }: Parts, x: number) => {
      await motionSettled();
      await expect(thumb.getBoundingClientRect().left - input.getBoundingClientRect().left).toBe(x);
      await expect(thumb.getBoundingClientRect().top - input.getBoundingClientRect().top).toBe(2);
      await expect(getComputedStyle(thumb).transform).toBe('none');
      await expect(getComputedStyle(input).scale).toBe('none');
    };
    const sm = parts('알림 받기 (sm)');
    const md = parts('알림 받기 (md)');
    await step('pressing shrinks track and thumb to 0.96; letting go restores them and toggles', async () => {
      await userEvent.pointer({
        keys: '[MouseLeft>]',
        target: canvas.getByText('알림 받기 (sm)')
      });
      await expect(sm.root).toHaveAttribute('data-pressed');
      await waitFor(() => expect(getComputedStyle(sm.input).scale).toBe('0.96'));
      await expect(getComputedStyle(sm.thumb).scale).toBe('0.96');
      await expect(sm.input).not.toBeChecked();
      await userEvent.pointer({
        keys: '[/MouseLeft]',
        target: canvas.getByText('알림 받기 (sm)')
      });
      await expect(sm.root).not.toHaveAttribute('data-pressed');
      await expect(sm.input).toBeChecked();
      // Figma sm Checked=True: thumb at x 18 (32 − 2 − 12)
      await expect(getComputedStyle(sm.thumb).left).toBe('18px');
      await expectRest(sm, 18);
    });
    await step('the thumb slides on the spring (no overshoot) while the track colour blends', async () => {
      const frames = await recordSlide(md, () => userEvent.click(canvas.getByText('알림 받기 (md)')));
      await expect(md.input).toBeChecked();
      const moving = frames.filter(frame => frame.at !== null && frame.at > 0);
      const between = frames.filter(frame => frame.x > 2.01 && frame.x < 19.99);
      await expect(between.length).toBeGreaterThanOrEqual(6);
      // every drawn frame on the spring curve, 2 → 20 (md: 36 − 2 − 14), always inside the track and moving one way
      for (const frame of moving) await expect(Math.abs(frame.x - (20 - 18 * remaining(frame.at! / 1000)))).toBeLessThan(0.35);
      await expect(frames.every((frame, i) => frame.x >= 1.98 && frame.x <= 20.02 && (!i || frame.x >= frames[i - 1].x - 0.02))).toBe(true);
      const blend = frames.filter(frame => frame.on > 0.001 && frame.on < 0.999);
      await expect(blend.length).toBeGreaterThanOrEqual(4);
      await expect(frames.at(-1)!.on).toBe(1);
      await expectRest(md, 20);
    });
    await step('Space: held is pressed, released toggles', async () => {
      md.input.focus();
      await userEvent.keyboard('[Space>]');
      await expect(md.root).toHaveAttribute('data-pressed');
      await userEvent.keyboard('[/Space]');
      await expect(md.root).not.toHaveAttribute('data-pressed');
      await expect(md.input).not.toBeChecked();
      await expectRest(md, 2);
    });
    await step('rapid clicks turn back from where the thumb is and end on the last state', async () => {
      const frames = await recordSlide(md, async () => {
        for (let i = 0; i < 5; i++) await userEvent.click(canvas.getByText('알림 받기 (md)'));
      });
      await expect(md.input).toBeChecked();
      await expect(frames.every(frame => frame.x >= 1.98 && frame.x <= 20.02)).toBe(true);
      await expectRest(md, 20);
    });
    await step('a controlled \`checked\` changed from outside slides too', async () => {
      const auto = parts('자동 저장');
      await userEvent.click(canvas.getByRole('button', {
        name: '밖에서 바꾸기'
      }));
      await expect(auto.input).toBeChecked();
      await expect(auto.thumb.getAnimations().length).toBe(1);
      await expectRest(auto, 20);
      await userEvent.click(canvas.getByText('자동 저장'));
      await expect(auto.input).not.toBeChecked();
      await expectRest(auto, 2);
    });
    await step('disabled: no press, no toggle, nothing moves', async () => {
      for (const [name, x] of [['꺼짐 (비활성)', 2], ['켜짐 (비활성)', 18]] as const) {
        const off = parts(name);
        await userEvent.pointer({
          keys: '[MouseLeft>]',
          target: canvas.getByText(name)
        });
        await expect(off.root).not.toHaveAttribute('data-pressed');
        await userEvent.pointer({
          keys: '[/MouseLeft]',
          target: canvas.getByText(name)
        });
        await expect(off.input.checked).toBe(x === 18);
        await expect(off.root.getAnimations({
          subtree: true
        }).length).toBe(0);
        await expectRest(off, x);
      }
    });
  }
}`,...F.parameters?.docs?.source},description:{story:"누르면 스위치가 살짝 줄어들고, 켜거나 끄면 썸이 스프링으로 미끄러지며 트랙 색이 함께 바뀝니다(HeroUI Native Switch 참고).\r\nClick or Space toggles; a controlled `checked` changed from outside slides the same way; a disabled switch does not react.",...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: "Accessibility",
  render: () => <div style={{
    display: 'grid',
    gap: 8
  }}>\r
      <Switch label="자동 저장" defaultChecked />\r
      <Switch label="베타 기능" disabled />\r
      <Switch aria-label="라벨 없는 스위치" />\r
    </div>,
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByRole('switch', {
      name: '자동 저장'
    })).toBeChecked();
    await expect(canvas.getByRole('switch', {
      name: '베타 기능'
    })).toBeDisabled();
    await expect(canvas.getByRole('switch', {
      name: '라벨 없는 스위치'
    })).not.toBeChecked();
  }
}`,...I.parameters?.docs?.source},description:{story:`role="switch" exposes on/off; the label names it.`,...I.parameters?.docs?.description}}}})))()}export{R as a,b as i,A as n,M as r,F as t};