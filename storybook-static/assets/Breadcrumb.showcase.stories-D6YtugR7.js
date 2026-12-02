import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{n}from"./iframe-CkfmTWDH.js";import{n as r,t as i}from"./motion-BI_pf9me.js";import{r as a,t as o}from"./FigmaMatrix-BrxChTg8.js";import{i as s,n as c,t as l}from"./pseudo-Dvf3Oq_a.js";import{n as u,r as d,t as f}from"./Breadcrumb-BJ0BSKIq.js";import{n as p,r as m}from"./Breadcrumb.options-BkrsCFXU.js";var h=t({Accessibility:()=>A,BreadcrumbExpanded:()=>O,BreadcrumbMatrix:()=>D,Interaction:()=>k,ItemMatrix:()=>E,Overview:()=>w,__namedExportsOrder:()=>j,default:()=>x}),g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{d(),m(),a(),s(),i(),g=n(),{expect:_,fn:v,waitFor:y,within:b}=__STORYBOOK_MODULE_TEST__,x={title:`Components/Breadcrumb/Gallery`,id:`components-breadcrumb-showcase`,tags:[`!manifest`],parameters:{...c,controls:{disable:!0}}},S=[{label:`에너지 관리`,href:`#energy`},{label:`에너지 절약`,href:`#saving`},{label:`프로그램 목록`,href:`#programs`}],C=`프로그램 등록`,w={name:`Overview`,render:()=>(0,g.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,g.jsx)(f,{items:S,current:C,"aria-label":`이동 경로 — Full`}),(0,g.jsx)(f,{items:S,current:C,layout:`collapsed`,"aria-label":`이동 경로 — Collapsed`}),(0,g.jsx)(f,{items:S,current:C,size:`sm`,"aria-label":`이동 경로 — sm`})]})},T=[{role:`Link`,state:`Default`},{role:`Link`,state:`Hover`},{role:`Link`,state:`Pressed`},{role:`Current`,state:`Default`}],E={name:`Items`,render:()=>(0,g.jsx)(o,{columns:T.map(e=>`${e.role} · ${e.state}`),rows:p.map(e=>({label:e,cells:T.map(({role:t,state:n})=>{let r=n===`Hover`?l.hover:n===`Pressed`?l.pressed:void 0;return{figma:`Role=${t}, Size=${e}, State=${n}`,node:(0,g.jsx)(u,{size:e,current:t===`Current`,href:t===`Link`?`#`:void 0,className:r,children:`에너지 관리`})}})}))})},D={name:`Breadcrumb Variants`,render:()=>(0,g.jsx)(o,{columns:[`Full`,`Collapsed`],rows:p.map(e=>({label:e,cells:[`full`,`collapsed`].map(t=>({figma:`Size=${e}, Layout=${t===`full`?`Full`:`Collapsed`}, Expanded=False`,node:(0,g.jsx)(f,{items:S,current:C,size:e,layout:t,"aria-label":`이동 경로 — ${e} ${t}`})}))}))})},O={name:`Expanded Breadcrumb`,args:{size:`md`},render:({size:e})=>(0,g.jsx)(`div`,{style:{paddingBottom:160},children:(0,g.jsx)(o,{columns:[`Collapsed · Expanded`],rows:[{label:e,cells:[{figma:`Size=${e}, Layout=Collapsed, Expanded=True`,node:(0,g.jsx)(f,{items:S,current:C,size:e,layout:`collapsed`,expanded:!0})}]}]})}),play:async({canvasElement:e})=>{let t=await b(e.ownerDocument.body).findByRole(`menu`,{name:`중간 경로 보기`});await _(b(t).getByRole(`group`,{name:`상위 경로`})).toBeInTheDocument(),await r();let n=t.getBoundingClientRect();await _([n.width,n.height]).toEqual([200,110]),await _(b(t).getAllByRole(`menuitem`).map(e=>e.textContent)).toEqual([`에너지 관리`,`에너지 절약`])}},k={name:`Interaction`,args:{onAction:v()},render:e=>(0,g.jsx)(`div`,{style:{paddingBottom:160},children:(0,g.jsx)(f,{layout:`collapsed`,items:[{id:`energy`,label:`에너지 관리`},{id:`saving`,label:`에너지 절약`},{id:`programs`,label:`프로그램 목록`}],current:C,onAction:e.onAction})}),play:async({args:e,canvas:t,canvasElement:n,userEvent:r,step:i})=>{let a=b(n.ownerDocument.body),o=t.getByRole(`button`,{name:`중간 경로 보기`});await i(`click opens the ancestor menu, Escape closes`,async()=>{await r.click(o),await a.findByRole(`menu`,{name:`중간 경로 보기`}),await _(o).toHaveAttribute(`aria-expanded`,`true`),await r.keyboard(`{Escape}`),await y(()=>_(a.queryByRole(`menu`)).not.toBeInTheDocument()),await y(()=>_(o).toHaveFocus())}),await i(`Enter opens on the first ancestor, ArrowDown + Enter chooses the second`,async()=>{await r.keyboard(`{Enter}`),await y(()=>_(a.getByRole(`menuitem`,{name:`에너지 관리`})).toHaveFocus()),await r.keyboard(`{ArrowDown}{Enter}`),await y(()=>_(e.onAction).toHaveBeenCalledTimes(1)),await _(e.onAction.mock.calls[0][0]).toBe(`saving`),await y(()=>_(a.queryByRole(`menu`)).not.toBeInTheDocument())}),await i(`a trail entry without href is a button that calls onAction`,async()=>{await r.click(t.getByRole(`button`,{name:`프로그램 목록`})),await _(e.onAction.mock.calls[1][0]).toBe(`programs`)})}},A={name:`Accessibility`,render:()=>(0,g.jsx)(f,{items:S,current:C,layout:`collapsed`}),play:async({canvas:e})=>{let t=e.getByRole(`navigation`,{name:`이동 경로`});await _(b(t).getAllByRole(`listitem`)).toHaveLength(4),await _(e.getByRole(`link`,{name:`홈`})).toHaveAttribute(`href`,`/`),await _(e.getByRole(`button`,{name:`중간 경로 보기`})).toHaveAttribute(`aria-haspopup`,`true`),await _(e.getByText(C).parentElement).toHaveAttribute(`aria-current`,`page`)}},j=[`Overview`,`ItemMatrix`,`BreadcrumbMatrix`,`BreadcrumbExpanded`,`Interaction`,`Accessibility`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: "Overview",
  render: () => <div style={{
    display: 'grid',
    gap: 16
  }}>\r
      <Breadcrumb items={ITEMS} current={CURRENT} aria-label="이동 경로 — Full" />\r
      <Breadcrumb items={ITEMS} current={CURRENT} layout="collapsed" aria-label="이동 경로 — Collapsed" />\r
      <Breadcrumb items={ITEMS} current={CURRENT} size="sm" aria-label="이동 경로 — sm" />\r
    </div>
}`,...w.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: "Items",
  render: () => <FigmaMatrix columns={ITEM_CELLS.map(c => \`\${c.role} · \${c.state}\`)} rows={BREADCRUMB_SIZES.map(size => ({
    label: size,
    cells: ITEM_CELLS.map(({
      role,
      state
    }) => {
      const pseudo = state === 'Hover' ? PSEUDO.hover : state === 'Pressed' ? PSEUDO.pressed : undefined;
      return {
        figma: \`Role=\${role}, Size=\${size}, State=\${state}\`,
        node: <BreadcrumbItem size={size} current={role === 'Current'} href={role === 'Link' ? '#' : undefined} className={pseudo}>\r
                에너지 관리\r
              </BreadcrumbItem>
      };
    })
  }))} />
}`,...E.parameters?.docs?.source},description:{story:`항목의 크기와 상태별 표현을 비교합니다.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: "Breadcrumb Variants",
  render: () => <FigmaMatrix columns={['Full', 'Collapsed']} rows={BREADCRUMB_SIZES.map(size => ({
    label: size,
    cells: (['full', 'collapsed'] as const).map(layout => ({
      figma: \`Size=\${size}, Layout=\${layout === 'full' ? 'Full' : 'Collapsed'}, Expanded=False\`,
      node: <Breadcrumb items={ITEMS} current={CURRENT} size={size} layout={layout} aria-label={\`이동 경로 — \${size} \${layout}\`} />
    }))
  }))} />
}`,...D.parameters?.docs?.source},description:{story:`전체 경로와 축약 경로를 비교합니다.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: "Expanded Breadcrumb",
  args: {
    size: 'md'
  },
  render: ({
    size
  }) => <div style={{
    paddingBottom: 160
  }}>\r
      <FigmaMatrix columns={['Collapsed · Expanded']} rows={[{
      label: size,
      cells: [{
        figma: \`Size=\${size}, Layout=Collapsed, Expanded=True\`,
        node: <Breadcrumb items={ITEMS} current={CURRENT} size={size} layout="collapsed" expanded />
      }]
    }]} />\r
    </div>,
  play: async ({
    canvasElement
  }) => {
    const body = within(canvasElement.ownerDocument.body);
    const menu = await body.findByRole('menu', {
      name: '중간 경로 보기'
    });
    await expect(within(menu).getByRole('group', {
      name: '상위 경로'
    })).toBeInTheDocument();
    await motionSettled(); // Rules 09: the menu opens with the reference motion — measure its resting box
    const box = menu.getBoundingClientRect();
    await expect([box.width, box.height]).toEqual([200, 110]);
    await expect(within(menu).getAllByRole('menuitem').map(i => i.textContent)).toEqual(['에너지 관리', '에너지 절약']);
  }
}`,...O.parameters?.docs?.source},description:{story:`생략된 경로를 메뉴로 펼친 상태입니다.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: "Interaction",
  args: {
    onAction: fn()
  },
  render: args => <div style={{
    paddingBottom: 160
  }}>\r
      <Breadcrumb layout="collapsed" items={[{
      id: 'energy',
      label: '에너지 관리'
    }, {
      id: 'saving',
      label: '에너지 절약'
    }, {
      id: 'programs',
      label: '프로그램 목록'
    }]} current={CURRENT} onAction={args.onAction} />\r
    </div>,
  play: async ({
    args,
    canvas,
    canvasElement,
    userEvent,
    step
  }) => {
    const body = within(canvasElement.ownerDocument.body);
    const more = canvas.getByRole('button', {
      name: '중간 경로 보기'
    });
    await step('click opens the ancestor menu, Escape closes', async () => {
      await userEvent.click(more);
      await body.findByRole('menu', {
        name: '중간 경로 보기'
      });
      await expect(more).toHaveAttribute('aria-expanded', 'true');
      await userEvent.keyboard('{Escape}');
      await waitFor(() => expect(body.queryByRole('menu')).not.toBeInTheDocument());
      await waitFor(() => expect(more).toHaveFocus());
    });
    await step('Enter opens on the first ancestor, ArrowDown + Enter chooses the second', async () => {
      await userEvent.keyboard('{Enter}');
      await waitFor(() => expect(body.getByRole('menuitem', {
        name: '에너지 관리'
      })).toHaveFocus());
      await userEvent.keyboard('{ArrowDown}{Enter}');
      await waitFor(() => expect(args.onAction).toHaveBeenCalledTimes(1));
      await expect(args.onAction.mock.calls[0][0]).toBe('saving');
      await waitFor(() => expect(body.queryByRole('menu')).not.toBeInTheDocument());
    });
    await step('a trail entry without href is a button that calls onAction', async () => {
      await userEvent.click(canvas.getByRole('button', {
        name: '프로그램 목록'
      }));
      await expect(args.onAction.mock.calls[1][0]).toBe('programs');
    });
  }
}`,...k.parameters?.docs?.source},description:{story:`Overflow menu: click / Enter opens, arrows move, Enter chooses, Escape closes and focus returns to the trigger.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: "Accessibility",
  render: () => <Breadcrumb items={ITEMS} current={CURRENT} layout="collapsed" />,
  play: async ({
    canvas
  }) => {
    const nav = canvas.getByRole('navigation', {
      name: '이동 경로'
    });
    await expect(within(nav).getAllByRole('listitem')).toHaveLength(4);
    await expect(canvas.getByRole('link', {
      name: '홈'
    })).toHaveAttribute('href', '/');
    await expect(canvas.getByRole('button', {
      name: '중간 경로 보기'
    })).toHaveAttribute('aria-haspopup', 'true');
    await expect(canvas.getByText(CURRENT).parentElement).toHaveAttribute('aria-current', 'page');
  }
}`,...A.parameters?.docs?.source},description:{story:`nav landmark, ordered list, current page, home and overflow names.`,...A.parameters?.docs?.description}}}})))()}export{M as i,E as n,w as r,h as t};