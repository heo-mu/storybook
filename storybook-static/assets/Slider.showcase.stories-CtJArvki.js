import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{t as r}from"./jsx-runtime-MKhVqBIO.js";import{Bn as i,Vn as a}from"./iframe-C7glEa0_.js";import{n as o,r as s,t as c}from"./FigmaMatrix-BfA31yWn.js";import{i as l,n as u,t as d}from"./pseudo-Dvf3Oq_a.js";var f=t({Accessibility:()=>E,HandleMatrix:()=>C,Interaction:()=>T,Overview:()=>b,States:()=>w,VariantMatrix:()=>x,__namedExportsOrder:()=>D,default:()=>v});function p(){let[e,t]=(0,m.useState)(20);return(0,h.jsxs)(`div`,{style:{width:320,display:`grid`,gap:12,paddingTop:24},children:[(0,h.jsx)(i,{"aria-label":`인원`,inputLabel:`인원 입력`,value:e,onChange:t,minValue:0,maxValue:50,step:5,unit:`명`}),(0,h.jsxs)(`output`,{style:{font:`12px sans-serif`},children:[`값: `,e]})]})}var m,h,g,_,v,y,b,x,S,C,w,T,E,D;function O(){return(O=e((()=>{m=n(),a(),s(),l(),h=r(),{expect:g,waitFor:_}=__STORYBOOK_MODULE_TEST__,v={title:`Components/Slider/Gallery`,id:`components-slider-showcase`,tags:[`!manifest`],parameters:{...u,controls:{disable:!0}}},y={minValue:1,maxValue:200,defaultValue:100,unit:(0,h.jsx)(`span`,{style:{display:`inline-block`,width:24},children:`명`}),"aria-label":`인원`},b={name:`Overview`,render:()=>(0,h.jsxs)(`div`,{style:{display:`grid`,gap:32,width:360},children:[(0,h.jsx)(i,{"aria-label":`인원`,minValue:1,maxValue:200,defaultValue:100,unit:`명`}),(0,h.jsx)(i,{"aria-label":`투명도`,defaultValue:40,unit:`%`}),(0,h.jsx)(i,{"aria-label":`볼륨`,defaultValue:70,showInput:!1}),(0,h.jsx)(i,{"aria-label":`비활성`,defaultValue:30,unit:`%`,disabled:!0})]})},x={name:`Variants`,render:()=>(0,h.jsxs)(`div`,{className:`figma-slider`,children:[(0,h.jsx)(`style`,{children:`.figma-slider .ds-slider__input .ds-field__input { width: 23px; }`}),(0,h.jsx)(c,{cellWidth:288,columns:[`slider`],rows:[`Default`,`Disabled`].map(e=>({label:e,cells:[{figma:`State=${e}`,node:(0,h.jsx)(i,{...y,disabled:e===`Disabled`})}]}))})]}),play:async({canvasElement:e})=>{await g(e.querySelectorAll(`[data-figma]`)).toHaveLength(2)}},S=[{figma:`State=Default, Value Label=no`,valueLabel:!1,className:void 0,disabled:!1},{figma:`State=Hover, Value Label=yes`,valueLabel:!0,className:d.hoverAll,disabled:!1},{figma:`State=Hover, Value Label=no`,valueLabel:!1,className:d.hoverAll,disabled:!1},{figma:`State=Pressed, Value Label=yes`,valueLabel:!0,className:d.pressedAll,disabled:!1},{figma:`State=Disabled, Value Label=no`,valueLabel:!1,className:void 0,disabled:!0}],C={name:`Thumb States`,render:()=>(0,h.jsxs)(`div`,{className:`handle-matrix`,style:{paddingTop:32},children:[(0,h.jsx)(`style`,{children:`.handle-matrix .ds-slider__rail, .handle-matrix .ds-slider__range { visibility: hidden; }`}),(0,h.jsx)(c,{cellWidth:20,columns:[`handle`],rows:S.map(e=>({label:e.figma,cells:[{figma:e.figma,node:(0,h.jsx)(`div`,{style:{position:`relative`,height:20,marginBottom:32},children:(0,h.jsx)(i,{"aria-label":e.figma,className:e.className,style:{position:`absolute`,left:10,top:0,width:120},minValue:100,maxValue:200,unit:`명`,showInput:!1,valueLabel:e.valueLabel,disabled:e.disabled})})}]}))})]})},w={name:`States`,render:()=>(0,h.jsx)(`div`,{style:{width:320},children:(0,h.jsxs)(o,{title:`Default · Hover (value label) · Disabled`,direction:`column`,children:[(0,h.jsx)(i,{"aria-label":`기본`,minValue:1,maxValue:200,defaultValue:100,unit:`명`}),(0,h.jsx)(`div`,{style:{paddingTop:24},children:(0,h.jsx)(i,{"aria-label":`호버`,minValue:1,maxValue:200,defaultValue:100,unit:`명`,className:d.hoverAll})}),(0,h.jsx)(i,{"aria-label":`비활성`,minValue:1,maxValue:200,defaultValue:100,unit:`명`,disabled:!0})]})})},T={name:`Interaction`,render:()=>(0,h.jsx)(p,{}),play:async({canvas:e,userEvent:t,step:n})=>{let r=e.getByRole(`slider`,{name:`인원`}),i=e.getByRole(`textbox`,{name:`인원 입력`});await n(`arrow keys move by one step`,async()=>{r.focus(),await t.keyboard(`{ArrowRight}`),await g(e.getByText(`값: 25`)).toBeInTheDocument(),await g(i).toHaveValue(`25`)}),await n(`End / Home jump to the ends`,async()=>{await t.keyboard(`{End}`),await g(e.getByText(`값: 50`)).toBeInTheDocument(),await t.keyboard(`{Home}`),await g(e.getByText(`값: 0`)).toBeInTheDocument()}),await n(`typing a value and pressing Enter moves the handle (snapped, clamped)`,async()=>{await t.clear(i),await t.type(i,`33{Enter}`),await g(e.getByText(`값: 35`)).toBeInTheDocument(),await t.clear(i),await t.type(i,`999{Enter}`),await g(e.getByText(`값: 50`)).toBeInTheDocument()}),await n(`invalid text reverts on blur`,async()=>{await t.clear(i),await t.type(i,`abc`),await t.tab(),await _(()=>g(i).toHaveValue(`50`))})}},E={name:`Accessibility`,render:()=>(0,h.jsx)(`div`,{style:{width:320},children:(0,h.jsx)(i,{"aria-label":`인원`,inputLabel:`인원 입력`,minValue:1,maxValue:200,defaultValue:100,unit:`명`})}),play:async({canvas:e})=>{let t=e.getByRole(`slider`,{name:`인원`});await g(t).toHaveAttribute(`min`,`1`),await g(t).toHaveAttribute(`max`,`200`),await g(t).toHaveValue(`100`),await g(e.getByRole(`textbox`,{name:`인원 입력`})).toHaveValue(`100`)}},D=[`Overview`,`VariantMatrix`,`HandleMatrix`,`States`,`Interaction`,`Accessibility`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: "Overview",
  render: () => <div style={{
    display: 'grid',
    gap: 32,
    width: 360
  }}>\r
      <Slider aria-label="인원" minValue={1} maxValue={200} defaultValue={100} unit="명" />\r
      <Slider aria-label="투명도" defaultValue={40} unit="%" />\r
      <Slider aria-label="볼륨" defaultValue={70} showInput={false} />\r
      <Slider aria-label="비활성" defaultValue={30} unit="%" disabled />\r
    </div>
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: "Variants",
  render: () => <div className="figma-slider">\r
      <style>{'.figma-slider .ds-slider__input .ds-field__input { width: 23px; }'}</style>\r
      <FigmaMatrix cellWidth={288} columns={['slider']} rows={(['Default', 'Disabled'] as const).map(state => ({
      label: state,
      cells: [{
        figma: \`State=\${state}\`,
        node: <Slider {...figmaSlider} disabled={state === 'Disabled'} />
      }]
    }))} />\r
    </div>,
  play: async ({
    canvasElement
  }) => {
    await expect(canvasElement.querySelectorAll('[data-figma]')).toHaveLength(2);
  }
}`,...x.parameters?.docs?.source},description:{story:`크기와 상태별 표현을 비교합니다.`,...x.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: "Thumb States",
  render: () => <div className="handle-matrix" style={{
    paddingTop: 32
  }}>\r
      <style>{'.handle-matrix .ds-slider__rail, .handle-matrix .ds-slider__range { visibility: hidden; }'}</style>\r
      <FigmaMatrix cellWidth={20} columns={['handle']} rows={HANDLES.map(h => ({
      label: h.figma,
      cells: [{
        figma: h.figma,
        node: <div style={{
          position: 'relative',
          height: 20,
          marginBottom: 32
        }}>\r
                  <Slider aria-label={h.figma} className={h.className} style={{
            position: 'absolute',
            left: 10,
            top: 0,
            width: 120
          }} minValue={100} maxValue={200} unit="명" showInput={false} valueLabel={h.valueLabel} disabled={h.disabled} />\r
                </div>
      }]
    }))} />\r
    </div>
}`,...C.parameters?.docs?.source},description:{story:`슬라이더 핸들의 상태와 값 표시를 비교합니다.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: "States",
  render: () => <div style={{
    width: 320
  }}>\r
      <StorySection title="Default · Hover (value label) · Disabled" direction="column">\r
        <Slider aria-label="기본" minValue={1} maxValue={200} defaultValue={100} unit="명" />\r
        <div style={{
        paddingTop: 24
      }}>\r
          <Slider aria-label="호버" minValue={1} maxValue={200} defaultValue={100} unit="명" className={PSEUDO.hoverAll} />\r
        </div>\r
        <Slider aria-label="비활성" minValue={1} maxValue={200} defaultValue={100} unit="명" disabled />\r
      </StorySection>\r
    </div>
}`,...w.parameters?.docs?.source},description:{story:`Default and Disabled with the value label shown (hover).`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: "Interaction",
  render: () => <Controlled />,
  play: async ({
    canvas,
    userEvent,
    step
  }) => {
    const slider = canvas.getByRole('slider', {
      name: '인원'
    });
    const field = canvas.getByRole('textbox', {
      name: '인원 입력'
    });
    await step('arrow keys move by one step', async () => {
      slider.focus();
      await userEvent.keyboard('{ArrowRight}');
      await expect(canvas.getByText('값: 25')).toBeInTheDocument();
      await expect(field).toHaveValue('25');
    });
    await step('End / Home jump to the ends', async () => {
      await userEvent.keyboard('{End}');
      await expect(canvas.getByText('값: 50')).toBeInTheDocument();
      await userEvent.keyboard('{Home}');
      await expect(canvas.getByText('값: 0')).toBeInTheDocument();
    });
    await step('typing a value and pressing Enter moves the handle (snapped, clamped)', async () => {
      await userEvent.clear(field);
      await userEvent.type(field, '33{Enter}');
      await expect(canvas.getByText('값: 35')).toBeInTheDocument();
      await userEvent.clear(field);
      await userEvent.type(field, '999{Enter}');
      await expect(canvas.getByText('값: 50')).toBeInTheDocument();
    });
    await step('invalid text reverts on blur', async () => {
      await userEvent.clear(field);
      await userEvent.type(field, 'abc');
      await userEvent.tab();
      await waitFor(() => expect(field).toHaveValue('50'));
    });
  }
}`,...T.parameters?.docs?.source},description:{story:`Keyboard on the handle, typing in the field (committed on Enter, clamped and snapped to the step).`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: "Accessibility",
  render: () => <div style={{
    width: 320
  }}>\r
      <Slider aria-label="인원" inputLabel="인원 입력" minValue={1} maxValue={200} defaultValue={100} unit="명" />\r
    </div>,
  play: async ({
    canvas
  }) => {
    const slider = canvas.getByRole('slider', {
      name: '인원'
    });
    await expect(slider).toHaveAttribute('min', '1');
    await expect(slider).toHaveAttribute('max', '200');
    await expect(slider).toHaveValue('100');
    await expect(canvas.getByRole('textbox', {
      name: '인원 입력'
    })).toHaveValue('100');
  }
}`,...E.parameters?.docs?.source},description:{story:`Native range input (role slider) with min, max and value; the number field has its own name.`,...E.parameters?.docs?.description}}}})))()}export{O as i,f as n,w as r,b as t};