import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{ar as r,ir as i,nr as a,rr as o}from"./iframe-C7glEa0_.js";import{i as s,r as c}from"./useWholePixelCaptions-v0USQLbc.js";import{n as l,r as u,t as d}from"./FigmaMatrix-BfA31yWn.js";import{i as f,n as p,t as m}from"./pseudo-Dvf3Oq_a.js";import{i as h,n as g,r as _,t as v}from"./helperMessage-DwAdrDjt.js";var y=t({Accessibility:()=>k,HelperMessage:()=>j,Interaction:()=>O,Overview:()=>T,RequiredMark:()=>A,States:()=>D,VariantMatrix:()=>E,__namedExportsOrder:()=>M,default:()=>C});function b(e,t){let n={size:e,label:`라벨명`,maxLength:100},r={defaultValue:`내용 입력`},i={placeholder:`내용 입력`};switch(t){case`Default`:return{...n,...i};case`Hover`:return{...n,...i,className:m.hover};case`Focus`:return{...n,...r,className:m.focus,message:`Alert 내용`,messageType:`info`};case`Completed`:return{...n,...r,message:`Alert 내용`,messageType:`success`};case`Error`:return{...n,...r,invalid:!0,message:`Alert 내용`,messageType:`error`};case`Disabled`:return{...n,...i,disabled:!0};case`Read-only`:return{...n,...r,readOnly:!0}}}var x,S,C,w,T,E,D,O,k,A,j,M;function N(){return(N=e((()=>{r(),o(),u(),f(),c(),h(),g(),x=n(),{expect:S}=__STORYBOOK_MODULE_TEST__,C={title:`Components/Textarea/Gallery`,id:`components-textarea-showcase`,tags:[`!manifest`],parameters:{...p,controls:{disable:!0}}},w=[`Default`,`Hover`,`Focus`,`Completed`,`Error`,`Disabled`,`Read-only`],T={name:`Overview`,render:()=>(0,x.jsxs)(l,{title:`Size (sm · md) · message · counter`,children:[(0,x.jsx)(`div`,{style:{width:320},children:(0,x.jsx)(i,{label:`요청 사항`,placeholder:`내용 입력`,maxLength:100})}),(0,x.jsx)(`div`,{style:{width:320},children:(0,x.jsx)(i,{size:`md`,label:`요청 사항`,defaultValue:`배송 전 연락 부탁드립니다.`,maxLength:100,message:`최대 100자`,messageType:`info`})}),(0,x.jsx)(`div`,{style:{width:320},children:(0,x.jsx)(i,{label:`사유`,defaultValue:`짧음`,maxLength:100,invalid:!0,message:`10자 이상 입력하세요.`})})]})},E={name:`Variants`,render:()=>(0,x.jsx)(d,{cellWidth:320,columns:[...w],rows:a.map(e=>({label:e,cells:w.map(t=>({figma:`Size=${e}, State=${t}`,node:(0,x.jsx)(i,{...b(e,t)})}))}))}),play:async({canvasElement:e})=>{await S(e.querySelectorAll(`[data-figma]`)).toHaveLength(14)}},D={name:`States`,render:()=>(0,x.jsx)(l,{title:`State (sm)`,children:w.map(e=>(0,x.jsxs)(`div`,{style:{width:320},children:[(0,x.jsx)(`div`,{style:{font:`500 11px/16px sans-serif`,marginBottom:8,color:`var(--colors-text-secondary)`},children:s(e)}),(0,x.jsx)(i,{...b(`sm`,e)})]},e))})},O={name:`Interaction`,render:()=>(0,x.jsx)(`div`,{style:{width:320},children:(0,x.jsx)(i,{label:`메모`,placeholder:`내용 입력`,maxLength:20})}),play:async({canvas:e,userEvent:t})=>{let n=e.getByLabelText(`메모`);await t.type(n,`안녕하세요`),await S(n).toHaveValue(`안녕하세요`),await S(n.closest(`.ds-textarea`)).toHaveAttribute(`data-filled`),await S(e.getByText(`5`)).toHaveClass(`ds-textarea__count-current`),await t.type(n,`가`.repeat(30)),await S(n.value).toHaveLength(20)}},k={name:`Accessibility`,render:()=>(0,x.jsx)(`div`,{style:{width:320},children:(0,x.jsx)(i,{label:`사유`,defaultValue:`짧음`,maxLength:100,invalid:!0,message:`10자 이상 입력하세요.`})}),play:async({canvas:e})=>{let t=e.getByRole(`textbox`,{name:`사유`});await S(t).toHaveAttribute(`aria-invalid`,`true`),await S(t).toHaveAccessibleDescription(`10자 이상 입력하세요. 2 / 100`)}},A={name:`Required`,render:()=>(0,x.jsxs)(`div`,{style:{width:320,display:`grid`,gap:24},children:[a.map(e=>(0,x.jsx)(i,{size:e,label:`신청 사유 (${e})`,placeholder:`신청 사유 입력`,required:!0},e)),(0,x.jsx)(i,{label:`메모`,placeholder:`메모 입력`})]}),play:async({canvas:e,canvasElement:t})=>{for(let t of a){let n=e.getByRole(`textbox`,{name:`신청 사유 (${t})`});await S(n).toBeRequired(),await _(n.closest(`.ds-field`),`--colors-textarea-outline-required-default`)}await S(e.getByRole(`textbox`,{name:`메모`})).not.toBeRequired(),await S(t.querySelectorAll(`.ds-field__required`)).toHaveLength(a.length)}},j={name:`Helper Text`,render:()=>(0,x.jsxs)(`div`,{style:{display:`flex`,gap:24},children:[(0,x.jsx)(i,{label:`메모`,message:`받는 분께 전할 내용을 적어 주세요.`,maxLength:100,showCount:!0}),(0,x.jsx)(i,{label:`메모`,message:`받는 분께 전할 내용을 적어 주세요.`,disabled:!0})]}),play:async({canvasElement:e})=>{let[t,n]=e.querySelectorAll(`.ds-textarea`);await v(t,`--colors-textarea-outline-helper-default`),await v(n,`--colors-textarea-outline-helper-disabled`),await S(t.querySelector(`.ds-textarea__count`)).toBeTruthy()}},M=[`Overview`,`VariantMatrix`,`States`,`Interaction`,`Accessibility`,`RequiredMark`,`HelperMessage`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: "Overview",
  render: () => <StorySection title="Size (sm · md) · message · counter">\r
      <div style={{
      width: 320
    }}><Textarea label="요청 사항" placeholder="내용 입력" maxLength={100} /></div>\r
      <div style={{
      width: 320
    }}><Textarea size="md" label="요청 사항" defaultValue="배송 전 연락 부탁드립니다." maxLength={100} message="최대 100자" messageType="info" /></div>\r
      <div style={{
      width: 320
    }}><Textarea label="사유" defaultValue="짧음" maxLength={100} invalid message="10자 이상 입력하세요." /></div>\r
    </StorySection>
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: "Variants",
  render: () => <FigmaMatrix cellWidth={320} columns={[...STATES]} rows={TEXTAREA_SIZES.map(size => ({
    label: size,
    cells: STATES.map(state => ({
      figma: \`Size=\${size}, State=\${state}\`,
      node: <Textarea {...figmaVariant(size, state)} />
    }))
  }))} />,
  play: async ({
    canvasElement
  }) => {
    await expect(canvasElement.querySelectorAll('[data-figma]')).toHaveLength(14);
  }
}`,...E.parameters?.docs?.source},description:{story:`크기와 상태별 표현을 비교합니다.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: "States",
  render: () => <StorySection title="State (sm)">\r
      {STATES.map(state => <div key={state} style={{
      width: 320
    }}>\r
          <div style={{
        font: '500 11px/16px sans-serif',
        marginBottom: 8,
        color: 'var(--colors-text-secondary)'
      }}>{koLabel(state)}</div>\r
          <Textarea {...figmaVariant('sm', state)} />\r
        </div>)}\r
    </StorySection>
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: "Interaction",
  render: () => <div style={{
    width: 320
  }}>\r
      <Textarea label="메모" placeholder="내용 입력" maxLength={20} />\r
    </div>,
  play: async ({
    canvas,
    userEvent
  }) => {
    const textarea = canvas.getByLabelText('메모');
    await userEvent.type(textarea, '안녕하세요');
    await expect(textarea).toHaveValue('안녕하세요');
    await expect(textarea.closest('.ds-textarea')).toHaveAttribute('data-filled');
    await expect(canvas.getByText('5')).toHaveClass('ds-textarea__count-current');
    await userEvent.type(textarea, '가'.repeat(30));
    await expect((textarea as HTMLTextAreaElement).value).toHaveLength(20); // native maxLength
  }
}`,...O.parameters?.docs?.source},description:{story:`Typing updates the counter and the Completed state.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: "Accessibility",
  render: () => <div style={{
    width: 320
  }}>\r
      <Textarea label="사유" defaultValue="짧음" maxLength={100} invalid message="10자 이상 입력하세요." />\r
    </div>,
  play: async ({
    canvas
  }) => {
    const textarea = canvas.getByRole('textbox', {
      name: '사유'
    });
    await expect(textarea).toHaveAttribute('aria-invalid', 'true');
    // The message and the counter are both announced as the description.
    await expect(textarea).toHaveAccessibleDescription('10자 이상 입력하세요. 2 / 100');
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: "Required",
  render: () => <div style={{
    width: 320,
    display: 'grid',
    gap: 24
  }}>\r
      {TEXTAREA_SIZES.map(size => <Textarea key={size} size={size} label={\`신청 사유 (\${size})\`} placeholder="신청 사유 입력" required />)}\r
      <Textarea label="메모" placeholder="메모 입력" />\r
    </div>,
  play: async ({
    canvas,
    canvasElement
  }) => {
    for (const size of TEXTAREA_SIZES) {
      const textarea = canvas.getByRole('textbox', {
        name: \`신청 사유 (\${size})\`
      });
      await expect(textarea).toBeRequired();
      await expectRequiredMark(textarea.closest('.ds-field')!, '--colors-textarea-outline-required-default');
    }
    await expect(canvas.getByRole('textbox', {
      name: '메모'
    })).not.toBeRequired();
    await expect(canvasElement.querySelectorAll('.ds-field__required')).toHaveLength(TEXTAREA_SIZES.length);
  }
}`,...A.parameters?.docs?.source},description:{story:`라벨의 필수 표시와 입력 요소의 필수 상태를 확인합니다.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: "Helper Text",
  render: () => <div style={{
    display: 'flex',
    gap: 24
  }}>\r
      <Textarea label="메모" message="받는 분께 전할 내용을 적어 주세요." maxLength={100} showCount />\r
      <Textarea label="메모" message="받는 분께 전할 내용을 적어 주세요." disabled />\r
    </div>,
  play: async ({
    canvasElement
  }) => {
    const [field, disabled] = canvasElement.querySelectorAll<HTMLElement>('.ds-textarea');
    await expectHelperMessage(field, '--colors-textarea-outline-helper-default');
    await expectHelperMessage(disabled, '--colors-textarea-outline-helper-disabled');
    // the counter stays beside the help text (Figma: helper and counter share the message row)
    await expect(field.querySelector('.ds-textarea__count')).toBeTruthy();
  }
}`,...j.parameters?.docs?.source},description:{story:`도움말과 오류 메시지, 비활성 필드의 표시를 비교합니다.`,...j.parameters?.docs?.description}}}})))()}export{y as a,D as i,T as n,N as o,A as r,j as t};