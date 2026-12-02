import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{n,t as r}from"./DatePicker-DAkNgzNl.js";import{n as i}from"./iframe-Cz1xIMnm.js";import{r as a,t as o}from"./Field.options-DI9KDT1C.js";var s=t({DateRange:()=>_,Disabled:()=>O,Helper:()=>C,InlineCalendar:()=>v,InlineDateRange:()=>y,InlineKeyboard:()=>N,Invalid:()=>D,KeyboardInteraction:()=>M,Playground:()=>h,Range:()=>T,RangeHoverPreview:()=>A,ReadOnly:()=>k,Required:()=>x,SingleDate:()=>g,Sizes:()=>b,WeekdaysOnly:()=>E,WithMessage:()=>w,WithValue:()=>S,YearMonthSelection:()=>j,__namedExportsOrder:()=>P,default:()=>p}),c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{n(),a(),c=i(),{expect:l,fn:u,waitFor:d,within:f}=__STORYBOOK_MODULE_TEST__,p={title:`Components/DatePicker/DatePicker`,id:`components-datepicker-datepicker`,component:r,tags:[`autodocs`],parameters:{docs:{description:{component:`날짜 또는 기간을 선택합니다. 필드를 누르면 달력이 열리고(input), 달력만 둘 수도 있습니다(inline).`}}},args:{label:`방문일`,defaultFocusedValue:`2026-07-15`,onChange:u(),onRangeChange:u()},argTypes:{variant:{control:`inline-radio`,options:[`input`,`inline`],description:`필드를 눌러 여는 달력(input) 또는 항상 보이는 달력(inline)`},size:{control:`inline-radio`,options:[`sm`,`md`,`lg`],description:`필드 크기(input)`},selectionMode:{control:`inline-radio`,options:[`single`,`range`]},messageType:{control:`inline-radio`,options:o},disabled:{control:`boolean`},readOnly:{control:`boolean`},required:{control:`boolean`},minValue:{control:`text`},maxValue:{control:`text`},placeholder:{control:`text`}}},m=e=>f(e.ownerDocument.body),h={name:`Playground`},g={name:`Single Date`,play:async({canvas:e,canvasElement:t,userEvent:n,args:r})=>{let i=e.getByRole(`button`,{name:/방문일/});await l(i).toHaveTextContent(`YYYY.MM.DD`),await n.click(i);let a=m(t);await n.click(await a.findByRole(`button`,{name:/7월 20일/})),await l(r.onChange).toHaveBeenCalledWith(`2026-07-20`),await d(()=>l(a.queryByRole(`dialog`)).not.toBeInTheDocument()),await l(i).toHaveTextContent(`2026.07.20`),await d(()=>l(i).toHaveFocus())}},_={name:`Date Range`,args:{selectionMode:`range`,label:`이용 기간`},play:async({canvas:e,canvasElement:t,userEvent:n,args:r})=>{let i=e.getByRole(`button`,{name:/이용 기간/});await l(i).toHaveTextContent(`YYYY.MM.DD ~ YYYY.MM.DD`),await n.click(i);let a=m(t);await n.click(await a.findByRole(`button`,{name:/7월 16일/})),await l(a.getByRole(`dialog`)).toBeInTheDocument(),await n.click(a.getByRole(`button`,{name:/7월 10일/})),await l(r.onRangeChange).toHaveBeenLastCalledWith({start:`2026-07-10`,end:`2026-07-16`}),await d(()=>l(a.queryByRole(`dialog`)).not.toBeInTheDocument()),await l(i).toHaveTextContent(`2026.07.10 ~ 2026.07.16`)}},v={name:`Inline Calendar`,args:{variant:`inline`},play:async({canvas:e,userEvent:t,args:n})=>{await t.click(e.getByRole(`button`,{name:/7월 20일/})),await l(n.onChange).toHaveBeenCalledWith(`2026-07-20`),await l(e.queryByRole(`button`,{name:/방문일/})).not.toBeInTheDocument()}},y={name:`Inline Date Range`,args:{variant:`inline`,selectionMode:`range`,label:`이용 기간`},play:async({canvas:e,userEvent:t,args:n})=>{await t.click(e.getByRole(`button`,{name:/7월 16일/})),await t.click(e.getByRole(`button`,{name:/7월 10일/})),await l(n.onRangeChange).toHaveBeenLastCalledWith({start:`2026-07-10`,end:`2026-07-16`}),await t.click(e.getByRole(`button`,{name:/7월 20일/})),await t.click(e.getByRole(`button`,{name:/7월 20일/})),await l(n.onRangeChange).toHaveBeenLastCalledWith({start:`2026-07-20`,end:`2026-07-20`})}},b={render:e=>(0,c.jsxs)(`div`,{style:{display:`grid`,gap:24,width:320},children:[(0,c.jsx)(r,{...e,size:`sm`,label:`sm`}),(0,c.jsx)(r,{...e,size:`md`,label:`md`}),(0,c.jsx)(r,{...e,size:`lg`,label:`lg`})]})},x={args:{required:!0}},S={name:`Selected Date`,args:{defaultValue:`2026-07-30`}},C={name:`Helper Text`,args:{message:`날짜를 선택해 주세요.`}},w={name:`Status Message`,args:{message:`예약 가능한 날짜를 확인해 주세요.`,messageType:`info`}},T={name:`Date Limits`,args:{minValue:`2026-07-06`,maxValue:`2026-07-24`,defaultOpen:!0},parameters:{docs:{story:{inline:!1,height:`360px`}}}},E={name:`Disabled Dates`,parameters:{docs:{story:{inline:!1,height:`360px`}}},args:{defaultOpen:!0,isDateUnavailable:e=>[0,6].includes(new Date(e+`T12:00:00`).getDay())}},D={name:`Error`,args:{invalid:!0,message:`예약할 수 없는 날짜예요.`}},O={args:{disabled:!0},play:async({canvas:e,canvasElement:t,userEvent:n})=>{let r=e.getByRole(`button`,{name:/방문일/});await l(r).toBeDisabled(),await n.click(r),await d(()=>l(m(t).queryByRole(`dialog`)).not.toBeInTheDocument())}},k={name:`Read Only`,args:{readOnly:!0,defaultValue:`2026-07-30`},play:async({canvas:e,canvasElement:t,userEvent:n})=>{let r=e.getByRole(`button`,{name:/방문일/});await l(r).toHaveTextContent(`2026.07.30`),await l(r).toHaveAccessibleDescription(/읽기 전용/),await n.click(r),await d(()=>l(m(t).queryByRole(`dialog`)).not.toBeInTheDocument()),await l(r.querySelector(`.ds-date-picker__icon`)).toBeNull()}},A={name:`Range Hover Preview`,args:{variant:`inline`,selectionMode:`range`,label:`이용 기간`},play:async({canvas:e,canvasElement:t,userEvent:n,args:r})=>{await n.click(e.getByRole(`button`,{name:/7월 10일/})),await n.hover(e.getByRole(`button`,{name:/7월 16일/})),await l(t.querySelector(`.ds-calendar--preview`)).toBeInTheDocument(),await l(t.querySelector(`[data-date="2026-07-13"]`)).toHaveAttribute(`data-selected`),await l(r.onRangeChange).not.toHaveBeenCalled()}},j={name:`Year / Month Selection`,args:{variant:`inline`},play:async({canvas:e,canvasElement:t,userEvent:n})=>{let r=f(t.ownerDocument.body),i=e.getByRole(`button`,{name:/연도/});await l(i.getBoundingClientRect().height).toBe(32),await l(getComputedStyle(i).fontSize).toBe(`14px`),await l(i).toHaveAttribute(`data-variant`,`primary`),await l(getComputedStyle(i).color).toBe(`rgb(64, 75, 93)`),await l(getComputedStyle(i.querySelector(`.ds-button__icon`)).color).toBe(`rgb(119, 129, 145)`),await n.click(e.getByRole(`button`,{name:/연도/})),await l(i).toHaveAttribute(`data-pressed`);let a=getComputedStyle(i);await l(a.getPropertyValue(`--ds-button-bg`).trim()).toBe(a.getPropertyValue(`--ds-button-bg-pressed`).trim()),await n.click(await r.findByRole(`option`,{name:`2028년`})),await n.click(e.getByRole(`button`,{name:/월 월$/})),await n.click(await r.findByRole(`option`,{name:`2월`})),await l(e.getByRole(`button`,{name:/2028년 2월 29일/})).toBeInTheDocument()}},M={name:`Keyboard Interaction`,play:async({canvas:e,canvasElement:t,userEvent:n,args:r})=>{let i=e.getByRole(`button`,{name:/방문일/}),a=m(t);i.focus(),await n.keyboard(`{ArrowDown}`),await a.findByRole(`dialog`),await d(()=>l(a.getByRole(`button`,{name:/7월 15일/})).toHaveFocus()),await n.keyboard(`{ArrowRight}{Enter}`),await l(r.onChange).toHaveBeenCalledWith(`2026-07-16`),await d(()=>l(a.queryByRole(`dialog`)).not.toBeInTheDocument()),await d(()=>l(i).toHaveFocus()),await n.keyboard(`{Enter}`),await a.findByRole(`dialog`),await n.keyboard(`{Escape}`),await d(()=>l(a.queryByRole(`dialog`)).not.toBeInTheDocument()),await d(()=>l(i).toHaveFocus()),await l(r.onChange).toHaveBeenCalledTimes(1)}},N={name:`Inline Keyboard`,args:{variant:`inline`},play:async({canvas:e,userEvent:t,args:n})=>{e.getByRole(`button`,{name:/7월 15일/}).focus(),await t.keyboard(`{ArrowRight}{Enter}`),await l(n.onChange).toHaveBeenCalledWith(`2026-07-16`);let r=e.getByRole(`button`,{name:/연도/});r.focus(),await t.keyboard(`{ArrowDown}{Escape}`),await d(()=>l(r).toHaveFocus())}},P=[`Playground`,`SingleDate`,`DateRange`,`InlineCalendar`,`InlineDateRange`,`Sizes`,`Required`,`WithValue`,`Helper`,`WithMessage`,`Range`,`WeekdaysOnly`,`Invalid`,`Disabled`,`ReadOnly`,`RangeHoverPreview`,`YearMonthSelection`,`KeyboardInteraction`,`InlineKeyboard`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Playground'
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Single Date',
  play: async ({
    canvas,
    canvasElement,
    userEvent,
    args
  }) => {
    const trigger = canvas.getByRole('button', {
      name: /방문일/
    });
    await expect(trigger).toHaveTextContent('YYYY.MM.DD');
    await userEvent.click(trigger);
    const body = calendar(canvasElement);
    await userEvent.click(await body.findByRole('button', {
      name: /7월 20일/
    }));
    await expect(args.onChange).toHaveBeenCalledWith('2026-07-20');
    await waitFor(() => expect(body.queryByRole('dialog')).not.toBeInTheDocument());
    await expect(trigger).toHaveTextContent('2026.07.20');
    await waitFor(() => expect(trigger).toHaveFocus());
  }
}`,...g.parameters?.docs?.source},description:{story:`필드를 누르면 달력이 열리고, 날짜를 고르면 필드에 표시된 뒤 닫힙니다. 포커스는 필드로 돌아옵니다.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'Date Range',
  args: {
    selectionMode: 'range',
    label: '이용 기간'
  },
  play: async ({
    canvas,
    canvasElement,
    userEvent,
    args
  }) => {
    const trigger = canvas.getByRole('button', {
      name: /이용 기간/
    });
    await expect(trigger).toHaveTextContent('YYYY.MM.DD ~ YYYY.MM.DD');
    await userEvent.click(trigger);
    const body = calendar(canvasElement);
    await userEvent.click(await body.findByRole('button', {
      name: /7월 16일/
    }));
    await expect(body.getByRole('dialog')).toBeInTheDocument();
    await userEvent.click(body.getByRole('button', {
      name: /7월 10일/
    }));
    await expect(args.onRangeChange).toHaveBeenLastCalledWith({
      start: '2026-07-10',
      end: '2026-07-16'
    });
    await waitFor(() => expect(body.queryByRole('dialog')).not.toBeInTheDocument());
    await expect(trigger).toHaveTextContent('2026.07.10 ~ 2026.07.16');
  }
}`,..._.parameters?.docs?.source},description:{story:`시작일과 종료일을 고르면 "시작일 ~ 종료일"로 표시되고 닫힙니다.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Inline Calendar',
  args: {
    variant: 'inline'
  },
  play: async ({
    canvas,
    userEvent,
    args
  }) => {
    await userEvent.click(canvas.getByRole('button', {
      name: /7월 20일/
    }));
    await expect(args.onChange).toHaveBeenCalledWith('2026-07-20');
    await expect(canvas.queryByRole('button', {
      name: /방문일/
    })).not.toBeInTheDocument();
  }
}`,...v.parameters?.docs?.source},description:{story:`달력만 보여 줍니다. 기존 Calendar와 같은 달력입니다.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Inline Date Range',
  args: {
    variant: 'inline',
    selectionMode: 'range',
    label: '이용 기간'
  },
  play: async ({
    canvas,
    userEvent,
    args
  }) => {
    await userEvent.click(canvas.getByRole('button', {
      name: /7월 16일/
    }));
    await userEvent.click(canvas.getByRole('button', {
      name: /7월 10일/
    }));
    await expect(args.onRangeChange).toHaveBeenLastCalledWith({
      start: '2026-07-10',
      end: '2026-07-16'
    });
    await userEvent.click(canvas.getByRole('button', {
      name: /7월 20일/
    }));
    await userEvent.click(canvas.getByRole('button', {
      name: /7월 20일/
    }));
    await expect(args.onRangeChange).toHaveBeenLastCalledWith({
      start: '2026-07-20',
      end: '2026-07-20'
    });
  }
}`,...y.parameters?.docs?.source},description:{story:`달력만 두고 기간을 고릅니다. 앞선 날짜를 두 번째로 고르면 순서대로 정렬하고, 같은 날짜를 두 번 고르면 하루짜리 기간이 됩니다.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: args => <div style={{
    display: 'grid',
    gap: 24,
    width: 320
  }}>\r
  <DatePicker {...args} size="sm" label="sm" />\r
  <DatePicker {...args} size="md" label="md" />\r
  <DatePicker {...args} size="lg" label="lg" />\r
</div>
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    required: true
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Selected Date',
  args: {
    defaultValue: '2026-07-30'
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'Helper Text',
  args: {
    message: '날짜를 선택해 주세요.'
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'Status Message',
  args: {
    message: '예약 가능한 날짜를 확인해 주세요.',
    messageType: 'info'
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: 'Date Limits',
  args: {
    minValue: '2026-07-06',
    maxValue: '2026-07-24',
    defaultOpen: true
  },
  parameters: {
    docs: {
      story: {
        inline: false,
        height: '360px'
      }
    }
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'Disabled Dates',
  parameters: {
    docs: {
      story: {
        inline: false,
        height: '360px'
      }
    }
  },
  args: {
    defaultOpen: true,
    isDateUnavailable: (iso: string) => [0, 6].includes(new Date(iso + 'T12:00:00').getDay())
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'Error',
  args: {
    invalid: true,
    message: '예약할 수 없는 날짜예요.'
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  },
  play: async ({
    canvas,
    canvasElement,
    userEvent
  }) => {
    const trigger = canvas.getByRole('button', {
      name: /방문일/
    });
    await expect(trigger).toBeDisabled();
    await userEvent.click(trigger);
    await waitFor(() => expect(calendar(canvasElement).queryByRole('dialog')).not.toBeInTheDocument());
  }
}`,...O.parameters?.docs?.source},description:{story:`비활성 필드는 누르거나 키보드로 열 수 없습니다.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Read Only',
  args: {
    readOnly: true,
    defaultValue: '2026-07-30'
  },
  play: async ({
    canvas,
    canvasElement,
    userEvent
  }) => {
    const trigger = canvas.getByRole('button', {
      name: /방문일/
    });
    await expect(trigger).toHaveTextContent('2026.07.30');
    await expect(trigger).toHaveAccessibleDescription(/읽기 전용/);
    await userEvent.click(trigger);
    await waitFor(() => expect(calendar(canvasElement).queryByRole('dialog')).not.toBeInTheDocument());
    await expect(trigger.querySelector('.ds-date-picker__icon')).toBeNull();
  }
}`,...k.parameters?.docs?.source},description:{story:`읽기 전용은 값만 보여 주고 달력이 열리지 않습니다(달력 아이콘 없음).`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Range Hover Preview',
  args: {
    variant: 'inline',
    selectionMode: 'range',
    label: '이용 기간'
  },
  play: async ({
    canvas,
    canvasElement,
    userEvent,
    args
  }) => {
    await userEvent.click(canvas.getByRole('button', {
      name: /7월 10일/
    }));
    await userEvent.hover(canvas.getByRole('button', {
      name: /7월 16일/
    }));
    await expect(canvasElement.querySelector('.ds-calendar--preview')).toBeInTheDocument();
    await expect(canvasElement.querySelector('[data-date="2026-07-13"]')).toHaveAttribute('data-selected');
    await expect(args.onRangeChange).not.toHaveBeenCalled();
  }
}`,...A.parameters?.docs?.source},description:{story:`시작일을 고른 뒤 마우스를 올리거나 키보드로 이동하면 임시 범위가 보입니다.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Year / Month Selection',
  args: {
    variant: 'inline'
  },
  play: async ({
    canvas,
    canvasElement,
    userEvent
  }) => {
    const body = within(canvasElement.ownerDocument.body);
    // The calendar retains its Select behavior while sharing TextButton md typography and spacing.
    const year = canvas.getByRole('button', {
      name: /연도/
    });
    await expect(year.getBoundingClientRect().height).toBe(32);
    await expect(getComputedStyle(year).fontSize).toBe('14px');
    // Figma date-picker_header (2026-10-27): button_text Type=Primary — label colors/button_text/primary/label/default, icon primary/icon/default.
    await expect(year).toHaveAttribute('data-variant', 'primary');
    await expect(getComputedStyle(year).color).toBe('rgb(64, 75, 93)');
    await expect(getComputedStyle(year.querySelector('.ds-button__icon')!).color).toBe('rgb(119, 129, 145)');
    await userEvent.click(canvas.getByRole('button', {
      name: /연도/
    }));
    await expect(year).toHaveAttribute('data-pressed');
    const pressedStyle = getComputedStyle(year);
    await expect(pressedStyle.getPropertyValue('--ds-button-bg').trim()).toBe(pressedStyle.getPropertyValue('--ds-button-bg-pressed').trim());
    await userEvent.click(await body.findByRole('option', {
      name: '2028년'
    }));
    await userEvent.click(canvas.getByRole('button', {
      name: /월 월$/
    }));
    await userEvent.click(await body.findByRole('option', {
      name: '2월'
    }));
    await expect(canvas.getByRole('button', {
      name: /2028년 2월 29일/
    })).toBeInTheDocument();
  }
}`,...j.parameters?.docs?.source},description:{story:`연도와 월을 각각 골라 이동합니다.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Keyboard Interaction',
  play: async ({
    canvas,
    canvasElement,
    userEvent,
    args
  }) => {
    const trigger = canvas.getByRole('button', {
      name: /방문일/
    });
    const body = calendar(canvasElement);
    trigger.focus();
    await userEvent.keyboard('{ArrowDown}');
    await body.findByRole('dialog');
    await waitFor(() => expect(body.getByRole('button', {
      name: /7월 15일/
    })).toHaveFocus());
    await userEvent.keyboard('{ArrowRight}{Enter}');
    await expect(args.onChange).toHaveBeenCalledWith('2026-07-16');
    await waitFor(() => expect(body.queryByRole('dialog')).not.toBeInTheDocument());
    await waitFor(() => expect(trigger).toHaveFocus());
    await userEvent.keyboard('{Enter}');
    await body.findByRole('dialog');
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(body.queryByRole('dialog')).not.toBeInTheDocument());
    await waitFor(() => expect(trigger).toHaveFocus());
    await expect(args.onChange).toHaveBeenCalledTimes(1);
  }
}`,...M.parameters?.docs?.source},description:{story:`필드: Enter · Space · ↓로 열고, 달력 안에서 방향키로 이동해 Enter로 고르면 닫히고 포커스가 필드로 돌아옵니다. Esc는 고르지 않고 닫습니다.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Inline Keyboard',
  args: {
    variant: 'inline'
  },
  play: async ({
    canvas,
    userEvent,
    args
  }) => {
    canvas.getByRole('button', {
      name: /7월 15일/
    }).focus();
    await userEvent.keyboard('{ArrowRight}{Enter}');
    await expect(args.onChange).toHaveBeenCalledWith('2026-07-16');
    const year = canvas.getByRole('button', {
      name: /연도/
    });
    year.focus();
    await userEvent.keyboard('{ArrowDown}{Escape}');
    await waitFor(() => expect(year).toHaveFocus());
  }
}`,...N.parameters?.docs?.source},description:{story:`달력 안 키보드: 방향키로 이동, Enter로 선택, 연도 목록은 ↓로 열고 Esc로 닫습니다.`,...N.parameters?.docs?.description}}}})))()}export{M as a,g as c,y as i,j as l,_ as n,h as o,v as r,A as s,s as t,F as u};