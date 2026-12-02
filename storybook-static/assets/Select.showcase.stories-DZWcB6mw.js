import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{i as r,o as i}from"./Select-Cj1OadUY.js";import{n as a}from"./iframe-Cz1xIMnm.js";import{i as o,r as s}from"./useWholePixelCaptions-v0USQLbc.js";import{n as c,r as l,t as u}from"./FigmaMatrix-CLH7dv6S.js";import{i as d,n as f,t as p}from"./pseudo-Dvf3Oq_a.js";import{n as m,t as h}from"./FieldMessage-BLwOPx18.js";import{n as g,r as ee}from"./Field.options-DI9KDT1C.js";import{i as _,n as v,r as y,t as b}from"./SelectOption-DOhWOnRM.js";import{n as x,t as S}from"./Select-CDFjFX79.js";import{i as C,n as w,r as te,t as T}from"./helperMessage-DwAdrDjt.js";var ne=t({Accessibility:()=>Y,HelperMessage:()=>Z,Interaction:()=>J,ListboxMatrix:()=>H,LongList:()=>q,MessageMatrix:()=>G,Open:()=>B,OptionMatrix:()=>W,Overview:()=>R,RequiredMark:()=>X,States:()=>K,VariantMatrix:()=>z,__namedExportsOrder:()=>Q,default:()=>P});function E(e,t){let n={size:e,label:`라벨명`},r={defaultValue:`figma`};switch(t){case`Default`:return{...n};case`Hover`:return{...n,className:p.hover};case`Focus`:return{...n};case`Open`:return{...n,...r,open:!0};case`Completed`:return{...n,...r};case`Error`:return{...n,...r,invalid:!0};case`Disabled`:return{...n,disabled:!0};case`Read-only`:return{...n,...r,readOnly:!0}}}function D({size:e,state:t}){let n=(0,k.useRef)(null);return(0,k.useEffect)(()=>{t===`Focus`&&n.current?.querySelector(`.ds-select`)?.setAttribute(`data-focus-visible`,`true`)},[t]),(0,A.jsx)(`div`,{ref:n,style:{display:`contents`},children:(0,A.jsx)(S,{...E(e,t),children:I})})}function O(){let[e,t]=(0,k.useState)(null);return(0,A.jsxs)(`div`,{style:{width:320,display:`grid`,gap:12,paddingBottom:240},children:[(0,A.jsx)(S,{label:`과일`,value:e,onChange:t,name:`fruit`,children:L.slice(0,5).map(e=>(0,A.jsx)(b,{id:e,disabled:e===`체리`,children:e},e))}),(0,A.jsxs)(`output`,{style:{font:`12px sans-serif`},children:[`선택: `,e??`없음`]})]})}var k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{k=n(),i(),x(),v(),_(),m(),ee(),l(),d(),s(),C(),w(),A=a(),{expect:j,waitFor:M,within:N}=__STORYBOOK_MODULE_TEST__,P={title:`Components/Select/Gallery`,id:`components-select-showcase`,tags:[`!manifest`],parameters:{...f,controls:{disable:!0}}},F=[`Default`,`Hover`,`Focus`,`Completed`,`Error`,`Disabled`,`Read-only`],I=(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(b,{id:`figma`,children:`내용 선택`}),(0,A.jsx)(b,{id:`other`,children:`다른 옵션`})]}),L=[`사과`,`바나나`,`체리`,`포도`,`키위`,`망고`,`복숭아`,`자두`,`수박`,`참외`,`딸기`,`레몬`],R={name:`Overview`,render:()=>(0,A.jsxs)(`div`,{children:[(0,A.jsx)(c,{title:`Size (sm · md · lg)`,children:g.map(e=>(0,A.jsx)(`div`,{style:{width:320},children:(0,A.jsx)(S,{size:e,label:`과일`,children:L.slice(0,5).map(e=>(0,A.jsx)(b,{id:e,children:e},e))})},e))}),(0,A.jsxs)(c,{title:`Message · Error · Disabled · Read-only`,children:[(0,A.jsx)(`div`,{style:{width:320},children:(0,A.jsxs)(S,{label:`부서`,defaultValue:`design`,message:`소속 부서를 선택하세요.`,messageType:`info`,children:[(0,A.jsx)(b,{id:`design`,children:`디자인`}),(0,A.jsx)(b,{id:`dev`,children:`개발`})]})}),(0,A.jsx)(`div`,{style:{width:320},children:(0,A.jsx)(S,{label:`지역`,invalid:!0,message:`지역을 선택하세요.`,children:(0,A.jsx)(b,{id:`seoul`,children:`서울`})})}),(0,A.jsx)(`div`,{style:{width:320},children:(0,A.jsx)(S,{label:`비활성`,disabled:!0,children:(0,A.jsx)(b,{id:`a`,children:`항목`})})}),(0,A.jsx)(`div`,{style:{width:320},children:(0,A.jsx)(S,{label:`읽기 전용`,defaultValue:`a`,readOnly:!0,children:(0,A.jsx)(b,{id:`a`,children:`고정 값`})})})]})]})},z={name:`Variants`,render:()=>(0,A.jsx)(u,{cellWidth:320,columns:[...F],rows:g.map(e=>({label:e,cells:F.map(t=>({figma:`Size=${e}, State=${t}`,node:(0,A.jsx)(D,{size:e,state:t})}))}))}),play:async({canvasElement:e})=>{await j(e.querySelectorAll(`[data-figma]`)).toHaveLength(21)}},B={name:`Open`,args:{size:`sm`},argTypes:{size:{control:`inline-radio`,options:g}},parameters:{controls:{disable:!1}},render:({size:e})=>(0,A.jsx)(`div`,{style:{padding:16,height:320},children:(0,A.jsx)(`div`,{"data-figma":`Size=${e}, State=Open`,style:{width:320},children:(0,A.jsx)(S,{...E(e,`Open`),children:I})})}),play:async({canvasElement:e})=>{let t=await N(e.ownerDocument.body).findByRole(`listbox`),n=e.querySelector(`.ds-select__trigger`).getBoundingClientRect();await M(()=>{let e=t.getBoundingClientRect();j(Math.round(e.top-n.bottom)).toBe(4),j(Math.round(e.width)).toBe(Math.round(n.width))})}},V=2,H={name:`Listbox`,render:()=>(0,A.jsx)(u,{cellWidth:332,columns:[`listbox`],rows:g.map(e=>({label:e,cells:[{figma:`Size=${e}`,node:(0,A.jsx)(y.Provider,{value:e,children:(0,A.jsx)(r,{"aria-label":`listbox ${e}`,className:`ds-listbox`,"data-size":e,selectionMode:`single`,defaultSelectedKeys:[String(V)],children:[0,1,2,3,4].map(e=>(0,A.jsx)(b,{id:String(e),children:`옵션명`},e))})})}]}))})},U=[`Default`,`Hover`,`Pressed`,`Selected`,`Disabled`],W={name:`Options`,render:()=>(0,A.jsx)(u,{cellWidth:320,columns:[...U],rows:g.map(e=>({label:e,cells:U.map(t=>({figma:`Size=${e}, State=${t}`,node:(0,A.jsx)(y.Provider,{value:e,children:(0,A.jsx)(r,{"aria-label":`option ${e} ${t}`,selectionMode:`single`,defaultSelectedKeys:t===`Selected`?[`o`]:[],children:(0,A.jsx)(b,{id:`o`,disabled:t===`Disabled`,className:t===`Hover`?p.hover:t===`Pressed`?p.pressed:void 0,children:`옵션명`})})})}))}))})},G={name:`Messages`,render:()=>(0,A.jsx)(`div`,{className:`ds-select`,children:(0,A.jsx)(u,{columns:[`select_message`],rows:[...[`info`,`success`,`error`,`helper`].map(e=>({label:e,cells:[{figma:`Type=${e.charAt(0).toUpperCase()+e.slice(1)}, State=Default`,node:(0,A.jsx)(h,{type:e,children:`Alert 내용`})}]})),{label:`helper · Disabled`,cells:[{figma:`Type=Helper, State=Disabled`,node:(0,A.jsx)(`div`,{className:`ds-select`,"data-disabled":``,children:(0,A.jsx)(h,{type:`helper`,disabled:!0,children:`Alert 내용`})})}]}]})})},K={name:`States`,render:()=>(0,A.jsx)(c,{title:`State`,children:F.map(e=>(0,A.jsxs)(`div`,{style:{width:320},children:[(0,A.jsx)(`div`,{style:{font:`500 11px/16px sans-serif`,marginBottom:8,color:`var(--colors-text-secondary)`},children:o(e)}),(0,A.jsx)(D,{size:`sm`,state:e})]},e))})},q={name:`긴 목록`,render:()=>(0,A.jsx)(`div`,{style:{width:320,paddingBottom:240},children:(0,A.jsx)(S,{label:`과일`,defaultOpen:!0,children:L.map(e=>(0,A.jsx)(b,{id:e,children:e},e))})})},J={name:`Interaction`,render:()=>(0,A.jsx)(O,{}),play:async({canvas:e,canvasElement:t,userEvent:n,step:r})=>{let i=N(t.ownerDocument.body),a=e.getByRole(`button`,{name:/과일/});await r(`click opens the list (Open: caret up, focus border)`,async()=>{await n.click(a),await i.findByRole(`listbox`),await j(t.querySelector(`.ds-select`)).toHaveAttribute(`data-open`)}),await r(`click an option selects it and closes the list`,async()=>{await n.click(i.getByRole(`option`,{name:`바나나`})),await j(e.getByText(`선택: 바나나`)).toBeInTheDocument(),await M(()=>j(i.queryByRole(`listbox`)).not.toBeInTheDocument()),await j(t.querySelector(`.ds-select`)).toHaveAttribute(`data-filled`)}),await r(`keyboard: ArrowDown opens, disabled option is skipped, Enter selects`,async()=>{a.focus(),await n.keyboard(`{ArrowDown}`);let t=await i.findByRole(`listbox`);await j(N(t).getByRole(`option`,{name:`바나나`})).toHaveAttribute(`aria-selected`,`true`),await j(N(t).getByRole(`option`,{name:`체리`})).toHaveAttribute(`aria-disabled`,`true`),await n.keyboard(`{ArrowDown}{Enter}`),await j(e.getByText(`선택: 포도`)).toBeInTheDocument(),await M(()=>j(a).toHaveFocus())}),await r(`Escape closes without changing the value`,async()=>{await n.keyboard(`{ArrowDown}`),await i.findByRole(`listbox`),await n.keyboard(`{Escape}`),await M(()=>j(i.queryByRole(`listbox`)).not.toBeInTheDocument()),await j(e.getByText(`선택: 포도`)).toBeInTheDocument()})}},Y={name:`Accessibility`,render:()=>(0,A.jsx)(`form`,{style:{width:320},"aria-label":`주문`,children:(0,A.jsxs)(S,{label:`배송지`,name:`region`,defaultValue:`seoul`,invalid:!0,message:`배송할 수 없는 지역입니다.`,children:[(0,A.jsx)(b,{id:`seoul`,children:`서울`}),(0,A.jsx)(b,{id:`jeju`,children:`제주`})]})}),play:async({canvas:e,canvasElement:t})=>{let n=e.getByRole(`button`,{name:/배송지/});await j(n).toHaveAttribute(`aria-haspopup`,`listbox`),await j(n).toHaveAccessibleDescription(/배송할 수 없는 지역입니다/),await j(t.querySelector(`.ds-select`)).toHaveAttribute(`data-invalid`);let r=t.querySelector(`form`);await j(new FormData(r).get(`region`)).toBe(`seoul`)}},X={name:`Required`,render:()=>(0,A.jsxs)(`div`,{style:{width:320,display:`grid`,gap:24},children:[g.map(e=>(0,A.jsxs)(S,{size:e,label:`과일 (${e})`,required:!0,children:[(0,A.jsx)(b,{id:`apple`,children:`사과`}),(0,A.jsx)(b,{id:`banana`,children:`바나나`})]},e)),(0,A.jsx)(S,{label:`메모`,children:(0,A.jsx)(b,{id:`apple`,children:`사과`})})]}),play:async({canvas:e,canvasElement:t})=>{for(let t of g){let n=e.getByRole(`button`,{name:e=>e.endsWith(`과일 (${t})`),description:`필수`});await te(n.closest(`.ds-field`),`--colors-select-outline-required-default`)}await j(e.getByRole(`button`,{name:e=>e.endsWith(`메모`)})).not.toHaveAccessibleDescription(`필수`),await j(t.querySelectorAll(`.ds-field__required`)).toHaveLength(3)}},Z={name:`Helper Text`,render:()=>(0,A.jsxs)(`div`,{style:{display:`flex`,gap:24},children:[(0,A.jsx)(S,{label:`부서`,placeholder:`부서 선택`,message:`인사 정보에 등록된 부서를 고릅니다.`,children:(0,A.jsx)(b,{id:`dev`,children:`개발`})}),(0,A.jsx)(S,{label:`부서`,placeholder:`부서 선택`,message:`인사 정보에 등록된 부서를 고릅니다.`,disabled:!0,children:(0,A.jsx)(b,{id:`dev`,children:`개발`})})]}),play:async({canvasElement:e})=>{let[t,n]=e.querySelectorAll(`.ds-select`);await T(t,`--colors-select-outline-helper-default`),await T(n,`--colors-select-outline-helper-disabled`)}},Q=[`Overview`,`VariantMatrix`,`Open`,`ListboxMatrix`,`OptionMatrix`,`MessageMatrix`,`States`,`LongList`,`Interaction`,`Accessibility`,`RequiredMark`,`HelperMessage`],R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: "Overview",
  render: () => <div>\r
      <StorySection title="Size (sm · md · lg)">\r
        {FIELD_SIZES.map(size => <div key={size} style={{
        width: 320
      }}>\r
            <Select size={size} label="과일">\r
              {FRUITS.slice(0, 5).map(f => <SelectOption key={f} id={f}>{f}</SelectOption>)}\r
            </Select>\r
          </div>)}\r
      </StorySection>\r
      <StorySection title="Message · Error · Disabled · Read-only">\r
        <div style={{
        width: 320
      }}>\r
          <Select label="부서" defaultValue="design" message="소속 부서를 선택하세요." messageType="info">\r
            <SelectOption id="design">디자인</SelectOption>\r
            <SelectOption id="dev">개발</SelectOption>\r
          </Select>\r
        </div>\r
        <div style={{
        width: 320
      }}>\r
          <Select label="지역" invalid message="지역을 선택하세요.">\r
            <SelectOption id="seoul">서울</SelectOption>\r
          </Select>\r
        </div>\r
        <div style={{
        width: 320
      }}>\r
          <Select label="비활성" disabled>\r
            <SelectOption id="a">항목</SelectOption>\r
          </Select>\r
        </div>\r
        <div style={{
        width: 320
      }}>\r
          <Select label="읽기 전용" defaultValue="a" readOnly>\r
            <SelectOption id="a">고정 값</SelectOption>\r
          </Select>\r
        </div>\r
      </StorySection>\r
    </div>
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: "Variants",
  render: () => <FigmaMatrix cellWidth={320} columns={[...STATES]} rows={FIELD_SIZES.map(size => ({
    label: size,
    cells: STATES.map(state => ({
      figma: \`Size=\${size}, State=\${state}\`,
      node: <SelectVariant size={size} state={state} />
    }))
  }))} />,
  play: async ({
    canvasElement
  }) => {
    await expect(canvasElement.querySelectorAll('[data-figma]')).toHaveLength(21);
  }
}`,...z.parameters?.docs?.source},description:{story:`크기와 상태별 표현을 비교합니다.`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: "Open",
  args: {
    size: 'sm'
  },
  argTypes: {
    size: {
      control: 'inline-radio',
      options: FIELD_SIZES
    }
  },
  parameters: {
    controls: {
      disable: false
    }
  },
  render: ({
    size
  }) => <div style={{
    padding: 16,
    height: 320
  }}>\r
      <div data-figma={\`Size=\${size}, State=Open\`} style={{
      width: 320
    }}>\r
        <Select {...figmaVariant(size, 'Open')}>{FIGMA_OPTIONS}</Select>\r
      </div>\r
    </div>,
  play: async ({
    canvasElement
  }) => {
    const listbox = await within(canvasElement.ownerDocument.body).findByRole('listbox');
    const trigger = canvasElement.querySelector('.ds-select__trigger')!;
    const t = trigger.getBoundingClientRect();
    await waitFor(() => {
      const l = listbox.getBoundingClientRect();
      // Figma select_example: list 4px (spacing/margin/m-1) below the field, same width
      expect(Math.round(l.top - t.bottom)).toBe(4);
      expect(Math.round(l.width)).toBe(Math.round(t.width));
    });
  }
}`,...B.parameters?.docs?.source},description:{story:`목록이나 패널이 열린 상태를 확인합니다.`,...B.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: "Listbox",
  render: () => <FigmaMatrix cellWidth={332} columns={['listbox']} rows={FIELD_SIZES.map(size => ({
    label: size,
    cells: [{
      figma: \`Size=\${size}\`,
      node: <SelectSizeContext.Provider value={size}>\r
                <ListBox aria-label={\`listbox \${size}\`} className="ds-listbox" data-size={size} selectionMode="single" defaultSelectedKeys={[String(SELECTED_ROW)]}>\r
                  {[0, 1, 2, 3, 4].map(i => <SelectOption key={i} id={String(i)}>옵션명</SelectOption>)}\r
                </ListBox>\r
              </SelectSizeContext.Provider>
    }]
  }))} />
}`,...H.parameters?.docs?.source},description:{story:`옵션 목록의 크기별 구성을 비교합니다.`,...H.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: "Options",
  render: () => <FigmaMatrix cellWidth={320} columns={[...OPTION_STATES]} rows={FIELD_SIZES.map(size => ({
    label: size,
    cells: OPTION_STATES.map(state => ({
      figma: \`Size=\${size}, State=\${state}\`,
      node: <SelectSizeContext.Provider value={size}>\r
              <ListBox aria-label={\`option \${size} \${state}\`} selectionMode="single" defaultSelectedKeys={state === 'Selected' ? ['o'] : []}>\r
                <SelectOption id="o" disabled={state === 'Disabled'} className={state === 'Hover' ? PSEUDO.hover : state === 'Pressed' ? PSEUDO.pressed : undefined}>\r
                  옵션명\r
                </SelectOption>\r
              </ListBox>\r
            </SelectSizeContext.Provider>
    }))
  }))} />
}`,...W.parameters?.docs?.source},description:{story:`선택·비활성 등 옵션 상태를 비교합니다.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: "Messages",
  render: () => <div className="ds-select">\r
      <FigmaMatrix columns={['select_message']} rows={[...(['info', 'success', 'error', 'helper'] as const).map(type => ({
      label: type,
      cells: [{
        figma: \`Type=\${type.charAt(0).toUpperCase() + type.slice(1)}, State=Default\`,
        node: <FieldMessage type={type}>Alert 내용</FieldMessage>
      }]
    })), {
      label: 'helper · Disabled',
      cells: [{
        figma: 'Type=Helper, State=Disabled',
        node: <div className="ds-select" data-disabled="">\r
                    <FieldMessage type="helper" disabled>\r
                      Alert 내용\r
                    </FieldMessage>\r
                  </div>
      }]
    }]} />\r
    </div>
}`,...G.parameters?.docs?.source},description:{story:`도움말·안내·성공·오류 메시지를 비교합니다.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
          <SelectVariant size="sm" state={state} />\r
        </div>)}\r
    </StorySection>
}`,...K.parameters?.docs?.source},description:{story:"Every state at size sm (Open: see `Open`).",...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: '긴 목록',
  render: () => <div style={{
    width: 320,
    paddingBottom: 240
  }}>\r
      <Select label="과일" defaultOpen>\r
        {FRUITS.map(f => <SelectOption key={f} id={f}>{f}</SelectOption>)}\r
      </Select>\r
    </div>
}`,...q.parameters?.docs?.source},description:{story:`옵션이 많은 목록에서 스크롤과 선택 동작을 확인합니다.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: "Interaction",
  render: () => <Controlled />,
  play: async ({
    canvas,
    canvasElement,
    userEvent,
    step
  }) => {
    const body = within(canvasElement.ownerDocument.body);
    const trigger = canvas.getByRole('button', {
      name: /과일/
    });
    await step('click opens the list (Open: caret up, focus border)', async () => {
      await userEvent.click(trigger);
      await body.findByRole('listbox');
      await expect(canvasElement.querySelector('.ds-select')).toHaveAttribute('data-open');
    });
    await step('click an option selects it and closes the list', async () => {
      await userEvent.click(body.getByRole('option', {
        name: '바나나'
      }));
      await expect(canvas.getByText('선택: 바나나')).toBeInTheDocument();
      await waitFor(() => expect(body.queryByRole('listbox')).not.toBeInTheDocument());
      await expect(canvasElement.querySelector('.ds-select')).toHaveAttribute('data-filled');
    });
    await step('keyboard: ArrowDown opens, disabled option is skipped, Enter selects', async () => {
      trigger.focus();
      await userEvent.keyboard('{ArrowDown}');
      const listbox = await body.findByRole('listbox');
      await expect(within(listbox).getByRole('option', {
        name: '바나나'
      })).toHaveAttribute('aria-selected', 'true');
      await expect(within(listbox).getByRole('option', {
        name: '체리'
      })).toHaveAttribute('aria-disabled', 'true');
      await userEvent.keyboard('{ArrowDown}{Enter}');
      await expect(canvas.getByText('선택: 포도')).toBeInTheDocument();
      await waitFor(() => expect(trigger).toHaveFocus());
    });
    await step('Escape closes without changing the value', async () => {
      await userEvent.keyboard('{ArrowDown}');
      await body.findByRole('listbox');
      await userEvent.keyboard('{Escape}');
      await waitFor(() => expect(body.queryByRole('listbox')).not.toBeInTheDocument());
      await expect(canvas.getByText('선택: 포도')).toBeInTheDocument();
    });
  }
}`,...J.parameters?.docs?.source},description:{story:`Mouse and keyboard: open, move, select, close; focus returns to the field.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: "Accessibility",
  render: () => <form style={{
    width: 320
  }} aria-label="주문">\r
      <Select label="배송지" name="region" defaultValue="seoul" invalid message="배송할 수 없는 지역입니다.">\r
        <SelectOption id="seoul">서울</SelectOption>\r
        <SelectOption id="jeju">제주</SelectOption>\r
      </Select>\r
    </form>,
  play: async ({
    canvas,
    canvasElement
  }) => {
    const trigger = canvas.getByRole('button', {
      name: /배송지/
    });
    await expect(trigger).toHaveAttribute('aria-haspopup', 'listbox');
    await expect(trigger).toHaveAccessibleDescription(/배송할 수 없는 지역입니다/);
    await expect(canvasElement.querySelector('.ds-select')).toHaveAttribute('data-invalid');
    const form = canvasElement.querySelector('form')!;
    await expect(new FormData(form).get('region')).toBe('seoul');
  }
}`,...Y.parameters?.docs?.source},description:{story:`Label, description and invalid state reach the trigger; the hidden native select carries the form value.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: "Required",
  render: () => <div style={{
    width: 320,
    display: 'grid',
    gap: 24
  }}>\r
      {FIELD_SIZES.map(size => <Select key={size} size={size} label={\`과일 (\${size})\`} required>\r
          <SelectOption id="apple">사과</SelectOption>\r
          <SelectOption id="banana">바나나</SelectOption>\r
        </Select>)}\r
      <Select label="메모">\r
        <SelectOption id="apple">사과</SelectOption>\r
      </Select>\r
    </div>,
  play: async ({
    canvas,
    canvasElement
  }) => {
    for (const size of FIELD_SIZES) {
      const trigger = canvas.getByRole('button', {
        name: name => name.endsWith(\`과일 (\${size})\`),
        description: '필수'
      });
      await expectRequiredMark(trigger.closest('.ds-field')!, '--colors-select-outline-required-default');
    }
    await expect(canvas.getByRole('button', {
      name: name => name.endsWith('메모')
    })).not.toHaveAccessibleDescription('필수');
    await expect(canvasElement.querySelectorAll('.ds-field__required')).toHaveLength(3);
  }
}`,...X.parameters?.docs?.source},description:{story:`라벨의 필수 표시와 입력 요소의 필수 상태를 확인합니다.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: "Helper Text",
  render: () => <div style={{
    display: 'flex',
    gap: 24
  }}>\r
      <Select label="부서" placeholder="부서 선택" message="인사 정보에 등록된 부서를 고릅니다.">\r
        <SelectOption id="dev">개발</SelectOption>\r
      </Select>\r
      <Select label="부서" placeholder="부서 선택" message="인사 정보에 등록된 부서를 고릅니다." disabled>\r
        <SelectOption id="dev">개발</SelectOption>\r
      </Select>\r
    </div>,
  play: async ({
    canvasElement
  }) => {
    const [field, disabled] = canvasElement.querySelectorAll<HTMLElement>('.ds-select');
    await expectHelperMessage(field, '--colors-select-outline-helper-default');
    await expectHelperMessage(disabled, '--colors-select-outline-helper-disabled');
  }
}`,...Z.parameters?.docs?.source},description:{story:`도움말과 오류 메시지, 비활성 필드의 표시를 비교합니다.`,...Z.parameters?.docs?.description}}}})))()}export{K as a,ne as i,R as n,$ as o,X as r,Z as t};