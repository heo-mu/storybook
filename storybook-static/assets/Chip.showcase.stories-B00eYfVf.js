import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{d as r,g as i,l as a,m as o,o as s,s as c}from"./Dialog-DXhD1_-X.js";import{n as l}from"./iframe-CkfmTWDH.js";import{i as u,r as d}from"./useWholePixelCaptions-v0USQLbc.js";import{n as f,r as p,t as m}from"./FigmaMatrix-BrxChTg8.js";import{i as h,n as g,t as _}from"./pseudo-Dvf3Oq_a.js";import{n as v,t as y}from"./Chip-D_8csFzw.js";import{n as b,t as x}from"./InputChip-cJ9mzGfj.js";import{n as S,t as C}from"./FilterChip-B2zQJ7fe.js";import{n as w,t as T}from"./Chip.options-CKWffLQl.js";var E=t({Accessibility:()=>V,FilterMatrix:()=>R,InMenuTrigger:()=>H,InputMatrix:()=>L,Interaction:()=>B,MultiMatrix:()=>I,Overview:()=>F,States:()=>z,__namedExportsOrder:()=>U,default:()=>M});function D(){let[e,t]=(0,O.useState)([`디자인`,`개발`,`데이터`]),[n,r]=(0,O.useState)(!1);return(0,k.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,k.jsx)(`div`,{style:{display:`flex`,gap:`var(--spacing-margin-m-1)`},children:e.map(e=>(0,k.jsx)(x,{size:`sm`,onRemove:()=>t(t=>t.filter(t=>t!==e)),children:e},e))}),(0,k.jsxs)(`div`,{style:{display:`flex`,gap:`var(--spacing-margin-m-1)`},children:[(0,k.jsx)(y,{size:`sm`,children:`알림 켜짐`}),(0,k.jsx)(C,{size:`sm`,expanded:n,onPress:()=>r(e=>!e),children:`기간`})]})]})}var O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U;function W(){return(W=e((()=>{O=n(),r(),i(),v(),b(),S(),w(),p(),h(),d(),k=l(),{expect:A,within:j}=__STORYBOOK_MODULE_TEST__,M={title:`Components/Chip/Gallery`,id:`components-chip-showcase`,tags:[`!manifest`],parameters:{...g,controls:{disable:!0}}},N=[`Default`,`Hover`,`Pressed`,`Disabled`],P=e=>({disabled:e===`Disabled`,className:e===`Hover`?_.hover:e===`Pressed`?_.pressed:void 0}),F={name:`Overview`,render:()=>(0,k.jsxs)(`div`,{children:[(0,k.jsxs)(f,{title:`Chip (chip-multi) — toggle`,children:[(0,k.jsx)(y,{size:`sm`,defaultSelected:!0,children:`전체`}),(0,k.jsx)(y,{size:`sm`,children:`진행 중`}),(0,k.jsx)(y,{size:`sm`,children:`완료`}),(0,k.jsx)(y,{size:`sm`,disabled:!0,children:`보류`})]}),(0,k.jsxs)(f,{title:`InputChip (chip-input) — remove`,children:[(0,k.jsx)(x,{size:`sm`,children:`디자인`}),(0,k.jsx)(x,{size:`sm`,children:`프론트엔드`}),(0,k.jsx)(x,{size:`sm`,disabled:!0,children:`비활성`})]}),(0,k.jsxs)(f,{title:`FilterChip (chip-filter) — opens a filter`,children:[(0,k.jsx)(C,{size:`sm`,children:`상태`}),(0,k.jsx)(C,{size:`sm`,selected:!0,children:`담당자: 김민지`}),(0,k.jsx)(C,{size:`sm`,expanded:!0,children:`기간`})]}),(0,k.jsx)(f,{title:`Size (xs · sm · md)`,children:T.map(e=>(0,k.jsx)(y,{size:e,defaultSelected:!0,children:`라벨명`},e))})]})},I={name:`Chip`,render:()=>(0,k.jsx)(m,{columns:[...N],rows:[`Unselected`,`Selected`].flatMap(e=>T.map(t=>({label:`${e} · ${t}`,cells:N.map(n=>({figma:`Variant=${e}, Size=${t}, State=${n}`,node:(0,k.jsx)(y,{size:t,defaultSelected:e===`Selected`,...P(n),children:`라벨명`})}))})))}),play:async({canvasElement:e})=>{await A(e.querySelectorAll(`[data-figma]`)).toHaveLength(24)}},L={name:`InputChip`,render:()=>(0,k.jsx)(m,{columns:[...N],rows:T.map(e=>({label:e,cells:N.map(t=>({figma:`Size=${e}, State=${t}`,node:(0,k.jsx)(x,{size:e,...P(t),children:`라벨명`})}))}))})},R={name:`FilterChip`,render:()=>(0,k.jsx)(m,{columns:[...N],rows:[`Unselected`,`Selected`].flatMap(e=>[`False`,`True`].flatMap(t=>T.map(n=>({label:`${e} · Expanded ${t} · ${n}`,cells:N.map(r=>({figma:`Variant=${e}, Size=${n}, State=${r}, Expanded=${t}`,node:(0,k.jsx)(C,{size:n,selected:e===`Selected`,expanded:t===`True`,...P(r),children:`라벨명`})}))}))))})},z={name:`States`,render:()=>(0,k.jsxs)(`div`,{children:[[`Unselected`,`Selected`].map(e=>(0,k.jsx)(f,{title:`Chip · ${e}`,children:N.map(t=>(0,k.jsx)(y,{size:`sm`,defaultSelected:e===`Selected`,...P(t),children:u(t)},t))},e)),(0,k.jsx)(f,{title:`InputChip`,children:N.map(e=>(0,k.jsx)(x,{size:`sm`,...P(e),children:u(e)},e))}),(0,k.jsx)(f,{title:`FilterChip · Selected`,children:N.map(e=>(0,k.jsx)(C,{size:`sm`,selected:!0,...P(e),children:u(e)},e))})]})},B={name:`Interaction`,render:()=>(0,k.jsx)(D,{}),play:async({canvas:e,userEvent:t,step:n})=>{await n(`Chip toggles aria-pressed`,async()=>{let n=e.getByRole(`button`,{name:`알림 켜짐`});await t.click(n),await A(n).toHaveAttribute(`aria-pressed`,`true`),await t.click(n),await A(n).toHaveAttribute(`aria-pressed`,`false`)}),await n(`InputChip removes on click and on Delete`,async()=>{await t.click(e.getByRole(`button`,{name:`디자인 삭제`})),await A(e.queryByRole(`button`,{name:`디자인 삭제`})).not.toBeInTheDocument(),e.getByRole(`button`,{name:`개발 삭제`}).focus(),await t.keyboard(`{Delete}`),await A(e.queryByRole(`button`,{name:`개발 삭제`})).not.toBeInTheDocument()}),await n(`FilterChip reports its expanded state`,async()=>{let n=e.getByRole(`button`,{name:`기간`});await A(n).toHaveAttribute(`aria-expanded`,`false`),await t.click(n),await A(n).toHaveAttribute(`aria-expanded`,`true`)})}},V={name:`Accessibility`,render:()=>(0,k.jsxs)(`div`,{style:{display:`flex`,gap:`var(--spacing-margin-m-1)`},children:[(0,k.jsx)(y,{defaultSelected:!0,children:`선택됨`}),(0,k.jsx)(x,{children:`태그`}),(0,k.jsx)(C,{expanded:!1,children:`필터`})]}),play:async({canvas:e})=>{await A(e.getByRole(`button`,{name:`선택됨`})).toHaveAttribute(`aria-pressed`,`true`),await A(e.getByRole(`button`,{name:`태그 삭제`})).toBeInTheDocument(),await A(e.getByRole(`button`,{name:`필터`})).toHaveAttribute(`aria-expanded`,`false`)}},H={name:`Menu Trigger`,render:()=>(0,k.jsxs)(s,{children:[(0,k.jsx)(C,{size:`sm`,children:`기간`}),(0,k.jsx)(o,{children:(0,k.jsxs)(a,{"aria-label":`기간`,style:{background:`white`,border:`1px solid #ccc`,padding:4},children:[(0,k.jsx)(c,{id:`7d`,children:`최근 7일`}),(0,k.jsx)(c,{id:`30d`,children:`최근 30일`})]})})]}),play:async({canvas:e,canvasElement:t,userEvent:n})=>{let r=e.getByRole(`button`,{name:`기간`});await A(r).toHaveAttribute(`aria-expanded`,`false`),await n.click(r),await j(t.ownerDocument.body).findByRole(`menu`),await A(r).toHaveAttribute(`aria-expanded`,`true`),await A(getComputedStyle(r.querySelector(`.ds-chip__caret-up`)).display).toBe(`block`),await n.keyboard(`{Escape}`)}},U=[`Overview`,`MultiMatrix`,`InputMatrix`,`FilterMatrix`,`States`,`Interaction`,`Accessibility`,`InMenuTrigger`],F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: "Overview",
  render: () => <div>\r
      <StorySection title="Chip (chip-multi) — toggle">\r
        <Chip size="sm" defaultSelected>전체</Chip>\r
        <Chip size="sm">진행 중</Chip>\r
        <Chip size="sm">완료</Chip>\r
        <Chip size="sm" disabled>보류</Chip>\r
      </StorySection>\r
      <StorySection title="InputChip (chip-input) — remove">\r
        <InputChip size="sm">디자인</InputChip>\r
        <InputChip size="sm">프론트엔드</InputChip>\r
        <InputChip size="sm" disabled>\r
          비활성\r
        </InputChip>\r
      </StorySection>\r
      <StorySection title="FilterChip (chip-filter) — opens a filter">\r
        <FilterChip size="sm">상태</FilterChip>\r
        <FilterChip size="sm" selected>\r
          담당자: 김민지\r
        </FilterChip>\r
        <FilterChip size="sm" expanded>\r
          기간\r
        </FilterChip>\r
      </StorySection>\r
      <StorySection title="Size (xs · sm · md)">\r
        {CHIP_SIZES.map(size => <Chip key={size} size={size} defaultSelected>\r
            라벨명\r
          </Chip>)}\r
      </StorySection>\r
    </div>
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: "Chip",
  render: () => <FigmaMatrix columns={[...STATES]} rows={(['Unselected', 'Selected'] as const).flatMap(variant => CHIP_SIZES.map(size => ({
    label: \`\${variant} · \${size}\`,
    cells: STATES.map(state => ({
      figma: \`Variant=\${variant}, Size=\${size}, State=\${state}\`,
      node: <Chip size={size} defaultSelected={variant === 'Selected'} {...stateProps(state)}>\r
                라벨명\r
              </Chip>
    }))
  })))} />,
  play: async ({
    canvasElement
  }) => {
    await expect(canvasElement.querySelectorAll('[data-figma]')).toHaveLength(24);
  }
}`,...I.parameters?.docs?.source},description:{story:`다중 선택 칩의 종류·크기·상태를 비교합니다.`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: "InputChip",
  render: () => <FigmaMatrix columns={[...STATES]} rows={CHIP_SIZES.map(size => ({
    label: size,
    cells: STATES.map(state => ({
      figma: \`Size=\${size}, State=\${state}\`,
      node: <InputChip size={size} {...stateProps(state)}>\r
              라벨명\r
            </InputChip>
    }))
  }))} />
}`,...L.parameters?.docs?.source},description:{story:`입력 태그의 크기와 상태를 비교합니다.`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: "FilterChip",
  render: () => <FigmaMatrix columns={[...STATES]} rows={(['Unselected', 'Selected'] as const).flatMap(variant => (['False', 'True'] as const).flatMap(expanded => CHIP_SIZES.map(size => ({
    label: \`\${variant} · Expanded \${expanded} · \${size}\`,
    cells: STATES.map(state => ({
      figma: \`Variant=\${variant}, Size=\${size}, State=\${state}, Expanded=\${expanded}\`,
      node: <FilterChip size={size} selected={variant === 'Selected'} expanded={expanded === 'True'} {...stateProps(state)}>\r
                  라벨명\r
                </FilterChip>
    }))
  }))))} />
}`,...R.parameters?.docs?.source},description:{story:`필터 적용 여부와 펼침 상태를 비교합니다.`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: "States",
  render: () => <div>\r
      {(['Unselected', 'Selected'] as const).map(variant => <StorySection key={variant} title={\`Chip · \${variant}\`}>\r
          {STATES.map(state => <Chip key={state} size="sm" defaultSelected={variant === 'Selected'} {...stateProps(state)}>\r
              {koLabel(state)}\r
            </Chip>)}\r
        </StorySection>)}\r
      <StorySection title="InputChip">\r
        {STATES.map(state => <InputChip key={state} size="sm" {...stateProps(state)}>\r
            {koLabel(state)}\r
          </InputChip>)}\r
      </StorySection>\r
      <StorySection title="FilterChip · Selected">\r
        {STATES.map(state => <FilterChip key={state} size="sm" selected {...stateProps(state)}>\r
            {koLabel(state)}\r
          </FilterChip>)}\r
      </StorySection>\r
    </div>
}`,...z.parameters?.docs?.source},description:{story:`Every state of each kind at size sm.`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: "Interaction",
  render: () => <Tags />,
  play: async ({
    canvas,
    userEvent,
    step
  }) => {
    await step('Chip toggles aria-pressed', async () => {
      const chip = canvas.getByRole('button', {
        name: '알림 켜짐'
      });
      await userEvent.click(chip);
      await expect(chip).toHaveAttribute('aria-pressed', 'true');
      await userEvent.click(chip);
      await expect(chip).toHaveAttribute('aria-pressed', 'false');
    });
    await step('InputChip removes on click and on Delete', async () => {
      await userEvent.click(canvas.getByRole('button', {
        name: '디자인 삭제'
      }));
      await expect(canvas.queryByRole('button', {
        name: '디자인 삭제'
      })).not.toBeInTheDocument();
      canvas.getByRole('button', {
        name: '개발 삭제'
      }).focus();
      await userEvent.keyboard('{Delete}');
      await expect(canvas.queryByRole('button', {
        name: '개발 삭제'
      })).not.toBeInTheDocument();
    });
    await step('FilterChip reports its expanded state', async () => {
      const filter = canvas.getByRole('button', {
        name: '기간'
      });
      await expect(filter).toHaveAttribute('aria-expanded', 'false');
      await userEvent.click(filter);
      await expect(filter).toHaveAttribute('aria-expanded', 'true');
    });
  }
}`,...B.parameters?.docs?.source},description:{story:`Toggle, remove (click or Delete), filter chip expanded state.`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: "Accessibility",
  render: () => <div style={{
    display: 'flex',
    gap: 'var(--spacing-margin-m-1)'
  }}>\r
      <Chip defaultSelected>선택됨</Chip>\r
      <InputChip>태그</InputChip>\r
      <FilterChip expanded={false}>필터</FilterChip>\r
    </div>,
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByRole('button', {
      name: '선택됨'
    })).toHaveAttribute('aria-pressed', 'true');
    await expect(canvas.getByRole('button', {
      name: '태그 삭제'
    })).toBeInTheDocument();
    await expect(canvas.getByRole('button', {
      name: '필터'
    })).toHaveAttribute('aria-expanded', 'false');
  }
}`,...V.parameters?.docs?.source},description:{story:`Buttons with state: aria-pressed (Chip), "삭제" in the name (InputChip), aria-expanded (FilterChip).`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: "Menu Trigger",
  render: () => <MenuTrigger>\r
      <FilterChip size="sm">기간</FilterChip>\r
      <AriaPopover>\r
        <Menu aria-label="기간" style={{
        background: 'white',
        border: '1px solid #ccc',
        padding: 4
      }}>\r
          <MenuItem id="7d">최근 7일</MenuItem>\r
          <MenuItem id="30d">최근 30일</MenuItem>\r
        </Menu>\r
      </AriaPopover>\r
    </MenuTrigger>,
  play: async ({
    canvas,
    canvasElement,
    userEvent
  }) => {
    const chip = canvas.getByRole('button', {
      name: '기간'
    });
    await expect(chip).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(chip);
    await within(canvasElement.ownerDocument.body).findByRole('menu');
    await expect(chip).toHaveAttribute('aria-expanded', 'true');
    await expect(getComputedStyle(chip.querySelector('.ds-chip__caret-up')!).display).toBe('block');
    await userEvent.keyboard('{Escape}');
  }
}`,...H.parameters?.docs?.source},description:{story:`FilterChip as the trigger of a react-aria MenuTrigger (unstyled menu here; the design-system menu is\r
DropdownMenu): the trigger sets aria-expanded, which also flips the caret.`,...H.parameters?.docs?.description}}}})))()}export{W as i,F as n,z as r,E as t};