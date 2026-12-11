import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{d as n,l as r}from"./Dialog-BXtYmu_I.js";import{t as i}from"./jsx-runtime-MKhVqBIO.js";import{b as a,z as o}from"./icons-BBhgUJaS.js";import{a as s,i as c,n as l,o as u,r as d,t as f}from"./DropdownMenu-CsRYUKu7.js";import{mr as p,pr as m}from"./iframe-C7glEa0_.js";import{n as h,t as g}from"./motion-BI_pf9me.js";import{r as _,t as v}from"./FigmaMatrix-BfA31yWn.js";import{i as y,n as b,t as x}from"./pseudo-Dvf3Oq_a.js";var S=t({Accessibility:()=>I,Interaction:()=>F,ItemMatrix:()=>M,LineMatrix:()=>N,MenuMatrix:()=>P,Overview:()=>A,Submenu:()=>L,SubmenuEdge:()=>R,__namedExportsOrder:()=>z,default:()=>k});async function C(e,t,n,r){let i=[],a=!0,o=()=>{let n=[...e.querySelectorAll(`.ds-dropdown__popover > .ds-dropdown`)].find(e=>e.classList.contains(`ds-dropdown--sub`)===(t===`sub`));if(n){let e=n.parentElement,t=getComputedStyle(n).transform,r=new DOMMatrix(t===`none`?void 0:t),a=e.getBoundingClientRect();i.push({opacity:Number(getComputedStyle(e).opacity),scale:r.a,x:r.e,y:r.f,left:a.left,top:a.top,entering:e.hasAttribute(`data-entering`),exiting:e.hasAttribute(`data-exiting`)})}a&&requestAnimationFrame(o)};return o(),await r?.(),await new Promise(e=>setTimeout(e,n)),a=!1,i}var w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z;function B(){return(B=e((()=>{n(),u(),p(),o(),_(),g(),y(),w=i(),{expect:T,fn:E,waitFor:D,within:O}=__STORYBOOK_MODULE_TEST__,k={title:`Components/DropdownMenu/Gallery`,id:`components-dropdownmenu-showcase`,tags:[`!manifest`],parameters:{...b,controls:{disable:!0}}},A={name:`Overview`,parameters:{docs:{story:{inline:!1,height:`380px`}}},render:()=>(0,w.jsx)(`div`,{style:{paddingBottom:320},children:(0,w.jsxs)(f,{trigger:(0,w.jsx)(m,{variant:`secondary`,appearance:`outline`,children:`메뉴 열기`}),"aria-label":`작업`,open:!0,children:[(0,w.jsxs)(d,{title:`파일`,children:[(0,w.jsx)(l,{id:`new`,icon:(0,w.jsx)(a,{}),children:`새 폴더`}),(0,w.jsx)(l,{id:`move`,icon:(0,w.jsx)(a,{}),chevron:!0,description:`다른 위치로`,children:`이동`}),(0,w.jsx)(l,{id:`lock`,icon:(0,w.jsx)(a,{}),disabled:!0,children:`잠금`})]}),(0,w.jsx)(c,{}),(0,w.jsx)(l,{id:`delete`,icon:(0,w.jsx)(a,{}),danger:!0,children:`삭제`})]})})},j=[`Default`,`Hover`,`Disabled`,`Alert`],M={name:`Items`,render:()=>(0,w.jsx)(v,{cellWidth:216,columns:[`dropdownmenu_item`],rows:[...j.map(e=>({label:`Content · ${e}`,cells:[{figma:`Type=Content, State=${e}`,node:(0,w.jsx)(r,{"aria-label":e,children:(0,w.jsx)(l,{id:`item`,icon:(0,w.jsx)(a,{}),chevron:!0,disabled:e===`Disabled`,danger:e===`Alert`,className:e===`Hover`?x.hover:void 0,children:`아이템`})})}]})),{label:`Title`,cells:[{figma:`Type=Title, State=None`,node:(0,w.jsx)(`div`,{className:`ds-dropdown__section`,children:(0,w.jsx)(`div`,{className:`ds-dropdown__title`,children:(0,w.jsx)(`span`,{className:`ds-dropdown__title-text`,children:`제목`})})})}]}]})},N={name:`Separator`,render:()=>(0,w.jsx)(v,{cellWidth:224,columns:[`dropdownmenu_line`],rows:[{label:`line`,cells:[{figma:`dropdownmenu_line`,node:(0,w.jsx)(r,{"aria-label":`line`,children:(0,w.jsx)(c,{})})}]}]})},P={name:`Menu`,render:()=>(0,w.jsx)(v,{columns:[`dropdown-menu`],rows:[{label:`dropdown-menu`,cells:[{figma:`menu:dropdown-menu`,node:(0,w.jsxs)(r,{"aria-label":`메뉴`,className:`ds-dropdown`,style:{width:200},children:[(0,w.jsx)(d,{title:`제목`,children:[`a1`,`a2`,`a3`].map(e=>(0,w.jsx)(l,{id:e,icon:(0,w.jsx)(a,{}),children:`아이템`},e))}),(0,w.jsx)(c,{}),[`b1`,`b2`].map(e=>(0,w.jsx)(l,{id:e,icon:(0,w.jsx)(a,{}),children:`아이템`},e)),(0,w.jsx)(l,{id:`b3`,icon:(0,w.jsx)(a,{}),chevron:!0,children:`아이템`}),(0,w.jsx)(c,{}),[`c1`,`c2`,`c3`].map(e=>(0,w.jsx)(l,{id:e,icon:(0,w.jsx)(a,{}),chevron:!0,children:`아이템`},e)),(0,w.jsx)(c,{}),(0,w.jsx)(l,{id:`d1`,icon:(0,w.jsx)(a,{}),chevron:!0,children:`아이템`})]})}]},{label:`dropdown-menu-sub`,cells:[{figma:`sub:dropdown-menu-sub`,node:(0,w.jsxs)(r,{"aria-label":`보조 메뉴`,className:`ds-dropdown`,style:{width:140},children:[[`s1`,`s2`,`s3`].map(e=>(0,w.jsx)(l,{id:e,children:`아이템`},e)),(0,w.jsx)(c,{}),(0,w.jsx)(l,{id:`more`,children:`더보기...`})]})}]}]})},F={name:`Interaction`,args:{onAction:E()},render:e=>(0,w.jsx)(`div`,{style:{paddingBottom:240},children:(0,w.jsxs)(f,{trigger:(0,w.jsx)(m,{children:`정렬`}),"aria-label":`정렬`,onAction:e.onAction,children:[(0,w.jsx)(l,{id:`new`,children:`최신순`}),(0,w.jsx)(l,{id:`old`,disabled:!0,children:`오래된순`}),(0,w.jsx)(l,{id:`name`,children:`이름순`})]})}),play:async({args:e,canvas:t,canvasElement:n,userEvent:r,step:i})=>{let a=O(n.ownerDocument.body),o=t.getByRole(`button`,{name:`정렬`});await i(`click opens the menu with fade + scale from the trigger side (design-system Button as trigger), Escape closes it with fade + shrink`,async()=>{let e=n.ownerDocument,t=await C(e,`main`,260,()=>r.click(o));await a.findByRole(`menu`),await T(o).toHaveAttribute(`aria-expanded`,`true`);let i=t.filter(e=>e.opacity>0);await T(t[0].entering).toBe(!0),await T(i[0].opacity).toBeLessThan(1),await T(i[0].scale).toBeLessThan(1),await T(i[0].scale).toBeGreaterThanOrEqual(.9499),await T(i[0].y).toBeLessThan(0),await T(t.at(-1)).toMatchObject({opacity:1,scale:1,x:0,y:0,entering:!1}),await T(i.filter(e=>e.top!==t.at(-1).top||e.left!==t.at(-1).left)).toEqual([]);let s=(await C(e,`main`,260,()=>r.keyboard(`{Escape}`))).filter(e=>e.exiting);await T(s.filter(e=>e.opacity<1&&e.scale<1&&e.scale>=.9499).length).toBeGreaterThanOrEqual(2),await D(()=>T(a.queryByRole(`menu`)).not.toBeInTheDocument()),await D(()=>T(o).toHaveFocus())}),await i(`ArrowDown opens on the first item, arrows skip the disabled item, Enter activates`,async()=>{await r.keyboard(`{ArrowDown}`),await D(()=>T(a.getByRole(`menuitem`,{name:`최신순`})).toHaveFocus()),await r.keyboard(`{ArrowDown}`),await T(a.getByRole(`menuitem`,{name:`이름순`})).toHaveFocus(),await r.keyboard(`{Enter}`),await D(()=>T(e.onAction).toHaveBeenCalledTimes(1)),await T(e.onAction.mock.calls[0][0]).toBe(`name`),await D(()=>T(a.queryByRole(`menu`)).not.toBeInTheDocument()),await D(()=>T(o).toHaveFocus())}),await i(`ArrowUp opens on the last item, typing jumps to a matching item, an outside click closes`,async()=>{await r.keyboard(`{ArrowUp}`),await D(()=>T(a.getByRole(`menuitem`,{name:`이름순`})).toHaveFocus()),await r.keyboard(`최`),await D(()=>T(a.getByRole(`menuitem`,{name:`최신순`})).toHaveFocus()),await r.click(n.ownerDocument.body),await D(()=>T(a.queryByRole(`menu`)).not.toBeInTheDocument())})}},I={name:`Accessibility`,render:()=>(0,w.jsxs)(r,{"aria-label":`작업`,className:`ds-dropdown`,children:[(0,w.jsx)(d,{title:`편집`,children:(0,w.jsx)(l,{id:`copy`,children:`복사`})}),(0,w.jsx)(c,{}),(0,w.jsx)(l,{id:`del`,danger:!0,children:`삭제`})]}),play:async({canvas:e})=>{await T(e.getByRole(`menu`,{name:`작업`})).toBeInTheDocument(),await T(await e.findByRole(`group`,{name:`편집`})).toBeInTheDocument(),await T(e.getByRole(`menuitem`,{name:`삭제`})).toBeInTheDocument(),await T(e.getByRole(`separator`)).toBeInTheDocument()}},L={name:`하위 메뉴`,args:{onAction:E()},render:e=>(0,w.jsxs)(`div`,{style:{paddingBottom:460},children:[(0,w.jsx)(`style`,{children:`.ds-dropdown.figma-217-6478 { width: 200px; }`}),(0,w.jsxs)(f,{trigger:(0,w.jsx)(m,{variant:`tertiary`,appearance:`outline`,size:`sm`,children:`파일`}),"aria-label":`파일 작업`,className:`figma-217-6478`,children:[(0,w.jsxs)(d,{title:`파일`,children:[(0,w.jsx)(l,{id:`new`,icon:(0,w.jsx)(a,{}),children:`새 폴더`}),(0,w.jsx)(l,{id:`copy`,icon:(0,w.jsx)(a,{}),children:`복제`}),(0,w.jsx)(l,{id:`rename`,icon:(0,w.jsx)(a,{}),children:`이름 바꾸기`})]}),(0,w.jsx)(c,{}),(0,w.jsx)(l,{id:`share`,icon:(0,w.jsx)(a,{}),children:`공유`}),(0,w.jsx)(l,{id:`link`,icon:(0,w.jsx)(a,{}),children:`링크 복사`}),(0,w.jsxs)(s,{id:`export`,label:`내보내기`,icon:(0,w.jsx)(a,{}),onAction:e.onAction,children:[(0,w.jsx)(l,{id:`pdf`,children:`PDF`}),(0,w.jsx)(l,{id:`xlsx`,children:`Excel`}),(0,w.jsx)(l,{id:`csv`,children:`CSV`}),(0,w.jsx)(c,{}),(0,w.jsx)(l,{id:`more`,children:`더보기...`})]}),(0,w.jsx)(c,{}),(0,w.jsxs)(s,{id:`move`,label:`이동`,icon:(0,w.jsx)(a,{}),children:[(0,w.jsx)(l,{id:`docs`,children:`문서`}),(0,w.jsx)(l,{id:`photos`,children:`사진`})]}),(0,w.jsx)(l,{id:`sort`,icon:(0,w.jsx)(a,{}),chevron:!0,children:`정렬`}),(0,w.jsx)(l,{id:`view`,icon:(0,w.jsx)(a,{}),chevron:!0,children:`보기`}),(0,w.jsx)(c,{}),(0,w.jsx)(l,{id:`info`,icon:(0,w.jsx)(a,{}),chevron:!0,children:`정보`})]})]}),play:async({args:e,canvas:t,canvasElement:n,userEvent:r,step:i})=>{let a=n.ownerDocument,o=O(a.body),s=t.getByRole(`button`,{name:`파일`}),c=e=>e.getBoundingClientRect();await i(`the menu opens with the dropdown motion and rests as the Figma panel (200 × 422)`,async()=>{s.focus();let e=await C(a,`main`,260,()=>r.keyboard(`{Enter}`));await D(()=>T(o.getByRole(`menuitem`,{name:`새 폴더`})).toHaveFocus()),await T(e.filter(e=>e.opacity>0&&e.opacity<1&&e.scale<1).length).toBeGreaterThanOrEqual(2),await h();let t=c(o.getByRole(`menu`,{name:`파일`}));await T([t.width,t.height]).toEqual([200,422])}),await i(`→ opens the sub menu beside its item (Figma 217:6478: left = item right = menu right − 4, top = item top)`,async()=>{await r.keyboard(`{ArrowDown}{ArrowDown}{ArrowDown}{ArrowDown}{ArrowDown}`);let e=o.getByRole(`menuitem`,{name:`내보내기`});await T(e).toHaveFocus(),await T(e).toHaveAttribute(`aria-haspopup`,`menu`);let t=await C(a,`sub`,260,()=>r.keyboard(`{ArrowRight}`)),n=await o.findByRole(`menu`,{name:`내보내기`});await D(()=>T(O(n).getByRole(`menuitem`,{name:`PDF`})).toHaveFocus()),await T(e).toHaveAttribute(`aria-expanded`,`true`);let i=t.filter(e=>e.opacity>0);await T(i[0].scale).toBeLessThan(1),await T(i[0].x).toBeLessThan(0),await T(i.filter(e=>e.left!==t.at(-1).left||e.top!==t.at(-1).top)).toEqual([]),await T(getComputedStyle(n).transformOrigin).toBe(`0px 0px`),await h();let s=c(o.getByRole(`menu`,{name:`파일`})),l=c(n),u=c(e);await T([l.left-s.left,l.top-s.top,l.width,l.height]).toEqual([196,222,140,160]),await T(l.left).toBe(Math.floor(u.right)),await T(l.top).toBe(u.top),await T(c(O(n).getByRole(`menuitem`,{name:`PDF`})).top).toBe(u.top+4)}),await i(`← closes it with the motion and returns focus to its item`,async()=>{let e=await C(a,`sub`,260,()=>r.keyboard(`{ArrowLeft}`));await T(e.filter(e=>e.exiting&&e.opacity<1).length).toBeGreaterThanOrEqual(2),await D(()=>T(o.queryByRole(`menu`,{name:`내보내기`})).not.toBeInTheDocument()),await T(o.getByRole(`menuitem`,{name:`내보내기`})).toHaveFocus()}),await i(`another sub menu item opens its own sub menu level with it`,async()=>{await r.keyboard(`{ArrowDown}{ArrowRight}`);let e=await o.findByRole(`menu`,{name:`이동`});await h();let t=o.getByRole(`menuitem`,{name:`이동`});await T(c(e).top).toBe(c(t).top),await T(c(e).left).toBe(Math.floor(c(t).right)),await r.keyboard(`{ArrowLeft}{ArrowUp}`),await D(()=>T(o.queryByRole(`menu`,{name:`이동`})).not.toBeInTheDocument())}),await i(`choosing a sub item calls onAction and closes both menus`,async()=>{await r.keyboard(`{ArrowRight}`),await o.findByRole(`menu`,{name:`내보내기`}),await r.keyboard(`{ArrowDown}{ArrowDown}{Enter}`),await D(()=>T(e.onAction).toHaveBeenCalled()),await T(e.onAction.mock.calls[0][0]).toBe(`csv`),await D(()=>T(o.queryByRole(`menu`)).not.toBeInTheDocument()),await D(()=>T(s).toHaveFocus())}),await i(`left open on the Figma layout: the menu and the 내보내기 sub menu`,async()=>{await r.keyboard(`{Enter}`),await D(()=>T(o.getByRole(`menuitem`,{name:`새 폴더`})).toHaveFocus()),await r.keyboard(`{ArrowDown}{ArrowDown}{ArrowDown}{ArrowDown}{ArrowDown}{ArrowRight}`),await o.findByRole(`menu`,{name:`내보내기`}),await h()})}},R={name:`하위 메뉴 — 화면 가장자리`,render:()=>(0,w.jsx)(`div`,{style:{display:`flex`,justifyContent:`flex-end`,alignItems:`flex-end`,height:`calc(100vh - 32px)`},children:(0,w.jsxs)(f,{trigger:(0,w.jsx)(m,{children:`파일`}),"aria-label":`파일 작업`,children:[(0,w.jsx)(l,{id:`new`,children:`새 폴더`}),(0,w.jsx)(l,{id:`copy`,children:`복제`}),(0,w.jsxs)(s,{id:`export`,label:`내보내기`,children:[(0,w.jsx)(l,{id:`pdf`,children:`PDF`}),(0,w.jsx)(l,{id:`xlsx`,children:`Excel`}),(0,w.jsx)(l,{id:`csv`,children:`CSV`}),(0,w.jsx)(c,{}),(0,w.jsx)(l,{id:`more`,children:`더보기...`})]})]})}),play:async({canvas:e,canvasElement:t,userEvent:n})=>{let r=t.ownerDocument,i=r.defaultView,a=O(r.body);e.getByRole(`button`,{name:`파일`}).focus(),await n.keyboard(`{Enter}`);let o=await a.findByRole(`menuitem`,{name:`내보내기`});await D(()=>T(a.getByRole(`menuitem`,{name:`새 폴더`})).toHaveFocus()),await n.keyboard(`{ArrowDown}{ArrowDown}{ArrowRight}`);let s=await a.findByRole(`menu`,{name:`내보내기`});await D(()=>T(O(s).getByRole(`menuitem`,{name:`PDF`})).toHaveFocus()),await h(),await T(s.parentElement).toHaveAttribute(`data-placement`,`left`),await T(parseFloat(getComputedStyle(s).transformOrigin)).toBe(s.offsetWidth);let c=a.getByRole(`menu`,{name:`파일`}).getBoundingClientRect(),l=s.getBoundingClientRect(),u=o.getBoundingClientRect();await T(l.right).toBeCloseTo(Math.ceil(u.left),1),await T(u.left).toBeCloseTo(c.left+4,1),await T(l.bottom).toBeLessThanOrEqual(i.innerHeight),await T(l.right).toBeLessThanOrEqual(i.innerWidth),await T(l.left).toBeGreaterThanOrEqual(0),await n.keyboard(`{Escape}`),await D(()=>T(a.queryByRole(`menu`,{name:`내보내기`})).not.toBeInTheDocument()),await n.keyboard(`{Escape}`),await D(()=>T(a.queryByRole(`menu`)).not.toBeInTheDocument())}},z=[`Overview`,`ItemMatrix`,`LineMatrix`,`MenuMatrix`,`Interaction`,`Accessibility`,`Submenu`,`SubmenuEdge`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: "Overview",
  parameters: {
    docs: {
      story: {
        inline: false,
        height: '380px'
      }
    }
  },
  render: () => <div style={{
    paddingBottom: 320
  }}>\r
      <DropdownMenu trigger={<Button variant="secondary" appearance="outline">\r
            메뉴 열기\r
          </Button>} aria-label="작업" open>\r
        <DropdownMenuSection title="파일">\r
          <DropdownMenuItem id="new" icon={<FolderSimpleDashedIcon />}>\r
            새 폴더\r
          </DropdownMenuItem>\r
          <DropdownMenuItem id="move" icon={<FolderSimpleDashedIcon />} chevron description="다른 위치로">\r
            이동\r
          </DropdownMenuItem>\r
          <DropdownMenuItem id="lock" icon={<FolderSimpleDashedIcon />} disabled>\r
            잠금\r
          </DropdownMenuItem>\r
        </DropdownMenuSection>\r
        <DropdownMenuSeparator />\r
        <DropdownMenuItem id="delete" icon={<FolderSimpleDashedIcon />} danger>\r
          삭제\r
        </DropdownMenuItem>\r
      </DropdownMenu>\r
    </div>
}`,...A.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: "Items",
  render: () => <FigmaMatrix cellWidth={216} columns={['dropdownmenu_item']} rows={[...ITEM_STATES.map(state => ({
    label: \`Content · \${state}\`,
    cells: [{
      figma: \`Type=Content, State=\${state}\`,
      node: <Menu aria-label={state}>\r
                  <DropdownMenuItem id="item" icon={<FolderSimpleDashedIcon />} chevron disabled={state === 'Disabled'} danger={state === 'Alert'} className={state === 'Hover' ? PSEUDO.hover : undefined}>\r
                    아이템\r
                  </DropdownMenuItem>\r
                </Menu>
    }]
  })), {
    label: 'Title',
    cells: [{
      figma: 'Type=Title, State=None',
      // Figma Type=Title alone: a menu holding only a title is not a valid menu (role=menu needs items), so the
      // cell draws the same section-title markup as static text — the look DropdownMenuSection gives it in a menu.
      node: <div className="ds-dropdown__section">\r
                  <div className="ds-dropdown__title">\r
                    <span className="ds-dropdown__title-text">제목</span>\r
                  </div>\r
                </div>
    }]
  }]} />
}`,...M.parameters?.docs?.source},description:{story:`항목의 크기와 상태별 표현을 비교합니다.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: "Separator",
  render: () => <FigmaMatrix cellWidth={224} columns={['dropdownmenu_line']} rows={[{
    label: 'line',
    cells: [{
      figma: 'dropdownmenu_line',
      node: <Menu aria-label="line">\r
                  <DropdownMenuSeparator />\r
                </Menu>
    }]
  }]} />
}`,...N.parameters?.docs?.source},description:{story:`메뉴 그룹을 구분하는 선입니다.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: "Menu",
  render: () => <FigmaMatrix columns={['dropdown-menu']} rows={[{
    label: 'dropdown-menu',
    cells: [{
      figma: 'menu:dropdown-menu',
      node: <Menu aria-label="메뉴" className="ds-dropdown" style={{
        width: 200
      }}>\r
                  <DropdownMenuSection title="제목">\r
                    {['a1', 'a2', 'a3'].map(id => <DropdownMenuItem key={id} id={id} icon={<FolderSimpleDashedIcon />}>\r
                        아이템\r
                      </DropdownMenuItem>)}\r
                  </DropdownMenuSection>\r
                  <DropdownMenuSeparator />\r
                  {['b1', 'b2'].map(id => <DropdownMenuItem key={id} id={id} icon={<FolderSimpleDashedIcon />}>\r
                      아이템\r
                    </DropdownMenuItem>)}\r
                  <DropdownMenuItem id="b3" icon={<FolderSimpleDashedIcon />} chevron>\r
                    아이템\r
                  </DropdownMenuItem>\r
                  <DropdownMenuSeparator />\r
                  {['c1', 'c2', 'c3'].map(id => <DropdownMenuItem key={id} id={id} icon={<FolderSimpleDashedIcon />} chevron>\r
                      아이템\r
                    </DropdownMenuItem>)}\r
                  <DropdownMenuSeparator />\r
                  <DropdownMenuItem id="d1" icon={<FolderSimpleDashedIcon />} chevron>\r
                    아이템\r
                  </DropdownMenuItem>\r
                </Menu>
    }]
  }, {
    label: 'dropdown-menu-sub',
    cells: [{
      figma: 'sub:dropdown-menu-sub',
      node: <Menu aria-label="보조 메뉴" className="ds-dropdown" style={{
        width: 140
      }}>\r
                  {['s1', 's2', 's3'].map(id => <DropdownMenuItem key={id} id={id}>\r
                      아이템\r
                    </DropdownMenuItem>)}\r
                  <DropdownMenuSeparator />\r
                  <DropdownMenuItem id="more">더보기...</DropdownMenuItem>\r
                </Menu>
    }]
  }]} />
}`,...P.parameters?.docs?.source},description:{story:"Figma `dropdown-menu` (1440:8454) · `dropdown-menu-sub` (1440:8455), the menu panel components added on 2026-10-27:\r\nthe same items, dividers and widths (200px / 140px), checked by `node scripts/verify-figma.mjs dropdown-menu`\r\n(one story holds both sets, so the cells carry the `menu:` / `sub:` figmaPrefix).",...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: "Interaction",
  args: {
    onAction: fn()
  },
  render: args => <div style={{
    paddingBottom: 240
  }}>\r
      <DropdownMenu trigger={<Button>정렬</Button>} aria-label="정렬" onAction={args.onAction}>\r
        <DropdownMenuItem id="new">최신순</DropdownMenuItem>\r
        <DropdownMenuItem id="old" disabled>\r
          오래된순\r
        </DropdownMenuItem>\r
        <DropdownMenuItem id="name">이름순</DropdownMenuItem>\r
      </DropdownMenu>\r
    </div>,
  play: async ({
    args,
    canvas,
    canvasElement,
    userEvent,
    step
  }) => {
    const body = within(canvasElement.ownerDocument.body);
    const trigger = canvas.getByRole('button', {
      name: '정렬'
    });
    await step('click opens the menu with fade + scale from the trigger side (design-system Button as trigger), Escape closes it with fade + shrink', async () => {
      const doc = canvasElement.ownerDocument;
      const show = await recordMenu(doc, 'main', 260, () => userEvent.click(trigger));
      await body.findByRole('menu');
      await expect(trigger).toHaveAttribute('aria-expanded', 'true');
      const visible = show.filter(f => f.opacity > 0);
      // starts small, transparent and 4px towards the trigger above it; ends at rest; the positioned box never moves
      await expect(show[0].entering).toBe(true);
      await expect(visible[0].opacity).toBeLessThan(1);
      await expect(visible[0].scale).toBeLessThan(1);
      await expect(visible[0].scale).toBeGreaterThanOrEqual(0.9499);
      await expect(visible[0].y).toBeLessThan(0);
      await expect(show.at(-1)).toMatchObject({
        opacity: 1,
        scale: 1,
        x: 0,
        y: 0,
        entering: false
      });
      await expect(visible.filter(f => f.top !== show.at(-1)!.top || f.left !== show.at(-1)!.left)).toEqual([]);
      const hide = await recordMenu(doc, 'main', 260, () => userEvent.keyboard('{Escape}'));
      const fading = hide.filter(f => f.exiting);
      await expect(fading.filter(f => f.opacity < 1 && f.scale < 1 && f.scale >= 0.9499).length).toBeGreaterThanOrEqual(2);
      await waitFor(() => expect(body.queryByRole('menu')).not.toBeInTheDocument());
      await waitFor(() => expect(trigger).toHaveFocus());
    });
    await step('ArrowDown opens on the first item, arrows skip the disabled item, Enter activates', async () => {
      await userEvent.keyboard('{ArrowDown}');
      await waitFor(() => expect(body.getByRole('menuitem', {
        name: '최신순'
      })).toHaveFocus());
      await userEvent.keyboard('{ArrowDown}');
      await expect(body.getByRole('menuitem', {
        name: '이름순'
      })).toHaveFocus();
      await userEvent.keyboard('{Enter}');
      // react-aria passes the item key first (a second, undefined argument follows).
      await waitFor(() => expect(args.onAction).toHaveBeenCalledTimes(1));
      await expect(args.onAction.mock.calls[0][0]).toBe('name');
      await waitFor(() => expect(body.queryByRole('menu')).not.toBeInTheDocument());
      await waitFor(() => expect(trigger).toHaveFocus());
    });
    await step('ArrowUp opens on the last item, typing jumps to a matching item, an outside click closes', async () => {
      await userEvent.keyboard('{ArrowUp}');
      await waitFor(() => expect(body.getByRole('menuitem', {
        name: '이름순'
      })).toHaveFocus());
      await userEvent.keyboard('최');
      await waitFor(() => expect(body.getByRole('menuitem', {
        name: '최신순'
      })).toHaveFocus());
      await userEvent.click(canvasElement.ownerDocument.body);
      await waitFor(() => expect(body.queryByRole('menu')).not.toBeInTheDocument());
    });
  }
}`,...F.parameters?.docs?.source},description:{story:`Keyboard: Enter / ArrowDown opens, arrows move (disabled skipped), Enter activates, Escape closes.`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: "Accessibility",
  render: () => <Menu aria-label="작업" className="ds-dropdown">\r
      <DropdownMenuSection title="편집">\r
        <DropdownMenuItem id="copy">복사</DropdownMenuItem>\r
      </DropdownMenuSection>\r
      <DropdownMenuSeparator />\r
      <DropdownMenuItem id="del" danger>\r
        삭제\r
      </DropdownMenuItem>\r
    </Menu>,
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByRole('menu', {
      name: '작업'
    })).toBeInTheDocument();
    // Items appear after React Aria's collection pass (immediate in tests under act(), one render later in the browser).
    await expect(await canvas.findByRole('group', {
      name: '편집'
    })).toBeInTheDocument();
    await expect(canvas.getByRole('menuitem', {
      name: '삭제'
    })).toBeInTheDocument();
    await expect(canvas.getByRole('separator')).toBeInTheDocument();
  }
}`,...I.parameters?.docs?.source},description:{story:`menu / menuitem roles, group label from the section title, separators.`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: '하위 메뉴',
  args: {
    onAction: fn()
  },
  render: args => <div style={{
    paddingBottom: 460
  }}>\r
      {/* DROP-04: the panel width comes from the layout — 200px like the Figma example */}\r
      <style>{'.ds-dropdown.figma-217-6478 { width: 200px; }'}</style>\r
      <DropdownMenu trigger={<Button variant="tertiary" appearance="outline" size="sm">\r
            파일\r
          </Button>} aria-label="파일 작업" className="figma-217-6478">\r
        <DropdownMenuSection title="파일">\r
          <DropdownMenuItem id="new" icon={<FolderSimpleDashedIcon />}>\r
            새 폴더\r
          </DropdownMenuItem>\r
          <DropdownMenuItem id="copy" icon={<FolderSimpleDashedIcon />}>\r
            복제\r
          </DropdownMenuItem>\r
          <DropdownMenuItem id="rename" icon={<FolderSimpleDashedIcon />}>\r
            이름 바꾸기\r
          </DropdownMenuItem>\r
        </DropdownMenuSection>\r
        <DropdownMenuSeparator />\r
        <DropdownMenuItem id="share" icon={<FolderSimpleDashedIcon />}>\r
          공유\r
        </DropdownMenuItem>\r
        <DropdownMenuItem id="link" icon={<FolderSimpleDashedIcon />}>\r
          링크 복사\r
        </DropdownMenuItem>\r
        <DropdownMenuSub id="export" label="내보내기" icon={<FolderSimpleDashedIcon />} onAction={args.onAction}>\r
          <DropdownMenuItem id="pdf">PDF</DropdownMenuItem>\r
          <DropdownMenuItem id="xlsx">Excel</DropdownMenuItem>\r
          <DropdownMenuItem id="csv">CSV</DropdownMenuItem>\r
          <DropdownMenuSeparator />\r
          <DropdownMenuItem id="more">더보기...</DropdownMenuItem>\r
        </DropdownMenuSub>\r
        <DropdownMenuSeparator />\r
        <DropdownMenuSub id="move" label="이동" icon={<FolderSimpleDashedIcon />}>\r
          <DropdownMenuItem id="docs">문서</DropdownMenuItem>\r
          <DropdownMenuItem id="photos">사진</DropdownMenuItem>\r
        </DropdownMenuSub>\r
        <DropdownMenuItem id="sort" icon={<FolderSimpleDashedIcon />} chevron>\r
          정렬\r
        </DropdownMenuItem>\r
        <DropdownMenuItem id="view" icon={<FolderSimpleDashedIcon />} chevron>\r
          보기\r
        </DropdownMenuItem>\r
        <DropdownMenuSeparator />\r
        <DropdownMenuItem id="info" icon={<FolderSimpleDashedIcon />} chevron>\r
          정보\r
        </DropdownMenuItem>\r
      </DropdownMenu>\r
    </div>,
  play: async ({
    args,
    canvas,
    canvasElement,
    userEvent,
    step
  }) => {
    const doc = canvasElement.ownerDocument;
    const body = within(doc.body);
    const trigger = canvas.getByRole('button', {
      name: '파일'
    });
    const rect = (el: Element) => el.getBoundingClientRect();
    await step('the menu opens with the dropdown motion and rests as the Figma panel (200 × 422)', async () => {
      trigger.focus();
      const show = await recordMenu(doc, 'main', 260, () => userEvent.keyboard('{Enter}'));
      await waitFor(() => expect(body.getByRole('menuitem', {
        name: '새 폴더'
      })).toHaveFocus());
      await expect(show.filter(f => f.opacity > 0 && f.opacity < 1 && f.scale < 1).length).toBeGreaterThanOrEqual(2);
      await motionSettled();
      const parent = rect(body.getByRole('menu', {
        name: '파일'
      }));
      await expect([parent.width, parent.height]).toEqual([200, 422]);
    });
    await step('→ opens the sub menu beside its item (Figma 217:6478: left = item right = menu right − 4, top = item top)', async () => {
      await userEvent.keyboard('{ArrowDown}{ArrowDown}{ArrowDown}{ArrowDown}{ArrowDown}');
      const item = body.getByRole('menuitem', {
        name: '내보내기'
      });
      await expect(item).toHaveFocus();
      await expect(item).toHaveAttribute('aria-haspopup', 'menu');
      const show = await recordMenu(doc, 'sub', 260, () => userEvent.keyboard('{ArrowRight}'));
      const sub = await body.findByRole('menu', {
        name: '내보내기'
      });
      await waitFor(() => expect(within(sub).getByRole('menuitem', {
        name: 'PDF'
      })).toHaveFocus());
      await expect(item).toHaveAttribute('aria-expanded', 'true');
      // motion: fades and grows from the item's side (4px towards it); the positioned box stays where it rests
      const visible = show.filter(f => f.opacity > 0);
      await expect(visible[0].scale).toBeLessThan(1);
      await expect(visible[0].x).toBeLessThan(0);
      await expect(visible.filter(f => f.left !== show.at(-1)!.left || f.top !== show.at(-1)!.top)).toEqual([]);
      await expect(getComputedStyle(sub).transformOrigin).toBe('0px 0px');
      await motionSettled();
      const parent = rect(body.getByRole('menu', {
        name: '파일'
      }));
      const box = rect(sub);
      const itemBox = rect(item);
      // Figma: sub 196px right of and 222px below the menu's top-left corner, 140 × 160, its first item 4px below its top.
      // react-aria puts the panel on a whole pixel by flooring the item's right edge — after a whole-pixel menu that is exact.
      await expect([box.left - parent.left, box.top - parent.top, box.width, box.height]).toEqual([196, 222, 140, 160]);
      await expect(box.left).toBe(Math.floor(itemBox.right));
      await expect(box.top).toBe(itemBox.top);
      await expect(rect(within(sub).getByRole('menuitem', {
        name: 'PDF'
      })).top).toBe(itemBox.top + 4);
    });
    await step('← closes it with the motion and returns focus to its item', async () => {
      const hide = await recordMenu(doc, 'sub', 260, () => userEvent.keyboard('{ArrowLeft}'));
      await expect(hide.filter(f => f.exiting && f.opacity < 1).length).toBeGreaterThanOrEqual(2);
      await waitFor(() => expect(body.queryByRole('menu', {
        name: '내보내기'
      })).not.toBeInTheDocument());
      await expect(body.getByRole('menuitem', {
        name: '내보내기'
      })).toHaveFocus();
    });
    await step('another sub menu item opens its own sub menu level with it', async () => {
      await userEvent.keyboard('{ArrowDown}{ArrowRight}');
      const sub = await body.findByRole('menu', {
        name: '이동'
      });
      await motionSettled();
      const item = body.getByRole('menuitem', {
        name: '이동'
      });
      await expect(rect(sub).top).toBe(rect(item).top);
      await expect(rect(sub).left).toBe(Math.floor(rect(item).right));
      await userEvent.keyboard('{ArrowLeft}{ArrowUp}');
      await waitFor(() => expect(body.queryByRole('menu', {
        name: '이동'
      })).not.toBeInTheDocument());
    });
    await step('choosing a sub item calls onAction and closes both menus', async () => {
      await userEvent.keyboard('{ArrowRight}');
      await body.findByRole('menu', {
        name: '내보내기'
      });
      await userEvent.keyboard('{ArrowDown}{ArrowDown}{Enter}');
      await waitFor(() => expect(args.onAction).toHaveBeenCalled());
      await expect(args.onAction.mock.calls[0][0]).toBe('csv');
      await waitFor(() => expect(body.queryByRole('menu')).not.toBeInTheDocument());
      await waitFor(() => expect(trigger).toHaveFocus());
    });
    await step('left open on the Figma layout: the menu and the 내보내기 sub menu', async () => {
      await userEvent.keyboard('{Enter}');
      await waitFor(() => expect(body.getByRole('menuitem', {
        name: '새 폴더'
      })).toHaveFocus());
      await userEvent.keyboard('{ArrowDown}{ArrowDown}{ArrowDown}{ArrowDown}{ArrowDown}{ArrowRight}');
      await body.findByRole('menu', {
        name: '내보내기'
      });
      await motionSettled();
    });
  }
}`,...L.parameters?.docs?.source},description:{story:`2-depth menu laid out like the Figma "dropdown-menu 사용 예시" (217:6478): a 200px menu (title, three items, two items and\r
the sub menu item, three and one chevron items) whose 6th item opens the 140px sub menu. The sub panel starts at the item's\r
right edge — over the parent panel's 4px padding, no gap — with its top level with the item (Figma: 196px right of and\r
222px below the menu's top-left corner). → · Enter open it, ← · Esc close it and return focus to the item, another sub\r
item opens its own sub menu, choosing a sub item calls onAction and closes both. Both menus show and hide with the\r
dropdown motion (Rules 09 "dropdown-menu"); positions are checked at rest. The play ends with the sub menu open.`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: '하위 메뉴 — 화면 가장자리',
  render: () => <div style={{
    display: 'flex',
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    height: 'calc(100vh - 32px)'
  }}>\r
      <DropdownMenu trigger={<Button>파일</Button>} aria-label="파일 작업">\r
        <DropdownMenuItem id="new">새 폴더</DropdownMenuItem>\r
        <DropdownMenuItem id="copy">복제</DropdownMenuItem>\r
        <DropdownMenuSub id="export" label="내보내기">\r
          <DropdownMenuItem id="pdf">PDF</DropdownMenuItem>\r
          <DropdownMenuItem id="xlsx">Excel</DropdownMenuItem>\r
          <DropdownMenuItem id="csv">CSV</DropdownMenuItem>\r
          <DropdownMenuSeparator />\r
          <DropdownMenuItem id="more">더보기...</DropdownMenuItem>\r
        </DropdownMenuSub>\r
      </DropdownMenu>\r
    </div>,
  play: async ({
    canvas,
    canvasElement,
    userEvent
  }) => {
    const doc = canvasElement.ownerDocument;
    const win = doc.defaultView!;
    const body = within(doc.body);
    canvas.getByRole('button', {
      name: '파일'
    }).focus();
    await userEvent.keyboard('{Enter}');
    const item = await body.findByRole('menuitem', {
      name: '내보내기'
    });
    await waitFor(() => expect(body.getByRole('menuitem', {
      name: '새 폴더'
    })).toHaveFocus());
    await userEvent.keyboard('{ArrowDown}{ArrowDown}{ArrowRight}');
    const sub = await body.findByRole('menu', {
      name: '내보내기'
    });
    await waitFor(() => expect(within(sub).getByRole('menuitem', {
      name: 'PDF'
    })).toHaveFocus());
    // measured at rest, after the show motion; it grew from its right edge — the side facing the item it opened beside
    await motionSettled();
    await expect(sub.parentElement).toHaveAttribute('data-placement', 'left');
    await expect(parseFloat(getComputedStyle(sub).transformOrigin)).toBe(sub.offsetWidth);
    const parent = body.getByRole('menu', {
      name: '파일'
    }).getBoundingClientRect();
    const box = sub.getBoundingClientRect();
    const itemBox = item.getBoundingClientRect();
    // flipped: sub panel right = item left = parent left + 4 — react-aria floors the distance from the container's right
    // edge, so the panel ends on the whole pixel at or less than 1px past the item's left edge (ceil) — never a gap
    await expect(box.right).toBeCloseTo(Math.ceil(itemBox.left), 1);
    await expect(itemBox.left).toBeCloseTo(parent.left + 4, 1);
    // shifted into the screen: no part below or right of the viewport
    await expect(box.bottom).toBeLessThanOrEqual(win.innerHeight);
    await expect(box.right).toBeLessThanOrEqual(win.innerWidth);
    await expect(box.left).toBeGreaterThanOrEqual(0);
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(body.queryByRole('menu', {
      name: '내보내기'
    })).not.toBeInTheDocument());
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(body.queryByRole('menu')).not.toBeInTheDocument());
  }
}`,...R.parameters?.docs?.source},description:{story:`The 2-depth menu at the bottom-right corner of the screen: with no room on the right the sub menu opens on the left —\r
still edge to edge with its item, over the parent panel's 4px padding — and moves up to stay inside the screen\r
(react-aria flip · containerPadding 12px). Where there is room it keeps the Figma position (see "하위 메뉴").`,...R.parameters?.docs?.description}}}})))()}export{A as n,B as r,S as t};