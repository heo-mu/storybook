import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{n as r}from"./iframe-Cq_5q5OW.js";import{n as i,r as a,t as o}from"./FigmaMatrix-NpXjmftN.js";import{i as s,n as c,t as l}from"./pseudo-Dvf3Oq_a.js";import{a as u,i as d,n as f,o as p,r as m,s as h}from"./Pagination.options-D1PsGUET.js";var g=t({Accessibility:()=>k,ControlMatrix:()=>E,Interaction:()=>O,ItemMatrix:()=>T,Overview:()=>C,States:()=>D,VariantMatrix:()=>w,__namedExportsOrder:()=>A,default:()=>x});function _(){let[e,t]=(0,v.useState)(1);return(0,y.jsxs)(`div`,{style:{display:`grid`,gap:12},children:[(0,y.jsx)(d,{totalPages:9,page:e,onPageChange:t}),(0,y.jsxs)(`output`,{style:{font:`12px sans-serif`},children:[`페이지: `,e]})]})}var v,y,b,x,S,C,w,T,E,D,O,k,A;function j(){return(j=e((()=>{v=n(),h(),m(),a(),s(),y=r(),{expect:b}=__STORYBOOK_MODULE_TEST__,x={title:`Components/Pagination/Gallery`,id:`components-pagination-showcase`,tags:[`!manifest`],parameters:{...c,controls:{disable:!0}}},S=e=>e===`Hover`?l.hover:e===`Pressed`?l.pressed:void 0,C={name:`Overview`,render:()=>(0,y.jsxs)(`div`,{children:[(0,y.jsx)(i,{title:`Size (sm · md · lg)`,direction:`column`,children:f.map(e=>(0,y.jsx)(d,{size:e,totalPages:12,defaultPage:6,"aria-label":`페이지 — ${e}`},e))}),(0,y.jsx)(i,{title:`Rounded`,direction:`column`,children:(0,y.jsx)(d,{shape:`rounded`,size:`md`,totalPages:3,"aria-label":`페이지 — rounded`})})]})},w={name:`Variants`,render:()=>(0,y.jsx)(o,{columns:[`pagination`],rows:f.map(e=>({label:e,cells:[{figma:`Size=${e}`,node:(0,y.jsx)(d,{size:e,totalPages:5,defaultPage:1,"aria-label":`페이지 — ${e}`})}]}))})},T={name:`Items`,render:()=>(0,y.jsx)(o,{columns:[`Default`,`Hover`,`Pressed`,`Current`],rows:[`Square`,`Rounded`].flatMap(e=>f.map(t=>({label:`${e} · ${t}`,cells:[`Default`,`Hover`,`Pressed`,`Current`].map(n=>({figma:`Size=${t}, Shape=${e}, State=${n}`,node:(0,y.jsx)(p,{page:1,size:t,shape:e.toLowerCase(),current:n===`Current`,className:S(n)})}))})))})},E={name:`Controls`,render:()=>(0,y.jsx)(o,{columns:[`Default`,`Hover`,`Pressed`,`Disabled`],rows:[`Previous`,`Next`].flatMap(e=>[`Square`,`Rounded`].flatMap(t=>f.map(n=>({label:`${e} · ${t} · ${n}`,cells:[`Default`,`Hover`,`Pressed`,`Disabled`].map(r=>({figma:`Direction=${e}, Size=${n}, Shape=${t}, State=${r}`,node:(0,y.jsx)(u,{direction:e===`Previous`?`previous`:`next`,size:n,shape:t.toLowerCase(),disabled:r===`Disabled`,className:S(r)})}))}))))})},D={name:`States`,render:()=>(0,y.jsxs)(i,{title:`Item (Default · Hover · Pressed · Current) · Control (Default · Hover · Pressed · Disabled)`,children:[(0,y.jsx)(p,{page:1,size:`md`}),(0,y.jsx)(p,{page:2,size:`md`,className:l.hover}),(0,y.jsx)(p,{page:3,size:`md`,className:l.pressed}),(0,y.jsx)(p,{page:4,size:`md`,current:!0}),(0,y.jsx)(u,{direction:`previous`,size:`md`}),(0,y.jsx)(u,{direction:`previous`,size:`md`,className:l.hover}),(0,y.jsx)(u,{direction:`next`,size:`md`,className:l.pressed}),(0,y.jsx)(u,{direction:`next`,size:`md`,disabled:!0})]})},O={name:`Interaction`,render:()=>(0,y.jsx)(_,{}),play:async({canvas:e,userEvent:t,step:n})=>{let r=e.getByRole(`button`,{name:`이전 페이지`}),i=e.getByRole(`button`,{name:`다음 페이지`});await n(`page 1: previous is disabled`,async()=>{await b(r).toBeDisabled(),await b(e.getByRole(`button`,{name:`1 페이지`})).toHaveAttribute(`aria-current`,`page`)}),await n(`choosing page 5 moves the window`,async()=>{await t.click(e.getByRole(`button`,{name:`5 페이지`})),await b(e.getByText(`페이지: 5`)).toBeInTheDocument(),await b(e.getByRole(`button`,{name:`7 페이지`})).toBeInTheDocument()}),await n(`next until the end disables next`,async()=>{for(let e=0;e<4;e++)await t.click(i);await b(e.getByText(`페이지: 9`)).toBeInTheDocument(),await b(i).toBeDisabled()})}},k={name:`Accessibility`,render:()=>(0,y.jsx)(d,{totalPages:3,defaultPage:2,"aria-label":`검색 결과 페이지`}),play:async({canvas:e})=>{await b(e.getByRole(`navigation`,{name:`검색 결과 페이지`})).toBeInTheDocument(),await b(e.getByRole(`button`,{name:`2 페이지`})).toHaveAttribute(`aria-current`,`page`)}},A=[`Overview`,`VariantMatrix`,`ItemMatrix`,`ControlMatrix`,`States`,`Interaction`,`Accessibility`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: "Overview",
  render: () => <div>\r
      <StorySection title="Size (sm · md · lg)" direction="column">\r
        {PAGINATION_SIZES.map(size => <Pagination key={size} size={size} totalPages={12} defaultPage={6} aria-label={\`페이지 — \${size}\`} />)}\r
      </StorySection>\r
      <StorySection title="Rounded" direction="column">\r
        <Pagination shape="rounded" size="md" totalPages={3} aria-label="페이지 — rounded" />\r
      </StorySection>\r
    </div>
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: "Variants",
  render: () => <FigmaMatrix columns={['pagination']} rows={PAGINATION_SIZES.map(size => ({
    label: size,
    cells: [{
      figma: \`Size=\${size}\`,
      node: <Pagination size={size} totalPages={5} defaultPage={1} aria-label={\`페이지 — \${size}\`} />
    }]
  }))} />
}`,...w.parameters?.docs?.source},description:{story:`크기와 상태별 표현을 비교합니다.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: "Items",
  render: () => <FigmaMatrix columns={['Default', 'Hover', 'Pressed', 'Current']} rows={(['Square', 'Rounded'] as const).flatMap(shape => PAGINATION_SIZES.map(size => ({
    label: \`\${shape} · \${size}\`,
    cells: (['Default', 'Hover', 'Pressed', 'Current'] as const).map(state => ({
      figma: \`Size=\${size}, Shape=\${shape}, State=\${state}\`,
      node: <PaginationItem page={1} size={size} shape={shape.toLowerCase() as PaginationShape} current={state === 'Current'} className={pseudo(state)} />
    }))
  })))} />
}`,...T.parameters?.docs?.source},description:{story:`항목의 크기와 상태별 표현을 비교합니다.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: "Controls",
  render: () => <FigmaMatrix columns={['Default', 'Hover', 'Pressed', 'Disabled']} rows={(['Previous', 'Next'] as const).flatMap(direction => (['Square', 'Rounded'] as const).flatMap(shape => PAGINATION_SIZES.map(size => ({
    label: \`\${direction} · \${shape} · \${size}\`,
    cells: (['Default', 'Hover', 'Pressed', 'Disabled'] as const).map(state => ({
      figma: \`Direction=\${direction}, Size=\${size}, Shape=\${shape}, State=\${state}\`,
      node: <PaginationControl direction={direction === 'Previous' ? 'previous' : 'next'} size={size} shape={shape.toLowerCase() as PaginationShape} disabled={state === 'Disabled'} className={pseudo(state)} />
    }))
  }))))} />
}`,...E.parameters?.docs?.source},description:{story:`이전·다음 페이지 버튼의 크기와 상태를 비교합니다.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: "States",
  render: () => <StorySection title="Item (Default · Hover · Pressed · Current) · Control (Default · Hover · Pressed · Disabled)">\r
      <PaginationItem page={1} size="md" />\r
      <PaginationItem page={2} size="md" className={PSEUDO.hover} />\r
      <PaginationItem page={3} size="md" className={PSEUDO.pressed} />\r
      <PaginationItem page={4} size="md" current />\r
      <PaginationControl direction="previous" size="md" />\r
      <PaginationControl direction="previous" size="md" className={PSEUDO.hover} />\r
      <PaginationControl direction="next" size="md" className={PSEUDO.pressed} />\r
      <PaginationControl direction="next" size="md" disabled />\r
    </StorySection>
}`,...D.parameters?.docs?.source},description:{story:`Items and controls in every state at size md.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: "Interaction",
  render: () => <Controlled />,
  play: async ({
    canvas,
    userEvent,
    step
  }) => {
    const prev = canvas.getByRole('button', {
      name: '이전 페이지'
    });
    const next = canvas.getByRole('button', {
      name: '다음 페이지'
    });
    await step('page 1: previous is disabled', async () => {
      await expect(prev).toBeDisabled();
      await expect(canvas.getByRole('button', {
        name: '1 페이지'
      })).toHaveAttribute('aria-current', 'page');
    });
    await step('choosing page 5 moves the window', async () => {
      await userEvent.click(canvas.getByRole('button', {
        name: '5 페이지'
      }));
      await expect(canvas.getByText('페이지: 5')).toBeInTheDocument();
      await expect(canvas.getByRole('button', {
        name: '7 페이지'
      })).toBeInTheDocument();
    });
    await step('next until the end disables next', async () => {
      for (let i = 0; i < 4; i++) await userEvent.click(next);
      await expect(canvas.getByText('페이지: 9')).toBeInTheDocument();
      await expect(next).toBeDisabled();
    });
  }
}`,...O.parameters?.docs?.source},description:{story:`Page numbers, previous / next, the window follows the current page; bounds disable the controls.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: "Accessibility",
  render: () => <Pagination totalPages={3} defaultPage={2} aria-label="검색 결과 페이지" />,
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByRole('navigation', {
      name: '검색 결과 페이지'
    })).toBeInTheDocument();
    await expect(canvas.getByRole('button', {
      name: '2 페이지'
    })).toHaveAttribute('aria-current', 'page');
  }
}`,...k.parameters?.docs?.source},description:{story:`nav landmark with labelled buttons; the current page is aria-current="page".`,...k.parameters?.docs?.description}}}})))()}export{j as i,g as n,D as r,C as t};