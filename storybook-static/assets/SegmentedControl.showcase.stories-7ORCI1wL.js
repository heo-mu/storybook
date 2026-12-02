import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{n as r}from"./iframe-CkfmTWDH.js";import{n as i,t as a}from"./motion-BI_pf9me.js";import{n as o,r as s,t as c}from"./FigmaMatrix-BrxChTg8.js";import{i as l,n as u,t as d}from"./pseudo-Dvf3Oq_a.js";import{i as f,n as p,r as m,t as h}from"./SegmentedControlItem-B4pqPaUA.js";import{n as g,t as _}from"./SegmentedControl.options-ChyF4_fn.js";var v=t({Accessibility:()=>M,Interaction:()=>j,ItemMatrix:()=>k,LabelOverflow:()=>N,Motion:()=>P,Overview:()=>E,States:()=>A,VariantMatrix:()=>D,__namedExportsOrder:()=>F,default:()=>w});function y(){let[e,t]=(0,b.useState)(`week`);return(0,x.jsxs)(`div`,{style:{display:`grid`,gap:12,justifyItems:`start`},children:[(0,x.jsxs)(m,{"aria-label":`기간`,value:e,onChange:t,name:`period`,children:[(0,x.jsx)(h,{value:`day`,children:`일간`}),(0,x.jsx)(h,{value:`week`,children:`주간`}),(0,x.jsx)(h,{value:`month`,disabled:!0,children:`월간`}),(0,x.jsx)(h,{value:`year`,children:`연간`})]}),(0,x.jsxs)(`output`,{style:{font:`12px sans-serif`},children:[`선택: `,e]})]})}var b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{b=n(),f(),p(),g(),s(),l(),a(),x=r(),{expect:S,waitFor:C}=__STORYBOOK_MODULE_TEST__,w={title:`Components/SegmentedControl/Gallery`,id:`components-segmentedcontrol-showcase`,tags:[`!manifest`],parameters:{...u,controls:{disable:!0}}},T=[`a`,`b`,`c`,`d`],E={name:`Overview`,render:()=>(0,x.jsxs)(`div`,{children:[(0,x.jsx)(o,{title:`Size (md · sm · xs)`,direction:`column`,children:_.map(e=>(0,x.jsxs)(m,{size:e,"aria-label":`기간 ${e}`,defaultValue:`week`,children:[(0,x.jsx)(h,{value:`day`,children:`일간`}),(0,x.jsx)(h,{value:`week`,children:`주간`}),(0,x.jsx)(h,{value:`month`,children:`월간`})]},e))}),(0,x.jsxs)(o,{title:`Fixed width · Disabled`,direction:`column`,children:[(0,x.jsxs)(m,{"aria-label":`보기`,defaultValue:`list`,style:{width:316},children:[(0,x.jsx)(h,{value:`list`,children:`목록`}),(0,x.jsx)(h,{value:`card`,children:`카드`}),(0,x.jsx)(h,{value:`map`,disabled:!0,children:`지도`})]}),(0,x.jsxs)(m,{"aria-label":`비활성`,defaultValue:`a`,disabled:!0,children:[(0,x.jsx)(h,{value:`a`,children:`켜기`}),(0,x.jsx)(h,{value:`b`,children:`끄기`})]})]})]})},D={name:`Variants`,render:()=>(0,x.jsx)(c,{cellWidth:316,columns:[`segmented-control`],rows:_.map(e=>({label:e,cells:[{figma:`Size=${e}`,node:(0,x.jsx)(m,{size:e,"aria-label":`segmented ${e}`,defaultValue:`a`,style:{width:`100%`},children:T.map(e=>(0,x.jsx)(h,{value:e,children:`텍스트`},e))})}]}))}),play:async({canvasElement:e})=>{await S(e.querySelectorAll(`[data-figma]`)).toHaveLength(3)}},O=[[`Selected`,`Default`],[`Selected`,`Disabled`],[`Unselected`,`Default`],[`Unselected`,`Hover`],[`Unselected`,`Pressed`],[`Unselected`,`Disabled`]],k={name:`Items`,render:()=>(0,x.jsxs)(`div`,{className:`segmented-item-matrix`,children:[(0,x.jsx)(`style`,{children:`.segmented-item-matrix .ds-segmented { padding: 0; background: none; }`}),(0,x.jsx)(c,{columns:O.map(([e,t])=>`${e} · ${t}`),rows:_.map(e=>({label:e,cells:O.map(([t,n])=>({figma:`Variant=${t}, Size=${e}, State=${n}`,node:(0,x.jsx)(m,{size:e,"aria-label":`${t} ${e} ${n}`,defaultValue:t===`Selected`?`x`:null,children:(0,x.jsx)(h,{value:`x`,disabled:n===`Disabled`,className:n===`Hover`?d.hover:n===`Pressed`?d.pressed:void 0,children:`텍스트`})})}))}))})]})},A={name:`States`,render:()=>(0,x.jsx)(o,{title:`State`,direction:`column`,children:(0,x.jsxs)(m,{"aria-label":`상태`,defaultValue:`selected`,children:[(0,x.jsx)(h,{value:`selected`,children:`선택`}),(0,x.jsx)(h,{value:`default`,children:`기본`}),(0,x.jsx)(h,{value:`hover`,className:d.hover,children:`Hover`}),(0,x.jsx)(h,{value:`pressed`,className:d.pressed,children:`Pressed`}),(0,x.jsx)(h,{value:`disabled`,disabled:!0,children:`비활성`})]})})},j={name:`Interaction`,render:()=>(0,x.jsx)(y,{}),play:async({canvas:e,userEvent:t,step:n})=>{await n(`click selects`,async()=>{await t.click(e.getByText(`일간`)),await S(e.getByRole(`radio`,{name:`일간`})).toBeChecked(),await S(e.getByText(`선택: day`)).toBeInTheDocument()}),await n(`arrow keys move the selection, skipping the disabled item`,async()=>{e.getByRole(`radio`,{name:`일간`}).focus(),await t.keyboard(`{ArrowRight}`),await S(e.getByText(`선택: week`)).toBeInTheDocument(),await t.keyboard(`{ArrowRight}`),await S(e.getByText(`선택: year`)).toBeInTheDocument(),await S(e.getByRole(`radio`,{name:`연간`})).toHaveFocus()})}},M={name:`Accessibility`,render:()=>(0,x.jsxs)(m,{"aria-label":`정렬`,defaultValue:`new`,children:[(0,x.jsx)(h,{value:`new`,children:`최신순`}),(0,x.jsx)(h,{value:`popular`,children:`인기순`})]}),play:async({canvas:e})=>{await S(e.getByRole(`radiogroup`,{name:`정렬`})).toBeInTheDocument(),await S(e.getByRole(`radio`,{name:`최신순`})).toBeChecked(),await S(e.getByRole(`radio`,{name:`인기순`})).not.toBeChecked()}},N={name:`긴 라벨`,render:()=>(0,x.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,x.jsxs)(m,{"data-testid":`fits`,size:`sm`,"aria-label":`조회 기간`,defaultValue:`7d`,style:{width:220},children:[(0,x.jsx)(h,{value:`today`,children:`오늘`}),(0,x.jsx)(h,{value:`7d`,children:`최근 7일`}),(0,x.jsx)(h,{value:`30d`,children:`최근 30일`})]}),(0,x.jsxs)(m,{"data-testid":`long`,size:`sm`,"aria-label":`긴 라벨`,defaultValue:`a`,style:{width:220},children:[(0,x.jsx)(h,{value:`a`,children:`오늘`}),(0,x.jsx)(h,{value:`b`,children:`지난 분기 전체 기간 합계`})]})]}),play:async({canvas:e})=>{let t=(e,t)=>[...e.querySelectorAll(`.ds-segmented__label`)].find(e=>e.textContent===t),n=t(e.getByTestId(`fits`),`최근 30일`),r=t(e.getByTestId(`long`),`지난 분기 전체 기간 합계`);for(let e of[n,r])await document.fonts.load(getComputedStyle(e).font,e.textContent??``);await document.fonts.ready,await new Promise(e=>requestAnimationFrame(()=>requestAnimationFrame(e))),await S(document.fonts.check(getComputedStyle(r).font,r.textContent??``)).toBe(!0),await S(n.scrollWidth).toBeLessThanOrEqual(n.clientWidth);let i=n.closest(`.ds-segmented__segment`).getBoundingClientRect(),a=n.getBoundingClientRect();await S(a.left).toBeGreaterThanOrEqual(i.left),await S(a.right).toBeLessThanOrEqual(i.right),await S(r.scrollWidth).toBeGreaterThan(r.clientWidth),await S(r.getBoundingClientRect().width).toBeLessThanOrEqual(r.closest(`.ds-segmented__segment`).getBoundingClientRect().width+.5)}},P={name:`선택 이동`,render:()=>(0,x.jsxs)(m,{"aria-label":`기간`,defaultValue:`day`,style:{width:320},children:[(0,x.jsx)(h,{value:`day`,children:`일간`}),(0,x.jsx)(h,{value:`week`,children:`주간`}),(0,x.jsx)(h,{value:`month`,children:`월간`})]}),play:async({canvas:e,canvasElement:t,userEvent:n,step:r})=>{let a=t.querySelector(`.ds-segmented__indicator`),o=()=>t.querySelector(`.ds-segmented__input:checked + .ds-segmented__segment`),s=async()=>{await i(),await C(()=>{let e=a.getBoundingClientRect(),t=o().getBoundingClientRect();S([e.left,e.top,e.width,e.height].map(e=>Math.round(e*100)/100)).toEqual([t.left,t.top,t.width,t.height].map(e=>Math.round(e*100)/100))})};await r(`at rest the indicator is the selected segment`,s),await r(`clicking slides it: left · width transitions run, the selection is already checked`,async()=>{let t=a.getBoundingClientRect().left;await n.click(e.getByText(`월간`)),await S(e.getByRole(`radio`,{name:`월간`})).toBeChecked();let r=a.getAnimations().map(e=>e.transitionProperty);await S(r).toEqual(S.arrayContaining([`left`])),await C(()=>S(a.getBoundingClientRect().left).toBeGreaterThan(t)),await s()}),await r(`rapid clicks end on the last choice`,async()=>{await n.click(e.getByText(`일간`)),await n.click(e.getByText(`주간`)),await S(e.getByRole(`radio`,{name:`주간`})).toBeChecked(),await s()}),await r(`a size change (e.g. a web font arriving, a narrower layout) re-places it at once, without sliding`,async()=>{let e=t.querySelector(`.ds-segmented`);e.style.width=`240px`,await C(()=>S(Math.abs(a.getBoundingClientRect().width-o().getBoundingClientRect().width)).toBeLessThan(.01)),await S(a.getAnimations().length).toBe(0),e.style.width=`320px`,await s()}),await r(`arrow keys slide it the same way`,async()=>{e.getByRole(`radio`,{name:`주간`}).focus(),await n.keyboard(`{ArrowRight}`),await S(e.getByRole(`radio`,{name:`월간`})).toBeChecked(),await s()})}},F=[`Overview`,`VariantMatrix`,`ItemMatrix`,`States`,`Interaction`,`Accessibility`,`LabelOverflow`,`Motion`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: "Overview",
  render: () => <div>\r
      <StorySection title="Size (md · sm · xs)" direction="column">\r
        {SEGMENTED_CONTROL_SIZES.map(size => <SegmentedControl key={size} size={size} aria-label={\`기간 \${size}\`} defaultValue="week">\r
            <SegmentedControlItem value="day">일간</SegmentedControlItem>\r
            <SegmentedControlItem value="week">주간</SegmentedControlItem>\r
            <SegmentedControlItem value="month">월간</SegmentedControlItem>\r
          </SegmentedControl>)}\r
      </StorySection>\r
      <StorySection title="Fixed width · Disabled" direction="column">\r
        <SegmentedControl aria-label="보기" defaultValue="list" style={{
        width: 316
      }}>\r
          <SegmentedControlItem value="list">목록</SegmentedControlItem>\r
          <SegmentedControlItem value="card">카드</SegmentedControlItem>\r
          <SegmentedControlItem value="map" disabled>\r
            지도\r
          </SegmentedControlItem>\r
        </SegmentedControl>\r
        <SegmentedControl aria-label="비활성" defaultValue="a" disabled>\r
          <SegmentedControlItem value="a">켜기</SegmentedControlItem>\r
          <SegmentedControlItem value="b">끄기</SegmentedControlItem>\r
        </SegmentedControl>\r
      </StorySection>\r
    </div>
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: "Variants",
  render: () => <FigmaMatrix cellWidth={316} columns={['segmented-control']} rows={SEGMENTED_CONTROL_SIZES.map(size => ({
    label: size,
    cells: [{
      figma: \`Size=\${size}\`,
      node: <SegmentedControl size={size} aria-label={\`segmented \${size}\`} defaultValue="a" style={{
        width: '100%'
      }}>\r
                {ITEMS.map(v => <SegmentedControlItem key={v} value={v}>\r
                    텍스트\r
                  </SegmentedControlItem>)}\r
              </SegmentedControl>
    }]
  }))} />,
  play: async ({
    canvasElement
  }) => {
    await expect(canvasElement.querySelectorAll('[data-figma]')).toHaveLength(3);
  }
}`,...D.parameters?.docs?.source},description:{story:`크기와 상태별 표현을 비교합니다.`,...D.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: "Items",
  render: () => <div className="segmented-item-matrix">\r
      <style>{'.segmented-item-matrix .ds-segmented { padding: 0; background: none; }'}</style>\r
      <FigmaMatrix columns={ITEM_VARIANTS.map(([v, s]) => \`\${v} · \${s}\`)} rows={SEGMENTED_CONTROL_SIZES.map(size => ({
      label: size,
      cells: ITEM_VARIANTS.map(([variant, state]) => ({
        figma: \`Variant=\${variant}, Size=\${size}, State=\${state}\`,
        node: <SegmentedControl size={size} aria-label={\`\${variant} \${size} \${state}\`} defaultValue={variant === 'Selected' ? 'x' : null}>\r
                <SegmentedControlItem value="x" disabled={state === 'Disabled'} className={state === 'Hover' ? PSEUDO.hover : state === 'Pressed' ? PSEUDO.pressed : undefined}>\r
                  텍스트\r
                </SegmentedControlItem>\r
              </SegmentedControl>
      }))
    }))} />\r
    </div>
}`,...k.parameters?.docs?.source},description:{story:`항목의 크기와 상태별 표현을 비교합니다.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: "States",
  render: () => <StorySection title="State" direction="column">\r
      <SegmentedControl aria-label="상태" defaultValue="selected">\r
        <SegmentedControlItem value="selected">선택</SegmentedControlItem>\r
        <SegmentedControlItem value="default">기본</SegmentedControlItem>\r
        <SegmentedControlItem value="hover" className={PSEUDO.hover}>Hover</SegmentedControlItem>\r
        <SegmentedControlItem value="pressed" className={PSEUDO.pressed}>Pressed</SegmentedControlItem>\r
        <SegmentedControlItem value="disabled" disabled>비활성</SegmentedControlItem>\r
      </SegmentedControl>\r
    </StorySection>
}`,...A.parameters?.docs?.source},description:{story:`Unselected Hover / Pressed, Selected and Disabled at size md.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: "Interaction",
  render: () => <Controlled />,
  play: async ({
    canvas,
    userEvent,
    step
  }) => {
    await step('click selects', async () => {
      await userEvent.click(canvas.getByText('일간'));
      await expect(canvas.getByRole('radio', {
        name: '일간'
      })).toBeChecked();
      await expect(canvas.getByText('선택: day')).toBeInTheDocument();
    });
    await step('arrow keys move the selection, skipping the disabled item', async () => {
      canvas.getByRole('radio', {
        name: '일간'
      }).focus();
      await userEvent.keyboard('{ArrowRight}');
      await expect(canvas.getByText('선택: week')).toBeInTheDocument();
      await userEvent.keyboard('{ArrowRight}');
      await expect(canvas.getByText('선택: year')).toBeInTheDocument();
      await expect(canvas.getByRole('radio', {
        name: '연간'
      })).toHaveFocus();
    });
  }
}`,...j.parameters?.docs?.source},description:{story:`Click selects; arrow keys move the selection and skip disabled items.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: "Accessibility",
  render: () => <SegmentedControl aria-label="정렬" defaultValue="new">\r
      <SegmentedControlItem value="new">최신순</SegmentedControlItem>\r
      <SegmentedControlItem value="popular">인기순</SegmentedControlItem>\r
    </SegmentedControl>,
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByRole('radiogroup', {
      name: '정렬'
    })).toBeInTheDocument();
    await expect(canvas.getByRole('radio', {
      name: '최신순'
    })).toBeChecked();
    await expect(canvas.getByRole('radio', {
      name: '인기순'
    })).not.toBeChecked();
  }
}`,...M.parameters?.docs?.source},description:{story:`role="radiogroup" with a name; each segment is a radio named by its label.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: '긴 라벨',
  render: () => <div style={{
    display: 'grid',
    gap: 16
  }}>\r
      <SegmentedControl data-testid="fits" size="sm" aria-label="조회 기간" defaultValue="7d" style={{
      width: 220
    }}>\r
        <SegmentedControlItem value="today">오늘</SegmentedControlItem>\r
        <SegmentedControlItem value="7d">최근 7일</SegmentedControlItem>\r
        <SegmentedControlItem value="30d">최근 30일</SegmentedControlItem>\r
      </SegmentedControl>\r
      <SegmentedControl data-testid="long" size="sm" aria-label="긴 라벨" defaultValue="a" style={{
      width: 220
    }}>\r
        <SegmentedControlItem value="a">오늘</SegmentedControlItem>\r
        <SegmentedControlItem value="b">지난 분기 전체 기간 합계</SegmentedControlItem>\r
      </SegmentedControl>\r
    </div>,
  // The long label is ~29px wider than its 106px segment in Pretendard (~38px in a fallback font), so it overflows in
  // every environment. The earlier "지난 분기 전체 기간" overflowed by 1px in Pretendard on Windows and fitted exactly
  // (105 = 105) on the Linux CI runner — 2026-12-01.
  play: async ({
    canvas
  }) => {
    const label = (root: HTMLElement, text: string) => [...root.querySelectorAll<HTMLElement>('.ds-segmented__label')].find(l => l.textContent === text)!;
    const fits = label(canvas.getByTestId('fits'), '최근 30일');
    const long = label(canvas.getByTestId('long'), '지난 분기 전체 기간 합계');
    // Measure in the design font. Storybook loads Pretendard asynchronously; until it arrives the labels are laid out
    // in a system fallback whose widths differ per OS (Malgun Gothic on Windows, WenQuanYi / Unifont on Linux CI).
    for (const el of [fits, long]) await document.fonts.load(getComputedStyle(el).font, el.textContent ?? '');
    await document.fonts.ready;
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    await expect(document.fonts.check(getComputedStyle(long).font, long.textContent ?? '')).toBe(true);
    await expect(fits.scrollWidth).toBeLessThanOrEqual(fits.clientWidth);
    const segment = fits.closest('.ds-segmented__segment')!.getBoundingClientRect();
    const box = fits.getBoundingClientRect();
    await expect(box.left).toBeGreaterThanOrEqual(segment.left);
    await expect(box.right).toBeLessThanOrEqual(segment.right);
    await expect(long.scrollWidth).toBeGreaterThan(long.clientWidth);
    await expect(long.getBoundingClientRect().width).toBeLessThanOrEqual(long.closest('.ds-segmented__segment')!.getBoundingClientRect().width + 0.5);
  }
}`,...N.parameters?.docs?.source},description:{story:`긴 라벨의 말줄임 표시와 전체 이름 제공 여부를 확인합니다.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: '선택 이동',
  render: () => <SegmentedControl aria-label="기간" defaultValue="day" style={{
    width: 320
  }}>\r
      <SegmentedControlItem value="day">일간</SegmentedControlItem>\r
      <SegmentedControlItem value="week">주간</SegmentedControlItem>\r
      <SegmentedControlItem value="month">월간</SegmentedControlItem>\r
    </SegmentedControl>,
  play: async ({
    canvas,
    canvasElement,
    userEvent,
    step
  }) => {
    const indicator = canvasElement.querySelector<HTMLElement>('.ds-segmented__indicator')!;
    const selectedSegment = () => canvasElement.querySelector<HTMLElement>('.ds-segmented__input:checked + .ds-segmented__segment')!;
    const aligned = async () => {
      await motionSettled();
      // waitFor: a size change is reported by ResizeObserver in the next frame
      await waitFor(() => {
        const a = indicator.getBoundingClientRect();
        const b = selectedSegment().getBoundingClientRect();
        expect([a.left, a.top, a.width, a.height].map(v => Math.round(v * 100) / 100)).toEqual([b.left, b.top, b.width, b.height].map(v => Math.round(v * 100) / 100));
      });
    };
    await step('at rest the indicator is the selected segment', aligned);
    await step('clicking slides it: left · width transitions run, the selection is already checked', async () => {
      const from = indicator.getBoundingClientRect().left;
      await userEvent.click(canvas.getByText('월간'));
      await expect(canvas.getByRole('radio', {
        name: '월간'
      })).toBeChecked();
      const moving = indicator.getAnimations().map(a => (a as CSSTransition).transitionProperty);
      await expect(moving).toEqual(expect.arrayContaining(['left']));
      await waitFor(() => expect(indicator.getBoundingClientRect().left).toBeGreaterThan(from));
      await aligned();
    });
    await step('rapid clicks end on the last choice', async () => {
      await userEvent.click(canvas.getByText('일간'));
      await userEvent.click(canvas.getByText('주간'));
      await expect(canvas.getByRole('radio', {
        name: '주간'
      })).toBeChecked();
      await aligned();
    });
    await step('a size change (e.g. a web font arriving, a narrower layout) re-places it at once, without sliding', async () => {
      const control = canvasElement.querySelector<HTMLElement>('.ds-segmented')!;
      control.style.width = '240px';
      await waitFor(() => expect(Math.abs(indicator.getBoundingClientRect().width - selectedSegment().getBoundingClientRect().width)).toBeLessThan(0.01));
      await expect(indicator.getAnimations().length).toBe(0);
      control.style.width = '320px';
      await aligned();
    });
    await step('arrow keys slide it the same way', async () => {
      canvas.getByRole('radio', {
        name: '주간'
      }).focus();
      await userEvent.keyboard('{ArrowRight}');
      await expect(canvas.getByRole('radio', {
        name: '월간'
      })).toBeChecked();
      await aligned();
    });
  }
}`,...P.parameters?.docs?.source},description:{story:`Rules 09 "Segmented Control" (reference HeroUI Segment): the selected background slides to the new item — pointer,\r
rapid clicks and arrow keys. At rest the indicator covers exactly the selected segment (same box as the Figma\r
selected item); while it moves the selection, label colour and focus have already changed.`,...P.parameters?.docs?.description}}}})))()}export{I as i,v as n,A as r,E as t};