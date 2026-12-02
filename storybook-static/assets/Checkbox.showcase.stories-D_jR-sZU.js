import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{n as r}from"./iframe-CkfmTWDH.js";import{i,r as a}from"./useWholePixelCaptions-v0USQLbc.js";import{n as o,r as s,t as c}from"./FigmaMatrix-BrxChTg8.js";import{i as l,n as u,t as d}from"./pseudo-Dvf3Oq_a.js";import{n as f,t as p}from"./Checkbox-DzSs39sM.js";import{n as m,t as h}from"./CheckboxGroup-CGDOBUCY.js";import{n as g,t as _}from"./Choice.options-BRWV9BKJ.js";var v=t({Accessibility:()=>N,GroupMessage:()=>P,GroupSpacing:()=>M,Interaction:()=>j,Overview:()=>O,States:()=>A,VariantMatrix:()=>k,__namedExportsOrder:()=>F,default:()=>T});function y(e,t,n){return{size:t,label:`라벨명`,defaultChecked:e===`Checked`,indeterminate:e===`Indeterminate`,disabled:n===`Disabled`,className:n===`Hover`?d.hover:n===`Pressed`?d.pressed:void 0}}function b(){let e=[`이메일`,`SMS`,`앱 푸시`],[t,n]=(0,x.useState)([`이메일`]),r=t.length===e.length;return(0,S.jsxs)(`div`,{style:{display:`grid`,gap:12},children:[(0,S.jsx)(p,{size:`md`,label:`전체 동의`,checked:r,indeterminate:t.length>0&&!r,onChange:t=>n(t.target.checked?e:[])}),(0,S.jsx)(h,{"aria-label":`수신 채널`,value:t,onChange:n,name:`channel`,size:`md`,style:{paddingLeft:22},children:e.map(e=>(0,S.jsx)(p,{value:e,label:e},e))})]})}var x,S,C,w,T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{x=n(),f(),m(),g(),s(),l(),a(),S=r(),{expect:C,within:w}=__STORYBOOK_MODULE_TEST__,T={title:`Components/Checkbox/Gallery`,id:`components-checkbox-showcase`,tags:[`!manifest`],parameters:{...u,controls:{disable:!0}}},E=[`Unchecked`,`Checked`,`Indeterminate`],D=[`Default`,`Hover`,`Pressed`,`Disabled`],O={name:`Overview`,render:()=>(0,S.jsxs)(`div`,{children:[(0,S.jsx)(o,{title:`Size (sm · md · lg)`,children:_.map(e=>(0,S.jsx)(p,{size:e,label:`체크박스 ${e}`,defaultChecked:!0},e))}),(0,S.jsxs)(o,{title:`Selection (Unchecked · Checked · Indeterminate)`,children:[(0,S.jsx)(p,{label:`선택 안 함`}),(0,S.jsx)(p,{label:`선택`,defaultChecked:!0}),(0,S.jsx)(p,{label:`일부 선택`,indeterminate:!0})]}),(0,S.jsxs)(o,{title:`Disabled`,children:[(0,S.jsx)(p,{label:`선택 안 함`,disabled:!0}),(0,S.jsx)(p,{label:`선택`,defaultChecked:!0,disabled:!0}),(0,S.jsx)(p,{label:`일부 선택`,indeterminate:!0,disabled:!0})]})]})},k={name:`Variants`,render:()=>(0,S.jsx)(c,{columns:[...D],rows:E.flatMap(e=>_.map(t=>({label:`${e} · ${t}`,cells:D.map(n=>({figma:`Selection=${e}, Size=${t}, State=${n}`,node:(0,S.jsx)(p,{...y(e,t,n)})}))})))}),play:async({canvasElement:e})=>{await C(e.querySelectorAll(`[data-figma]`)).toHaveLength(36)}},A={name:`States`,render:()=>(0,S.jsx)(`div`,{children:E.map(e=>(0,S.jsx)(o,{title:e,children:D.map(t=>(0,S.jsx)(p,{...y(e,`md`,t),label:i(t)},t))},e))})},j={name:`Interaction`,render:()=>(0,S.jsx)(b,{}),play:async({canvas:e,userEvent:t,step:n})=>{let r=e.getByRole(`checkbox`,{name:`전체 동의`}),i=e.getByRole(`checkbox`,{name:`SMS`});await n(`partially selected → indeterminate (aria-checked="mixed")`,async()=>{await C(r).toHaveProperty(`indeterminate`,!0),await C(r).toBePartiallyChecked()}),await n(`clicking the indeterminate parent clears every child (unchecked, not checked)`,async()=>{await t.click(r),await C(r).not.toBeChecked(),await C(r).toHaveProperty(`indeterminate`,!1);for(let t of[`이메일`,`SMS`,`앱 푸시`])await C(e.getByRole(`checkbox`,{name:t})).not.toBeChecked()}),await n(`Space on the indeterminate parent clears every child too`,async()=>{await t.click(e.getByText(`이메일`)),await C(r).toHaveProperty(`indeterminate`,!0),r.focus(),await t.keyboard(` `),await C(r).not.toBeChecked(),await C(e.getByRole(`checkbox`,{name:`이메일`})).not.toBeChecked()}),await n(`clicking the label toggles a child`,async()=>{await t.click(e.getByText(`이메일`)),await t.click(e.getByText(`SMS`)),await C(i).toBeChecked(),await C(r).toHaveProperty(`indeterminate`,!0)}),await n(`Space toggles the focused checkbox`,async()=>{let n=e.getByRole(`checkbox`,{name:`앱 푸시`});n.focus(),await t.keyboard(` `),await C(n).toBeChecked(),await C(r).toBeChecked(),await C(r).toHaveProperty(`indeterminate`,!1)}),await n(`parent unchecks every child`,async()=>{await t.click(r),await C(i).not.toBeChecked()})}},M={name:`그룹 간격`,render:()=>(0,S.jsxs)(`div`,{style:{display:`grid`,gap:24},children:[(0,S.jsx)(h,{"aria-label":`세로`,name:`spacing-v`,children:[`a`,`b`,`c`].map(e=>(0,S.jsx)(p,{value:e,label:`체크 ${e}`},e))}),(0,S.jsx)(`div`,{style:{width:200},children:(0,S.jsx)(h,{"aria-label":`가로`,orientation:`horizontal`,name:`spacing-h`,children:[`a`,`b`,`c`,`d`,`e`].map(e=>(0,S.jsx)(p,{value:e,label:`체크 ${e}`},e))})})]}),play:async({canvas:e})=>{let t=t=>[...e.getByRole(`group`,{name:t}).children].map(e=>e.getBoundingClientRect()),n=t(`세로`);await C(n.slice(1).map((e,t)=>Math.round(e.top-n[t].bottom))).toEqual([8,8]);let r=t(`가로`);await C(Math.round(r[1].left-r[0].right)).toBe(16);let i=r.find(e=>e.top>r[0].bottom);await C(Math.round(i.top-r[0].bottom)).toBe(8)}},N={name:`Accessibility`,render:()=>(0,S.jsxs)(h,{"aria-label":`알림 설정`,defaultValue:[`news`],children:[(0,S.jsx)(p,{value:`news`,label:`소식 받기`}),(0,S.jsx)(p,{value:`ads`,label:`광고 수신`,disabled:!0}),(0,S.jsx)(p,{value:`hidden`,"aria-label":`라벨 없는 체크박스`})]}),play:async({canvas:e})=>{await C(e.getByRole(`group`,{name:`알림 설정`})).toBeInTheDocument(),await C(e.getByRole(`checkbox`,{name:`소식 받기`})).toBeChecked(),await C(e.getByRole(`checkbox`,{name:`광고 수신`})).toBeDisabled(),await C(e.getByRole(`checkbox`,{name:`라벨 없는 체크박스`})).not.toBeChecked();let t=e.getByRole(`checkbox`,{name:`소식 받기`});await C(getComputedStyle(t).backgroundColor).toBe(`rgb(0, 74, 56)`)}},P={name:`그룹 메시지`,render:()=>(0,S.jsxs)(`div`,{style:{display:`flex`,gap:48},children:[(0,S.jsxs)(h,{"aria-label":`오류 묶음`,invalid:!0,message:`하나 이상 고르세요.`,orientation:`horizontal`,children:[(0,S.jsx)(p,{value:`v0`,label:`디자인`}),(0,S.jsx)(p,{value:`v1`,label:`개발`})]}),(0,S.jsxs)(h,{"aria-label":`도움말 묶음`,message:`여러 개 고를 수 있습니다.`,orientation:`horizontal`,children:[(0,S.jsx)(p,{value:`v0`,label:`디자인`}),(0,S.jsx)(p,{value:`v1`,label:`개발`})]})]}),play:async({canvasElement:e})=>{let t=e=>{let t=document.createElement(`span`);t.style.color=`var(${e})`,document.body.append(t);let n=getComputedStyle(t).color;return t.remove(),n},[n,r]=e.querySelectorAll(`.ds-choice-field`),i=w(n).getByRole(`group`,{name:`오류 묶음`}),a=n.querySelector(`.ds-field-message`);await C(a).toHaveAttribute(`data-type`,`error`),await C(a.querySelector(`svg`)).toBeTruthy(),await C(getComputedStyle(a).color).toBe(t(`--colors-input-outline-helper-error`)),await C(Math.abs(a.getBoundingClientRect().top-i.getBoundingClientRect().bottom-6)).toBeLessThan(.5);for(let e of w(n).getAllByRole(`checkbox`))await C(e).toHaveAttribute(`aria-invalid`,`true`),await C(e).toHaveAccessibleDescription(`하나 이상 고르세요.`);let o=r.querySelector(`.ds-field-message`);await C(o).toHaveAttribute(`data-type`,`helper`),await C(o.querySelector(`svg`)).toBeNull(),await C(getComputedStyle(o).color).toBe(t(`--colors-input-outline-helper-default`));for(let e of w(r).getAllByRole(`checkbox`))await C(e).not.toHaveAttribute(`aria-invalid`)}},F=[`Overview`,`VariantMatrix`,`States`,`Interaction`,`GroupSpacing`,`Accessibility`,`GroupMessage`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: "Overview",
  render: () => <div>\r
      <StorySection title="Size (sm · md · lg)">\r
        {CHOICE_SIZES.map(size => <Checkbox key={size} size={size} label={\`체크박스 \${size}\`} defaultChecked />)}\r
      </StorySection>\r
      <StorySection title="Selection (Unchecked · Checked · Indeterminate)">\r
        <Checkbox label="선택 안 함" />\r
        <Checkbox label="선택" defaultChecked />\r
        <Checkbox label="일부 선택" indeterminate />\r
      </StorySection>\r
      <StorySection title="Disabled">\r
        <Checkbox label="선택 안 함" disabled />\r
        <Checkbox label="선택" defaultChecked disabled />\r
        <Checkbox label="일부 선택" indeterminate disabled />\r
      </StorySection>\r
    </div>
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: "Variants",
  render: () => <FigmaMatrix columns={[...STATES]} rows={SELECTIONS.flatMap(selection => CHOICE_SIZES.map(size => ({
    label: \`\${selection} · \${size}\`,
    cells: STATES.map(state => ({
      figma: \`Selection=\${selection}, Size=\${size}, State=\${state}\`,
      node: <Checkbox {...figmaVariant(selection, size, state)} />
    }))
  })))} />,
  play: async ({
    canvasElement
  }) => {
    await expect(canvasElement.querySelectorAll('[data-figma]')).toHaveLength(36);
  }
}`,...k.parameters?.docs?.source},description:{story:`크기와 상태별 표현을 비교합니다.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: "States",
  render: () => <div>\r
      {SELECTIONS.map(selection => <StorySection key={selection} title={selection}>\r
          {STATES.map(state => <Checkbox key={state} {...figmaVariant(selection, 'md', state)} label={koLabel(state)} />)}\r
        </StorySection>)}\r
    </div>
}`,...A.parameters?.docs?.source},description:{story:`Every state at size md.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: "Interaction",
  render: () => <SelectAll />,
  play: async ({
    canvas,
    userEvent,
    step
  }) => {
    const parent = canvas.getByRole('checkbox', {
      name: '전체 동의'
    });
    const sms = canvas.getByRole('checkbox', {
      name: 'SMS'
    });
    await step('partially selected → indeterminate (aria-checked="mixed")', async () => {
      await expect(parent).toHaveProperty('indeterminate', true);
      await expect(parent).toBePartiallyChecked();
    });
    await step('clicking the indeterminate parent clears every child (unchecked, not checked)', async () => {
      await userEvent.click(parent);
      await expect(parent).not.toBeChecked();
      await expect(parent).toHaveProperty('indeterminate', false);
      for (const name of ['이메일', 'SMS', '앱 푸시']) await expect(canvas.getByRole('checkbox', {
        name
      })).not.toBeChecked();
    });
    await step('Space on the indeterminate parent clears every child too', async () => {
      await userEvent.click(canvas.getByText('이메일'));
      await expect(parent).toHaveProperty('indeterminate', true);
      parent.focus();
      await userEvent.keyboard(' ');
      await expect(parent).not.toBeChecked();
      await expect(canvas.getByRole('checkbox', {
        name: '이메일'
      })).not.toBeChecked();
    });
    await step('clicking the label toggles a child', async () => {
      await userEvent.click(canvas.getByText('이메일'));
      await userEvent.click(canvas.getByText('SMS'));
      await expect(sms).toBeChecked();
      await expect(parent).toHaveProperty('indeterminate', true);
    });
    await step('Space toggles the focused checkbox', async () => {
      const push = canvas.getByRole('checkbox', {
        name: '앱 푸시'
      });
      push.focus();
      await userEvent.keyboard(' ');
      await expect(push).toBeChecked();
      await expect(parent).toBeChecked();
      await expect(parent).toHaveProperty('indeterminate', false);
    });
    await step('parent unchecks every child', async () => {
      await userEvent.click(parent);
      await expect(sms).not.toBeChecked();
    });
  }
}`,...j.parameters?.docs?.source},description:{story:`Click and Space toggle; a parent checkbox shows Indeterminate while only some children are checked, and activating it in that state clears every child.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: '그룹 간격',
  render: () => <div style={{
    display: 'grid',
    gap: 24
  }}>\r
      <CheckboxGroup aria-label="세로" name="spacing-v">\r
        {['a', 'b', 'c'].map(v => <Checkbox key={v} value={v} label={\`체크 \${v}\`} />)}\r
      </CheckboxGroup>\r
      <div style={{
      width: 200
    }}>\r
        <CheckboxGroup aria-label="가로" orientation="horizontal" name="spacing-h">\r
          {['a', 'b', 'c', 'd', 'e'].map(v => <Checkbox key={v} value={v} label={\`체크 \${v}\`} />)}\r
        </CheckboxGroup>\r
      </div>\r
    </div>,
  play: async ({
    canvas
  }) => {
    const boxes = (name: string) => [...canvas.getByRole('group', {
      name
    }).children].map(c => c.getBoundingClientRect());
    const v = boxes('세로');
    await expect(v.slice(1).map((r, i) => Math.round(r.top - v[i].bottom))).toEqual([8, 8]);
    const h = boxes('가로');
    await expect(Math.round(h[1].left - h[0].right)).toBe(16);
    const wrapped = h.find(r => r.top > h[0].bottom)!;
    await expect(Math.round(wrapped.top - h[0].bottom)).toBe(8);
  }
}`,...M.parameters?.docs?.source},description:{story:`세로·가로 그룹의 항목 간격과 줄바꿈을 비교합니다.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: "Accessibility",
  render: () => <CheckboxGroup aria-label="알림 설정" defaultValue={['news']}>\r
      <Checkbox value="news" label="소식 받기" />\r
      <Checkbox value="ads" label="광고 수신" disabled />\r
      <Checkbox value="hidden" aria-label="라벨 없는 체크박스" />\r
    </CheckboxGroup>,
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByRole('group', {
      name: '알림 설정'
    })).toBeInTheDocument();
    await expect(canvas.getByRole('checkbox', {
      name: '소식 받기'
    })).toBeChecked();
    await expect(canvas.getByRole('checkbox', {
      name: '광고 수신'
    })).toBeDisabled();
    await expect(canvas.getByRole('checkbox', {
      name: '라벨 없는 체크박스'
    })).not.toBeChecked();
    // Figma Checked/Default: colors/checkbox/background/checked/default (#004a38)
    const box = canvas.getByRole('checkbox', {
      name: '소식 받기'
    });
    await expect(getComputedStyle(box).backgroundColor).toBe('rgb(0, 74, 56)');
  }
}`,...N.parameters?.docs?.source},description:{story:`Native checkbox semantics: name from the label, disabled state, group role.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: "그룹 메시지",
  render: () => <div style={{
    display: 'flex',
    gap: 48
  }}>\r
      <CheckboxGroup aria-label="오류 묶음" invalid message="하나 이상 고르세요." orientation="horizontal">\r
        <Checkbox value="v0" label="디자인" />\r
        <Checkbox value="v1" label="개발" />\r
      </CheckboxGroup>\r
      <CheckboxGroup aria-label="도움말 묶음" message="여러 개 고를 수 있습니다." orientation="horizontal">\r
        <Checkbox value="v0" label="디자인" />\r
        <Checkbox value="v1" label="개발" />\r
      </CheckboxGroup>\r
    </div>,
  play: async ({
    canvasElement
  }) => {
    const color = (token: string) => {
      const p = document.createElement('span');
      p.style.color = \`var(\${token})\`;
      document.body.append(p);
      const c = getComputedStyle(p).color;
      p.remove();
      return c;
    };
    const [errorField, helpField] = canvasElement.querySelectorAll<HTMLElement>('.ds-choice-field');
    const group = within(errorField).getByRole('group', {
      name: '오류 묶음'
    });
    const message = errorField.querySelector<HTMLElement>('.ds-field-message')!;
    await expect(message).toHaveAttribute('data-type', 'error');
    await expect(message.querySelector('svg')).toBeTruthy();
    await expect(getComputedStyle(message).color).toBe(color('--colors-input-outline-helper-error'));
    await expect(Math.abs(message.getBoundingClientRect().top - group.getBoundingClientRect().bottom - 6)).toBeLessThan(0.5);
    for (const input of within(errorField).getAllByRole('checkbox')) {
      await expect(input).toHaveAttribute('aria-invalid', 'true');
      await expect(input).toHaveAccessibleDescription('하나 이상 고르세요.');
    }
    const help = helpField.querySelector<HTMLElement>('.ds-field-message')!;
    await expect(help).toHaveAttribute('data-type', 'helper');
    await expect(help.querySelector('svg')).toBeNull();
    await expect(getComputedStyle(help).color).toBe(color('--colors-input-outline-helper-default'));
    for (const input of within(helpField).getAllByRole('checkbox')) await expect(input).not.toHaveAttribute('aria-invalid');
  }
}`,...P.parameters?.docs?.source},description:{story:'Rules 04 "그룹 오류": input_message Error 6px under the group, the items carry aria-invalid and read the message; a\r\nmessage without `invalid` is the grey help text.',...P.parameters?.docs?.description}}}})))()}export{I as a,A as i,P as n,O as r,v as t};