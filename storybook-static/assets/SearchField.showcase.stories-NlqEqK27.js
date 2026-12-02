import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{n}from"./iframe-Cz1xIMnm.js";import{i as r,r as i}from"./useWholePixelCaptions-v0USQLbc.js";import{n as a,r as o,t as s}from"./FigmaMatrix-CLH7dv6S.js";import{i as c,n as l,r as u,t as d}from"./pseudo-Dvf3Oq_a.js";import{n as f,r as p}from"./Field.options-DI9KDT1C.js";import{i as m,n as h,r as g,t as _}from"./SearchField.options-Cq0Sf5eK.js";var v=t({Accessibility:()=>A,Interaction:()=>k,Overview:()=>T,States:()=>D,VariantMatrix:()=>E,__namedExportsOrder:()=>j,default:()=>C});function y(e,t,n){let r={size:e,appearance:t,label:`라벨명`},i={defaultValue:`검색어 입력`},a={placeholder:`검색어 입력`};switch(n){case`Default`:return{...r,...a};case`Hover`:return{...r,...a,className:d.hover};case`Focus`:return{...r,...i,className:d.focus};case`Completed`:return{...r,...i};case`Error`:return{...r,...i,invalid:!0};case`Disabled`:return{...r,...a,disabled:!0}}}var b,x,S,C,w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{m(),h(),p(),o(),c(),i(),b=n(),{expect:x,fn:S}=__STORYBOOK_MODULE_TEST__,C={title:`Components/SearchField/Gallery`,id:`components-searchfield-showcase`,tags:[`!manifest`],parameters:{...l,controls:{disable:!0}}},w=[`Default`,`Hover`,`Focus`,`Completed`,`Error`,`Disabled`],T={name:`Overview`,render:()=>(0,b.jsx)(`div`,{children:_.map(e=>(0,b.jsx)(a,{title:`Type ${u(e)} — Size sm · md · lg`,children:f.map(t=>(0,b.jsx)(`div`,{style:{width:320},children:(0,b.jsx)(g,{size:t,appearance:e,label:`검색`,placeholder:`검색어 입력`})},t))},e))})},E={name:`Variants`,render:()=>(0,b.jsx)(s,{cellWidth:320,columns:[...w],rows:_.flatMap(e=>f.map(t=>({label:`${u(e)} / ${t}`,cells:w.map(n=>({figma:`Size=${t}, State=${n}, Type=${u(e)}`,node:(0,b.jsx)(g,{...y(t,e,n)})}))})))}),play:async({canvasElement:e})=>{await x(e.querySelectorAll(`[data-figma]`)).toHaveLength(36)}},D={name:`States`,render:()=>(0,b.jsx)(`div`,{children:_.map(e=>(0,b.jsx)(a,{title:`Type ${u(e)} (sm)`,children:w.map(t=>(0,b.jsxs)(`div`,{style:{width:320},children:[(0,b.jsx)(`div`,{style:{font:`500 11px/16px sans-serif`,marginBottom:8,color:`var(--colors-text-secondary)`},children:r(t)}),(0,b.jsx)(g,{...y(`sm`,e,t)})]},t))},e))})},O=S(),k={name:`Interaction`,render:()=>(0,b.jsx)(`div`,{style:{width:320},children:(0,b.jsx)(g,{label:`검색`,placeholder:`검색어 입력`,onSearch:O})}),play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`searchbox`,{name:`검색`});await t.type(n,`입주민{Enter}`),await x(O).toHaveBeenCalledWith(`입주민`),await x(n.closest(`.ds-search-field`)).toHaveAttribute(`data-filled`),await t.click(e.getByRole(`button`,{name:`검색어 지우기`,hidden:!0})),await x(n).toHaveValue(``),await x(n).toHaveFocus()}},A={name:`Accessibility`,render:()=>(0,b.jsxs)(`div`,{style:{width:320,display:`grid`,gap:16},children:[(0,b.jsx)(g,{label:`주소 검색`}),(0,b.jsx)(g,{"aria-label":`전체 검색`,appearance:`solid`})]}),play:async({canvas:e})=>{await x(e.getByRole(`searchbox`,{name:`주소 검색`})).toBeInTheDocument(),await x(e.getByRole(`searchbox`,{name:`전체 검색`})).toBeInTheDocument()}},j=[`Overview`,`VariantMatrix`,`States`,`Interaction`,`Accessibility`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: "Overview",
  render: () => <div>\r
      {SEARCH_FIELD_APPEARANCES.map(appearance => <StorySection key={appearance} title={\`Type \${figmaCase(appearance)} — Size sm · md · lg\`}>\r
          {FIELD_SIZES.map(size => <div key={size} style={{
        width: 320
      }}>\r
              <SearchField size={size} appearance={appearance} label="검색" placeholder="검색어 입력" />\r
            </div>)}\r
        </StorySection>)}\r
    </div>
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: "Variants",
  render: () => <FigmaMatrix cellWidth={320} columns={[...STATES]} rows={SEARCH_FIELD_APPEARANCES.flatMap(appearance => FIELD_SIZES.map(size => ({
    label: \`\${figmaCase(appearance)} / \${size}\`,
    cells: STATES.map(state => ({
      figma: \`Size=\${size}, State=\${state}, Type=\${figmaCase(appearance)}\`,
      node: <SearchField {...figmaVariant(size, appearance, state)} />
    }))
  })))} />,
  play: async ({
    canvasElement
  }) => {
    await expect(canvasElement.querySelectorAll('[data-figma]')).toHaveLength(36);
  }
}`,...E.parameters?.docs?.source},description:{story:`크기와 상태별 표현을 비교합니다.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: "States",
  render: () => <div>\r
      {SEARCH_FIELD_APPEARANCES.map(appearance => <StorySection key={appearance} title={\`Type \${figmaCase(appearance)} (sm)\`}>\r
          {STATES.map(state => <div key={state} style={{
        width: 320
      }}>\r
              <div style={{
          font: '500 11px/16px sans-serif',
          marginBottom: 8,
          color: 'var(--colors-text-secondary)'
        }}>{koLabel(state)}</div>\r
              <SearchField {...figmaVariant('sm', appearance, state)} />\r
            </div>)}\r
        </StorySection>)}\r
    </div>
}`,...D.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: "Interaction",
  render: () => <div style={{
    width: 320
  }}>\r
      <SearchField label="검색" placeholder="검색어 입력" onSearch={onSearch} />\r
    </div>,
  play: async ({
    canvas,
    userEvent
  }) => {
    const input = canvas.getByRole('searchbox', {
      name: '검색'
    });
    await userEvent.type(input, '입주민{Enter}');
    await expect(onSearch).toHaveBeenCalledWith('입주민');
    await expect(input.closest('.ds-search-field')).toHaveAttribute('data-filled');
    await userEvent.click(canvas.getByRole('button', {
      name: '검색어 지우기',
      hidden: true
    }));
    await expect(input).toHaveValue('');
    await expect(input).toHaveFocus();
  }
}`,...k.parameters?.docs?.source},description:{story:`Enter submits the query; the clear button empties the field and keeps focus.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: "Accessibility",
  render: () => <div style={{
    width: 320,
    display: 'grid',
    gap: 16
  }}>\r
      <SearchField label="주소 검색" />\r
      <SearchField aria-label="전체 검색" appearance="solid" />\r
    </div>,
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByRole('searchbox', {
      name: '주소 검색'
    })).toBeInTheDocument();
    await expect(canvas.getByRole('searchbox', {
      name: '전체 검색'
    })).toBeInTheDocument();
  }
}`,...A.parameters?.docs?.source}}}})))()}export{M as i,v as n,D as r,T as t};