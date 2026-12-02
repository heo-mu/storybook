import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{n}from"./iframe-CkfmTWDH.js";import{i as r,r as i}from"./useWholePixelCaptions-v0USQLbc.js";import{n as a,r as o,t as s}from"./FigmaMatrix-BrxChTg8.js";import{i as c,n as l,t as u}from"./pseudo-Dvf3Oq_a.js";import{n as d,r as f}from"./Field.options-DI9KDT1C.js";import{i as p,n as m,r as h,t as g}from"./helperMessage-DwAdrDjt.js";import{n as _,t as v}from"./Input-DfGRY1bD.js";var y=t({Accessibility:()=>P,HelperMessage:()=>I,Interaction:()=>M,Overview:()=>D,PasswordMatrix:()=>k,PasswordStates:()=>A,ReadOnlyInteraction:()=>N,RequiredMark:()=>F,States:()=>j,VariantMatrix:()=>O,__namedExportsOrder:()=>L,default:()=>w});function b(e,t){let n={size:e,label:`라벨명`},r={defaultValue:`내용 입력`},i={placeholder:`내용 입력`};switch(t){case`Default`:return{...n,...i};case`Hover`:return{...n,...i,className:u.hover};case`Focus`:return{...n,...r,className:u.focus,message:`Alert 내용`,messageType:`info`};case`Completed`:return{...n,...r,message:`Alert 내용`,messageType:`success`};case`Error`:return{...n,...r,invalid:!0,message:`Alert 내용`,messageType:`error`};case`Disabled`:return{...n,...i,disabled:!0};case`Read-only`:return{...n,...r,readOnly:!0}}}function x(e,t){let n={size:e,label:`라벨명`,type:`password`},r={defaultValue:`•••••••••`},i={placeholder:`•••••••••`};switch(t){case`Default`:return{...n,...i};case`Hover`:return{...n,...i,className:u.hover};case`Focus`:return{...n,...r,className:u.focus,message:`Alert 내용`,messageType:`info`};case`Focus-on`:return{...n,defaultValue:`ABCDEFG`,defaultRevealed:!0,className:u.focus,message:`Alert 내용`,messageType:`info`};case`Completed`:return{...n,...r,message:`Alert 내용`,messageType:`success`};case`Error`:return{...n,...r,invalid:!0,message:`Alert 내용`,messageType:`error`};case`Disabled`:return{...n,...i,disabled:!0};case`Read-only`:return{...n,...r,readOnly:!0}}}var S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L;function R(){return(R=e((()=>{_(),f(),o(),c(),i(),p(),m(),S=n(),{expect:C}=__STORYBOOK_MODULE_TEST__,w={title:`Components/Input/Gallery`,id:`components-input-showcase`,tags:[`!manifest`],parameters:{...l,controls:{disable:!0}}},T=[`Default`,`Hover`,`Focus`,`Completed`,`Error`,`Disabled`,`Read-only`],E=[`Default`,`Hover`,`Focus`,`Focus-on`,`Completed`,`Error`,`Disabled`,`Read-only`],D={name:`Overview`,render:()=>(0,S.jsxs)(`div`,{children:[(0,S.jsx)(a,{title:`Size (sm · md · lg)`,children:d.map(e=>(0,S.jsx)(`div`,{style:{width:320},children:(0,S.jsx)(v,{size:e,label:`라벨명`,placeholder:`내용 입력`})},e))}),(0,S.jsxs)(a,{title:`Message (info · success · error)`,children:[(0,S.jsx)(`div`,{style:{width:320},children:(0,S.jsx)(v,{label:`이메일`,defaultValue:`user@example.com`,message:`업무용 메일을 입력하세요.`,messageType:`info`})}),(0,S.jsx)(`div`,{style:{width:320},children:(0,S.jsx)(v,{label:`아이디`,defaultValue:`platform`,message:`사용할 수 있는 아이디입니다.`,messageType:`success`})}),(0,S.jsx)(`div`,{style:{width:320},children:(0,S.jsx)(v,{label:`전화번호`,defaultValue:`010-12`,invalid:!0,message:`전화번호 형식이 아닙니다.`})})]}),(0,S.jsxs)(a,{title:`Password · Disabled · Read-only`,children:[(0,S.jsx)(`div`,{style:{width:320},children:(0,S.jsx)(v,{type:`password`,label:`비밀번호`,defaultValue:`secret123`})}),(0,S.jsx)(`div`,{style:{width:320},children:(0,S.jsx)(v,{label:`비활성`,placeholder:`입력 불가`,disabled:!0})}),(0,S.jsx)(`div`,{style:{width:320},children:(0,S.jsx)(v,{label:`읽기 전용`,defaultValue:`수정 불가 값`,readOnly:!0})})]})]})},O={name:`Variants`,render:()=>(0,S.jsx)(s,{cellWidth:320,columns:[...T],rows:d.map(e=>({label:e,cells:T.map(t=>({figma:`Type=Outline, Size=${e}, State=${t}`,node:(0,S.jsx)(v,{...b(e,t)})}))}))}),play:async({canvasElement:e})=>{await C(e.querySelectorAll(`[data-figma]`)).toHaveLength(21)}},k={name:`Password Variants`,render:()=>(0,S.jsx)(s,{cellWidth:320,columns:[...E],rows:d.map(e=>({label:e,cells:E.map(t=>({figma:`Type=Outline, Size=${e}, State=${t}`,node:(0,S.jsx)(v,{...x(e,t)})}))}))}),play:async({canvasElement:e})=>{await C(e.querySelectorAll(`[data-figma]`)).toHaveLength(24),await C(e.querySelectorAll(`.ds-input__clear`)).toHaveLength(0);let t=t=>[...e.querySelectorAll(`.ds-input__reveal[aria-pressed="${t}"] svg[viewBox="0 0 16 16"] path`)].map(e=>e.getAttribute(`d`)),n=t(`true`),r=t(`false`);await C(n).toHaveLength(3),await C(r).toHaveLength(21),await C(new Set(n).size).toBe(1),await C(new Set(r).size).toBe(1),await C(n[0]).not.toBe(r[0])}},A={name:`Password States`,render:()=>(0,S.jsx)(a,{title:`State`,children:E.map(e=>(0,S.jsxs)(`div`,{style:{width:320},children:[(0,S.jsx)(`div`,{style:{font:`500 11px/16px sans-serif`,marginBottom:8,color:`var(--colors-text-secondary)`},children:r(e)}),(0,S.jsx)(v,{...x(`sm`,e)})]},e))})},j={name:`States`,render:()=>(0,S.jsx)(a,{title:`State`,children:T.map(e=>(0,S.jsxs)(`div`,{style:{width:320},children:[(0,S.jsx)(`div`,{style:{font:`500 11px/16px sans-serif`,marginBottom:8,color:`var(--colors-text-secondary)`},children:r(e)}),(0,S.jsx)(v,{...b(`sm`,e)})]},e))})},M={name:`Interaction`,render:()=>(0,S.jsxs)(`div`,{style:{width:320,display:`grid`,gap:24},children:[(0,S.jsx)(v,{label:`이름`,placeholder:`이름 입력`}),(0,S.jsx)(v,{label:`비밀번호`,type:`password`,placeholder:`비밀번호 입력`})]}),play:async({canvas:e,userEvent:t,step:n})=>{let r=e.getByLabelText(`이름`),i=r.closest(`.ds-input`);await n(`typing → Completed`,async()=>{await t.type(r,`홍길동`),await C(r).toHaveValue(`홍길동`),await C(i).toHaveAttribute(`data-filled`)}),await n(`clear button empties the field and keeps focus`,async()=>{await t.click(e.getAllByRole(`button`,{name:`입력 내용 지우기`,hidden:!0})[0]),await C(r).toHaveValue(``),await C(i).not.toHaveAttribute(`data-filled`),await C(r).toHaveFocus()}),await n(`password reveal toggle — eye ↔ eye-slash icon, no clear button (Figma password_field)`,async()=>{let n=e.getByLabelText(`비밀번호`);await C(n.closest(`.ds-input`).querySelector(`.ds-input__clear`)).toBeNull(),await t.type(n,`secret`),await C(n).toHaveAttribute(`type`,`password`);let r=e.getByRole(`button`,{name:`비밀번호 표시`}),i=()=>e.getByRole(`button`,{name:/비밀번호 (표시|숨기기)/}).querySelector(`svg[viewBox="0 0 16 16"] path`)?.getAttribute(`d`),a=i();await C(a).toBeTruthy(),await t.click(r),await C(n).toHaveAttribute(`type`,`text`);let o=e.getByRole(`button`,{name:`비밀번호 숨기기`});await C(o).toHaveAttribute(`aria-pressed`,`true`);let s=i();await C(s).toBeTruthy(),await C(s).not.toBe(a),await t.keyboard(`{Enter}`),await C(n).toHaveAttribute(`type`,`password`),await C(e.getByRole(`button`,{name:`비밀번호 표시`})).toHaveAttribute(`aria-pressed`,`false`),await C(i()).toBe(a)})}},N={name:`Read-only`,render:()=>(0,S.jsxs)(`div`,{style:{width:320,display:`grid`,gap:24},children:[(0,S.jsx)(v,{label:`이름`,placeholder:`이름 입력`}),(0,S.jsx)(v,{label:`회원 번호`,defaultValue:`A-2026-0042`,message:`가입할 때 정해져 바꿀 수 없습니다.`,readOnly:!0}),(0,S.jsx)(v,{label:`비밀번호`,type:`password`,defaultValue:`secret123`,readOnly:!0}),(0,S.jsx)(v,{label:`메모`,placeholder:`메모 입력`})]}),play:async({canvas:e,userEvent:t,step:n})=>{let r=e.getByRole(`textbox`,{name:`이름`}),i=e.getByRole(`textbox`,{name:`메모`}),a=e.getByRole(`textbox`,{name:`회원 번호`}),o=e.getByLabelText(`비밀번호`);await n(`value, read-only state and description stay available to assistive technology`,async()=>{await C(a).toHaveValue(`A-2026-0042`),await C(a).toHaveAttribute(`readonly`),await C(a).toBeEnabled(),await C(a).toHaveAccessibleDescription(`가입할 때 정해져 바꿀 수 없습니다.`),await C(a.closest(`.ds-input`)).toHaveAttribute(`data-readonly`),await C(a.closest(`.ds-input`).querySelector(`.ds-input__clear`)).toBeNull()}),await n(`Tab and Shift+Tab skip the read-only fields and the read-only eye`,async()=>{await t.click(r),await C(r).toHaveFocus(),await t.tab(),await C(i).toHaveFocus(),await t.tab({shift:!0}),await C(r).toHaveFocus()}),await n(`clicking the value does not focus it: arrow cursor, no caret, no selection`,async()=>{await C(getComputedStyle(a).cursor).toBe(`default`),await C(getComputedStyle(a).userSelect).toBe(`none`),await t.click(a),await C(a).not.toHaveFocus(),await t.dblClick(a),await C(a).not.toHaveFocus(),await C(a.selectionEnd-a.selectionStart).toBe(0)}),await n(`clicking the label does not focus the field`,async()=>{await t.click(e.getByText(`회원 번호`)),await C(a).not.toHaveFocus()}),await n(`typing changes nothing`,async()=>{await t.keyboard(`abc{Backspace}{Delete}`),await C(a).toHaveValue(`A-2026-0042`)}),await n(`focus() from code goes straight back to the element that had focus`,async()=>{r.focus(),a.focus(),await C(r).toHaveFocus(),o.focus(),await C(r).toHaveFocus()}),await n(`read-only password: the eye is shown in the read-only colour but is not a control`,async()=>{let t=e.getByRole(`button`,{name:`비밀번호 표시`});await C(t).toBeDisabled(),await C(o).toHaveAttribute(`type`,`password`),await C(o).toHaveValue(`secret123`)}),await n(`the normal fields still take focus and input`,async()=>{await t.click(e.getByText(`메모`)),await C(i).toHaveFocus(),await t.keyboard(`안녕`),await C(i).toHaveValue(`안녕`)})}},P={name:`Accessibility`,render:()=>(0,S.jsx)(`div`,{style:{width:320},children:(0,S.jsx)(v,{label:`전화번호`,defaultValue:`010-12`,invalid:!0,message:`전화번호 형식이 아닙니다.`})}),play:async({canvas:e})=>{let t=e.getByRole(`textbox`,{name:`전화번호`});await C(t).toHaveAttribute(`aria-invalid`,`true`),await C(t).toHaveAccessibleDescription(`전화번호 형식이 아닙니다.`);let n=t.closest(`.ds-field__control`);await C(getComputedStyle(n).boxShadow).toBe(`rgb(193, 0, 7) 0px 0px 0px 2px inset`)}},F={name:`Required`,render:()=>(0,S.jsxs)(`form`,{style:{width:320,display:`grid`,gap:24},onSubmit:e=>e.preventDefault(),children:[d.map(e=>(0,S.jsx)(v,{size:e,label:`이름 (${e})`,placeholder:`이름 입력`,required:!0},e)),(0,S.jsx)(v,{label:`메모`,placeholder:`메모 입력`})]}),play:async({canvas:e,canvasElement:t,userEvent:n})=>{for(let t of d){let n=e.getByRole(`textbox`,{name:`이름 (${t})`});await C(n).toBeRequired(),await h(n.closest(`.ds-field`),`--colors-input-outline-required-default`)}await C(e.getByRole(`textbox`,{name:`메모`})).not.toBeRequired(),await C(t.querySelectorAll(`.ds-field__required`)).toHaveLength(3);let r=t.querySelector(`form`);await C(r.checkValidity()).toBe(!1);for(let t of d)await n.type(e.getByRole(`textbox`,{name:`이름 (${t})`}),`홍길동`);await C(r.checkValidity()).toBe(!0)}},I={name:`Helper Text`,render:()=>(0,S.jsxs)(`div`,{style:{display:`flex`,gap:24},children:[(0,S.jsx)(v,{label:`비밀번호`,message:`8자 이상, 영문과 숫자를 섞어 입력하세요.`}),(0,S.jsx)(v,{label:`비밀번호`,message:`8자 이상, 영문과 숫자를 섞어 입력하세요.`,disabled:!0})]}),play:async({canvasElement:e})=>{let[t,n]=e.querySelectorAll(`.ds-input`);await g(t,`--colors-input-outline-helper-default`),await g(n,`--colors-input-outline-helper-disabled`)}},L=[`Overview`,`VariantMatrix`,`PasswordMatrix`,`PasswordStates`,`States`,`Interaction`,`ReadOnlyInteraction`,`Accessibility`,`RequiredMark`,`HelperMessage`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: "Overview",
  render: () => <div>\r
      <StorySection title="Size (sm · md · lg)">\r
        {FIELD_SIZES.map(size => <div key={size} style={{
        width: 320
      }}>\r
            <Input size={size} label="라벨명" placeholder="내용 입력" />\r
          </div>)}\r
      </StorySection>\r
      <StorySection title="Message (info · success · error)">\r
        <div style={{
        width: 320
      }}><Input label="이메일" defaultValue="user@example.com" message="업무용 메일을 입력하세요." messageType="info" /></div>\r
        <div style={{
        width: 320
      }}><Input label="아이디" defaultValue="platform" message="사용할 수 있는 아이디입니다." messageType="success" /></div>\r
        <div style={{
        width: 320
      }}><Input label="전화번호" defaultValue="010-12" invalid message="전화번호 형식이 아닙니다." /></div>\r
      </StorySection>\r
      <StorySection title="Password · Disabled · Read-only">\r
        <div style={{
        width: 320
      }}><Input type="password" label="비밀번호" defaultValue="secret123" /></div>\r
        <div style={{
        width: 320
      }}><Input label="비활성" placeholder="입력 불가" disabled /></div>\r
        <div style={{
        width: 320
      }}><Input label="읽기 전용" defaultValue="수정 불가 값" readOnly /></div>\r
      </StorySection>\r
    </div>
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: "Variants",
  render: () => <FigmaMatrix cellWidth={320} columns={[...STATES]} rows={FIELD_SIZES.map(size => ({
    label: size,
    cells: STATES.map(state => ({
      figma: \`Type=Outline, Size=\${size}, State=\${state}\`,
      node: <Input {...figmaVariant(size, state)} />
    }))
  }))} />,
  play: async ({
    canvasElement
  }) => {
    await expect(canvasElement.querySelectorAll('[data-figma]')).toHaveLength(21);
  }
}`,...O.parameters?.docs?.source},description:{story:`크기와 상태별 표현을 비교합니다.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: "Password Variants",
  render: () => <FigmaMatrix cellWidth={320} columns={[...PASSWORD_STATES]} rows={FIELD_SIZES.map(size => ({
    label: size,
    cells: PASSWORD_STATES.map(state => ({
      figma: \`Type=Outline, Size=\${size}, State=\${state}\`,
      node: <Input {...figmaPasswordVariant(size, state)} />
    }))
  }))} />,
  play: async ({
    canvasElement
  }) => {
    await expect(canvasElement.querySelectorAll('[data-figma]')).toHaveLength(24);
    // Figma password_field has no clear (X) icon in any state. The eye button holds icon/Eye while the value is hidden
    // (21 buttons; CSS hides the 3 in Default, as Figma) and icon/Eye-close while it is shown (Focus-on, 3), both on the
    // 16 × 16 icon grid: one shape each, and the two shapes differ.
    await expect(canvasElement.querySelectorAll('.ds-input__clear')).toHaveLength(0);
    const paths = (pressed: string) => [...canvasElement.querySelectorAll(\`.ds-input__reveal[aria-pressed="\${pressed}"] svg[viewBox="0 0 16 16"] path\`)].map(p => p.getAttribute('d'));
    const shown = paths('true');
    const hidden = paths('false');
    await expect(shown).toHaveLength(3);
    await expect(hidden).toHaveLength(21);
    await expect(new Set(shown).size).toBe(1);
    await expect(new Set(hidden).size).toBe(1);
    await expect(shown[0]).not.toBe(hidden[0]);
  }
}`,...k.parameters?.docs?.source},description:{story:"Figma `password_field` (1440:8466) — 8 states × 3 sizes, checked by `node scripts/verify-figma.mjs input` (set password_field).",...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: "Password States",
  render: () => <StorySection title="State">\r
      {PASSWORD_STATES.map(state => <div key={state} style={{
      width: 320
    }}>\r
          <div style={{
        font: '500 11px/16px sans-serif',
        marginBottom: 8,
        color: 'var(--colors-text-secondary)'
      }}>{koLabel(state)}</div>\r
          <Input {...figmaPasswordVariant('sm', state)} />\r
        </div>)}\r
    </StorySection>
}`,...A.parameters?.docs?.source},description:{story:`Every password state at size sm.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: "States",
  render: () => <StorySection title="State">\r
      {STATES.map(state => <div key={state} style={{
      width: 320
    }}>\r
          <div style={{
        font: '500 11px/16px sans-serif',
        marginBottom: 8,
        color: 'var(--colors-text-secondary)'
      }}>{koLabel(state)}</div>\r
          <Input {...figmaVariant('sm', state)} />\r
        </div>)}\r
    </StorySection>
}`,...j.parameters?.docs?.source},description:{story:`Every state at size sm.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: "Interaction",
  render: () => <div style={{
    width: 320,
    display: 'grid',
    gap: 24
  }}>\r
      <Input label="이름" placeholder="이름 입력" />\r
      <Input label="비밀번호" type="password" placeholder="비밀번호 입력" />\r
    </div>,
  play: async ({
    canvas,
    userEvent,
    step
  }) => {
    const name = canvas.getByLabelText('이름');
    const root = name.closest('.ds-input')!;
    await step('typing → Completed', async () => {
      await userEvent.type(name, '홍길동');
      await expect(name).toHaveValue('홍길동');
      await expect(root).toHaveAttribute('data-filled');
    });
    await step('clear button empties the field and keeps focus', async () => {
      await userEvent.click(canvas.getAllByRole('button', {
        name: '입력 내용 지우기',
        hidden: true
      })[0]);
      await expect(name).toHaveValue('');
      await expect(root).not.toHaveAttribute('data-filled');
      await expect(name).toHaveFocus();
    });
    await step('password reveal toggle — eye ↔ eye-slash icon, no clear button (Figma password_field)', async () => {
      const password = canvas.getByLabelText('비밀번호');
      await expect(password.closest('.ds-input')!.querySelector('.ds-input__clear')).toBeNull();
      await userEvent.type(password, 'secret');
      await expect(password).toHaveAttribute('type', 'password');
      const toggle = canvas.getByRole('button', {
        name: '비밀번호 표시'
      });
      const iconPath = () => canvas.getByRole('button', {
        name: /비밀번호 (표시|숨기기)/
      }).querySelector('svg[viewBox="0 0 16 16"] path')?.getAttribute('d');
      const eye = iconPath();
      await expect(eye).toBeTruthy();
      await userEvent.click(toggle);
      await expect(password).toHaveAttribute('type', 'text');
      const hide = canvas.getByRole('button', {
        name: '비밀번호 숨기기'
      });
      await expect(hide).toHaveAttribute('aria-pressed', 'true');
      // icon/Eye → icon/Eye-close (both 16 × 16 Figma icons)
      const eyeClose = iconPath();
      await expect(eyeClose).toBeTruthy();
      await expect(eyeClose).not.toBe(eye);
      await userEvent.keyboard('{Enter}');
      await expect(password).toHaveAttribute('type', 'password');
      await expect(canvas.getByRole('button', {
        name: '비밀번호 표시'
      })).toHaveAttribute('aria-pressed', 'false');
      await expect(iconPath()).toBe(eye);
    });
  }
}`,...M.parameters?.docs?.source},description:{story:`Typing fills the field (Completed), the clear button empties it, the eye toggles password visibility.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: "Read-only",
  render: () => <div style={{
    width: 320,
    display: 'grid',
    gap: 24
  }}>\r
      <Input label="이름" placeholder="이름 입력" />\r
      <Input label="회원 번호" defaultValue="A-2026-0042" message="가입할 때 정해져 바꿀 수 없습니다." readOnly />\r
      <Input label="비밀번호" type="password" defaultValue="secret123" readOnly />\r
      <Input label="메모" placeholder="메모 입력" />\r
    </div>,
  play: async ({
    canvas,
    userEvent,
    step
  }) => {
    const name = canvas.getByRole('textbox', {
      name: '이름'
    });
    const memo = canvas.getByRole('textbox', {
      name: '메모'
    });
    const readOnly = canvas.getByRole<HTMLInputElement>('textbox', {
      name: '회원 번호'
    });
    const password = canvas.getByLabelText('비밀번호');
    await step('value, read-only state and description stay available to assistive technology', async () => {
      await expect(readOnly).toHaveValue('A-2026-0042');
      await expect(readOnly).toHaveAttribute('readonly');
      await expect(readOnly).toBeEnabled();
      await expect(readOnly).toHaveAccessibleDescription('가입할 때 정해져 바꿀 수 없습니다.');
      await expect(readOnly.closest('.ds-input')).toHaveAttribute('data-readonly');
      await expect(readOnly.closest('.ds-input')!.querySelector('.ds-input__clear')).toBeNull();
    });
    await step('Tab and Shift+Tab skip the read-only fields and the read-only eye', async () => {
      await userEvent.click(name);
      await expect(name).toHaveFocus();
      await userEvent.tab();
      await expect(memo).toHaveFocus();
      await userEvent.tab({
        shift: true
      });
      await expect(name).toHaveFocus();
    });
    await step('clicking the value does not focus it: arrow cursor, no caret, no selection', async () => {
      await expect(getComputedStyle(readOnly).cursor).toBe('default');
      await expect(getComputedStyle(readOnly).userSelect).toBe('none');
      await userEvent.click(readOnly);
      await expect(readOnly).not.toHaveFocus();
      await userEvent.dblClick(readOnly);
      await expect(readOnly).not.toHaveFocus();
      await expect(readOnly.selectionEnd! - readOnly.selectionStart!).toBe(0);
    });
    await step('clicking the label does not focus the field', async () => {
      await userEvent.click(canvas.getByText('회원 번호'));
      await expect(readOnly).not.toHaveFocus();
    });
    await step('typing changes nothing', async () => {
      await userEvent.keyboard('abc{Backspace}{Delete}');
      await expect(readOnly).toHaveValue('A-2026-0042');
    });
    await step('focus() from code goes straight back to the element that had focus', async () => {
      name.focus();
      readOnly.focus();
      await expect(name).toHaveFocus();
      password.focus();
      await expect(name).toHaveFocus();
    });
    await step('read-only password: the eye is shown in the read-only colour but is not a control', async () => {
      const eye = canvas.getByRole('button', {
        name: '비밀번호 표시'
      });
      await expect(eye).toBeDisabled();
      await expect(password).toHaveAttribute('type', 'password');
      await expect(password).toHaveValue('secret123');
    });
    await step('the normal fields still take focus and input', async () => {
      await userEvent.click(canvas.getByText('메모'));
      await expect(memo).toHaveFocus();
      await userEvent.keyboard('안녕');
      await expect(memo).toHaveValue('안녕');
    });
  }
}`,...N.parameters?.docs?.source},description:{story:`읽기 전용 칸은 값만 보여 줍니다 — 클릭 · Tab · 라벨 클릭 · focus()로 포커스를 받지 않고, 입력 · 선택이 없습니다.\r
앞뒤의 일반 칸은 그대로 동작합니다(Tab은 이름 → 메모로 건너뜀).`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: "Accessibility",
  render: () => <div style={{
    width: 320
  }}>\r
      <Input label="전화번호" defaultValue="010-12" invalid message="전화번호 형식이 아닙니다." />\r
    </div>,
  play: async ({
    canvas
  }) => {
    const input = canvas.getByRole('textbox', {
      name: '전화번호'
    });
    await expect(input).toHaveAttribute('aria-invalid', 'true');
    await expect(input).toHaveAccessibleDescription('전화번호 형식이 아닙니다.');
    // Figma Error: 2px colors/input/outline/border/error (status/danger/strong — red/700 #c10007 since A-1, 2026-10-19)
    const control = input.closest('.ds-field__control')!;
    await expect(getComputedStyle(control).boxShadow).toBe('rgb(193, 0, 7) 0px 0px 0px 2px inset');
  }
}`,...P.parameters?.docs?.source},description:{story:`Label, error and message wiring for assistive technology.`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: "Required",
  render: () => <form style={{
    width: 320,
    display: 'grid',
    gap: 24
  }} onSubmit={event => event.preventDefault()}>\r
      {FIELD_SIZES.map(size => <Input key={size} size={size} label={\`이름 (\${size})\`} placeholder="이름 입력" required />)}\r
      <Input label="메모" placeholder="메모 입력" />\r
    </form>,
  play: async ({
    canvas,
    canvasElement,
    userEvent
  }) => {
    for (const size of FIELD_SIZES) {
      const input = canvas.getByRole('textbox', {
        name: \`이름 (\${size})\`
      });
      await expect(input).toBeRequired();
      await expectRequiredMark(input.closest('.ds-field')!, '--colors-input-outline-required-default');
    }
    await expect(canvas.getByRole('textbox', {
      name: '메모'
    })).not.toBeRequired();
    await expect(canvasElement.querySelectorAll('.ds-field__required')).toHaveLength(3);
    // Native form check: empty required fields block the form until they are filled.
    const form = canvasElement.querySelector('form')!;
    await expect(form.checkValidity()).toBe(false);
    for (const size of FIELD_SIZES) await userEvent.type(canvas.getByRole('textbox', {
      name: \`이름 (\${size})\`
    }), '홍길동');
    await expect(form.checkValidity()).toBe(true);
  }
}`,...F.parameters?.docs?.source},description:{story:`라벨의 필수 표시와 입력 요소의 필수 상태를 확인합니다.`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: "Helper Text",
  render: () => <div style={{
    display: 'flex',
    gap: 24
  }}>\r
      <Input label="비밀번호" message="8자 이상, 영문과 숫자를 섞어 입력하세요." />\r
      <Input label="비밀번호" message="8자 이상, 영문과 숫자를 섞어 입력하세요." disabled />\r
    </div>,
  play: async ({
    canvasElement
  }) => {
    const [field, disabled] = canvasElement.querySelectorAll<HTMLElement>('.ds-input');
    await expectHelperMessage(field, '--colors-input-outline-helper-default');
    await expectHelperMessage(disabled, '--colors-input-outline-helper-disabled');
  }
}`,...I.parameters?.docs?.source},description:{story:`도움말과 오류 메시지, 비활성 필드의 표시를 비교합니다.`,...I.parameters?.docs?.description}}}})))()}export{N as a,R as c,A as i,y as n,F as o,D as r,j as s,I as t};