import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{n}from"./iframe-Cz1xIMnm.js";import{n as r,t as i}from"./motion-BI_pf9me.js";import{R as a,w as o}from"./icons-DGnyei2w.js";import{r as s,t as c}from"./FigmaMatrix-CLH7dv6S.js";import{i as l,n as u,t as d}from"./pseudo-Dvf3Oq_a.js";import{a as f,i as p,n as m,o as h,r as g,t as _}from"./Navigation-BU5Crxtk.js";var v=t({Accessibility:()=>M,ChildMatrix:()=>A,Interaction:()=>j,LinkMatrix:()=>k,Overview:()=>T,ParentMatrix:()=>O,__namedExportsOrder:()=>N,default:()=>w});async function y(e,t,n=450){let r=e.closest(`.ds-nav__group`),i=r.querySelector(`.ds-nav__panel`),a=r.querySelector(`.ds-nav-item__caret`),o=r.closest(`.ds-nav__entry`).nextElementSibling.firstElementChild,s=[],c=!0,l=()=>{let e=getComputedStyle(a).transform,t=new DOMMatrix(e===`none`?void 0:e);s.push({height:i.getBoundingClientRect().height,below:o.getBoundingClientRect().top,angle:Math.round((Math.atan2(t.b,t.a)*180/Math.PI+360)%360),visibility:getComputedStyle(i).visibility,inert:i.inert}),c&&requestAnimationFrame(l)};return l(),await t(),await new Promise(e=>setTimeout(e,n)),c=!1,{frames:s,full:r.querySelector(`.ds-nav__panel-content`).scrollHeight}}var b,x,S,C,w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{h(),a(),s(),i(),l(),b=n(),{expect:x,fn:S,waitFor:C}=__STORYBOOK_MODULE_TEST__,w={title:`Components/Navigation/Gallery`,id:`components-navigation-showcase`,tags:[`!manifest`],parameters:{...u,controls:{disable:!0}}},T={name:`Overview`,render:()=>(0,b.jsxs)(f,{"aria-label":`주 메뉴`,style:{width:240},children:[(0,b.jsx)(m,{label:`1뎁스명`,icon:(0,b.jsx)(o,{}),children:(0,b.jsx)(_,{href:`#a`,children:`2뎁스명`})}),(0,b.jsxs)(m,{label:`1뎁스명`,icon:(0,b.jsx)(o,{}),defaultExpanded:!0,children:[(0,b.jsx)(_,{href:`#b`,children:`2뎁스명`}),(0,b.jsx)(_,{href:`#c`,children:`2뎁스명`}),(0,b.jsx)(_,{href:`#d`,selected:!0,children:`2뎁스명`})]}),(0,b.jsx)(g,{href:`#e`,icon:(0,b.jsx)(o,{}),children:`1뎁스명`}),(0,b.jsx)(g,{href:`#f`,icon:(0,b.jsx)(o,{}),selected:!0,children:`1뎁스명`})]})},E=[`Default`,`Hover`],D=e=>e===`Hover`?d.hover:void 0,O={name:`Menu Groups`,render:()=>(0,b.jsx)(c,{cellWidth:200,columns:E.map(e=>e),rows:[!1,!0].map(e=>({label:e?`Expanded`:`Collapsed`,cells:E.map(t=>({figma:`State=${t}, Expanded=${e?`True`:`False`}`,node:(0,b.jsx)(p,{icon:(0,b.jsx)(o,{}),expanded:e,className:D(t),children:`1뎁스명`})}))}))})},k={name:`Links`,render:()=>(0,b.jsx)(c,{cellWidth:200,columns:E.map(e=>e),rows:[`Unselected`,`Selected`].map(e=>({label:e,cells:E.map(t=>({figma:`State=${t}, Variant=${e}`,node:(0,b.jsx)(g,{href:`#`,icon:(0,b.jsx)(o,{}),selected:e===`Selected`,className:D(t),children:`1뎁스명`})}))}))})},A={name:`Submenu`,render:()=>(0,b.jsx)(c,{cellWidth:200,columns:E.map(e=>e),rows:[`Unselected`,`Selected`].map(e=>({label:e,cells:E.map(t=>({figma:`State=${t}, Variant=${e}`,node:(0,b.jsx)(_,{href:`#`,selected:e===`Selected`,className:D(t),children:`2뎁스명`})}))}))})},j={name:`Interaction`,args:{onExpandedChange:S()},render:e=>(0,b.jsxs)(f,{"aria-label":`주 메뉴`,style:{width:240},children:[(0,b.jsxs)(m,{label:`설정`,icon:(0,b.jsx)(o,{}),onExpandedChange:e.onExpandedChange,children:[(0,b.jsx)(_,{href:`#profile`,children:`프로필`}),(0,b.jsx)(_,{href:`#alerts`,children:`알림`})]}),(0,b.jsxs)(m,{label:`에너지 관리`,icon:(0,b.jsx)(o,{}),children:[(0,b.jsx)(_,{href:`#usage`,children:`사용량`}),(0,b.jsx)(_,{href:`#saving`,selected:!0,children:`에너지 절약`}),(0,b.jsx)(_,{href:`#report`,children:`월별 에너지 사용량 비교 리포트`})]}),(0,b.jsx)(g,{href:`#home`,icon:(0,b.jsx)(o,{}),children:`대시보드`})]}),play:async({args:e,canvas:t,userEvent:n,step:i})=>{let a=t.getByRole(`button`,{name:`설정`}),o=t.getByRole(`button`,{name:`에너지 관리`}),s=e=>e.closest(`.ds-nav__group`).querySelector(`.ds-nav__panel`);await i(`collapsed: children are hidden and take no space`,async()=>{await x(a).toHaveAttribute(`aria-expanded`,`false`),await x(t.queryByRole(`link`,{name:`프로필`})).not.toBeInTheDocument(),await x(s(a).getBoundingClientRect().height).toBe(0),await x(o.getBoundingClientRect().top-a.getBoundingClientRect().top).toBe(50)}),await i(`Enter expands: the list grows to its height, the entries below move down with it, the caret turns`,async()=>{a.focus();let{frames:i,full:o}=await y(a,()=>n.keyboard(`{Enter}`));await x(a).toHaveAttribute(`aria-expanded`,`true`),await x(a).toHaveFocus(),await x(e.onExpandedChange).toHaveBeenLastCalledWith(!0),await x(i.filter(e=>e.height>.5&&e.height<o-.5).length).toBeGreaterThanOrEqual(3),await x(i.filter((e,t)=>t&&e.height<i[t-1].height-.01)).toEqual([]),await x(i.filter(e=>Math.abs(e.below-i[0].below-e.height)>.6)).toEqual([]),await x(i.filter(e=>e.angle>0&&e.angle<180).length).toBeGreaterThanOrEqual(2),await r(),await x(s(a).getBoundingClientRect().height).toBe(o),await x(t.getByRole(`link`,{name:`프로필`})).toBeVisible()}),await i(`Tab moves into the children, skips the closed list of the next group, then reaches the link`,async()=>{await n.tab(),await x(t.getByRole(`link`,{name:`프로필`})).toHaveFocus(),await n.tab(),await n.tab(),await x(o).toHaveFocus(),await n.tab(),await x(t.getByRole(`link`,{name:`대시보드`})).toHaveFocus()}),await i(`Space on the group collapses it: the list shrinks to 0, inert at once, hidden only at the end`,async()=>{a.focus();let{frames:e}=await y(a,()=>n.keyboard(` `));await C(()=>x(a).toHaveAttribute(`aria-expanded`,`false`));let t=e.filter(e=>e.inert);await x(t.filter(e=>e.height>.5).length).toBeGreaterThanOrEqual(3),await x(t.filter(e=>e.height>.5&&e.visibility!==`visible`)).toEqual([]),await x(e.at(-1)).toMatchObject({height:0,visibility:`hidden`,angle:0,inert:!0}),await x(o.getBoundingClientRect().top-a.getBoundingClientRect().top).toBe(50)}),await i(`rapid clicks and a reversal mid-way end on the last state, at the real content height (long names wrap)`,async()=>{for(let e=0;e<3;e++)await n.click(o);await r(),await x(o).toHaveAttribute(`aria-expanded`,`true`);let e=s(o),i=e.querySelector(`.ds-nav__panel-content`);await x(e.getBoundingClientRect().height).toBe(i.scrollHeight);let a=t.getByRole(`link`,{name:`월별 에너지 사용량 비교 리포트`});await x(a.getBoundingClientRect().height).toBeGreaterThan(32),await x(a.getBoundingClientRect().bottom).toBeLessThanOrEqual(e.getBoundingClientRect().bottom),await x(t.getByRole(`link`,{name:`에너지 절약`})).toHaveAttribute(`aria-current`,`page`);let{frames:c,full:l}=await y(o,async()=>{o.click(),await new Promise(e=>setTimeout(e,60)),o.click()}),u=c.slice(1).map((e,t)=>Math.abs(e.height-c[t].height));await x(Math.min(...c.map(e=>e.height))).toBeGreaterThan(0),await x(Math.max(...u)).toBeLessThan(l*.45),await r(),await x(o).toHaveAttribute(`aria-expanded`,`true`),await x(e.getBoundingClientRect().height).toBe(i.scrollHeight)}),await i(`closing while a link inside has focus returns focus to the group button`,async()=>{t.getByRole(`link`,{name:`사용량`}).focus(),o.click(),await C(()=>x(o).toHaveAttribute(`aria-expanded`,`false`)),await x(o).toHaveFocus(),await x(s(o).inert).toBe(!0),await r()})}},M={name:`Accessibility`,render:()=>(0,b.jsxs)(f,{"aria-label":`주 메뉴`,style:{width:240},children:[(0,b.jsx)(m,{label:`에너지`,icon:(0,b.jsx)(o,{}),defaultExpanded:!0,children:(0,b.jsx)(_,{href:`#usage`,selected:!0,children:`사용량`})}),(0,b.jsx)(g,{href:`#report`,icon:(0,b.jsx)(o,{}),children:`리포트`})]}),play:async({canvas:e})=>{await x(e.getByRole(`navigation`,{name:`주 메뉴`})).toBeInTheDocument(),await x(e.getAllByRole(`list`)).toHaveLength(2);let t=e.getByRole(`button`,{name:`에너지`});await x(t).toHaveAttribute(`aria-expanded`,`true`),await x(document.getElementById(t.getAttribute(`aria-controls`)??``)).toBeInTheDocument(),await x(e.getByRole(`link`,{name:`사용량`})).toHaveAttribute(`aria-current`,`page`)}},N=[`Overview`,`ParentMatrix`,`LinkMatrix`,`ChildMatrix`,`Interaction`,`Accessibility`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: "Overview",
  render: () => <Navigation aria-label="주 메뉴" style={{
    width: 240
  }}>\r
      <NavGroup label="1뎁스명" icon={<ListIcon />}>\r
        <NavChild href="#a">2뎁스명</NavChild>\r
      </NavGroup>\r
      <NavGroup label="1뎁스명" icon={<ListIcon />} defaultExpanded>\r
        <NavChild href="#b">2뎁스명</NavChild>\r
        <NavChild href="#c">2뎁스명</NavChild>\r
        <NavChild href="#d" selected>\r
          2뎁스명\r
        </NavChild>\r
      </NavGroup>\r
      <NavLink href="#e" icon={<ListIcon />}>\r
        1뎁스명\r
      </NavLink>\r
      <NavLink href="#f" icon={<ListIcon />} selected>\r
        1뎁스명\r
      </NavLink>\r
    </Navigation>
}`,...T.parameters?.docs?.source},description:{story:`주요 종류와 크기, 구성 방식을 한눈에 비교합니다.`,...T.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: "Menu Groups",
  render: () => <FigmaMatrix cellWidth={200} columns={STATES.map(s => s)} rows={[false, true].map(expanded => ({
    label: expanded ? 'Expanded' : 'Collapsed',
    cells: STATES.map(state => ({
      figma: \`State=\${state}, Expanded=\${expanded ? 'True' : 'False'}\`,
      node: <NavParentItem icon={<ListIcon />} expanded={expanded} className={pseudo(state)}>\r
              1뎁스명\r
            </NavParentItem>
    }))
  }))} />
}`,...O.parameters?.docs?.source},description:{story:`펼칠 수 있는 메뉴 그룹의 상태를 비교합니다.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: "Links",
  render: () => <FigmaMatrix cellWidth={200} columns={STATES.map(s => s)} rows={(['Unselected', 'Selected'] as const).map(variant => ({
    label: variant,
    cells: STATES.map(state => ({
      figma: \`State=\${state}, Variant=\${variant}\`,
      node: <NavLink href="#" icon={<ListIcon />} selected={variant === 'Selected'} className={pseudo(state)}>\r
              1뎁스명\r
            </NavLink>
    }))
  }))} />
}`,...k.parameters?.docs?.source},description:{story:`페이지로 바로 이동하는 메뉴 링크의 상태를 비교합니다.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: "Submenu",
  render: () => <FigmaMatrix cellWidth={200} columns={STATES.map(s => s)} rows={(['Unselected', 'Selected'] as const).map(variant => ({
    label: variant,
    cells: STATES.map(state => ({
      figma: \`State=\${state}, Variant=\${variant}\`,
      node: <NavChild href="#" selected={variant === 'Selected'} className={pseudo(state)}>\r
              2뎁스명\r
            </NavChild>
    }))
  }))} />
}`,...A.parameters?.docs?.source},description:{story:`하위 메뉴의 기본·선택 상태를 비교합니다.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: "Interaction",
  args: {
    onExpandedChange: fn()
  },
  render: args => <Navigation aria-label="주 메뉴" style={{
    width: 240
  }}>\r
      <NavGroup label="설정" icon={<ListIcon />} onExpandedChange={args.onExpandedChange}>\r
        <NavChild href="#profile">프로필</NavChild>\r
        <NavChild href="#alerts">알림</NavChild>\r
      </NavGroup>\r
      <NavGroup label="에너지 관리" icon={<ListIcon />}>\r
        <NavChild href="#usage">사용량</NavChild>\r
        <NavChild href="#saving" selected>\r
          에너지 절약\r
        </NavChild>\r
        <NavChild href="#report">월별 에너지 사용량 비교 리포트</NavChild>\r
      </NavGroup>\r
      <NavLink href="#home" icon={<ListIcon />}>\r
        대시보드\r
      </NavLink>\r
    </Navigation>,
  play: async ({
    args,
    canvas,
    userEvent,
    step
  }) => {
    const group = canvas.getByRole('button', {
      name: '설정'
    });
    const energy = canvas.getByRole('button', {
      name: '에너지 관리'
    });
    const panelOf = (button: HTMLElement) => button.closest('.ds-nav__group')!.querySelector<HTMLElement>('.ds-nav__panel')!;
    await step('collapsed: children are hidden and take no space', async () => {
      await expect(group).toHaveAttribute('aria-expanded', 'false');
      await expect(canvas.queryByRole('link', {
        name: '프로필'
      })).not.toBeInTheDocument();
      await expect(panelOf(group).getBoundingClientRect().height).toBe(0);
      // Figma LNB: entries 6px apart — the next group button starts 44 + 6 below this one
      await expect(energy.getBoundingClientRect().top - group.getBoundingClientRect().top).toBe(50);
    });
    await step('Enter expands: the list grows to its height, the entries below move down with it, the caret turns', async () => {
      group.focus();
      const {
        frames,
        full
      } = await recordGroup(group, () => userEvent.keyboard('{Enter}'));
      await expect(group).toHaveAttribute('aria-expanded', 'true');
      await expect(group).toHaveFocus();
      await expect(args.onExpandedChange).toHaveBeenLastCalledWith(true);
      await expect(frames.filter(f => f.height > 0.5 && f.height < full - 0.5).length).toBeGreaterThanOrEqual(3);
      await expect(frames.filter((f, i) => i && f.height < frames[i - 1].height - 0.01)).toEqual([]);
      await expect(frames.filter(f => Math.abs(f.below - frames[0].below - f.height) > 0.6)).toEqual([]);
      await expect(frames.filter(f => f.angle > 0 && f.angle < 180).length).toBeGreaterThanOrEqual(2);
      await motionSettled();
      await expect(panelOf(group).getBoundingClientRect().height).toBe(full);
      await expect(canvas.getByRole('link', {
        name: '프로필'
      })).toBeVisible();
    });
    await step('Tab moves into the children, skips the closed list of the next group, then reaches the link', async () => {
      await userEvent.tab();
      await expect(canvas.getByRole('link', {
        name: '프로필'
      })).toHaveFocus();
      await userEvent.tab();
      await userEvent.tab();
      await expect(energy).toHaveFocus();
      await userEvent.tab();
      await expect(canvas.getByRole('link', {
        name: '대시보드'
      })).toHaveFocus();
    });
    await step('Space on the group collapses it: the list shrinks to 0, inert at once, hidden only at the end', async () => {
      group.focus();
      const {
        frames
      } = await recordGroup(group, () => userEvent.keyboard(' '));
      await waitFor(() => expect(group).toHaveAttribute('aria-expanded', 'false'));
      const closing = frames.filter(f => f.inert);
      await expect(closing.filter(f => f.height > 0.5).length).toBeGreaterThanOrEqual(3);
      await expect(closing.filter(f => f.height > 0.5 && f.visibility !== 'visible')).toEqual([]);
      await expect(frames.at(-1)).toMatchObject({
        height: 0,
        visibility: 'hidden',
        angle: 0,
        inert: true
      });
      await expect(energy.getBoundingClientRect().top - group.getBoundingClientRect().top).toBe(50);
    });
    await step('rapid clicks and a reversal mid-way end on the last state, at the real content height (long names wrap)', async () => {
      for (let i = 0; i < 3; i++) await userEvent.click(energy);
      await motionSettled();
      await expect(energy).toHaveAttribute('aria-expanded', 'true');
      const panel = panelOf(energy);
      const content = panel.querySelector<HTMLElement>('.ds-nav__panel-content')!;
      await expect(panel.getBoundingClientRect().height).toBe(content.scrollHeight);
      const long = canvas.getByRole('link', {
        name: '월별 에너지 사용량 비교 리포트'
      });
      await expect(long.getBoundingClientRect().height).toBeGreaterThan(32);
      await expect(long.getBoundingClientRect().bottom).toBeLessThanOrEqual(panel.getBoundingClientRect().bottom);
      await expect(canvas.getByRole('link', {
        name: '에너지 절약'
      })).toHaveAttribute('aria-current', 'page');
      const {
        frames,
        full
      } = await recordGroup(energy, async () => {
        energy.click();
        await new Promise(resolve => setTimeout(resolve, 60));
        energy.click();
      });
      const steps = frames.slice(1).map((f, i) => Math.abs(f.height - frames[i].height));
      await expect(Math.min(...frames.map(f => f.height))).toBeGreaterThan(0);
      await expect(Math.max(...steps)).toBeLessThan(full * 0.45);
      await motionSettled();
      await expect(energy).toHaveAttribute('aria-expanded', 'true');
      await expect(panel.getBoundingClientRect().height).toBe(content.scrollHeight);
    });
    await step('closing while a link inside has focus returns focus to the group button', async () => {
      const link = canvas.getByRole('link', {
        name: '사용량'
      });
      link.focus();
      energy.click(); // a click that does not move focus (like a controlled close): React commits it in a microtask
      await waitFor(() => expect(energy).toHaveAttribute('aria-expanded', 'false'));
      await expect(energy).toHaveFocus();
      await expect(panelOf(energy).inert).toBe(true);
      await motionSettled();
    });
  }
}`,...j.parameters?.docs?.source},description:{story:`그룹을 누르면 하위 메뉴가 실제 높이만큼 아래로 펼쳐지고 아래 메뉴가 함께 내려가며, 다시 누르면 위로 접힙니다(화살표도 함께 돎).\r
The group button toggles its list (Enter / Space / click); a closed list is skipped by Tab; groups open independently.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: "Accessibility",
  render: () => <Navigation aria-label="주 메뉴" style={{
    width: 240
  }}>\r
      <NavGroup label="에너지" icon={<ListIcon />} defaultExpanded>\r
        <NavChild href="#usage" selected>\r
          사용량\r
        </NavChild>\r
      </NavGroup>\r
      <NavLink href="#report" icon={<ListIcon />}>\r
        리포트\r
      </NavLink>\r
    </Navigation>,
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByRole('navigation', {
      name: '주 메뉴'
    })).toBeInTheDocument();
    await expect(canvas.getAllByRole('list')).toHaveLength(2);
    const group = canvas.getByRole('button', {
      name: '에너지'
    });
    await expect(group).toHaveAttribute('aria-expanded', 'true');
    await expect(document.getElementById(group.getAttribute('aria-controls') ?? '')).toBeInTheDocument();
    await expect(canvas.getByRole('link', {
      name: '사용량'
    })).toHaveAttribute('aria-current', 'page');
  }
}`,...M.parameters?.docs?.source},description:{story:`nav landmark, lists, aria-current for the selected page, aria-expanded / aria-controls on groups.`,...M.parameters?.docs?.description}}}})))()}export{P as i,v as n,T as r,j as t};