import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./Slider-uojnapvo.js";import{n as r,r as i,t as a}from"./Accordion-CaQrfQcM.js";import{a as o,i as s,n as c,r as l,t as u}from"./Tabs-BE0axAdJ.js";import{n as d}from"./iframe-Cq_5q5OW.js";import{n as f,t as p}from"./Button-BPRM3zjj.js";import{n as m,t as h}from"./IconButton-DZ35JiUj.js";import{n as g,t as _}from"./TextButton-ChbcDBrj.js";import{R as v,k as y}from"./icons-DIXK6qj6.js";import{n as b,r as x}from"./Breadcrumb-DL5a79sC.js";import{n as S,t as C}from"./Checkbox-ByiMFLee.js";import{n as w,t as T}from"./Chip-DKDIjl5W.js";import{n as E,t as D}from"./SelectOption-aYUh-MTz.js";import{n as O,t as k}from"./Select-C7JQZ4iC.js";import{n as A,t as j}from"./Link-kQ5TcaBL.js";import{a as M,o as N,r as P}from"./Navigation-sbcYrXl1.js";import{n as F,t as I}from"./Radio-D-3wnJME.js";import{n as L,t as R}from"./Switch-Dl00dMv_.js";var z,B,V,H,U,W,G,K,q,J;function Y(){return(Y=e((()=>{i(),x(),f(),m(),g(),S(),w(),A(),N(),F(),O(),E(),t(),L(),o(),v(),z=d(),{expect:B}=__STORYBOOK_MODULE_TEST__,V={title:`Foundations/Focus`,id:`foundations-focus`,tags:[`!manifest`],parameters:{docs:{description:{component:`Focus Ring은 colors/border/focus → brand-gray/500 (#778191)을 사용해요. 기본 surface 배경과 3.30–3.87:1 대비를 유지하며 두께와 간격은 기존 규칙을 따라요.`}},controls:{disable:!0},pseudo:{focusVisible:[`[data-pseudo="focus"]`]}}},H={"data-pseudo":`focus`},U={display:`flex`,flexWrap:`wrap`,gap:24,alignItems:`center`,padding:8},W={name:`Focus Ring`,render:()=>(0,z.jsxs)(`div`,{style:{display:`grid`,gap:16},children:[(0,z.jsxs)(`div`,{style:U,children:[(0,z.jsx)(p,{...H,children:`라벨명`}),(0,z.jsx)(p,{...H,variant:`secondary`,appearance:`outline`,shape:`rounded`,children:`라벨명`}),(0,z.jsx)(h,{...H,icon:(0,z.jsx)(y,{}),"aria-label":`추가`}),(0,z.jsx)(_,{...H,children:`라벨명`})]}),(0,z.jsxs)(`div`,{style:U,children:[(0,z.jsx)(C,{...H,label:`체크박스`}),(0,z.jsx)(I,{...H,label:`라디오`,value:`a`}),(0,z.jsx)(R,{...H,label:`스위치`}),(0,z.jsx)(T,{...H,children:`칩`}),(0,z.jsx)(j,{...H,href:`#focus`,children:`링크`}),(0,z.jsx)(b,{...H,href:`#focus`,children:`상위 경로`})]}),(0,z.jsx)(`div`,{style:{width:240},children:(0,z.jsx)(M,{"aria-label":`메뉴`,children:(0,z.jsx)(P,{...H,href:`#focus`,children:`대시보드`})})})]})},G=e=>{let t=getComputedStyle(e);return{width:t.outlineWidth,style:t.outlineStyle,color:t.outlineColor,offset:t.outlineOffset}},K=()=>{let e=document.createElement(`i`);e.style.color=`var(--colors-border-focus)`,document.body.append(e);let t=getComputedStyle(e).color;return e.remove(),t},q={name:`Keyboard`,render:()=>(0,z.jsxs)(`div`,{style:{display:`grid`,gap:16,width:360},children:[(0,z.jsxs)(`div`,{style:U,children:[(0,z.jsx)(p,{children:`버튼`}),(0,z.jsx)(C,{label:`체크박스`}),(0,z.jsx)(R,{label:`스위치`})]}),(0,z.jsxs)(s,{children:[(0,z.jsxs)(c,{"aria-label":`탭`,children:[(0,z.jsx)(u,{id:`a`,children:`전체`}),(0,z.jsx)(u,{id:`b`,children:`진행 중`})]}),(0,z.jsx)(l,{id:`a`,children:(0,z.jsx)(p,{children:`패널 버튼`})}),(0,z.jsx)(l,{id:`b`,children:`진행 중 목록`})]}),(0,z.jsx)(k,{label:`선택`,placeholder:`내용 선택`,children:(0,z.jsx)(D,{id:`a`,children:`사과`})}),(0,z.jsx)(n,{"aria-label":`인원`,defaultValue:50,showInput:!1}),(0,z.jsx)(a,{children:(0,z.jsx)(r,{id:`x`,title:`설정`,children:`내용`})})]}),play:async({canvasElement:e,userEvent:t,step:n})=>{let r=K(),i=(e,t)=>{if(!e)throw Error(`no element`);B(G(e)).toEqual({width:`2px`,style:`solid`,color:r,offset:t})};await n(`button, checkbox, switch: 2px outside`,async()=>{await t.tab(),i(document.activeElement,`2px`),await t.tab(),i(document.activeElement,`2px`),await t.tab(),i(document.activeElement,`2px`)}),await n(`tab (react-aria): data-focus-visible ring`,async()=>{await t.tab(),i(e.querySelector(`.ds-tab[data-focus-visible]`),`2px`)}),await n(`select: the focus border (no ring), Figma State=Focus`,async()=>{await t.tab(),await t.tab();let n=e.querySelector(`.ds-select`);await B(n).toHaveAttribute(`data-focus-visible`);let r=getComputedStyle(n).getPropertyValue(`--ds-field-border-color`).trim(),i=getComputedStyle(document.documentElement).getPropertyValue(`--colors-select-outline-border-focus`).trim();await B(r).toBe(i)}),await n(`slider handle: ring 1px from the 20px thumb (2px from the knob)`,async()=>{await t.tab(),i(e.querySelector(`.ds-slider__thumb[data-focus-visible]`),`1px`)}),await n(`accordion trigger: ring inside the row edge`,async()=>{await t.tab();let n=e.querySelector(`.ds-accordion__trigger[data-focus-visible]`);if(!n)throw Error(`accordion trigger is not keyboard focused`);let i=getComputedStyle(n,`::before`);B([i.borderTopWidth,i.borderTopStyle,i.borderTopColor]).toEqual([`2px`,`solid`,r]),B([i.top,i.right,i.bottom,i.left]).toEqual([`0px`,`0px`,`0px`,`0px`]),B(i.borderRadius).toBe(`4px`)})}},J=[`Rings`,`Keyboard`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: "Focus Ring",
  render: () => <div style={{
    display: 'grid',
    gap: 16
  }}>\r
      <div style={row}>\r
        <Button {...focus}>라벨명</Button>\r
        <Button {...focus} variant="secondary" appearance="outline" shape="rounded">\r
          라벨명\r
        </Button>\r
        <IconButton {...focus} icon={<PlusIcon />} aria-label="추가" />\r
        <TextButton {...focus}>라벨명</TextButton>\r
      </div>\r
      <div style={row}>\r
        <Checkbox {...focus} label="체크박스" />\r
        <Radio {...focus} label="라디오" value="a" />\r
        <Switch {...focus} label="스위치" />\r
        <Chip {...focus}>칩</Chip>\r
        <Link {...focus} href="#focus">\r
          링크\r
        </Link>\r
        <BreadcrumbItem {...focus} href="#focus">\r
          상위 경로\r
        </BreadcrumbItem>\r
      </div>\r
      <div style={{
      width: 240
    }}>\r
        <Navigation aria-label="메뉴">\r
          <NavLink {...focus} href="#focus">\r
            대시보드\r
          </NavLink>\r
        </Navigation>\r
      </div>\r
    </div>
}`,...W.parameters?.docs?.source},description:{story:"키보드 포커스를 받으면 컨트롤 바깥 2px 거리에 2px 두께의 포커스 테두리(`colors/border/focus`)가 모서리를 따라 보입니다.\r\n메뉴 · 아코디언 · 표처럼 너비를 채우는 행은 안쪽 가장자리에 그리고, 입력 필드과 Select는 테두리 색으로 포커스를 표시합니다.",...W.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: "Keyboard",
  render: () => <div style={{
    display: 'grid',
    gap: 16,
    width: 360
  }}>\r
      <div style={row}>\r
        <Button>버튼</Button>\r
        <Checkbox label="체크박스" />\r
        <Switch label="스위치" />\r
      </div>\r
      <Tabs>\r
        <TabList aria-label="탭">\r
          <Tab id="a">전체</Tab>\r
          <Tab id="b">진행 중</Tab>\r
        </TabList>\r
        <TabPanel id="a">\r
          <Button>패널 버튼</Button>\r
        </TabPanel>\r
        <TabPanel id="b">진행 중 목록</TabPanel>\r
      </Tabs>\r
      <Select label="선택" placeholder="내용 선택">\r
        <SelectOption id="a">사과</SelectOption>\r
      </Select>\r
      <Slider aria-label="인원" defaultValue={50} showInput={false} />\r
      <Accordion>\r
        <AccordionItem id="x" title="설정">\r
          내용\r
        </AccordionItem>\r
      </Accordion>\r
    </div>,
  play: async ({
    canvasElement,
    userEvent,
    step
  }) => {
    const blue = focusColor();
    const expectRing = (el: Element | null, offset: string) => {
      if (!el) throw new Error('no element');
      expect(ring(el)).toEqual({
        width: '2px',
        style: 'solid',
        color: blue,
        offset
      });
    };
    await step('button, checkbox, switch: 2px outside', async () => {
      await userEvent.tab();
      expectRing(document.activeElement, '2px');
      await userEvent.tab();
      expectRing(document.activeElement, '2px');
      await userEvent.tab();
      expectRing(document.activeElement, '2px');
    });
    await step('tab (react-aria): data-focus-visible ring', async () => {
      await userEvent.tab();
      expectRing(canvasElement.querySelector('.ds-tab[data-focus-visible]'), '2px');
    });
    await step('select: the focus border (no ring), Figma State=Focus', async () => {
      await userEvent.tab(); // button inside the panel
      await userEvent.tab();
      const select = canvasElement.querySelector('.ds-select');
      await expect(select).toHaveAttribute('data-focus-visible');
      const border = getComputedStyle(select!).getPropertyValue('--ds-field-border-color').trim();
      const focusBorder = getComputedStyle(document.documentElement).getPropertyValue('--colors-select-outline-border-focus').trim();
      await expect(border).toBe(focusBorder);
    });
    await step('slider handle: ring 1px from the 20px thumb (2px from the knob)', async () => {
      await userEvent.tab();
      expectRing(canvasElement.querySelector('.ds-slider__thumb[data-focus-visible]'), '1px');
    });
    await step('accordion trigger: ring inside the row edge', async () => {
      await userEvent.tab();
      const trigger = canvasElement.querySelector('.ds-accordion__trigger[data-focus-visible]');
      if (!trigger) throw new Error('accordion trigger is not keyboard focused');
      const border = getComputedStyle(trigger, '::before');
      expect([border.borderTopWidth, border.borderTopStyle, border.borderTopColor]).toEqual(['2px', 'solid', blue]);
      expect([border.top, border.right, border.bottom, border.left]).toEqual(['0px', '0px', '0px', '0px']);
      expect(border.borderRadius).toBe('4px');
    });
  }
}`,...q.parameters?.docs?.source},description:{story:`Tab 키로 실제 컨트롤을 차례로 선택해 볼 수 있습니다. 선택된 컨트롤마다 포커스 테두리가 보입니다.`,...q.parameters?.docs?.description}}}})))()}Y();export{q as Keyboard,W as Rings,J as __namedExportsOrder,V as default};