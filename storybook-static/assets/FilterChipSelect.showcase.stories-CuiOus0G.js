import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{n as r}from"./iframe-Cz1xIMnm.js";import{n as i,t as a}from"./TextButton-Cyk0mAIO.js";import{n as o,t as s}from"./motion-BI_pf9me.js";import{i as c,t as l}from"./Badge-Bfqv9BHJ.js";import{n as u,t as d}from"./FilterChipSelect-BWPQRP8R.js";var f=t({AccessibleName:()=>P,Basic:()=>w,Disabled:()=>k,FilterArea:()=>N,Keyboard:()=>O,LabelRule:()=>D,MultipleSelection:()=>T,SingleSelection:()=>E,__namedExportsOrder:()=>F,default:()=>y}),p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{p=n(),u(),i(),c(),s(),m=r(),{expect:h,fn:g,waitFor:_,within:v}=__STORYBOOK_MODULE_TEST__,y={title:`Components/Chip/FilterChipSelect Gallery`,id:`components-chip-filterchipselect-showcase`,tags:[`!manifest`],parameters:{controls:{disable:!0}}},b=[`옵션 1`,`옵션 2`,`옵션 3`,`옵션 4`,`옵션 5`].map((e,t)=>({id:String(t+1),label:e})),x=[`나이대`,`색상`,`성별`,`스타일`],S=(e,t)=>v(e).getByRole(`button`,{name:t}),C=()=>v(document.body).findByRole(`listbox`),w={name:`기본`,render:()=>(0,m.jsx)(`div`,{style:{display:`flex`,gap:4},children:x.map(e=>(0,m.jsx)(d,{label:e,options:b},e))})},T={name:`Multiple Selection`,args:{onChange:g()},render:e=>(0,m.jsxs)(`div`,{style:{display:`flex`,gap:4,minHeight:260},children:[(0,m.jsx)(d,{label:`나이대`,options:b,onChange:e.onChange}),x.slice(1).map(e=>(0,m.jsx)(d,{label:e,options:b},e))]}),play:async({args:e,canvasElement:t,userEvent:n,step:r})=>{let i=()=>S(t,/^나이대/);await r(`기본 열림: the panel opens below the chip, caret up`,async()=>{await n.click(i());let e=await C();await h(e).toHaveAttribute(`aria-multiselectable`,`true`),await h(i()).toHaveAttribute(`aria-expanded`,`true`),await o();let t=i().getBoundingClientRect(),r=e.getBoundingClientRect();await h(Math.round(r.top-t.bottom)).toBe(4),await h(Math.round(r.left)).toBe(Math.round(Math.max(t.left,12))),await h(r.width).toBeGreaterThanOrEqual(160)}),await r(`선택 중: options toggle, the panel stays open, the chip text follows, not applied yet`,async()=>{await n.click(v(await C()).getByRole(`option`,{name:`옵션 2`})),await n.click(v(await C()).getByRole(`option`,{name:`옵션 3`})),await h(await C()).toBeInTheDocument(),await h(i()).toHaveTextContent(`나이대: 옵션 2 외 1개`),await h(i()).not.toHaveAttribute(`data-selected`),await h(e.onChange).not.toHaveBeenCalled()}),await r(`선택 완료: closing applies the choice (Selected look)`,async()=>{await n.keyboard(`{Escape}`),await _(()=>h(v(document.body).queryByRole(`listbox`)).toBeNull()),await h(e.onChange).toHaveBeenLastCalledWith([`2`,`3`]),await h(i()).toHaveAttribute(`data-selected`),await h(i()).toHaveTextContent(`나이대: 옵션 2 외 1개`),await _(()=>h(i()).toHaveFocus())}),await r(`다시 열림 → 다시 선택 중 → 다시 선택 완료`,async()=>{await n.click(i());let r=await C();await h(v(r).getByRole(`option`,{name:`옵션 2`})).toHaveAttribute(`aria-selected`,`true`),await h(i()).toHaveAttribute(`data-selected`),await n.click(v(r).getByRole(`option`,{name:`옵션 5`})),await h(i()).toHaveTextContent(`나이대: 옵션 2 외 2개`),await n.click(t.ownerDocument.body),await _(()=>h(v(document.body).queryByRole(`listbox`)).toBeNull()),await h(e.onChange).toHaveBeenLastCalledWith([`2`,`3`,`5`])}),await r(`선택 해제: turning every option off and closing removes the filter`,async()=>{await n.click(i());for(let e of[`옵션 2`,`옵션 3`,`옵션 5`])await n.click(v(await C()).getByRole(`option`,{name:e}));await n.keyboard(`{Escape}`),await _(()=>h(e.onChange).toHaveBeenLastCalledWith([])),await h(i()).not.toHaveAttribute(`data-selected`),await h(i()).toHaveTextContent(/^나이대$/)})}},E={name:`Single Selection`,args:{onChange:g()},render:e=>(0,m.jsx)(`div`,{style:{minHeight:220},children:(0,m.jsx)(d,{label:`기간`,selectionMode:`single`,options:[{id:`7d`,label:`최근 7일`},{id:`30d`,label:`최근 30일`},{id:`90d`,label:`최근 90일`},{id:`year`,label:`올해`,disabled:!0}],onChange:e.onChange})}),play:async({args:e,canvasElement:t,userEvent:n,step:r})=>{let i=()=>S(t,/^기간/);await r(`the first option "전체" is chosen while no filter is applied`,async()=>{await n.click(i());let e=await C();await h(e).not.toHaveAttribute(`aria-multiselectable`,`true`),await h(v(e).getByRole(`option`,{name:`전체`})).toHaveAttribute(`aria-selected`,`true`),await h(v(e).getByRole(`option`,{name:`올해`})).toHaveAttribute(`aria-disabled`,`true`)}),await r(`choosing applies and closes`,async()=>{await n.click(v(await C()).getByRole(`option`,{name:`최근 30일`})),await _(()=>h(v(document.body).queryByRole(`listbox`)).toBeNull()),await h(e.onChange).toHaveBeenLastCalledWith(`30d`),await h(i()).toHaveAttribute(`data-selected`),await h(i()).toHaveTextContent(`기간: 최근 30일`)}),await r(`"전체" removes the filter`,async()=>{await n.click(i()),await n.click(v(await C()).getByRole(`option`,{name:`전체`})),await _(()=>h(e.onChange).toHaveBeenLastCalledWith(null)),await h(i()).not.toHaveAttribute(`data-selected`),await h(i()).toHaveTextContent(/^기간$/)})}},D={name:`표시 규칙(0 · 1 · 2 · 3개)`,render:()=>(0,m.jsx)(`div`,{style:{display:`flex`,gap:4,minHeight:260},children:(0,m.jsx)(d,{label:`지역`,options:[`서울`,`경기`,`인천`,`부산`].map(e=>({id:e,label:e}))})}),play:async({canvasElement:e,userEvent:t,step:n})=>{let r=()=>S(e,/^지역/),i=async e=>t.click(v(await C()).getByRole(`option`,{name:e}));await n(`0개 → 지역`,async()=>{await h(r()).toHaveTextContent(/^지역$/)}),await n(`1개 → 지역: 서울`,async()=>{await t.click(r()),await i(`서울`),await h(r()).toHaveTextContent(/^지역: 서울$/)}),await n(`2개 → 지역: 서울 외 1개`,async()=>{await i(`경기`),await h(r()).toHaveTextContent(/^지역: 서울 외 1개$/)}),await n(`3개 → 지역: 서울 외 2개`,async()=>{await i(`인천`),await h(r()).toHaveTextContent(/^지역: 서울 외 2개$/)}),await n(`첫 값은 선택 순서가 아니라 옵션 목록 순서: 서울을 빼면 경기 외 1개`,async()=>{await i(`서울`),await h(r()).toHaveTextContent(/^지역: 경기 외 1개$/),await i(`서울`),await h(r()).toHaveTextContent(/^지역: 서울 외 2개$/)}),await n(`해제하면 즉시 갱신, 전부 해제하면 필터명만`,async()=>{await i(`인천`),await i(`경기`),await h(r()).toHaveTextContent(/^지역: 서울$/),await i(`서울`),await h(r()).toHaveTextContent(/^지역$/),await t.keyboard(`{Escape}`),await _(()=>h(v(document.body).queryByRole(`listbox`)).toBeNull()),await h(r()).not.toHaveAttribute(`data-selected`)})}},O={name:`Keyboard`,render:()=>(0,m.jsx)(`div`,{style:{minHeight:240},children:(0,m.jsx)(d,{label:`색상`,options:b})}),play:async({canvasElement:e,userEvent:t})=>{let n=S(e,/^색상/);await t.tab(),await h(n).toHaveFocus(),await t.keyboard(`{ArrowDown}`);let r=await C();await _(()=>h(r.contains(document.activeElement)).toBe(!0)),await t.keyboard(`{ArrowDown}`),await t.keyboard(` `),await h(n).toHaveTextContent(`색상: 옵션 2`),await t.keyboard(`{Escape}`),await _(()=>h(v(document.body).queryByRole(`listbox`)).toBeNull()),await _(()=>h(n).toHaveFocus()),await h(n).toHaveAttribute(`data-selected`)}},k={name:`Disabled`,render:()=>(0,m.jsx)(d,{label:`스타일`,options:b,disabled:!0,defaultValue:[`1`]}),play:async({canvasElement:e,userEvent:t})=>{let n=S(e,/^스타일/);await h(n).toBeDisabled(),await t.click(n),await h(v(document.body).queryByRole(`listbox`)).toBeNull()}},A=[{id:1,name:`냉동기 1호`,building:`101동`,kind:`냉동기`,status:`정상`},{id:2,name:`냉동기 2호`,building:`102동`,kind:`냉동기`,status:`주의`},{id:3,name:`보일러 A`,building:`101동`,kind:`보일러`,status:`정상`},{id:4,name:`보일러 B`,building:`103동`,kind:`보일러`,status:`점검`},{id:5,name:`공조기 1`,building:`102동`,kind:`공조기`,status:`정상`},{id:6,name:`공조기 2`,building:`103동`,kind:`공조기`,status:`주의`},{id:7,name:`펌프 P-01`,building:`101동`,kind:`펌프`,status:`정상`}],j=e=>e.map(e=>({id:e,label:e})),M={정상:`success`,주의:`warning`,점검:`danger`},N={name:`필터 영역`,render:function(){let[e,t]=(0,p.useState)([]),[n,r]=(0,p.useState)([]),[i,o]=(0,p.useState)(null),s=(0,p.useMemo)(()=>A.filter(t=>(!e.length||e.includes(t.building))&&(!n.length||n.includes(t.kind))&&(i==null||t.status===i)),[e,n,i]),c=e.length+n.length+(i==null?0:1);return(0,m.jsxs)(`section`,{"aria-label":`설비 목록`,style:{display:`grid`,gap:12,maxWidth:560,minHeight:360},children:[(0,m.jsxs)(`div`,{role:`group`,"aria-label":`필터`,style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:4},children:[(0,m.jsx)(d,{label:`동`,options:j([`101동`,`102동`,`103동`]),value:e,onChange:t}),(0,m.jsx)(d,{label:`설비 종류`,options:j([`냉동기`,`보일러`,`공조기`,`펌프`]),value:n,onChange:r}),(0,m.jsx)(d,{label:`상태`,selectionMode:`single`,options:j([`정상`,`주의`,`점검`]),value:i,onChange:o}),c>0&&(0,m.jsx)(a,{size:`sm`,onClick:()=>{t([]),r([]),o(null)},children:`필터 초기화`})]}),(0,m.jsxs)(`p`,{role:`status`,style:{margin:0,font:`inherit`,color:`var(--colors-text-tertiary)`},children:[s.length,`개 설비`]}),(0,m.jsx)(`ul`,{"data-results":``,style:{margin:0,padding:0,listStyle:`none`,display:`grid`,gap:4},children:s.map(e=>(0,m.jsxs)(`li`,{style:{display:`flex`,gap:8,alignItems:`center`,color:`var(--colors-text-primary)`},children:[e.name,` · `,e.building,(0,m.jsx)(l,{status:M[e.status],size:`sm`,children:e.status})]},e.id))})]})},play:async({canvasElement:e,userEvent:t,step:n})=>{let r=v(e),i=()=>r.getByRole(`status`);await h(i()).toHaveTextContent(`7개 설비`),await n(`다중: 동 101동 · 103동`,async()=>{await t.click(r.getByRole(`button`,{name:/^동/}));for(let e of[`101동`,`103동`])await t.click(v(await C()).getByRole(`option`,{name:e}));await t.keyboard(`{Escape}`),await _(()=>h(i()).toHaveTextContent(`5개 설비`)),await h(r.getByRole(`button`,{name:/^동/})).toHaveTextContent(`동: 101동 외 1개`)}),await n(`단일: 상태 정상`,async()=>{await t.click(r.getByRole(`button`,{name:/^상태/})),await t.click(v(await C()).getByRole(`option`,{name:`정상`})),await _(()=>h(i()).toHaveTextContent(`3개 설비`))}),await n(`필터 초기화 clears every filter`,async()=>{await t.click(r.getByRole(`button`,{name:`필터 초기화`})),await h(i()).toHaveTextContent(`7개 설비`);for(let e of[/^동/,/^설비 종류/,/^상태/])await h(r.getByRole(`button`,{name:e})).not.toHaveAttribute(`data-selected`)})}},P={name:`Accessible Name`,render:()=>(0,m.jsx)(`div`,{style:{display:`flex`,gap:4,minHeight:260},children:(0,m.jsx)(d,{label:`상태`,options:b})}),play:async({canvasElement:e,userEvent:t})=>{let n=()=>v(e).getByRole(`button`);await h(n()).toHaveAccessibleName(`상태`),await t.click(n()),await t.click(v(await C()).getByRole(`option`,{name:`옵션 2`})),await t.keyboard(`{Escape}`),await _(()=>h(n()).toHaveTextContent(`상태: 옵션 2`)),await h(n()).toHaveAccessibleName(n().textContent.trim())}},F=[`Basic`,`MultipleSelection`,`SingleSelection`,`LabelRule`,`Keyboard`,`Disabled`,`FilterArea`,`AccessibleName`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: '기본',
  render: () => <div style={{
    display: 'flex',
    gap: 4
  }}>\r
      {FIGMA_FILTERS.map(f => <FilterChipSelect key={f} label={f} options={OPTIONS} />)}\r
    </div>
}`,...w.parameters?.docs?.source},description:{story:`조건이 적용되지 않은 필터의 기본 구성입니다.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: "Multiple Selection",
  args: {
    onChange: fn()
  },
  render: args => <div style={{
    display: 'flex',
    gap: 4,
    minHeight: 260
  }}>\r
      <FilterChipSelect label="나이대" options={OPTIONS} onChange={args.onChange} />\r
      {FIGMA_FILTERS.slice(1).map(f => <FilterChipSelect key={f} label={f} options={OPTIONS} />)}\r
    </div>,
  play: async ({
    args,
    canvasElement,
    userEvent,
    step
  }) => {
    const chip = () => chipOf(canvasElement, /^나이대/);
    await step('기본 열림: the panel opens below the chip, caret up', async () => {
      await userEvent.click(chip());
      const lb = await listbox();
      await expect(lb).toHaveAttribute('aria-multiselectable', 'true');
      await expect(chip()).toHaveAttribute('aria-expanded', 'true');
      await motionSettled(); // Rules 09: the panel opens with the reference motion — measure its resting place
      const c = chip().getBoundingClientRect();
      const p = lb.getBoundingClientRect();
      await expect(Math.round(p.top - c.bottom)).toBe(4);
      // Aligned to the chip's start, kept 12px inside the viewport (react-aria overlays, Design System Rules 05).
      await expect(Math.round(p.left)).toBe(Math.round(Math.max(c.left, 12)));
      await expect(p.width).toBeGreaterThanOrEqual(160);
    });
    await step('선택 중: options toggle, the panel stays open, the chip text follows, not applied yet', async () => {
      await userEvent.click(within(await listbox()).getByRole('option', {
        name: '옵션 2'
      }));
      await userEvent.click(within(await listbox()).getByRole('option', {
        name: '옵션 3'
      }));
      await expect(await listbox()).toBeInTheDocument();
      await expect(chip()).toHaveTextContent('나이대: 옵션 2 외 1개');
      await expect(chip()).not.toHaveAttribute('data-selected');
      await expect(args.onChange).not.toHaveBeenCalled();
    });
    await step('선택 완료: closing applies the choice (Selected look)', async () => {
      await userEvent.keyboard('{Escape}');
      await waitFor(() => expect(within(document.body).queryByRole('listbox')).toBeNull());
      await expect(args.onChange).toHaveBeenLastCalledWith(['2', '3']);
      await expect(chip()).toHaveAttribute('data-selected');
      await expect(chip()).toHaveTextContent('나이대: 옵션 2 외 1개');
      await waitFor(() => expect(chip()).toHaveFocus()); // focus returns once the 100ms close motion ends
    });
    await step('다시 열림 → 다시 선택 중 → 다시 선택 완료', async () => {
      await userEvent.click(chip());
      const lb = await listbox();
      await expect(within(lb).getByRole('option', {
        name: '옵션 2'
      })).toHaveAttribute('aria-selected', 'true');
      await expect(chip()).toHaveAttribute('data-selected'); // still applied while reopened
      await userEvent.click(within(lb).getByRole('option', {
        name: '옵션 5'
      }));
      await expect(chip()).toHaveTextContent('나이대: 옵션 2 외 2개');
      await userEvent.click(canvasElement.ownerDocument.body);
      await waitFor(() => expect(within(document.body).queryByRole('listbox')).toBeNull());
      await expect(args.onChange).toHaveBeenLastCalledWith(['2', '3', '5']);
    });
    await step('선택 해제: turning every option off and closing removes the filter', async () => {
      await userEvent.click(chip());
      for (const name of ['옵션 2', '옵션 3', '옵션 5']) await userEvent.click(within(await listbox()).getByRole('option', {
        name
      }));
      await userEvent.keyboard('{Escape}');
      await waitFor(() => expect(args.onChange).toHaveBeenLastCalledWith([]));
      await expect(chip()).not.toHaveAttribute('data-selected');
      await expect(chip()).toHaveTextContent(/^나이대$/);
    });
  }
}`,...T.parameters?.docs?.source},description:{story:`여러 옵션을 선택하고 목록을 닫아 필터를 적용합니다. 전체 해제 동작도 확인합니다.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: "Single Selection",
  args: {
    onChange: fn()
  },
  render: args => <div style={{
    minHeight: 220
  }}>\r
      <FilterChipSelect label="기간" selectionMode="single" options={[{
      id: '7d',
      label: '최근 7일'
    }, {
      id: '30d',
      label: '최근 30일'
    }, {
      id: '90d',
      label: '최근 90일'
    }, {
      id: 'year',
      label: '올해',
      disabled: true
    }]} onChange={args.onChange} />\r
    </div>,
  play: async ({
    args,
    canvasElement,
    userEvent,
    step
  }) => {
    const chip = () => chipOf(canvasElement, /^기간/);
    await step('the first option "전체" is chosen while no filter is applied', async () => {
      await userEvent.click(chip());
      const lb = await listbox();
      await expect(lb).not.toHaveAttribute('aria-multiselectable', 'true');
      await expect(within(lb).getByRole('option', {
        name: '전체'
      })).toHaveAttribute('aria-selected', 'true');
      await expect(within(lb).getByRole('option', {
        name: '올해'
      })).toHaveAttribute('aria-disabled', 'true');
    });
    await step('choosing applies and closes', async () => {
      await userEvent.click(within(await listbox()).getByRole('option', {
        name: '최근 30일'
      }));
      await waitFor(() => expect(within(document.body).queryByRole('listbox')).toBeNull());
      await expect(args.onChange).toHaveBeenLastCalledWith('30d');
      await expect(chip()).toHaveAttribute('data-selected');
      await expect(chip()).toHaveTextContent('기간: 최근 30일');
    });
    await step('"전체" removes the filter', async () => {
      await userEvent.click(chip());
      await userEvent.click(within(await listbox()).getByRole('option', {
        name: '전체'
      }));
      await waitFor(() => expect(args.onChange).toHaveBeenLastCalledWith(null));
      await expect(chip()).not.toHaveAttribute('data-selected');
      await expect(chip()).toHaveTextContent(/^기간$/);
    });
  }
}`,...E.parameters?.docs?.source},description:{story:`Single selection: choosing applies and closes; "전체" removes the filter.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: '표시 규칙(0 · 1 · 2 · 3개)',
  render: () => <div style={{
    display: 'flex',
    gap: 4,
    minHeight: 260
  }}>\r
      <FilterChipSelect label="지역" options={['서울', '경기', '인천', '부산'].map(v => ({
      id: v,
      label: v
    }))} />\r
    </div>,
  play: async ({
    canvasElement,
    userEvent,
    step
  }) => {
    const chip = () => chipOf(canvasElement, /^지역/);
    const pick = async (name: string) => userEvent.click(within(await listbox()).getByRole('option', {
      name
    }));
    await step('0개 → 지역', async () => {
      await expect(chip()).toHaveTextContent(/^지역$/);
    });
    await step('1개 → 지역: 서울', async () => {
      await userEvent.click(chip());
      await pick('서울');
      await expect(chip()).toHaveTextContent(/^지역: 서울$/);
    });
    await step('2개 → 지역: 서울 외 1개', async () => {
      await pick('경기');
      await expect(chip()).toHaveTextContent(/^지역: 서울 외 1개$/);
    });
    await step('3개 → 지역: 서울 외 2개', async () => {
      await pick('인천');
      await expect(chip()).toHaveTextContent(/^지역: 서울 외 2개$/);
    });
    await step('첫 값은 선택 순서가 아니라 옵션 목록 순서: 서울을 빼면 경기 외 1개', async () => {
      await pick('서울');
      await expect(chip()).toHaveTextContent(/^지역: 경기 외 1개$/);
      await pick('서울');
      await expect(chip()).toHaveTextContent(/^지역: 서울 외 2개$/);
    });
    await step('해제하면 즉시 갱신, 전부 해제하면 필터명만', async () => {
      await pick('인천');
      await pick('경기');
      await expect(chip()).toHaveTextContent(/^지역: 서울$/);
      await pick('서울');
      await expect(chip()).toHaveTextContent(/^지역$/);
      await userEvent.keyboard('{Escape}');
      await waitFor(() => expect(within(document.body).queryByRole('listbox')).toBeNull());
      await expect(chip()).not.toHaveAttribute('data-selected');
    });
  }
}`,...D.parameters?.docs?.source},description:{story:`표시 규칙(2026-10-28): 0개 → 필터명, 1개 → "필터명: 값", 2개 이상 → "필터명: 첫 값 외 n개" — 첫 값은 옵션 목록 순서 기준, 해제 · 초기화 시 즉시 갱신.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: "Keyboard",
  render: () => <div style={{
    minHeight: 240
  }}>\r
      <FilterChipSelect label="색상" options={OPTIONS} />\r
    </div>,
  play: async ({
    canvasElement,
    userEvent
  }) => {
    const chip = chipOf(canvasElement, /^색상/);
    await userEvent.tab();
    await expect(chip).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}');
    const lb = await listbox();
    await waitFor(() => expect(lb.contains(document.activeElement)).toBe(true));
    await userEvent.keyboard('{ArrowDown}');
    await userEvent.keyboard(' ');
    await expect(chip).toHaveTextContent('색상: 옵션 2');
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(within(document.body).queryByRole('listbox')).toBeNull());
    await waitFor(() => expect(chip).toHaveFocus()); // focus returns once the 100ms close motion ends
    await expect(chip).toHaveAttribute('data-selected');
  }
}`,...O.parameters?.docs?.source},description:{story:`Keyboard only: Tab to the chip, ↓ opens, arrows move, Space toggles, Esc applies and returns focus to the chip.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: "Disabled",
  render: () => <FilterChipSelect label="스타일" options={OPTIONS} disabled defaultValue={['1']} />,
  play: async ({
    canvasElement,
    userEvent
  }) => {
    const chip = chipOf(canvasElement, /^스타일/);
    await expect(chip).toBeDisabled();
    await userEvent.click(chip);
    await expect(within(document.body).queryByRole('listbox')).toBeNull();
  }
}`,...k.parameters?.docs?.source},description:{story:`Disabled: no panel, not focusable by Tab.`,...k.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: '필터 영역',
  render: function Render() {
    const [buildings, setBuildings] = useState<Key[]>([]);
    const [kinds, setKinds] = useState<Key[]>([]);
    const [status, setStatus] = useState<Key | null>(null);
    const rows = useMemo(() => EQUIPMENT.filter(e => (!buildings.length || buildings.includes(e.building)) && (!kinds.length || kinds.includes(e.kind)) && (status == null || e.status === status)), [buildings, kinds, status]);
    const active = buildings.length + kinds.length + (status == null ? 0 : 1);
    return <section aria-label="설비 목록" style={{
      display: 'grid',
      gap: 12,
      maxWidth: 560,
      minHeight: 360
    }}>\r
        <div role="group" aria-label="필터" style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: 4
      }}>\r
          <FilterChipSelect label="동" options={opts(['101동', '102동', '103동'])} value={buildings} onChange={setBuildings} />\r
          <FilterChipSelect label="설비 종류" options={opts(['냉동기', '보일러', '공조기', '펌프'])} value={kinds} onChange={setKinds} />\r
          <FilterChipSelect label="상태" selectionMode="single" options={opts(['정상', '주의', '점검'])} value={status} onChange={setStatus} />\r
          {active > 0 && <TextButton size="sm" onClick={() => {
          setBuildings([]);
          setKinds([]);
          setStatus(null);
        }}>\r
              필터 초기화\r
            </TextButton>}\r
        </div>\r
        <p role="status" style={{
        margin: 0,
        font: 'inherit',
        color: 'var(--colors-text-tertiary)'
      }}>\r
          {rows.length}개 설비\r
        </p>\r
        <ul data-results="" style={{
        margin: 0,
        padding: 0,
        listStyle: 'none',
        display: 'grid',
        gap: 4
      }}>\r
          {rows.map(e => <li key={e.id} style={{
          display: 'flex',
          gap: 8,
          alignItems: 'center',
          color: 'var(--colors-text-primary)'
        }}>\r
              {e.name} · {e.building}\r
              <Badge status={STATUS_BADGE[e.status]} size="sm">\r
                {e.status}\r
              </Badge>\r
            </li>)}\r
        </ul>\r
      </section>;
  },
  play: async ({
    canvasElement,
    userEvent,
    step
  }) => {
    const canvas = within(canvasElement);
    const count = () => canvas.getByRole('status');
    await expect(count()).toHaveTextContent('7개 설비');
    await step('다중: 동 101동 · 103동', async () => {
      await userEvent.click(canvas.getByRole('button', {
        name: /^동/
      }));
      for (const name of ['101동', '103동']) await userEvent.click(within(await listbox()).getByRole('option', {
        name
      }));
      await userEvent.keyboard('{Escape}');
      await waitFor(() => expect(count()).toHaveTextContent('5개 설비'));
      await expect(canvas.getByRole('button', {
        name: /^동/
      })).toHaveTextContent('동: 101동 외 1개');
    });
    await step('단일: 상태 정상', async () => {
      await userEvent.click(canvas.getByRole('button', {
        name: /^상태/
      }));
      await userEvent.click(within(await listbox()).getByRole('option', {
        name: '정상'
      }));
      await waitFor(() => expect(count()).toHaveTextContent('3개 설비'));
    });
    await step('필터 초기화 clears every filter', async () => {
      await userEvent.click(canvas.getByRole('button', {
        name: '필터 초기화'
      }));
      await expect(count()).toHaveTextContent('7개 설비');
      for (const name of [/^동/, /^설비 종류/, /^상태/]) await expect(canvas.getByRole('button', {
        name
      })).not.toHaveAttribute('data-selected');
    });
  }
}`,...N.parameters?.docs?.source},description:{story:`실제 필터 영역: 동(다중) · 설비 종류(다중) · 상태(단일, "전체") 필터가 목록을 거르고, 결과 수와 "필터 초기화"를 함께 둡니다.\r
The filters are controlled by the screen, so "필터 초기화" clears all of them.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: "Accessible Name",
  render: () => <div style={{
    display: 'flex',
    gap: 4,
    minHeight: 260
  }}>\r
      <FilterChipSelect label="상태" options={OPTIONS} />\r
    </div>,
  play: async ({
    canvasElement,
    userEvent
  }) => {
    const chip = () => within(canvasElement).getByRole('button');
    await expect(chip()).toHaveAccessibleName('상태');
    await userEvent.click(chip());
    await userEvent.click(within(await listbox()).getByRole('option', {
      name: '옵션 2'
    }));
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(chip()).toHaveTextContent('상태: 옵션 2'));
    await expect(chip()).toHaveAccessibleName(chip().textContent!.trim());
  }
}`,...P.parameters?.docs?.source},description:{story:`The chip's accessible name is its visible text — the filter name alone, then "필터명: 값" — never the label twice (WCAG 2.5.3).`,...P.parameters?.docs?.description}}}})))()}export{I as a,E as i,f as n,T as r,N as t};