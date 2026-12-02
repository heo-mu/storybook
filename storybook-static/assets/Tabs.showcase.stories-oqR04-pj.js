import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{a as n,i as r,n as i,r as a,t as o}from"./Tabs-Cine9yAV.js";import{n as s}from"./iframe-CkfmTWDH.js";import{n as c,r as l,t as u}from"./FigmaMatrix-BrxChTg8.js";import{i as d,n as f,t as p}from"./pseudo-Dvf3Oq_a.js";import{a as m,r as h}from"./Tabs.options-Cc1VXuuL.js";var g=t({Accessibility:()=>D,FilledMatrix:()=>C,Interaction:()=>E,LineMatrix:()=>w,Overview:()=>S,States:()=>T,__namedExportsOrder:()=>O,default:()=>b});function _({appearance:e,variant:t,size:n,shape:s,state:c}){return(0,v.jsxs)(r,{appearance:e,variant:t,size:n,shape:s,defaultSelectedKey:c===`Selected`?`tab`:`other`,children:[(0,v.jsxs)(i,{"aria-label":`${t} ${n} ${c}`,children:[(0,v.jsx)(o,{id:`tab`,disabled:c===`Disabled`,className:c===`Hover`?p.hover:c===`Pressed`?p.pressed:void 0,children:`라벨명`}),(0,v.jsx)(o,{id:`other`,style:{display:`none`},children:`-`})]}),(0,v.jsx)(a,{id:`tab`,style:{display:`none`},children:`-`}),(0,v.jsx)(a,{id:`other`,style:{display:`none`},children:`-`})]})}var v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{n(),m(),l(),d(),v=s(),{expect:y}=__STORYBOOK_MODULE_TEST__,b={title:`Components/Tabs/Gallery`,id:`components-tabs-showcase`,tags:[`!manifest`],parameters:{...f,controls:{disable:!0}}},x=[`Default`,`Hover`,`Pressed`,`Selected`,`Disabled`],S={name:`Overview`,render:()=>(0,v.jsxs)(`div`,{style:{display:`grid`,gap:24},children:[[`line`,`filled`].map(e=>(0,v.jsxs)(r,{appearance:e,defaultSelectedKey:`all`,children:[(0,v.jsxs)(i,{"aria-label":`${e} 탭`,children:[(0,v.jsx)(o,{id:`all`,children:`전체`}),(0,v.jsx)(o,{id:`open`,children:`진행 중`}),(0,v.jsx)(o,{id:`done`,children:`완료`}),(0,v.jsx)(o,{id:`hold`,disabled:!0,children:`보류`})]}),(0,v.jsx)(a,{id:`all`,children:`전체 목록`}),(0,v.jsx)(a,{id:`open`,children:`진행 중 목록`}),(0,v.jsx)(a,{id:`done`,children:`완료 목록`}),(0,v.jsx)(a,{id:`hold`,children:`보류 목록`})]},e)),(0,v.jsxs)(r,{appearance:`filled`,shape:`rounded`,variant:`secondary`,size:`md`,defaultSelectedKey:`w`,children:[(0,v.jsxs)(i,{"aria-label":`기간`,children:[(0,v.jsx)(o,{id:`d`,children:`일간`}),(0,v.jsx)(o,{id:`w`,children:`주간`}),(0,v.jsx)(o,{id:`m`,children:`월간`})]}),(0,v.jsx)(a,{id:`d`,children:`일간 데이터`}),(0,v.jsx)(a,{id:`w`,children:`주간 데이터`}),(0,v.jsx)(a,{id:`m`,children:`월간 데이터`})]})]})},C={name:`Filled`,render:()=>(0,v.jsx)(u,{columns:[...x],rows:[`Square`,`Rounded`].flatMap(e=>[`Primary`,`Secondary`].flatMap(t=>h.map(n=>({label:`${t} · ${e} · ${n}`,cells:x.map(r=>({figma:`Variant=${t}, Size=${n}, Shape=${e}, State=${r}`,node:(0,v.jsx)(_,{appearance:`filled`,variant:t.toLowerCase(),size:n,shape:e.toLowerCase(),state:r})}))}))))}),play:async({canvasElement:e})=>{await y(e.querySelectorAll(`[data-figma]`)).toHaveLength(60)}},w={name:`Line`,render:()=>(0,v.jsx)(u,{columns:[...x],rows:[`Primary`,`Secondary`].flatMap(e=>h.map(t=>({label:`${e} · ${t}`,cells:x.map(n=>({figma:`Variant=${e}, Size=${t}, State=${n}`,node:(0,v.jsx)(_,{appearance:`line`,variant:e.toLowerCase(),size:t,state:n})}))})))})},T={name:`States`,render:()=>(0,v.jsx)(`div`,{children:[`line`,`filled`].map(e=>(0,v.jsx)(c,{title:e,children:x.map(t=>(0,v.jsx)(_,{appearance:e,variant:`primary`,size:`md`,state:t},t))},e))})},E={name:`Interaction`,render:()=>(0,v.jsxs)(r,{defaultSelectedKey:`a`,children:[(0,v.jsxs)(i,{"aria-label":`섹션`,children:[(0,v.jsx)(o,{id:`a`,children:`개요`}),(0,v.jsx)(o,{id:`b`,disabled:!0,children:`설정`}),(0,v.jsx)(o,{id:`c`,children:`기록`})]}),(0,v.jsx)(a,{id:`a`,children:`개요 내용`}),(0,v.jsx)(a,{id:`b`,children:`설정 내용`}),(0,v.jsx)(a,{id:`c`,children:`기록 내용`})]}),play:async({canvas:e,userEvent:t,step:n})=>{await n(`click selects`,async()=>{await t.click(e.getByRole(`tab`,{name:`기록`})),await y(e.getByRole(`tab`,{name:`기록`})).toHaveAttribute(`aria-selected`,`true`),await y(e.getByRole(`tabpanel`)).toHaveTextContent(`기록 내용`)}),await n(`ArrowLeft skips the disabled tab`,async()=>{await t.keyboard(`{ArrowLeft}`),await y(e.getByRole(`tab`,{name:`개요`})).toHaveAttribute(`aria-selected`,`true`),await y(e.getByRole(`tabpanel`)).toHaveTextContent(`개요 내용`)})}},D={name:`Accessibility`,render:()=>(0,v.jsxs)(r,{defaultSelectedKey:`x`,children:[(0,v.jsxs)(i,{"aria-label":`보기`,children:[(0,v.jsx)(o,{id:`x`,children:`목록`}),(0,v.jsx)(o,{id:`y`,children:`카드`})]}),(0,v.jsx)(a,{id:`x`,children:`목록 보기`}),(0,v.jsx)(a,{id:`y`,children:`카드 보기`})]}),play:async({canvas:e})=>{await y(e.getByRole(`tablist`,{name:`보기`})).toBeInTheDocument();let t=e.getByRole(`tab`,{name:`목록`}),n=e.getByRole(`tabpanel`,{name:`목록`});await y(t).toHaveAttribute(`aria-controls`,n.id)}},O=[`Overview`,`FilledMatrix`,`LineMatrix`,`States`,`Interaction`,`Accessibility`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: "Overview",
  render: () => <div style={{
    display: 'grid',
    gap: 24
  }}>\r
      {(['line', 'filled'] as const).map(appearance => <Tabs key={appearance} appearance={appearance} defaultSelectedKey="all">\r
          <TabList aria-label={\`\${appearance} 탭\`}>\r
            <Tab id="all">전체</Tab>\r
            <Tab id="open">진행 중</Tab>\r
            <Tab id="done">완료</Tab>\r
            <Tab id="hold" disabled>\r
              보류\r
            </Tab>\r
          </TabList>\r
          <TabPanel id="all">전체 목록</TabPanel>\r
          <TabPanel id="open">진행 중 목록</TabPanel>\r
          <TabPanel id="done">완료 목록</TabPanel>\r
          <TabPanel id="hold">보류 목록</TabPanel>\r
        </Tabs>)}\r
      <Tabs appearance="filled" shape="rounded" variant="secondary" size="md" defaultSelectedKey="w">\r
        <TabList aria-label="기간">\r
          <Tab id="d">일간</Tab>\r
          <Tab id="w">주간</Tab>\r
          <Tab id="m">월간</Tab>\r
        </TabList>\r
        <TabPanel id="d">일간 데이터</TabPanel>\r
        <TabPanel id="w">주간 데이터</TabPanel>\r
        <TabPanel id="m">월간 데이터</TabPanel>\r
      </Tabs>\r
    </div>
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: "Filled",
  render: () => <FigmaMatrix columns={[...STATES]} rows={(['Square', 'Rounded'] as const).flatMap(shape => (['Primary', 'Secondary'] as const).flatMap(variant => TABS_SIZES.map(size => ({
    label: \`\${variant} · \${shape} · \${size}\`,
    cells: STATES.map(state => ({
      figma: \`Variant=\${variant}, Size=\${size}, Shape=\${shape}, State=\${state}\`,
      node: <FigmaTab appearance="filled" variant={variant.toLowerCase() as TabsVariant} size={size} shape={shape.toLowerCase() as TabsShape} state={state} />
    }))
  }))))} />,
  play: async ({
    canvasElement
  }) => {
    await expect(canvasElement.querySelectorAll('[data-figma]')).toHaveLength(60);
  }
}`,...C.parameters?.docs?.source},description:{story:`배경으로 선택 상태를 구분하는 탭입니다.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: "Line",
  render: () => <FigmaMatrix columns={[...STATES]} rows={(['Primary', 'Secondary'] as const).flatMap(variant => TABS_SIZES.map(size => ({
    label: \`\${variant} · \${size}\`,
    cells: STATES.map(state => ({
      figma: \`Variant=\${variant}, Size=\${size}, State=\${state}\`,
      node: <FigmaTab appearance="line" variant={variant.toLowerCase() as TabsVariant} size={size} state={state} />
    }))
  })))} />
}`,...w.parameters?.docs?.source},description:{story:`밑줄로 선택 상태를 구분하는 탭입니다.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: "States",
  render: () => <div>\r
      {(['line', 'filled'] as const).map(appearance => <StorySection key={appearance} title={appearance}>\r
          {STATES.map(state => <FigmaTab key={state} appearance={appearance} variant="primary" size="md" state={state} />)}\r
        </StorySection>)}\r
    </div>
}`,...T.parameters?.docs?.source},description:{story:`Every state, both appearances, size md.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: "Interaction",
  render: () => <Tabs defaultSelectedKey="a">\r
      <TabList aria-label="섹션">\r
        <Tab id="a">개요</Tab>\r
        <Tab id="b" disabled>\r
          설정\r
        </Tab>\r
        <Tab id="c">기록</Tab>\r
      </TabList>\r
      <TabPanel id="a">개요 내용</TabPanel>\r
      <TabPanel id="b">설정 내용</TabPanel>\r
      <TabPanel id="c">기록 내용</TabPanel>\r
    </Tabs>,
  play: async ({
    canvas,
    userEvent,
    step
  }) => {
    await step('click selects', async () => {
      await userEvent.click(canvas.getByRole('tab', {
        name: '기록'
      }));
      await expect(canvas.getByRole('tab', {
        name: '기록'
      })).toHaveAttribute('aria-selected', 'true');
      await expect(canvas.getByRole('tabpanel')).toHaveTextContent('기록 내용');
    });
    await step('ArrowLeft skips the disabled tab', async () => {
      await userEvent.keyboard('{ArrowLeft}');
      await expect(canvas.getByRole('tab', {
        name: '개요'
      })).toHaveAttribute('aria-selected', 'true');
      await expect(canvas.getByRole('tabpanel')).toHaveTextContent('개요 내용');
    });
  }
}`,...E.parameters?.docs?.source},description:{story:`Arrow keys move and select (automatic activation), disabled tabs are skipped, panels follow.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: "Accessibility",
  render: () => <Tabs defaultSelectedKey="x">\r
      <TabList aria-label="보기">\r
        <Tab id="x">목록</Tab>\r
        <Tab id="y">카드</Tab>\r
      </TabList>\r
      <TabPanel id="x">목록 보기</TabPanel>\r
      <TabPanel id="y">카드 보기</TabPanel>\r
    </Tabs>,
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByRole('tablist', {
      name: '보기'
    })).toBeInTheDocument();
    const tab = canvas.getByRole('tab', {
      name: '목록'
    });
    const panel = canvas.getByRole('tabpanel', {
      name: '목록'
    });
    await expect(tab).toHaveAttribute('aria-controls', panel.id);
  }
}`,...D.parameters?.docs?.source},description:{story:`tablist / tab / tabpanel with aria-controls and labelled panels.`,...D.parameters?.docs?.description}}}})))()}export{k as i,T as n,g as r,S as t};