import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-Cq_5q5OW.js";import{i as n,u as r}from"./Button.options-DyPoPRvK.js";import{n as i,t as a}from"./Button-BPRM3zjj.js";import{n as o,t as s}from"./IconButton-DZ35JiUj.js";import{i as c,n as l,r as u,t as d}from"./figma-icons-CTme-Dbd.js";import{a as f,c as p,i as m,n as h,o as g,r as _}from"./story-helpers-BeGbhiW4.js";function v({label:e,style:t,id:r}){return(0,y.jsx)(g,{columns:n.map(_),rows:[{label:`${e} · Button`,cells:n.map(e=>(0,y.jsx)(a,{variant:`tertiary`,appearance:`solid`,size:`md`,style:t,"data-testid":`${r}-${e}`,...f(e),leftIcon:(0,y.jsx)(d,{}),rightIcon:(0,y.jsx)(l,{}),children:`라벨명`},e))},{label:`${e} · IconButton`,cells:n.map(e=>(0,y.jsx)(s,{variant:`tertiary`,appearance:`solid`,size:`md`,style:t,icon:(0,y.jsx)(u,{}),"aria-label":`추가`,...f(e)},e))}]})}var y,b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{i(),o(),r(),c(),p(),m(),y=t(),{expect:b,within:x}=__STORYBOOK_MODULE_TEST__,S={title:`Components/Button/Gallery`,id:`components-button-tertiary-background`,tags:[`!manifest`],parameters:{...h,controls:{disable:!0}}},C={"--ds-button-bg-default":`var(--colors-surface-container-subtle)`,"--ds-button-bg-hover":`var(--colors-surface-container)`,"--ds-button-bg-pressed":`var(--colors-surface-overlay)`},w=[{state:`Default`,before:[`surface/container-subtle`,`gray/75`,`#f5f6f7`,`1.06`],after:[`fill/tertiary/default`,`gray/150`,`#e9ebee`,`1.17`]},{state:`Hover`,before:[`surface/container`,`gray/100`,`#eff0f3`,`1.12`],after:[`fill/tertiary/hover`,`gray/225`,`#dcdfe4`,`1.31`]},{state:`Pressed`,before:[`surface/overlay`,`gray/150`,`#e9ebee`,`1.17`],after:[`fill/tertiary/pressed`,`gray/275`,`#d0d4db`,`1.46`]}],T={font:`400 12px/16px var(--font-family-basic), sans-serif`,color:`var(--colors-text-secondary)`,padding:`4px 16px 4px 0`,textAlign:`left`,whiteSpace:`nowrap`},E=e=>({display:`inline-block`,width:40,height:24,borderRadius:4,background:`var(--colors-${e.replace(/\//g,`-`)})`,verticalAlign:`middle`,marginRight:8}),D={name:`Surface Comparison`,render:()=>(0,y.jsxs)(`div`,{style:{display:`grid`,gap:24},children:[(0,y.jsx)(v,{label:`중립 표면색`,style:C,id:`before`}),(0,y.jsx)(v,{label:`Tertiary 전용 색`,id:`after`}),(0,y.jsxs)(`table`,{style:{borderCollapse:`collapse`},children:[(0,y.jsx)(`thead`,{children:(0,y.jsx)(`tr`,{children:[`State`,`중립 표면색`,`값`,`페이지 대비`,`Tertiary 전용 색`,`값`,`페이지 대비`].map((e,t)=>(0,y.jsx)(`th`,{style:{...T,fontWeight:500},scope:`col`,children:e},t))})}),(0,y.jsx)(`tbody`,{children:w.map(e=>(0,y.jsxs)(`tr`,{children:[(0,y.jsx)(`th`,{style:{...T,fontWeight:500},scope:`row`,children:e.state}),(0,y.jsxs)(`td`,{style:T,children:[(0,y.jsx)(`span`,{style:E(`${e.before[0].startsWith(`surface`)?`surface/`+e.before[0].split(`/`)[1]:e.before[0]}`)}),e.before[0],` → `,e.before[1]]}),(0,y.jsx)(`td`,{style:T,children:e.before[2]}),(0,y.jsxs)(`td`,{style:T,children:[e.before[3],`:1`]}),(0,y.jsxs)(`td`,{style:T,children:[(0,y.jsx)(`span`,{style:E(e.after[0])}),e.after[0],` → `,e.after[1]]}),(0,y.jsx)(`td`,{style:T,children:e.after[2]}),(0,y.jsxs)(`td`,{style:T,children:[e.after[3],`:1`]})]},e.state))})]})]}),play:async({canvasElement:e})=>{let t=x(e),n=e=>getComputedStyle(t.getByTestId(e)),r=(e,t)=>n(e).getPropertyValue(t).trim().toLowerCase();await b(n(`after-default`).backgroundColor).toBe(`rgb(233, 235, 238)`),await b(r(`after-default`,`--ds-button-bg-hover`)).toBe(`#dcdfe4`),await b(r(`after-default`,`--ds-button-bg-pressed`)).toBe(`#d0d4db`),await b(n(`after-disabled`).backgroundColor).toBe(`rgb(214, 218, 224)`),await b(n(`before-default`).backgroundColor).toBe(`rgb(245, 246, 247)`)}},O=[`BeforeAfter`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: "Surface Comparison",
  render: () => <div style={{
    display: 'grid',
    gap: 24
  }}>\r
      <Row label="중립 표면색" style={BEFORE} id="before" />\r
      <Row label="Tertiary 전용 색" id="after" />\r
      <table style={{
      borderCollapse: 'collapse'
    }}>\r
        <thead>\r
          <tr>\r
            {['State', '중립 표면색', '값', '페이지 대비', 'Tertiary 전용 색', '값', '페이지 대비'].map((h, i) => <th key={i} style={{
            ...cell,
            fontWeight: 500
          }} scope="col">\r
                {h}\r
              </th>)}\r
          </tr>\r
        </thead>\r
        <tbody>\r
          {SWATCHES.map(s => <tr key={s.state}>\r
              <th style={{
            ...cell,
            fontWeight: 500
          }} scope="row">\r
                {s.state}\r
              </th>\r
              <td style={cell}>\r
                <span style={chip(\`\${s.before[0].startsWith('surface') ? 'surface/' + s.before[0].split('/')[1] : s.before[0]}\`)} />\r
                {s.before[0]} → {s.before[1]}\r
              </td>\r
              <td style={cell}>{s.before[2]}</td>\r
              <td style={cell}>{s.before[3]}:1</td>\r
              <td style={cell}>\r
                <span style={chip(s.after[0])} />\r
                {s.after[0]} → {s.after[1]}\r
              </td>\r
              <td style={cell}>{s.after[2]}</td>\r
              <td style={cell}>{s.after[3]}:1</td>\r
            </tr>)}\r
        </tbody>\r
      </table>\r
    </div>,
  // Pseudo-state classes only apply in the Storybook UI and play events are synthetic (no CSS :hover / :active), so
  // Hover / Pressed are checked on the resolved palette slots; real-pointer colours are covered by \`npm run verify:button\`.
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const style = (id: string) => getComputedStyle(canvas.getByTestId(id));
    const slot = (id: string, name: string) => style(id).getPropertyValue(name).trim().toLowerCase();
    await expect(style('after-default').backgroundColor).toBe('rgb(233, 235, 238)'); // fill/tertiary/default = gray/150 #e9ebee
    await expect(slot('after-default', '--ds-button-bg-hover')).toBe('#dcdfe4'); // fill/tertiary/hover = gray/225
    await expect(slot('after-default', '--ds-button-bg-pressed')).toBe('#d0d4db'); // fill/tertiary/pressed = gray/275
    await expect(style('after-disabled').backgroundColor).toBe('rgb(214, 218, 224)'); // Disabled unchanged: fill/disabled #d6dae0
    await expect(style('before-default').backgroundColor).toBe('rgb(245, 246, 247)'); // previous surface/container-subtle #f5f6f7
  }
}`,...D.parameters?.docs?.source},description:{story:`중립 표면색과 Tertiary 전용 색을 비교합니다. 실제 버튼에는 Tertiary 전용 색을 사용합니다.`,...D.parameters?.docs?.description}}}})))()}k();export{D as BeforeAfter,O as __namedExportsOrder,S as default};