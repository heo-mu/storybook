import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{t as r}from"./jsx-runtime-MKhVqBIO.js";import{n as i,t as a}from"./FieldMessage-COxkU196.js";import{Tn as o,wn as s}from"./iframe-C7glEa0_.js";import{n as c,r as l,t as u}from"./FigmaMatrix-BfA31yWn.js";import{i as d,n as f,t as p}from"./pseudo-Dvf3Oq_a.js";import{i as m,n as h,r as g,t as _}from"./helperMessage-DwAdrDjt.js";var v;function y(){return(y=e((()=>{v=e=>()=>{let t=Date.now,n=new Date(`${e}T12:00:00`).getTime();return Date.now=()=>n,()=>{Date.now=t}}})))()}var b=t({Accessibility:()=>R,CalendarMatrix:()=>U,DayMatrix:()=>W,HelperMessage:()=>V,InlineAccessibility:()=>J,InlineInteraction:()=>q,Interaction:()=>I,MessageMatrix:()=>B,NavigationMatrix:()=>K,Open:()=>P,OutsideClick:()=>L,Overview:()=>A,RequiredMark:()=>z,States:()=>F,VariantMatrix:()=>N,__namedExportsOrder:()=>Y,default:()=>k});function x(e,t){let n={size:e,label:`라벨명`,defaultFocusedValue:`2026-07-15`},r={defaultValue:`2026-07-30`};switch(t){case`Default`:return{...n};case`Hover`:return{...n,className:p.hover};case`Focus`:return{...n,...r,className:p.focus,message:`Alert 내용`,messageType:`info`};case`Completed`:return{...n,...r,message:`Alert 내용`,messageType:`success`};case`Error`:return{...n,...r,invalid:!0,message:`Alert 내용`,messageType:`error`};case`Disabled`:return{...n,disabled:!0};case`Read-only`:return{...n,...r,readOnly:!0}}}function S(){let[e,t]=(0,w.useState)(null);return(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(s,{label:`방문일`,value:e,onChange:t,name:`visit`,minValue:`2026-07-01`,defaultFocusedValue:`2026-07-15`}),(0,T.jsxs)(`output`,{children:[`값: `,e??`없음`]})]})}function C({marks:e,children:t}){let n=(0,w.useRef)(null);return(0,w.useLayoutEffect)(()=>{for(let[t,r]of e)r(n.current)?.setAttribute(`data-figma`,t)}),(0,T.jsx)(`div`,{ref:n,children:t})}var w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y;function X(){return(X=e((()=>{w=n(),o(),i(),l(),m(),h(),y(),d(),T=r(),{expect:E,waitFor:D,within:O}=__STORYBOOK_MODULE_TEST__,k={title:`Components/DatePicker/Gallery`,id:`components-datepicker-showcase`,tags:[`!manifest`],parameters:{...f,controls:{disable:!0}}},A={render:()=>(0,T.jsxs)(c,{title:`Input · Inline`,children:[(0,T.jsxs)(`div`,{style:{display:`grid`,gap:24,width:320},children:[(0,T.jsx)(s,{label:`방문일`,defaultValue:`2026-07-30`}),(0,T.jsx)(s,{label:`이용 기간`,selectionMode:`range`,defaultRangeValue:{start:`2026-07-10`,end:`2026-07-16`}})]}),(0,T.jsx)(s,{variant:`inline`,label:`방문일`,defaultValue:`2026-07-30`})]})},j=[`Default`,`Hover`,`Focus`,`Completed`,`Error`,`Disabled`,`Read-only`],M=[`sm`,`md`,`lg`],N={name:`Input Variants`,render:()=>(0,T.jsx)(u,{cellWidth:320,columns:[...j],rows:M.map(e=>({label:e,cells:j.map(t=>({figma:`Size=${e}, State=${t}`,node:(0,T.jsx)(s,{...x(e,t)})}))}))}),play:async({canvasElement:e})=>{await E(e.querySelectorAll(`[data-figma]`)).toHaveLength(21)}},P={name:`Open`,args:{size:`sm`},argTypes:{size:{control:`inline-radio`,options:M}},parameters:{controls:{disable:!1}},render:e=>(0,T.jsx)(`div`,{style:{width:320,height:400},children:(0,T.jsx)(`div`,{"data-figma":`Size=${e.size}, State=Open`,style:{width:320},children:(0,T.jsx)(s,{size:e.size,label:`라벨명`,defaultValue:`2026-07-30`,defaultOpen:!0})})}),play:async({canvasElement:e})=>{let t=O(e.ownerDocument.body);await t.findByRole(`dialog`);let n=e.querySelector(`.ds-date-picker`);await E(n).toHaveAttribute(`data-open`);let r=n.querySelector(`.ds-date-picker__trigger`),i=t.getByRole(`dialog`);await D(()=>E(Math.round(i.getBoundingClientRect().top-r.getBoundingClientRect().bottom)).toBe(4))}},F={render:()=>(0,T.jsx)(c,{title:`States`,children:(0,T.jsxs)(`div`,{style:{display:`grid`,gap:24,width:320},children:[(0,T.jsx)(s,{label:`선택`,defaultValue:`2026-07-30`}),(0,T.jsx)(s,{label:`오류`,defaultValue:`2026-07-30`,invalid:!0,message:`예약할 수 없는 날짜예요.`}),(0,T.jsx)(s,{label:`비활성`,disabled:!0,defaultValue:`2026-07-30`}),(0,T.jsx)(s,{label:`읽기 전용`,readOnly:!0,defaultValue:`2026-07-30`})]})})},I={render:()=>(0,T.jsx)(S,{}),play:async({canvas:e,canvasElement:t,userEvent:n})=>{let r=O(t.ownerDocument.body);await n.click(e.getByRole(`button`,{name:/방문일/})),await n.click(await r.findByRole(`button`,{name:/7월 20일/})),await E(e.getByText(`값: 2026-07-20`)).toBeInTheDocument(),await D(()=>E(r.queryByRole(`dialog`)).not.toBeInTheDocument()),await E(e.getByRole(`button`,{name:/방문일/})).toHaveTextContent(`2026.07.20`)}},L={name:`Outside Click · Independent`,render:()=>(0,T.jsxs)(`div`,{style:{display:`flex`,gap:24},children:[(0,T.jsx)(s,{label:`첫 번째`,defaultFocusedValue:`2026-07-15`}),(0,T.jsx)(s,{label:`두 번째`,selectionMode:`range`,defaultFocusedValue:`2026-07-15`})]}),play:async({canvas:e,canvasElement:t,userEvent:n})=>{let r=O(t.ownerDocument.body),i=e.getByRole(`button`,{name:/첫 번째/}),a=e.getByRole(`button`,{name:/두 번째/});await n.click(i),await n.click(await r.findByRole(`button`,{name:/7월 20일/})),await D(()=>E(r.queryByRole(`dialog`)).not.toBeInTheDocument()),await E(i).toHaveTextContent(`2026.07.20`),await E(a).toHaveTextContent(`YYYY.MM.DD ~ YYYY.MM.DD`),await n.click(a),await r.findByRole(`dialog`),await n.click(t.ownerDocument.body),await D(()=>E(r.queryByRole(`dialog`)).not.toBeInTheDocument()),await E(a).toHaveTextContent(`YYYY.MM.DD ~ YYYY.MM.DD`),await E(i).toHaveTextContent(`2026.07.20`)}},R={render:()=>(0,T.jsx)(`form`,{"aria-label":`예약`,children:(0,T.jsx)(s,{label:`예약일`,name:`date`,defaultValue:`2026-07-30`,invalid:!0,message:`예약할 수 없는 날짜입니다.`})}),play:async({canvas:e,canvasElement:t})=>{let n=e.getByRole(`button`,{name:`2026.07.30 예약일`});await E(n).toHaveAccessibleDescription(`예약할 수 없는 날짜입니다.`),await E(n).toHaveAttribute(`aria-invalid`,`true`),await E(n).toHaveAttribute(`aria-expanded`,`false`),await E(new FormData(t.querySelector(`form`)).get(`date`)).toBe(`2026-07-30`)}},z={name:`Required`,render:()=>(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(s,{label:`방문일`,required:!0}),(0,T.jsx)(s,{variant:`inline`,label:`종료일`,required:!0}),(0,T.jsx)(s,{label:`선택`})]}),play:async({canvas:e,canvasElement:t})=>{let n=t.querySelectorAll(`.ds-date-picker`);await E(e.getByRole(`button`,{name:/방문일/})).toHaveAccessibleDescription(`필수`),await g(n[0],`--colors-date-picker-trigger-outline-required-default`),await E(n[1].querySelector(`[role="application"]`)).toHaveAccessibleDescription(`필수 선택`),await g(n[1],`--colors-date-picker-trigger-outline-required-default`),await E(n[2].querySelector(`.ds-field__required`)).not.toBeInTheDocument()}},B={name:`Messages`,render:()=>(0,T.jsx)(`div`,{className:`ds-date-picker`,children:(0,T.jsx)(u,{columns:[`date-picker_message`],rows:[...[`info`,`success`,`error`,`helper`].map(e=>({label:e,cells:[{figma:`Type=${e.charAt(0).toUpperCase()+e.slice(1)}, State=Default`,node:(0,T.jsx)(a,{type:e,children:`Alert 내용`})}]})),{label:`helper · Disabled`,cells:[{figma:`Type=Helper, State=Disabled`,node:(0,T.jsx)(`div`,{className:`ds-date-picker`,"data-disabled":``,"aria-disabled":`true`,children:(0,T.jsx)(a,{type:`helper`,disabled:!0,children:`Alert 내용`})})}]}]})})},V={name:`Helper Text`,render:()=>(0,T.jsxs)(`div`,{style:{display:`flex`,gap:24},children:[(0,T.jsx)(s,{label:`방문일`,message:`평일만 고를 수 있습니다.`}),(0,T.jsx)(s,{label:`방문일`,message:`평일만 고를 수 있습니다.`,disabled:!0})]}),play:async({canvasElement:e})=>{let[t,n]=e.querySelectorAll(`.ds-date-picker`);await _(t,`--colors-date-picker-trigger-outline-helper-default`),await _(n,`--colors-date-picker-trigger-outline-helper-disabled`)}},H=e=>t=>[...t.querySelectorAll(`.ds-calendar__day`)].find(t=>t.textContent===`1`&&t.hasAttribute(`data-outside-month`)===e),U={name:`Calendar`,beforeEach:v(`2026-07-29`),render:()=>(0,T.jsxs)(`div`,{style:{padding:16,display:`flex`,gap:40},children:[(0,T.jsx)(`div`,{"data-figma":`Mode=Single, State=Selected`,style:{display:`flex`,width:`fit-content`},children:(0,T.jsx)(s,{variant:`inline`,"aria-label":`2026년 7월`,defaultValue:`2026-07-30`})}),[`Default`,`Start`,`Selected`,`Preview`].map(e=>(0,T.jsx)(`div`,{"data-figma":`Mode=Range, State=${e}`,style:{display:`flex`,width:`fit-content`},children:(0,T.jsx)(s,{variant:`inline`,"aria-label":`Range ${e}`,selectionMode:`range`,defaultFocusedValue:`2026-07-10`,defaultRangeValue:e===`Selected`?{start:`2026-07-10`,end:`2026-07-16`}:void 0})},e))]}),play:async({canvasElement:e,userEvent:t})=>{let n=e.querySelector(`[data-figma="Mode=Range, State=Start"]`),r=e.querySelector(`[data-figma="Mode=Range, State=Preview"]`);await t.click(n.querySelector(`[data-date="2026-07-10"]`)),await t.click(r.querySelector(`[data-date="2026-07-10"]`)),await t.hover(r.querySelector(`[data-date="2026-07-16"]`)),await D(()=>E(r.querySelectorAll(`[data-selected]`)).toHaveLength(7)),e.setAttribute(`data-baseline-ready`,`true`)}},W={name:`Day States`,beforeEach:v(`2026-07-01`),render:()=>(0,T.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:24,padding:16},children:[(0,T.jsx)(C,{marks:[[`State=Default`,H(!1)]],children:(0,T.jsx)(s,{variant:`inline`,"aria-label":`Default`,defaultFocusedValue:`2026-08-10`})}),(0,T.jsx)(C,{marks:[[`State=Hover`,H(!1)]],children:(0,T.jsx)(`div`,{className:p.hoverAll,children:(0,T.jsx)(s,{variant:`inline`,"aria-label":`Hover`,defaultFocusedValue:`2026-08-10`})})}),(0,T.jsx)(C,{marks:[[`State=Pressed`,H(!1)]],children:(0,T.jsx)(`div`,{className:p.pressedAll,children:(0,T.jsx)(s,{variant:`inline`,"aria-label":`Pressed`,defaultFocusedValue:`2026-08-10`})})}),(0,T.jsx)(C,{marks:[[`State=Today`,H(!1)]],children:(0,T.jsx)(s,{variant:`inline`,"aria-label":`Today`,defaultFocusedValue:`2026-07-10`})}),(0,T.jsx)(C,{marks:[[`State=Selected`,H(!1)]],children:(0,T.jsx)(s,{variant:`inline`,"aria-label":`Selected`,defaultValue:`2026-09-01`})}),(0,T.jsx)(C,{marks:[[`State=Outside`,H(!0)]],children:(0,T.jsx)(s,{variant:`inline`,"aria-label":`Outside`,defaultFocusedValue:`2026-05-10`})}),(0,T.jsx)(C,{marks:[[`State=Disabled`,H(!1)]],children:(0,T.jsx)(s,{variant:`inline`,"aria-label":`Disabled`,defaultFocusedValue:`2026-10-10`,minValue:`2026-10-02`})})]})},G=(e,t)=>[`Direction=${e}, State=${t}`,t=>t.querySelectorAll(`.ds-calendar__nav-button`)[e===`Previous`?0:1]??void 0],K={name:`Navigation`,render:()=>(0,T.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:24,padding:16},children:[(0,T.jsx)(C,{marks:[G(`Previous`,`Default`),G(`Next`,`Default`)],children:(0,T.jsx)(s,{variant:`inline`,"aria-label":`Default`,defaultFocusedValue:`2026-07-15`})}),(0,T.jsx)(C,{marks:[G(`Previous`,`Hover`),G(`Next`,`Hover`)],children:(0,T.jsx)(`div`,{className:p.hoverAll,children:(0,T.jsx)(s,{variant:`inline`,"aria-label":`Hover`,defaultFocusedValue:`2026-07-15`})})}),(0,T.jsx)(C,{marks:[G(`Previous`,`Pressed`),G(`Next`,`Pressed`)],children:(0,T.jsx)(`div`,{className:p.pressedAll,children:(0,T.jsx)(s,{variant:`inline`,"aria-label":`Pressed`,defaultFocusedValue:`2026-07-15`})})}),(0,T.jsx)(C,{marks:[G(`Previous`,`Disabled`),G(`Next`,`Disabled`)],children:(0,T.jsx)(s,{variant:`inline`,"aria-label":`Disabled`,defaultFocusedValue:`2026-07-15`,minValue:`2026-07-01`,maxValue:`2026-07-31`})})]})},q={name:`Inline Interaction`,render:()=>(0,T.jsx)(s,{variant:`inline`,"aria-label":`일정`,defaultFocusedValue:`2026-07-15`}),play:async({canvas:e,userEvent:t,step:n})=>{await n(`next month button`,async()=>{await t.click(e.getAllByRole(`button`,{name:`다음`}).find(e=>e.classList.contains(`ds-calendar__nav-button`))),await E(e.getByRole(`heading`)).toHaveTextContent(`2026년 8월`)}),await n(`keyboard: focus a day, arrows, Enter selects`,async()=>{let n=e.getByRole(`button`,{name:/8월 10일/});await t.click(n),await E(n.closest(`[data-selected]`)??n).toHaveAttribute(`data-selected`),await t.keyboard(`{ArrowRight}{ArrowDown}{Enter}`),await D(()=>E(e.getByRole(`button`,{name:/8월 18일/})).toHaveAttribute(`data-selected`))}),await n(`Page Up goes to the previous month`,async()=>{await t.keyboard(`{PageUp}`),await E(e.getByRole(`heading`)).toHaveTextContent(`2026년 7월`)})}},J={name:`Inline Accessibility`,render:()=>(0,T.jsx)(s,{variant:`inline`,"aria-label":`예약일`,defaultFocusedValue:`2026-07-15`,minValue:`2026-07-10`}),play:async({canvas:e})=>{await E(e.getByRole(`grid`)).toBeInTheDocument(),await E(e.getByRole(`button`,{name:/이전/})).toBeInTheDocument();let t=e.getByRole(`button`,{name:/7월 5일/});await E(t).toHaveAttribute(`aria-disabled`,`true`)}},Y=[`Overview`,`VariantMatrix`,`Open`,`States`,`Interaction`,`OutsideClick`,`Accessibility`,`RequiredMark`,`MessageMatrix`,`HelperMessage`,`CalendarMatrix`,`DayMatrix`,`NavigationMatrix`,`InlineInteraction`,`InlineAccessibility`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => <StorySection title="Input · Inline">\r
  <div style={{
      display: 'grid',
      gap: 24,
      width: 320
    }}>\r
    <DatePicker label="방문일" defaultValue="2026-07-30" />\r
    <DatePicker label="이용 기간" selectionMode="range" defaultRangeValue={{
        start: '2026-07-10',
        end: '2026-07-16'
      }} />\r
  </div>\r
  <DatePicker variant="inline" label="방문일" defaultValue="2026-07-30" />\r
</StorySection>
}`,...A.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Input Variants',
  render: () => <FigmaMatrix cellWidth={320} columns={[...STATES]} rows={SIZES.map(size => ({
    label: size,
    cells: STATES.map(state => ({
      figma: \`Size=\${size}, State=\${state}\`,
      node: <DatePicker {...figmaVariant(size, state)} />
    }))
  }))} />,
  play: async ({
    canvasElement
  }) => {
    await expect(canvasElement.querySelectorAll('[data-figma]')).toHaveLength(21);
  }
}`,...N.parameters?.docs?.source},description:{story:`필드의 상태를 비교합니다(Figma date-picker_trigger, Open 제외).`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Open',
  args: {
    size: 'sm'
  },
  argTypes: {
    size: {
      control: 'inline-radio',
      options: SIZES
    }
  },
  parameters: {
    controls: {
      disable: false
    }
  },
  render: args => <div style={{
    width: 320,
    height: 400
  }}>\r
      <div data-figma={\`Size=\${args.size}, State=Open\`} style={{
      width: 320
    }}>\r
        <DatePicker size={args.size} label="라벨명" defaultValue="2026-07-30" defaultOpen />\r
      </div>\r
    </div>,
  play: async ({
    canvasElement
  }) => {
    const body = within(canvasElement.ownerDocument.body);
    await body.findByRole('dialog');
    const field = canvasElement.querySelector('.ds-date-picker')!;
    await expect(field).toHaveAttribute('data-open');
    const trigger = field.querySelector('.ds-date-picker__trigger')!;
    const dialog = body.getByRole('dialog');
    // react-aria positions the popover after layout: 4px (spacing/margin/m-1) below the field. Start alignment is measured in a
    // real browser by scripts/interaction-audit.mjs (the Vitest browser frame offsets absolutely positioned overlays by its own margin).
    await waitFor(() => expect(Math.round(dialog.getBoundingClientRect().top - trigger.getBoundingClientRect().bottom)).toBe(4));
  }
}`,...P.parameters?.docs?.source},description:{story:`열린 필드(Figma State=Open): 포커스 테두리와 진한 아이콘, 달력은 필드 아래 4px.`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => <StorySection title="States">\r
  <div style={{
      display: 'grid',
      gap: 24,
      width: 320
    }}>\r
    <DatePicker label="선택" defaultValue="2026-07-30" />\r
    <DatePicker label="오류" defaultValue="2026-07-30" invalid message="예약할 수 없는 날짜예요." />\r
    <DatePicker label="비활성" disabled defaultValue="2026-07-30" />\r
    <DatePicker label="읽기 전용" readOnly defaultValue="2026-07-30" />\r
  </div>\r
</StorySection>
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: () => <Controlled />,
  play: async ({
    canvas,
    canvasElement,
    userEvent
  }) => {
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole('button', {
      name: /방문일/
    }));
    await userEvent.click(await body.findByRole('button', {
      name: /7월 20일/
    }));
    await expect(canvas.getByText('값: 2026-07-20')).toBeInTheDocument();
    await waitFor(() => expect(body.queryByRole('dialog')).not.toBeInTheDocument());
    await expect(canvas.getByRole('button', {
      name: /방문일/
    })).toHaveTextContent('2026.07.20');
  }
}`,...I.parameters?.docs?.source},description:{story:`제어 컴포넌트: 필드를 열어 고른 값이 바깥 상태와 필드에 반영되고 달력이 닫힙니다.`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Outside Click · Independent',
  render: () => <div style={{
    display: 'flex',
    gap: 24
  }}>\r
  <DatePicker label="첫 번째" defaultFocusedValue="2026-07-15" />\r
  <DatePicker label="두 번째" selectionMode="range" defaultFocusedValue="2026-07-15" />\r
</div>,
  play: async ({
    canvas,
    canvasElement,
    userEvent
  }) => {
    const body = within(canvasElement.ownerDocument.body);
    const first = canvas.getByRole('button', {
      name: /첫 번째/
    });
    const second = canvas.getByRole('button', {
      name: /두 번째/
    });
    await userEvent.click(first);
    await userEvent.click(await body.findByRole('button', {
      name: /7월 20일/
    }));
    await waitFor(() => expect(body.queryByRole('dialog')).not.toBeInTheDocument());
    await expect(first).toHaveTextContent('2026.07.20');
    await expect(second).toHaveTextContent('YYYY.MM.DD ~ YYYY.MM.DD');
    await userEvent.click(second);
    await body.findByRole('dialog');
    await userEvent.click(canvasElement.ownerDocument.body);
    await waitFor(() => expect(body.queryByRole('dialog')).not.toBeInTheDocument());
    await expect(second).toHaveTextContent('YYYY.MM.DD ~ YYYY.MM.DD');
    await expect(first).toHaveTextContent('2026.07.20');
  }
}`,...L.parameters?.docs?.source},description:{story:`바깥 클릭으로 닫히고, 여러 필드는 서로 독립입니다.`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: () => <form aria-label="예약"><DatePicker label="예약일" name="date" defaultValue="2026-07-30" invalid message="예약할 수 없는 날짜입니다." /></form>,
  play: async ({
    canvas,
    canvasElement
  }) => {
    const trigger = canvas.getByRole('button', {
      name: '2026.07.30 예약일'
    });
    await expect(trigger).toHaveAccessibleDescription('예약할 수 없는 날짜입니다.');
    await expect(trigger).toHaveAttribute('aria-invalid', 'true');
    await expect(trigger).toHaveAttribute('aria-expanded', 'false'); // react-aria dialog triggers expose aria-expanded (no aria-haspopup for type dialog)
    await expect(new FormData(canvasElement.querySelector('form')!).get('date')).toBe('2026-07-30');
  }
}`,...R.parameters?.docs?.source},description:{story:`필드 이름은 "값 + 라벨", 메시지는 설명으로 연결되고, 폼 전송 값은 ISO 날짜입니다.`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Required',
  render: () => <><DatePicker label="방문일" required /><DatePicker variant="inline" label="종료일" required /><DatePicker label="선택" /></>,
  play: async ({
    canvas,
    canvasElement
  }) => {
    const fields = canvasElement.querySelectorAll('.ds-date-picker');
    await expect(canvas.getByRole('button', {
      name: /방문일/
    })).toHaveAccessibleDescription('필수');
    await expectRequiredMark(fields[0], '--colors-date-picker-trigger-outline-required-default');
    await expect(fields[1].querySelector('[role="application"]')).toHaveAccessibleDescription('필수 선택');
    await expectRequiredMark(fields[1], '--colors-date-picker-trigger-outline-required-default');
    await expect(fields[2].querySelector('.ds-field__required')).not.toBeInTheDocument();
  }
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Messages',
  render: () => <div className="ds-date-picker">\r
      <FigmaMatrix columns={['date-picker_message']} rows={[...(['info', 'success', 'error', 'helper'] as const).map(type => ({
      label: type,
      cells: [{
        figma: \`Type=\${type.charAt(0).toUpperCase() + type.slice(1)}, State=Default\`,
        node: <FieldMessage type={type}>Alert 내용</FieldMessage>
      }]
    })), {
      label: 'helper · Disabled',
      cells: [{
        figma: 'Type=Helper, State=Disabled',
        node: <div className="ds-date-picker" data-disabled="" aria-disabled="true">\r
                    <FieldMessage type="helper" disabled>\r
                      Alert 내용\r
                    </FieldMessage>\r
                  </div>
      }]
    }]} />\r
    </div>
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Helper Text',
  render: () => <div style={{
    display: 'flex',
    gap: 24
  }}>\r
      <DatePicker label="방문일" message="평일만 고를 수 있습니다." />\r
      <DatePicker label="방문일" message="평일만 고를 수 있습니다." disabled />\r
    </div>,
  play: async ({
    canvasElement
  }) => {
    const [field, disabled] = canvasElement.querySelectorAll<HTMLElement>('.ds-date-picker');
    await expectHelperMessage(field, '--colors-date-picker-trigger-outline-helper-default');
    await expectHelperMessage(disabled, '--colors-date-picker-trigger-outline-helper-disabled');
  }
}`,...V.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Calendar',
  beforeEach: mockToday('2026-07-29'),
  render: () => <div style={{
    padding: 16,
    display: 'flex',
    gap: 40
  }}>\r
      <div data-figma="Mode=Single, State=Selected" style={{
      display: 'flex',
      width: 'fit-content'
    }}>\r
        <DatePicker variant="inline" aria-label="2026년 7월" defaultValue="2026-07-30" />\r
      </div>\r
      {(['Default', 'Start', 'Selected', 'Preview'] as const).map(state => <div key={state} data-figma={\`Mode=Range, State=\${state}\`} style={{
      display: 'flex',
      width: 'fit-content'
    }}>\r
        <DatePicker variant="inline" aria-label={\`Range \${state}\`} selectionMode="range" defaultFocusedValue="2026-07-10" defaultRangeValue={state === 'Selected' ? {
        start: '2026-07-10',
        end: '2026-07-16'
      } : undefined} />\r
      </div>)}\r
    </div>,
  play: async ({
    canvasElement,
    userEvent
  }) => {
    const start = canvasElement.querySelector('[data-figma="Mode=Range, State=Start"]')!;
    const preview = canvasElement.querySelector('[data-figma="Mode=Range, State=Preview"]')!;
    await userEvent.click(start.querySelector('[data-date="2026-07-10"]')!);
    await userEvent.click(preview.querySelector('[data-date="2026-07-10"]')!);
    await userEvent.hover(preview.querySelector('[data-date="2026-07-16"]')!);
    await waitFor(() => expect(preview.querySelectorAll('[data-selected]')).toHaveLength(7));
    canvasElement.setAttribute('data-baseline-ready', 'true');
  }
}`,...U.parameters?.docs?.source},description:{story:`오늘과 선택한 날짜를 표시하는 달력입니다(Figma date-picker_calendar).`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Day States',
  beforeEach: mockToday('2026-07-01'),
  render: () => <div style={{
    display: 'flex',
    flexWrap: 'wrap',
    gap: 24,
    padding: 16
  }}>\r
      <Annotate marks={[['State=Default', dayOne(false)]]}>\r
        <DatePicker variant="inline" aria-label="Default" defaultFocusedValue="2026-08-10" />\r
      </Annotate>\r
      <Annotate marks={[['State=Hover', dayOne(false)]]}>\r
        <div className={PSEUDO.hoverAll}>\r
          <DatePicker variant="inline" aria-label="Hover" defaultFocusedValue="2026-08-10" />\r
        </div>\r
      </Annotate>\r
      <Annotate marks={[['State=Pressed', dayOne(false)]]}>\r
        <div className={PSEUDO.pressedAll}>\r
          <DatePicker variant="inline" aria-label="Pressed" defaultFocusedValue="2026-08-10" />\r
        </div>\r
      </Annotate>\r
      <Annotate marks={[['State=Today', dayOne(false)]]}>\r
        <DatePicker variant="inline" aria-label="Today" defaultFocusedValue="2026-07-10" />\r
      </Annotate>\r
      <Annotate marks={[['State=Selected', dayOne(false)]]}>\r
        <DatePicker variant="inline" aria-label="Selected" defaultValue="2026-09-01" />\r
      </Annotate>\r
      <Annotate marks={[['State=Outside', dayOne(true)]]}>\r
        <DatePicker variant="inline" aria-label="Outside" defaultFocusedValue="2026-05-10" />\r
      </Annotate>\r
      <Annotate marks={[['State=Disabled', dayOne(false)]]}>\r
        <DatePicker variant="inline" aria-label="Disabled" defaultFocusedValue="2026-10-10" minValue="2026-10-02" />\r
      </Annotate>\r
    </div>
}`,...W.parameters?.docs?.source},description:{story:`오늘 · 선택 · 비활성 등 날짜 칸의 상태를 비교합니다(Figma date-picker_day).`,...W.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Navigation',
  render: () => <div style={{
    display: 'flex',
    flexWrap: 'wrap',
    gap: 24,
    padding: 16
  }}>\r
      <Annotate marks={[navButtons('Previous', 'Default'), navButtons('Next', 'Default')]}>\r
        <DatePicker variant="inline" aria-label="Default" defaultFocusedValue="2026-07-15" />\r
      </Annotate>\r
      <Annotate marks={[navButtons('Previous', 'Hover'), navButtons('Next', 'Hover')]}>\r
        <div className={PSEUDO.hoverAll}>\r
          <DatePicker variant="inline" aria-label="Hover" defaultFocusedValue="2026-07-15" />\r
        </div>\r
      </Annotate>\r
      <Annotate marks={[navButtons('Previous', 'Pressed'), navButtons('Next', 'Pressed')]}>\r
        <div className={PSEUDO.pressedAll}>\r
          <DatePicker variant="inline" aria-label="Pressed" defaultFocusedValue="2026-07-15" />\r
        </div>\r
      </Annotate>\r
      <Annotate marks={[navButtons('Previous', 'Disabled'), navButtons('Next', 'Disabled')]}>\r
        <DatePicker variant="inline" aria-label="Disabled" defaultFocusedValue="2026-07-15" minValue="2026-07-01" maxValue="2026-07-31" />\r
      </Annotate>\r
    </div>
}`,...K.parameters?.docs?.source},description:{story:`이전 · 다음 달 이동 버튼의 상태를 비교합니다(Figma date-picker_navigation).`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Inline Interaction',
  render: () => <DatePicker variant="inline" aria-label="일정" defaultFocusedValue="2026-07-15" />,
  play: async ({
    canvas,
    userEvent,
    step
  }) => {
    await step('next month button', async () => {
      await userEvent.click(canvas.getAllByRole('button', {
        name: '다음'
      }).find(button => button.classList.contains('ds-calendar__nav-button'))!);
      await expect(canvas.getByRole('heading')).toHaveTextContent('2026년 8월');
    });
    await step('keyboard: focus a day, arrows, Enter selects', async () => {
      const day10 = canvas.getByRole('button', {
        name: /8월 10일/
      });
      await userEvent.click(day10);
      await expect(day10.closest('[data-selected]') ?? day10).toHaveAttribute('data-selected');
      await userEvent.keyboard('{ArrowRight}{ArrowDown}{Enter}');
      await waitFor(() => expect(canvas.getByRole('button', {
        name: /8월 18일/
      })).toHaveAttribute('data-selected'));
    });
    await step('Page Up goes to the previous month', async () => {
      await userEvent.keyboard('{PageUp}');
      await expect(canvas.getByRole('heading')).toHaveTextContent('2026년 7월');
    });
  }
}`,...q.parameters?.docs?.source},description:{story:`달력 안: 방향키로 이동, Page Down으로 다음 달, Enter로 선택, 이전 · 다음 버튼.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Inline Accessibility',
  render: () => <DatePicker variant="inline" aria-label="예약일" defaultFocusedValue="2026-07-15" minValue="2026-07-10" />,
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByRole('grid')).toBeInTheDocument();
    await expect(canvas.getByRole('button', {
      name: /이전/
    })).toBeInTheDocument();
    const day5 = canvas.getByRole('button', {
      name: /7월 5일/
    });
    await expect(day5).toHaveAttribute('aria-disabled', 'true');
  }
}`,...J.parameters?.docs?.source},description:{story:`달력은 role="application" 격자이며 날짜 버튼에 이름이 있고, 고를 수 없는 날은 표시됩니다.`,...J.parameters?.docs?.description}}}})))()}export{A as n,X as r,b as t};