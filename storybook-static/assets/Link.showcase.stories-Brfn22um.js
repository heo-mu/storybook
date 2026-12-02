import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{n}from"./iframe-CkfmTWDH.js";import{t as r}from"./cx-BOo3OvTL.js";import{i,r as a}from"./useWholePixelCaptions-v0USQLbc.js";import{n as o,r as s,t as c}from"./FigmaMatrix-BrxChTg8.js";import{i as l,n as u,t as d}from"./pseudo-Dvf3Oq_a.js";import{n as f,t as p}from"./Link-DTmgp5vS.js";import{n as m,t as h}from"./Link.options-BRWV9BKJ.js";var g=t({Accessibility:()=>P,Interaction:()=>N,Overview:()=>E,States:()=>O,VariantMatrix:()=>D,__namedExportsOrder:()=>F,default:()=>b}),_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{f(),m(),s(),l(),a(),_=n(),{expect:v,fn:y}=__STORYBOOK_MODULE_TEST__,b={title:`Components/Link/Gallery`,id:`components-link-showcase`,tags:[`!manifest`],parameters:{...u,controls:{disable:!0}}},x=[`Default`,`Hover`,`Pressed`,`Disabled`],S=[`Default`,`Visited`],C={Hover:d.hover,Pressed:d.pressed},w=[`Default`,`Hover`,`Pressed`,`Disabled`,`Visited`,`Visited · Hover`,`Visited · Pressed`],T=e=>({disabled:e===`Disabled`,className:[e.startsWith(`Visited`)?d.visited:``,e.endsWith(`Hover`)?d.hover:``,e.endsWith(`Pressed`)?d.pressed:``].filter(Boolean).join(` `)||void 0}),E={name:`Overview`,render:()=>(0,_.jsxs)(`div`,{children:[(0,_.jsx)(o,{title:`Size (sm · md · lg)`,children:h.map(e=>(0,_.jsx)(p,{size:e,href:`#overview`,children:`이용약관`},e))}),(0,_.jsxs)(o,{title:`External · Disabled`,children:[(0,_.jsx)(p,{href:`https://www.figma.com`,external:!0,children:`Figma 열기`}),(0,_.jsx)(p,{href:`#disabled`,disabled:!0,children:`비활성 링크`})]})]})},D={name:`Variants`,render:()=>(0,_.jsx)(c,{columns:[...x],rows:h.flatMap(e=>S.map(t=>({label:t===`Visited`?`${e} · Visited`:e,cells:x.map(n=>t===`Visited`&&n===`Disabled`?null:{figma:`Size=${e}, State=${n}, Type=${t}`,node:(0,_.jsx)(p,{size:e,href:`#matrix`,showIcon:!0,disabled:n===`Disabled`,className:r(C[n],t===`Visited`&&d.visited),children:`라벨명`})})})))}),play:async({canvasElement:e})=>{await v(e.querySelectorAll(`[data-figma]`)).toHaveLength(21);let t=[...document.styleSheets].flatMap(e=>{try{return[...e.cssRules]}catch{return[]}}).filter(e=>e instanceof CSSStyleRule&&e.selectorText.includes(`.ds-link:`)),n=e=>t.find(t=>t.selectorText.split(`,`).map(e=>e.trim()).includes(e))?.style.color;await v(n(`.ds-link:hover`)).toBe(`var(--colors-link-label-hover)`),await v(n(`.ds-link:active`)).toBe(`var(--colors-link-label-pressed)`),await v(n(`.ds-link:visited:hover`)).toBe(`var(--colors-link-label-visited)`),await v(n(`.ds-link:visited:active`)).toBe(`var(--colors-link-label-visited)`),await v(n(`.ds-link:visited:hover .ds-link__icon`)).toBe(`var(--colors-link-icon-visited)`),await v(n(`.ds-link:visited:active .ds-link__icon`)).toBe(`var(--colors-link-icon-visited)`)}},O={name:`States`,render:()=>(0,_.jsx)(o,{title:`State`,children:w.map(e=>(0,_.jsx)(p,{size:`md`,href:`#states`,showIcon:!0,...T(e),children:i(e)},e))})},k=[],A=y(e=>{k.push(e.defaultPrevented),e.preventDefault()}),j=y(e=>{k.push(e.defaultPrevented),e.preventDefault()}),M=y(),N={name:`Interaction`,render:()=>(0,_.jsxs)(`div`,{style:{display:`flex`,gap:16},children:[(0,_.jsx)(p,{href:`#first`,onClick:A,children:`첫 번째`}),(0,_.jsx)(p,{href:`#second`,disabled:!0,onClick:M,children:`비활성`}),(0,_.jsx)(p,{href:`#third`,onClick:j,children:`세 번째`})]}),play:async({canvas:e,userEvent:t,step:n})=>{A.mockClear(),j.mockClear(),M.mockClear(),k.length=0,await n(`keyboard: Tab skips the disabled link`,async()=>{await t.tab(),await v(e.getByRole(`link`,{name:`첫 번째`})).toHaveFocus(),await t.tab(),await v(e.getByRole(`link`,{name:`세 번째`})).toHaveFocus()}),await n(`click navigates to the href; a disabled link does not`,async()=>{await t.click(e.getByRole(`link`,{name:`첫 번째`})),await v(A).toHaveBeenCalledTimes(1),await v(k).toEqual([!1]),await t.click(e.getByRole(`link`,{name:`비활성`})),await v(M).not.toHaveBeenCalled(),await v(k).toEqual([!1])}),await n(`Enter on a focused link navigates`,async()=>{e.getByRole(`link`,{name:`세 번째`}).focus(),await t.keyboard(`{Enter}`),await v(j).toHaveBeenCalledTimes(1),await v(k).toEqual([!1,!1])})}},P={name:`Accessibility`,render:()=>(0,_.jsxs)(`div`,{style:{display:`flex`,gap:16},children:[(0,_.jsx)(p,{href:`https://www.figma.com`,external:!0,children:`Figma`}),(0,_.jsx)(p,{href:`#x`,disabled:!0,children:`준비 중`})]}),play:async({canvas:e})=>{let t=e.getByRole(`link`,{name:`Figma (새 창)`});await v(t).toHaveAttribute(`target`,`_blank`),await v(t).toHaveAttribute(`rel`,`noopener noreferrer`);let n=e.getByRole(`link`,{name:`준비 중`});await v(n).toHaveAttribute(`aria-disabled`,`true`),await v(n).not.toHaveAttribute(`href`)}},F=[`Overview`,`VariantMatrix`,`States`,`Interaction`,`Accessibility`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: "Overview",
  render: () => <div>\r
      <StorySection title="Size (sm · md · lg)">\r
        {LINK_SIZES.map(size => <Link key={size} size={size} href="#overview">\r
            이용약관\r
          </Link>)}\r
      </StorySection>\r
      <StorySection title="External · Disabled">\r
        <Link href="https://www.figma.com" external>\r
          Figma 열기\r
        </Link>\r
        <Link href="#disabled" disabled>\r
          비활성 링크\r
        </Link>\r
      </StorySection>\r
    </div>
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: "Variants",
  render: () => <FigmaMatrix columns={[...STATES]} rows={LINK_SIZES.flatMap(size => TYPES.map(type => ({
    label: type === 'Visited' ? \`\${size} · Visited\` : size,
    cells: STATES.map(state => type === 'Visited' && state === 'Disabled' ? null : {
      figma: \`Size=\${size}, State=\${state}, Type=\${type}\`,
      node: <Link size={size} href="#matrix" showIcon disabled={state === 'Disabled'} className={cx(stateClass[state], type === 'Visited' && PSEUDO.visited)}>\r
                      라벨명\r
                    </Link>
    })
  })))} />,
  play: async ({
    canvasElement
  }) => {
    await expect(canvasElement.querySelectorAll('[data-figma]')).toHaveLength(21);
    // Hover · Pressed · Visited are CSS pseudo-classes: the test user-event is synthetic (no :hover) and browsers hide :visited
    // from getComputedStyle, so the rules are checked here and the rendered colours by the Figma parity check
    // (scripts/verify-figma.mjs link, pseudo-states classes in the matrix cells).
    const rules = [...document.styleSheets].flatMap(sheet => {
      try {
        return [...sheet.cssRules];
      } catch {
        return [];
      }
    }).filter((rule): rule is CSSStyleRule => rule instanceof CSSStyleRule && rule.selectorText.includes('.ds-link:'));
    const colourOf = (selector: string) => rules.find(rule => rule.selectorText.split(',').map(part => part.trim()).includes(selector))?.style.color;
    await expect(colourOf('.ds-link:hover')).toBe('var(--colors-link-label-hover)');
    await expect(colourOf('.ds-link:active')).toBe('var(--colors-link-label-pressed)');
    // Figma Type=Visited keeps colors/link/label/visited on Hover and Pressed (only the background changes).
    await expect(colourOf('.ds-link:visited:hover')).toBe('var(--colors-link-label-visited)');
    await expect(colourOf('.ds-link:visited:active')).toBe('var(--colors-link-label-visited)');
    await expect(colourOf('.ds-link:visited:hover .ds-link__icon')).toBe('var(--colors-link-icon-visited)');
    await expect(colourOf('.ds-link:visited:active .ds-link__icon')).toBe('var(--colors-link-icon-visited)');
  }
}`,...D.parameters?.docs?.source},description:{story:"크기 · 종류(기본 · 방문) · 상태별 표현을 비교합니다. Figma `link` 21개 변형.",...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: "States",
  render: () => <StorySection title="State">\r
      {STATE_LIST.map(state => <Link key={state} size="md" href="#states" showIcon {...stateProps(state)}>\r
          {koLabel(state)}\r
        </Link>)}\r
    </StorySection>
}`,...O.parameters?.docs?.source},description:{story:`Every state at size md — the visited link (Figma Type=Visited) keeps its colour while hovered or pressed.`,...O.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: "Interaction",
  render: () => <div style={{
    display: 'flex',
    gap: 16
  }}>\r
      <Link href="#first" onClick={onFirst}>첫 번째</Link>\r
      <Link href="#second" disabled onClick={onDisabled}>\r
        비활성\r
      </Link>\r
      <Link href="#third" onClick={onThird}>세 번째</Link>\r
    </div>,
  play: async ({
    canvas,
    userEvent,
    step
  }) => {
    onFirst.mockClear();
    onThird.mockClear();
    onDisabled.mockClear();
    followed.length = 0;
    await step('keyboard: Tab skips the disabled link', async () => {
      await userEvent.tab();
      await expect(canvas.getByRole('link', {
        name: '첫 번째'
      })).toHaveFocus();
      await userEvent.tab();
      await expect(canvas.getByRole('link', {
        name: '세 번째'
      })).toHaveFocus();
    });
    await step('click navigates to the href; a disabled link does not', async () => {
      await userEvent.click(canvas.getByRole('link', {
        name: '첫 번째'
      }));
      await expect(onFirst).toHaveBeenCalledTimes(1);
      await expect(followed).toEqual([false]);
      await userEvent.click(canvas.getByRole('link', {
        name: '비활성'
      }));
      await expect(onDisabled).not.toHaveBeenCalled();
      await expect(followed).toEqual([false]);
    });
    await step('Enter on a focused link navigates', async () => {
      canvas.getByRole('link', {
        name: '세 번째'
      }).focus();
      await userEvent.keyboard('{Enter}');
      await expect(onThird).toHaveBeenCalledTimes(1);
      await expect(followed).toEqual([false, false]);
    });
  }
}`,...N.parameters?.docs?.source},description:{story:`Keyboard: Tab focuses the link, a disabled link is skipped; clicking navigates (onClick runs, the disabled link does nothing).`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: "Accessibility",
  render: () => <div style={{
    display: 'flex',
    gap: 16
  }}>\r
      <Link href="https://www.figma.com" external>\r
        Figma\r
      </Link>\r
      <Link href="#x" disabled>\r
        준비 중\r
      </Link>\r
    </div>,
  play: async ({
    canvas
  }) => {
    const ext = canvas.getByRole('link', {
      name: 'Figma (새 창)'
    });
    await expect(ext).toHaveAttribute('target', '_blank');
    await expect(ext).toHaveAttribute('rel', 'noopener noreferrer');
    const off = canvas.getByRole('link', {
      name: '준비 중'
    });
    await expect(off).toHaveAttribute('aria-disabled', 'true');
    await expect(off).not.toHaveAttribute('href');
  }
}`,...P.parameters?.docs?.source},description:{story:`External links announce the new tab; disabled links keep the link role with aria-disabled.`,...P.parameters?.docs?.description}}}})))()}export{I as i,E as n,O as r,g as t};