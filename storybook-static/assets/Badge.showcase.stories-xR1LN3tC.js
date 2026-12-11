import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{i as r,n as i,r as a,t as o}from"./Badge-BO2Cxs_M.js";import{Dt as s,Et as c,Tt as l,wt as u}from"./iframe-C7glEa0_.js";import{r as d,t as f}from"./FigmaMatrix-BfA31yWn.js";var p=t({Accessibility:()=>E,CountDigits:()=>T,CountMatrix:()=>C,DotMatrix:()=>S,Overview:()=>b,StatusMatrix:()=>x,__namedExportsOrder:()=>D,default:()=>_}),m,h,g,_,v,y,b,x,S,C,w,T,E,D;function O(){return(O=e((()=>{r(),s(),d(),m=n(),{expect:h,within:g}=__STORYBOOK_MODULE_TEST__,_={title:`Components/Badge/Gallery`,id:`components-badge-showcase`,tags:[`!manifest`],parameters:{controls:{disable:!0}}},v={basic:`Basic`,gray:`Gray`,point:`Point`,success:`Success`,warning:`Warning`,danger:`Danger`,information:`Information`},y=e=>e[0].toUpperCase()+e.slice(1),b={name:`Overview`,render:()=>(0,m.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,m.jsx)(`div`,{style:{display:`flex`,gap:8,flexWrap:`wrap`},children:c.map(e=>(0,m.jsx)(o,{status:e,children:v[e]},e))}),(0,m.jsx)(`div`,{style:{display:`flex`,gap:8,flexWrap:`wrap`},children:c.map(e=>(0,m.jsx)(o,{status:e,appearance:`outline`,shape:`rounded`,size:`md`,children:v[e]},e))}),(0,m.jsxs)(`div`,{style:{display:`flex`,gap:12,alignItems:`center`},children:[(0,m.jsx)(a,{status:`point`,"aria-label":`새 알림`}),(0,m.jsx)(i,{count:3,status:`point`,"aria-label":`알림 3개`}),(0,m.jsx)(i,{count:120,status:`danger`,"aria-label":`오류 120개`})]})]})},x={name:`Status Badge`,render:()=>(0,m.jsx)(f,{columns:c.map(e=>v[e]),rows:u.flatMap(e=>[`filled`,`outline`].flatMap(t=>l.map(n=>({label:`${e} · ${t} · ${n}`,cells:c.map(r=>({figma:`Status=${v[r]}, Appearance=${y(t)}, Size=${n}, Shape=${y(e)}`,node:(0,m.jsx)(o,{status:r,appearance:t,size:n,shape:e,children:`라벨명`})}))}))))})},S={name:`Dot Badge`,render:()=>(0,m.jsx)(f,{columns:c.map(e=>v[e]),rows:l.map(e=>({label:e,cells:c.map(t=>({figma:`Status=${v[t]}, Size=${e}`,node:(0,m.jsx)(a,{status:t,size:e})}))}))})},C={name:`Count Badge`,render:()=>(0,m.jsx)(f,{columns:c.map(e=>v[e]),rows:[`Single`,`Multiple`].map(e=>({label:e,cells:c.map(t=>({figma:`Status=${v[t]}, Digits=${e}`,node:(0,m.jsx)(i,{status:t,count:e===`Single`?1:100})}))}))})},w=[{count:1},{count:3},{count:9},{count:10},{count:99},{count:100},{count:1e3,max:999}],T={name:`Count Digits`,render:()=>(0,m.jsx)(`div`,{style:{display:`grid`,gap:12},children:[`danger`,`basic`,`gray`].map(e=>(0,m.jsx)(`div`,{style:{display:`flex`,gap:12,alignItems:`center`},children:w.map(({count:t,max:n})=>(0,m.jsx)(i,{status:e,count:t,max:n,"data-testid":`${e}-${t}`},t))},e))}),play:async({canvasElement:e})=>{let t=CSS.supports(`width`,`calc-size(fit-content, round(up, size, 1px))`),n=(e,t)=>h(Math.abs(e-t)).toBeLessThanOrEqual(1/60+1e-6);for(let r of e.querySelectorAll(`.ds-badge-count`)){let e=r.querySelector(`.ds-badge-count__label`),i=r.getBoundingClientRect(),a=e.getBoundingClientRect(),o=document.createRange();o.selectNodeContents(e);let s=o.getBoundingClientRect();await h(i.height).toBe(16),t&&await h(i.width%1).toBe(0),await n(a.left-i.left,i.right-a.right),await n(a.top-i.top,i.bottom-a.bottom),await n(s.left-a.left,a.right-s.right)}}},E={name:`Accessibility`,render:()=>(0,m.jsxs)(`div`,{style:{display:`flex`,gap:12,alignItems:`center`},children:[(0,m.jsx)(o,{status:`success`,children:`완료`}),(0,m.jsx)(a,{status:`point`}),(0,m.jsx)(a,{status:`point`,"aria-label":`새 항목`}),(0,m.jsx)(i,{count:1e3,max:999,"aria-label":`알림 1000개`})]}),play:async({canvasElement:e})=>{let t=g(e);await h(t.getByText(`완료`)).toBeVisible(),await h(t.getByRole(`img`,{name:`새 항목`})).toBeInTheDocument(),await h(e.querySelectorAll(`.ds-badge-dot[aria-hidden="true"]`)).toHaveLength(1),await h(t.getByText(`999+`)).toBeVisible(),await h(t.getByRole(`img`,{name:`알림 1000개`})).toHaveTextContent(`999+`)}},D=[`Overview`,`StatusMatrix`,`DotMatrix`,`CountMatrix`,`CountDigits`,`Accessibility`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: "Overview",
  render: () => <div style={{
    display: 'grid',
    gap: 16
  }}>\r
      <div style={{
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap'
    }}>\r
        {BADGE_STATUSES.map(s => <Badge key={s} status={s}>\r
            {NAME[s]}\r
          </Badge>)}\r
      </div>\r
      <div style={{
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap'
    }}>\r
        {BADGE_STATUSES.map(s => <Badge key={s} status={s} appearance="outline" shape="rounded" size="md">\r
            {NAME[s]}\r
          </Badge>)}\r
      </div>\r
      <div style={{
      display: 'flex',
      gap: 12,
      alignItems: 'center'
    }}>\r
        <BadgeDot status="point" aria-label="새 알림" />\r
        <BadgeCount count={3} status="point" aria-label="알림 3개" />\r
        <BadgeCount count={120} status="danger" aria-label="오류 120개" />\r
      </div>\r
    </div>
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: "Status Badge",
  render: () => <FigmaMatrix columns={BADGE_STATUSES.map(s => NAME[s])} rows={BADGE_SHAPES.flatMap(shape => (['filled', 'outline'] as const).flatMap(appearance => BADGE_SIZES.map(size => ({
    label: \`\${shape} · \${appearance} · \${size}\`,
    cells: BADGE_STATUSES.map(status => ({
      figma: \`Status=\${NAME[status]}, Appearance=\${cap(appearance)}, Size=\${size}, Shape=\${cap(shape)}\`,
      node: <Badge status={status} appearance={appearance} size={size} shape={shape}>\r
                  라벨명\r
                </Badge>
    }))
  }))))} />
}`,...x.parameters?.docs?.source},description:{story:`색·크기·모양에 따른 상태 배지를 비교합니다.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: "Dot Badge",
  render: () => <FigmaMatrix columns={BADGE_STATUSES.map(s => NAME[s])} rows={BADGE_SIZES.map(size => ({
    label: size,
    cells: BADGE_STATUSES.map(status => ({
      figma: \`Status=\${NAME[status]}, Size=\${size}\`,
      node: <BadgeDot status={status} size={size} />
    }))
  }))} />
}`,...S.parameters?.docs?.source},description:{story:`점 배지의 색과 크기를 비교합니다.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: "Count Badge",
  render: () => <FigmaMatrix columns={BADGE_STATUSES.map(s => NAME[s])} rows={(['Single', 'Multiple'] as const).map(digits => ({
    label: digits,
    cells: BADGE_STATUSES.map(status => ({
      figma: \`Status=\${NAME[status]}, Digits=\${digits}\`,
      node: <BadgeCount status={status} count={digits === 'Single' ? 1 : 100} />
    }))
  }))} />
}`,...C.parameters?.docs?.source},description:{story:`숫자 배지와 최대 개수 초과 표시를 비교합니다.`,...C.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: "Count Digits",
  render: () => <div style={{
    display: 'grid',
    gap: 12
  }}>\r
      {(['danger', 'basic', 'gray'] as const).map(status => <div key={status} style={{
      display: 'flex',
      gap: 12,
      alignItems: 'center'
    }}>\r
          {DIGIT_CASES.map(({
        count,
        max
      }) => <BadgeCount key={count} status={status} count={count} max={max} data-testid={\`\${status}-\${count}\`} />)}\r
        </div>)}\r
    </div>,
  play: async ({
    canvasElement
  }) => {
    const wholePixel = CSS.supports('width', 'calc-size(fit-content, round(up, size, 1px))');
    // centred to one layout unit: Gecko lays out in 1/60px, Blink and WebKit in 1/64px (+ float error)
    const centred = (a: number, b: number) => expect(Math.abs(a - b)).toBeLessThanOrEqual(1 / 60 + 1e-6);
    for (const badge of canvasElement.querySelectorAll<HTMLElement>('.ds-badge-count')) {
      const label = badge.querySelector<HTMLElement>('.ds-badge-count__label')!;
      const b = badge.getBoundingClientRect();
      const l = label.getBoundingClientRect();
      const range = document.createRange();
      range.selectNodeContents(label);
      const t = range.getBoundingClientRect();
      await expect(b.height).toBe(16);
      if (wholePixel) await expect(b.width % 1).toBe(0);
      // label box centred in the badge, text centred in the label box
      await centred(l.left - b.left, b.right - l.right);
      await centred(l.top - b.top, b.bottom - l.bottom);
      await centred(t.left - l.left, l.right - t.right);
    }
  }
}`,...T.parameters?.docs?.source},description:{story:`자릿수별 숫자 배지(1 · 3 · 9 · 10 · 99 · 99+ · 999+). 숫자는 배지의 가로 · 세로 가운데에 놓입니다.\r
The play checks that the label box sits in the middle of the badge and the text in the middle of the label box\r
(Figma textAlignHorizontal CENTER). Where calc-size is supported the label, and so the badge, is a whole pixel wide.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: "Accessibility",
  render: () => <div style={{
    display: 'flex',
    gap: 12,
    alignItems: 'center'
  }}>\r
      <Badge status="success">완료</Badge>\r
      <BadgeDot status="point" />\r
      <BadgeDot status="point" aria-label="새 항목" />\r
      <BadgeCount count={1000} max={999} aria-label="알림 1000개" />\r
    </div>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('완료')).toBeVisible();
    await expect(canvas.getByRole('img', {
      name: '새 항목'
    })).toBeInTheDocument();
    await expect(canvasElement.querySelectorAll('.ds-badge-dot[aria-hidden="true"]')).toHaveLength(1);
    await expect(canvas.getByText('999+')).toBeVisible();
    // aria-label on a plain span is not exposed: the labelled count is an image named by it
    await expect(canvas.getByRole('img', {
      name: '알림 1000개'
    })).toHaveTextContent('999+');
  }
}`,...E.parameters?.docs?.source},description:{story:'Text is the accessible content; dots are decorative unless named; counts above `max` show "max+".',...E.parameters?.docs?.description}}}})))()}export{O as i,b as n,x as r,p as t};