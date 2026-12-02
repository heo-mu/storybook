import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{n}from"./iframe-CkfmTWDH.js";import{n as r,r as i,t as a,u as o}from"./Button.options-DyPoPRvK.js";import{n as s,t as c}from"./Button-BvOt7FUO.js";import{n as l,t as u}from"./IconButton-9WX8Smcn.js";import{n as d,t as f}from"./TextButton-JpnsNzOP.js";import{i as p,n as m,r as h,t as g}from"./figma-icons-CwotNvdr.js";function _(){let[e,t]=(0,v.useState)(!1),[n,o]=(0,v.useState)(`solid`),[s,l]=(0,v.useState)(`xs`),[u,d]=(0,v.useState)(`square`);return(0,y.jsxs)(`div`,{style:{display:`grid`,gap:16,justifyItems:`start`},children:[(0,y.jsxs)(`div`,{style:{display:`flex`,gap:12,font:`12px/16px sans-serif`},children:[(0,y.jsxs)(`label`,{children:[(0,y.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` disabled`]}),(0,y.jsx)(`select`,{"aria-label":`appearance`,value:n,onChange:e=>o(e.target.value),children:a.map(e=>(0,y.jsx)(`option`,{children:e},e))}),(0,y.jsx)(`select`,{"aria-label":`size`,value:s,onChange:e=>l(e.target.value),children:i.map(e=>(0,y.jsx)(`option`,{children:e},e))}),(0,y.jsx)(`select`,{"aria-label":`shape`,value:u,onChange:e=>d(e.target.value),children:r.map(e=>(0,y.jsx)(`option`,{children:e},e))})]}),(0,y.jsx)(c,{appearance:n,size:s,shape:u,disabled:e,leftIcon:(0,y.jsx)(g,{}),rightIcon:(0,y.jsx)(m,{}),children:`라벨명`})]})}var v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{v=t(),s(),l(),d(),o(),p(),y=n(),{expect:b}=__STORYBOOK_MODULE_TEST__,x={title:`Components/Button/Gallery`,id:`components-button-tests`,tags:[`!manifest`],parameters:{controls:{disable:!0}}},S={name:`Checks · CSS 확인`,render:()=>(0,y.jsx)(c,{leftIcon:(0,y.jsx)(g,{}),rightIcon:(0,y.jsx)(m,{}),children:`라벨명`}),play:async({canvas:e})=>{let t=e.getByRole(`button`,{name:`라벨명`}),n=getComputedStyle(t);await b(n.backgroundColor).toBe(`rgb(0, 74, 56)`),await b(n.color).toBe(`rgb(253, 253, 253)`),await b(t.getBoundingClientRect().height).toBe(24),await b([n.paddingTop,n.paddingRight,n.paddingBottom,n.paddingLeft]).toEqual([`4px`,`6px`,`4px`,`6px`]),await b(n.columnGap).toBe(`2px`),await b(n.borderTopLeftRadius).toBe(`4px`),await b(n.fontFamily).toContain(`Pretendard Variable`),await b([n.fontSize,n.fontWeight,n.lineHeight]).toEqual([`12px`,`500`,`16px`])}},C={name:`Checks · Props 변경`,render:()=>(0,y.jsx)(_,{}),play:async({canvas:e,userEvent:t,step:n})=>{let r=e.getByRole(`button`,{name:`라벨명`}),i=()=>getComputedStyle(r),a=()=>r.querySelector(`.ds-button__icon`).getBoundingClientRect().width;await n(`Default: Primary / Solid / xs / Square`,async()=>{await b(i().backgroundColor).toBe(`rgb(0, 74, 56)`),await b(r.getBoundingClientRect().height).toBe(24)}),await n(`disabled → State=Disabled`,async()=>{await t.click(e.getByLabelText(`disabled`)),await b(r).toBeDisabled(),await b(i().backgroundColor).toBe(`rgb(214, 218, 224)`),await b(i().color).toBe(`rgb(161, 168, 181)`),await t.click(e.getByLabelText(`disabled`)),await b(r).toBeEnabled()}),await n(`appearance=outline → 1px inside stroke`,async()=>{await t.selectOptions(e.getByRole(`combobox`,{name:`appearance`}),`outline`),await b(r).toHaveAttribute(`data-appearance`,`outline`),await b(i().backgroundColor).toBe(`rgb(253, 253, 253)`),await b(i().boxShadow).toBe(`rgb(0, 74, 56) 0px 0px 0px 1px inset`),await b(r.getBoundingClientRect().height).toBe(24)}),await n(`size=lg → 44px, 20px icons, rounded-sm`,async()=>{await t.selectOptions(e.getByRole(`combobox`,{name:`size`}),`lg`),await b(r.getBoundingClientRect().height).toBe(44),await b(a()).toBe(20),await b(i().borderTopLeftRadius).toBe(`6px`)}),await n(`shape=rounded → rounded-full`,async()=>{await t.selectOptions(e.getByRole(`combobox`,{name:`shape`}),`rounded`),await b(i().borderTopLeftRadius).toBe(`9999px`)})}},w={name:`Checks · IconButton 이름`,render:()=>(0,y.jsx)(u,{icon:(0,y.jsx)(h,{}),"aria-label":`추가`}),play:async({canvas:e})=>{let t=e.getByRole(`button`,{name:`추가`});await b(t.querySelector(`.ds-button__icon`)).toHaveAttribute(`aria-hidden`,`true`),await b(t.getBoundingClientRect().width).toBe(24),await b(t.getBoundingClientRect().height).toBe(24)}},T={name:`Checks · TextButton 기본 색`,render:()=>(0,y.jsx)(f,{leftIcon:(0,y.jsx)(g,{}),rightIcon:(0,y.jsx)(m,{}),children:`라벨명`}),play:async({canvas:e})=>{let t=e.getByRole(`button`,{name:`라벨명`});await b(getComputedStyle(t).backgroundColor).toBe(`rgba(255, 255, 255, 0)`),await b(getComputedStyle(t).color).toBe(`rgb(64, 75, 93)`),await b(getComputedStyle(t.querySelector(`.ds-button__icon`)).color).toBe(`rgb(119, 129, 145)`)}},E=[`CssCheck`,`PropTransitions`,`IconButtonAccessibleName`,`TextButtonDefaultColors`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Checks · CSS 확인',
  render: () => <Button leftIcon={<CaretLeftIcon />} rightIcon={<CaretRightIcon />}>\r
      라벨명\r
    </Button>,
  play: async ({
    canvas
  }) => {
    const button = canvas.getByRole('button', {
      name: '라벨명'
    });
    const style = getComputedStyle(button);
    await expect(style.backgroundColor).toBe('rgb(0, 74, 56)'); // colors/button/primary/solid/background/default #004a38
    await expect(style.color).toBe('rgb(253, 253, 253)'); // …/label/default #fdfdfd
    await expect(button.getBoundingClientRect().height).toBe(24);
    await expect([style.paddingTop, style.paddingRight, style.paddingBottom, style.paddingLeft]).toEqual(['4px', '6px', '4px', '6px']);
    await expect(style.columnGap).toBe('2px');
    await expect(style.borderTopLeftRadius).toBe('4px');
    await expect(style.fontFamily).toContain('Pretendard Variable');
    await expect([style.fontSize, style.fontWeight, style.lineHeight]).toEqual(['12px', '500', '16px']);
  }
}`,...S.parameters?.docs?.source},description:{story:`버튼에 기본 스타일이 적용되는지 확인합니다.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'Checks · Props 변경',
  render: () => <PropTransitionsHarness />,
  play: async ({
    canvas,
    userEvent,
    step
  }) => {
    const button = canvas.getByRole('button', {
      name: '라벨명'
    });
    const style = () => getComputedStyle(button);
    const iconWidth = () => button.querySelector('.ds-button__icon')!.getBoundingClientRect().width;
    await step('Default: Primary / Solid / xs / Square', async () => {
      await expect(style().backgroundColor).toBe('rgb(0, 74, 56)');
      await expect(button.getBoundingClientRect().height).toBe(24);
    });
    await step('disabled → State=Disabled', async () => {
      await userEvent.click(canvas.getByLabelText('disabled'));
      await expect(button).toBeDisabled();
      await expect(style().backgroundColor).toBe('rgb(214, 218, 224)'); // #d6dae0
      await expect(style().color).toBe('rgb(161, 168, 181)'); // #a1a8b5
      await userEvent.click(canvas.getByLabelText('disabled'));
      await expect(button).toBeEnabled();
    });
    await step('appearance=outline → 1px inside stroke', async () => {
      await userEvent.selectOptions(canvas.getByRole('combobox', {
        name: 'appearance'
      }), 'outline');
      await expect(button).toHaveAttribute('data-appearance', 'outline');
      await expect(style().backgroundColor).toBe('rgb(253, 253, 253)');
      await expect(style().boxShadow).toBe('rgb(0, 74, 56) 0px 0px 0px 1px inset');
      await expect(button.getBoundingClientRect().height).toBe(24);
    });
    await step('size=lg → 44px, 20px icons, rounded-sm', async () => {
      await userEvent.selectOptions(canvas.getByRole('combobox', {
        name: 'size'
      }), 'lg');
      await expect(button.getBoundingClientRect().height).toBe(44);
      await expect(iconWidth()).toBe(20);
      await expect(style().borderTopLeftRadius).toBe('6px');
    });
    await step('shape=rounded → rounded-full', async () => {
      await userEvent.selectOptions(canvas.getByRole('combobox', {
        name: 'shape'
      }), 'rounded');
      await expect(style().borderTopLeftRadius).toBe('9999px');
    });
  }
}`,...C.parameters?.docs?.source},description:{story:`Props를 변경했을 때 종류·크기·상태가 함께 바뀌는지 확인합니다.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'Checks · IconButton 이름',
  render: () => <IconButton icon={<PlusIcon />} aria-label="추가" />,
  play: async ({
    canvas
  }) => {
    const button = canvas.getByRole('button', {
      name: '추가'
    });
    await expect(button.querySelector('.ds-button__icon')).toHaveAttribute('aria-hidden', 'true');
    await expect(button.getBoundingClientRect().width).toBe(24);
    await expect(button.getBoundingClientRect().height).toBe(24);
  }
}`,...w.parameters?.docs?.source},description:{story:`아이콘 버튼의 동작 이름이 보조 기술에 전달되는지 확인합니다.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: 'Checks · TextButton 기본 색',
  render: () => <TextButton leftIcon={<CaretLeftIcon />} rightIcon={<CaretRightIcon />}>\r
      라벨명\r
    </TextButton>,
  play: async ({
    canvas
  }) => {
    const button = canvas.getByRole('button', {
      name: '라벨명'
    });
    await expect(getComputedStyle(button).backgroundColor).toBe('rgba(255, 255, 255, 0)');
    await expect(getComputedStyle(button).color).toBe('rgb(64, 75, 93)');
    await expect(getComputedStyle(button.querySelector('.ds-button__icon')!).color).toBe('rgb(119, 129, 145)');
  }
}`,...T.parameters?.docs?.source},description:{story:`TextButton Default: transparent background, label #404b5d, icon #778191 (colors/button_text/*).`,...T.parameters?.docs?.description}}}})))()}D();export{S as CssCheck,w as IconButtonAccessibleName,C as PropTransitions,T as TextButtonDefaultColors,E as __namedExportsOrder,x as default};