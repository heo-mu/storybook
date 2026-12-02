import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./DatePicker-CoRv69vk.js";import{n as r}from"./iframe-Cq_5q5OW.js";var i,a,o,s,c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{t(),i=r(),{expect:a,fn:o,waitFor:s,within:c}=__STORYBOOK_MODULE_TEST__,l={title:`Components/DatePicker/Regression`,id:`components-datepicker-regression`,component:n,tags:[`!manifest`],args:{variant:`inline`,label:`기간`,selectionMode:`range`,onRangeChange:o(),onChange:o()}},u={args:{defaultFocusedValue:`2026-12-30`},play:async({canvas:e,canvasElement:t,userEvent:n,args:r})=>{await n.click(e.getByRole(`button`,{name:/12월 30일/})),await n.click(t.querySelector(`.ds-calendar__nav-button[slot="next"]`)),await n.click(e.getByRole(`button`,{name:/2027년 1월 3일/})),await a(r.onRangeChange).toHaveBeenLastCalledWith({start:`2026-12-30`,end:`2027-01-03`})}},d={args:{defaultFocusedValue:`2026-07-10`,isDateUnavailable:e=>e===`2026-07-12`},play:async({canvas:e,userEvent:t,args:n})=>{await t.click(e.getByRole(`button`,{name:/7월 10일/})),await t.click(e.getByRole(`button`,{name:/7월 14일/})),await a(n.onRangeChange).not.toHaveBeenCalled(),await a(e.getByRole(`button`,{name:/7월 12일/})).toHaveAttribute(`aria-disabled`,`true`)}},f={args:{selectionMode:`single`,minValue:`2026-07-06`,maxValue:`2026-08-24`,defaultFocusedValue:`2026-07-15`},play:async({canvas:e,canvasElement:t,userEvent:n})=>{let r=c(t.ownerDocument.body);await n.click(e.getByRole(`button`,{name:/월 월$/}));let i=await r.findByRole(`listbox`);await a(c(i).getAllByRole(`option`)).toHaveLength(2),await a(c(i).queryByRole(`option`,{name:`6월`})).not.toBeInTheDocument(),await n.keyboard(`{Escape}`),await s(()=>a(r.queryByRole(`listbox`)).not.toBeInTheDocument()),await n.click(e.getByRole(`button`,{name:/연도/})),await a(c(await r.findByRole(`listbox`)).getAllByRole(`option`)).toHaveLength(1),await n.click(e.getByText(`기간`)),await s(()=>a(r.queryByRole(`listbox`)).not.toBeInTheDocument())}},p={args:{selectionMode:`single`,defaultFocusedValue:`2028-01-31`},play:async({canvas:e,canvasElement:t,userEvent:n,args:r})=>{e.getByRole(`button`,{name:/1월 31일/}).focus(),await n.keyboard(`{PageDown}{Enter}`),await a(r.onChange).toHaveBeenLastCalledWith(`2028-02-29`),await n.click(e.getByRole(`button`,{name:/연도/})),await n.click(await c(t.ownerDocument.body).findByRole(`option`,{name:`2027년`})),await a(e.queryByRole(`button`,{name:/2월 29일/})).not.toBeInTheDocument(),await n.click(e.getByRole(`button`,{name:/2월 28일/})),await a(r.onChange).toHaveBeenLastCalledWith(`2027-02-28`)}},m={render:()=>(0,i.jsxs)(`div`,{style:{display:`flex`,gap:24},children:[(0,i.jsx)(n,{variant:`inline`,label:`첫 번째`,defaultFocusedValue:`2026-07-15`}),(0,i.jsx)(n,{variant:`inline`,label:`두 번째`,selectionMode:`range`,defaultFocusedValue:`2026-07-15`})]}),play:async({canvas:e,userEvent:t})=>{let n=c(e.getByRole(`application`,{name:/첫 번째/})),r=c(e.getByRole(`application`,{name:/두 번째/}));await t.click(n.getByRole(`button`,{name:/7월 20일/})),await a(r.getByRole(`button`,{name:/7월 20일/})).not.toHaveAttribute(`data-selected`),await t.click(r.getByRole(`button`,{name:/7월 10일/})),await t.click(r.getByRole(`button`,{name:/7월 16일/})),await a(n.getByRole(`button`,{name:/7월 20일/})).toHaveAttribute(`data-selected`)}},h=[`YearBoundary`,`UnavailableGap`,`LimitsAndDismissal`,`LeapAndMonthEnd`,`IndependentInstances`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    defaultFocusedValue: '2026-12-30'
  },
  play: async ({
    canvas,
    canvasElement,
    userEvent,
    args
  }) => {
    await userEvent.click(canvas.getByRole('button', {
      name: /12월 30일/
    }));
    await userEvent.click(canvasElement.querySelector<HTMLButtonElement>('.ds-calendar__nav-button[slot="next"]')!);
    await userEvent.click(canvas.getByRole('button', {
      name: /2027년 1월 3일/
    }));
    await expect(args.onRangeChange).toHaveBeenLastCalledWith({
      start: '2026-12-30',
      end: '2027-01-03'
    });
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    defaultFocusedValue: '2026-07-10',
    isDateUnavailable: (d: string) => d === '2026-07-12'
  },
  play: async ({
    canvas,
    userEvent,
    args
  }) => {
    await userEvent.click(canvas.getByRole('button', {
      name: /7월 10일/
    }));
    await userEvent.click(canvas.getByRole('button', {
      name: /7월 14일/
    }));
    await expect(args.onRangeChange).not.toHaveBeenCalled();
    await expect(canvas.getByRole('button', {
      name: /7월 12일/
    })).toHaveAttribute('aria-disabled', 'true');
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    selectionMode: 'single',
    minValue: '2026-07-06',
    maxValue: '2026-08-24',
    defaultFocusedValue: '2026-07-15'
  },
  play: async ({
    canvas,
    canvasElement,
    userEvent
  }) => {
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole('button', {
      name: /월 월$/
    }));
    const list = await body.findByRole('listbox');
    await expect(within(list).getAllByRole('option')).toHaveLength(2);
    await expect(within(list).queryByRole('option', {
      name: '6월'
    })).not.toBeInTheDocument();
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(body.queryByRole('listbox')).not.toBeInTheDocument());
    await userEvent.click(canvas.getByRole('button', {
      name: /연도/
    }));
    await expect(within(await body.findByRole('listbox')).getAllByRole('option')).toHaveLength(1);
    await userEvent.click(canvas.getByText('기간'));
    await waitFor(() => expect(body.queryByRole('listbox')).not.toBeInTheDocument());
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    selectionMode: 'single',
    defaultFocusedValue: '2028-01-31'
  },
  play: async ({
    canvas,
    canvasElement,
    userEvent,
    args
  }) => {
    const day = canvas.getByRole('button', {
      name: /1월 31일/
    });
    day.focus();
    await userEvent.keyboard('{PageDown}{Enter}');
    await expect(args.onChange).toHaveBeenLastCalledWith('2028-02-29');
    await userEvent.click(canvas.getByRole('button', {
      name: /연도/
    }));
    await userEvent.click(await within(canvasElement.ownerDocument.body).findByRole('option', {
      name: '2027년'
    }));
    await expect(canvas.queryByRole('button', {
      name: /2월 29일/
    })).not.toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', {
      name: /2월 28일/
    }));
    await expect(args.onChange).toHaveBeenLastCalledWith('2027-02-28');
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    gap: 24
  }}>\r
    <DatePicker variant="inline" label="첫 번째" defaultFocusedValue="2026-07-15" />\r
    <DatePicker variant="inline" label="두 번째" selectionMode="range" defaultFocusedValue="2026-07-15" />\r
  </div>,
  play: async ({
    canvas,
    userEvent
  }) => {
    const first = within(canvas.getByRole('application', {
      name: /첫 번째/
    }));
    const second = within(canvas.getByRole('application', {
      name: /두 번째/
    }));
    await userEvent.click(first.getByRole('button', {
      name: /7월 20일/
    }));
    await expect(second.getByRole('button', {
      name: /7월 20일/
    })).not.toHaveAttribute('data-selected');
    await userEvent.click(second.getByRole('button', {
      name: /7월 10일/
    }));
    await userEvent.click(second.getByRole('button', {
      name: /7월 16일/
    }));
    await expect(first.getByRole('button', {
      name: /7월 20일/
    })).toHaveAttribute('data-selected');
  }
}`,...m.parameters?.docs?.source}}}})))()}g();export{m as IndependentInstances,p as LeapAndMonthEnd,f as LimitsAndDismissal,d as UnavailableGap,u as YearBoundary,h as __namedExportsOrder,l as default};