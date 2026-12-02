import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{n as r}from"./iframe-Cz1xIMnm.js";import{i,r as a}from"./useWholePixelCaptions-v0USQLbc.js";import{n as o,r as s,t as c}from"./FigmaMatrix-CLH7dv6S.js";import{i as l,n as u,t as d}from"./pseudo-Dvf3Oq_a.js";import{n as f,t as p}from"./Choice.options-BRWV9BKJ.js";import{n as m,t as h}from"./Radio-DZkbBJut.js";import{n as g,t as _}from"./RadioGroup-CatvnsWH.js";var v=t({Accessibility:()=>N,GroupMessage:()=>P,GroupSpacing:()=>M,Interaction:()=>j,Overview:()=>O,States:()=>A,VariantMatrix:()=>k,__namedExportsOrder:()=>F,default:()=>T});function y(e,t,n,r){return{size:t,name:r,value:`v`,label:`라벨명`,defaultChecked:e===`Selected`,disabled:n===`Disabled`,className:n===`Hover`?d.hover:n===`Pressed`?d.pressed:void 0}}function b(){let[e,t]=(0,x.useState)(null);return(0,S.jsxs)(`div`,{style:{display:`grid`,gap:12},children:[(0,S.jsxs)(_,{"aria-label":`배송 방법`,value:e,onChange:t,size:`md`,children:[(0,S.jsx)(h,{value:`normal`,label:`일반 배송`}),(0,S.jsx)(h,{value:`express`,label:`빠른 배송`}),(0,S.jsx)(h,{value:`pickup`,label:`매장 수령`})]}),(0,S.jsxs)(`output`,{style:{font:`12px sans-serif`},children:[`선택: `,e??`없음`]})]})}var x,S,C,w,T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{x=n(),m(),g(),f(),s(),l(),a(),S=r(),{expect:C,within:w}=__STORYBOOK_MODULE_TEST__,T={title:`Components/Radio/Gallery`,id:`components-radio-showcase`,tags:[`!manifest`],parameters:{...u,controls:{disable:!0}}},E=[`Unselected`,`Selected`],D=[`Default`,`Hover`,`Pressed`,`Disabled`],O={name:`Overview`,render:()=>(0,S.jsxs)(`div`,{children:[(0,S.jsx)(o,{title:`Size (sm · md · lg)`,children:p.map(e=>(0,S.jsx)(h,{size:e,name:`overview-${e}`,value:e,label:`라디오 ${e}`,defaultChecked:!0},e))}),(0,S.jsxs)(o,{title:`RadioGroup (vertical · horizontal)`,children:[(0,S.jsxs)(_,{"aria-label":`결제 수단`,defaultValue:`card`,size:`md`,children:[(0,S.jsx)(h,{value:`card`,label:`카드`}),(0,S.jsx)(h,{value:`bank`,label:`계좌이체`}),(0,S.jsx)(h,{value:`phone`,label:`휴대폰`,disabled:!0})]}),(0,S.jsxs)(_,{"aria-label":`기간`,defaultValue:`7d`,orientation:`horizontal`,size:`md`,children:[(0,S.jsx)(h,{value:`7d`,label:`7일`}),(0,S.jsx)(h,{value:`30d`,label:`30일`}),(0,S.jsx)(h,{value:`90d`,label:`90일`})]})]})]})},k={name:`Variants`,render:()=>(0,S.jsx)(c,{columns:[...D],rows:E.flatMap(e=>p.map(t=>({label:`${e} · ${t}`,cells:D.map(n=>({figma:`Selection=${e}, Size=${t}, State=${n}`,node:(0,S.jsx)(h,{...y(e,t,n,`matrix-${e}-${t}-${n}`)})}))})))}),play:async({canvasElement:e})=>{await C(e.querySelectorAll(`[data-figma]`)).toHaveLength(24)}},A={name:`States`,render:()=>(0,S.jsx)(`div`,{children:E.map(e=>(0,S.jsx)(o,{title:e,children:D.map(t=>(0,S.jsx)(h,{...y(e,`md`,t,`states-${e}-${t}`),label:i(t)},t))},e))})},j={name:`Interaction`,render:()=>(0,S.jsx)(b,{}),play:async({canvas:e,userEvent:t,step:n})=>{let r=e.getByRole(`radio`,{name:`일반 배송`}),i=e.getByRole(`radio`,{name:`빠른 배송`});await n(`click selects`,async()=>{await t.click(e.getByText(`일반 배송`)),await C(r).toBeChecked(),await C(e.getByText(`선택: normal`)).toBeInTheDocument()}),await n(`ArrowDown moves to the next radio`,async()=>{r.focus(),await t.keyboard(`{ArrowDown}`),await C(i).toBeChecked(),await C(i).toHaveFocus(),await C(e.getByText(`선택: express`)).toBeInTheDocument()})}},M={name:`그룹 간격`,render:()=>(0,S.jsxs)(`div`,{style:{display:`grid`,gap:24},children:[(0,S.jsx)(_,{"aria-label":`세로`,name:`spacing-v`,defaultValue:`a`,children:[`a`,`b`,`c`].map(e=>(0,S.jsx)(h,{value:e,label:`라디오 ${e}`},e))}),(0,S.jsx)(`div`,{style:{width:200},children:(0,S.jsx)(_,{"aria-label":`가로`,orientation:`horizontal`,name:`spacing-h`,defaultValue:`a`,children:[`a`,`b`,`c`,`d`,`e`].map(e=>(0,S.jsx)(h,{value:e,label:`라디오 ${e}`},e))})})]}),play:async({canvas:e})=>{let t=t=>[...e.getByRole(`radiogroup`,{name:t}).children].map(e=>e.getBoundingClientRect()),n=t(`세로`);await C(n.slice(1).map((e,t)=>Math.round(e.top-n[t].bottom))).toEqual([8,8]);let r=t(`가로`);await C(Math.round(r[1].left-r[0].right)).toBe(16);let i=r.find(e=>e.top>r[0].bottom);await C(Math.round(i.top-r[0].bottom)).toBe(8)}},N={name:`Accessibility`,render:()=>(0,S.jsxs)(_,{"aria-label":`공개 범위`,defaultValue:`team`,required:!0,children:[(0,S.jsx)(h,{value:`all`,label:`전체 공개`}),(0,S.jsx)(h,{value:`team`,label:`팀 공개`}),(0,S.jsx)(h,{value:`me`,label:`나만 보기`,disabled:!0})]}),play:async({canvas:e})=>{let t=e.getByRole(`radiogroup`,{name:`공개 범위`}),n=e.getAllByRole(`radio`);await C(t).toHaveAttribute(`aria-required`,`true`),await C(new Set(n.map(e=>e.getAttribute(`name`))).size).toBe(1),await C(e.getByRole(`radio`,{name:`팀 공개`})).toBeChecked(),await C(e.getByRole(`radio`,{name:`나만 보기`})).toBeDisabled()}},P={name:`그룹 메시지`,render:()=>(0,S.jsxs)(`div`,{style:{display:`flex`,gap:48},children:[(0,S.jsxs)(_,{"aria-label":`오류 묶음`,invalid:!0,message:`하나 이상 고르세요.`,orientation:`horizontal`,children:[(0,S.jsx)(h,{value:`v0`,label:`일반`}),(0,S.jsx)(h,{value:`v1`,label:`긴급`})]}),(0,S.jsxs)(_,{"aria-label":`도움말 묶음`,message:`여러 개 고를 수 있습니다.`,orientation:`horizontal`,children:[(0,S.jsx)(h,{value:`v0`,label:`일반`}),(0,S.jsx)(h,{value:`v1`,label:`긴급`})]})]}),play:async({canvasElement:e})=>{let t=e=>{let t=document.createElement(`span`);t.style.color=`var(${e})`,document.body.append(t);let n=getComputedStyle(t).color;return t.remove(),n},[n,r]=e.querySelectorAll(`.ds-choice-field`),i=w(n).getByRole(`radiogroup`,{name:`오류 묶음`}),a=n.querySelector(`.ds-field-message`);await C(a).toHaveAttribute(`data-type`,`error`),await C(a.querySelector(`svg`)).toBeTruthy(),await C(getComputedStyle(a).color).toBe(t(`--colors-input-outline-helper-error`)),await C(Math.abs(a.getBoundingClientRect().top-i.getBoundingClientRect().bottom-6)).toBeLessThan(.5);for(let e of w(n).getAllByRole(`radio`))await C(i).toHaveAttribute(`aria-invalid`,`true`),await C(e).toHaveAccessibleDescription(`하나 이상 고르세요.`);let o=r.querySelector(`.ds-field-message`);await C(o).toHaveAttribute(`data-type`,`helper`),await C(o.querySelector(`svg`)).toBeNull(),await C(getComputedStyle(o).color).toBe(t(`--colors-input-outline-helper-default`));for(let e of w(r).getAllByRole(`radio`))await C(e).not.toHaveAttribute(`aria-invalid`)}},F=[`Overview`,`VariantMatrix`,`States`,`Interaction`,`GroupSpacing`,`Accessibility`,`GroupMessage`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: "Overview",
  render: () => <div>\r
      <StorySection title="Size (sm · md · lg)">\r
        {CHOICE_SIZES.map(size => <Radio key={size} size={size} name={\`overview-\${size}\`} value={size} label={\`라디오 \${size}\`} defaultChecked />)}\r
      </StorySection>\r
      <StorySection title="RadioGroup (vertical · horizontal)">\r
        <RadioGroup aria-label="결제 수단" defaultValue="card" size="md">\r
          <Radio value="card" label="카드" />\r
          <Radio value="bank" label="계좌이체" />\r
          <Radio value="phone" label="휴대폰" disabled />\r
        </RadioGroup>\r
        <RadioGroup aria-label="기간" defaultValue="7d" orientation="horizontal" size="md">\r
          <Radio value="7d" label="7일" />\r
          <Radio value="30d" label="30일" />\r
          <Radio value="90d" label="90일" />\r
        </RadioGroup>\r
      </StorySection>\r
    </div>
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: "Variants",
  render: () => <FigmaMatrix columns={[...STATES]} rows={SELECTIONS.flatMap(selection => CHOICE_SIZES.map(size => ({
    label: \`\${selection} · \${size}\`,
    cells: STATES.map(state => ({
      figma: \`Selection=\${selection}, Size=\${size}, State=\${state}\`,
      node: <Radio {...figmaVariant(selection, size, state, \`matrix-\${selection}-\${size}-\${state}\`)} />
    }))
  })))} />,
  play: async ({
    canvasElement
  }) => {
    await expect(canvasElement.querySelectorAll('[data-figma]')).toHaveLength(24);
  }
}`,...k.parameters?.docs?.source},description:{story:`크기와 상태별 표현을 비교합니다.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: "States",
  render: () => <div>\r
      {SELECTIONS.map(selection => <StorySection key={selection} title={selection}>\r
          {STATES.map(state => <Radio key={state} {...figmaVariant(selection, 'md', state, \`states-\${selection}-\${state}\`)} label={koLabel(state)} />)}\r
        </StorySection>)}\r
    </div>
}`,...A.parameters?.docs?.source},description:{story:`Every state at size md.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: "Interaction",
  render: () => <Controlled />,
  play: async ({
    canvas,
    userEvent,
    step
  }) => {
    const normal = canvas.getByRole('radio', {
      name: '일반 배송'
    });
    const express = canvas.getByRole('radio', {
      name: '빠른 배송'
    });
    await step('click selects', async () => {
      await userEvent.click(canvas.getByText('일반 배송'));
      await expect(normal).toBeChecked();
      await expect(canvas.getByText('선택: normal')).toBeInTheDocument();
    });
    await step('ArrowDown moves to the next radio', async () => {
      normal.focus();
      await userEvent.keyboard('{ArrowDown}');
      await expect(express).toBeChecked();
      await expect(express).toHaveFocus();
      await expect(canvas.getByText('선택: express')).toBeInTheDocument();
    });
  }
}`,...j.parameters?.docs?.source},description:{story:`Click selects; arrow keys move the selection inside the group (native radio behaviour).`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: '그룹 간격',
  render: () => <div style={{
    display: 'grid',
    gap: 24
  }}>\r
      <RadioGroup aria-label="세로" name="spacing-v" defaultValue="a">\r
        {['a', 'b', 'c'].map(v => <Radio key={v} value={v} label={\`라디오 \${v}\`} />)}\r
      </RadioGroup>\r
      <div style={{
      width: 200
    }}>\r
        <RadioGroup aria-label="가로" orientation="horizontal" name="spacing-h" defaultValue="a">\r
          {['a', 'b', 'c', 'd', 'e'].map(v => <Radio key={v} value={v} label={\`라디오 \${v}\`} />)}\r
        </RadioGroup>\r
      </div>\r
    </div>,
  play: async ({
    canvas
  }) => {
    const boxes = (name: string) => [...canvas.getByRole('radiogroup', {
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
  render: () => <RadioGroup aria-label="공개 범위" defaultValue="team" required>\r
      <Radio value="all" label="전체 공개" />\r
      <Radio value="team" label="팀 공개" />\r
      <Radio value="me" label="나만 보기" disabled />\r
    </RadioGroup>,
  play: async ({
    canvas
  }) => {
    const group = canvas.getByRole('radiogroup', {
      name: '공개 범위'
    });
    const radios = canvas.getAllByRole('radio');
    await expect(group).toHaveAttribute('aria-required', 'true');
    await expect(new Set(radios.map(r => r.getAttribute('name'))).size).toBe(1);
    await expect(canvas.getByRole('radio', {
      name: '팀 공개'
    })).toBeChecked();
    await expect(canvas.getByRole('radio', {
      name: '나만 보기'
    })).toBeDisabled();
  }
}`,...N.parameters?.docs?.source},description:{story:`radiogroup role with an accessible name; radios share one generated name.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: "그룹 메시지",
  render: () => <div style={{
    display: 'flex',
    gap: 48
  }}>\r
      <RadioGroup aria-label="오류 묶음" invalid message="하나 이상 고르세요." orientation="horizontal">\r
        <Radio value="v0" label="일반" />\r
        <Radio value="v1" label="긴급" />\r
      </RadioGroup>\r
      <RadioGroup aria-label="도움말 묶음" message="여러 개 고를 수 있습니다." orientation="horizontal">\r
        <Radio value="v0" label="일반" />\r
        <Radio value="v1" label="긴급" />\r
      </RadioGroup>\r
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
    const group = within(errorField).getByRole('radiogroup', {
      name: '오류 묶음'
    });
    const message = errorField.querySelector<HTMLElement>('.ds-field-message')!;
    await expect(message).toHaveAttribute('data-type', 'error');
    await expect(message.querySelector('svg')).toBeTruthy();
    await expect(getComputedStyle(message).color).toBe(color('--colors-input-outline-helper-error'));
    await expect(Math.abs(message.getBoundingClientRect().top - group.getBoundingClientRect().bottom - 6)).toBeLessThan(0.5);
    for (const input of within(errorField).getAllByRole('radio')) {
      await expect(group).toHaveAttribute('aria-invalid', 'true');
      await expect(input).toHaveAccessibleDescription('하나 이상 고르세요.');
    }
    const help = helpField.querySelector<HTMLElement>('.ds-field-message')!;
    await expect(help).toHaveAttribute('data-type', 'helper');
    await expect(help.querySelector('svg')).toBeNull();
    await expect(getComputedStyle(help).color).toBe(color('--colors-input-outline-helper-default'));
    for (const input of within(helpField).getAllByRole('radio')) await expect(input).not.toHaveAttribute('aria-invalid');
  }
}`,...P.parameters?.docs?.source},description:{story:'Rules 04 "그룹 오류": input_message Error 6px under the group, the items carry aria-invalid and read the message; a\r\nmessage without `invalid` is the grey help text.',...P.parameters?.docs?.description}}}})))()}export{I as a,A as i,O as n,v as r,P as t};