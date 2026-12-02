import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{n as r}from"./iframe-Cq_5q5OW.js";import{n as i,t as a}from"./Button-BPRM3zjj.js";import{n as o,t as s}from"./Chart-q-Tjsu4o.js";var c,l;function u(){return(u=e((()=>{c=[`line`,`bar-vertical`,`bar-horizontal`],l=[`default`,`simple`]})))()}var d=t({BarHorizontal:()=>S,ControlledTooltip:()=>E,Entrance:()=>T,Highlighted:()=>D,Line:()=>C,Playground:()=>b,Simple:()=>w,SingleSeries:()=>x,__namedExportsOrder:()=>O,default:()=>y}),f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{f=n(),i(),o(),u(),p=r(),{expect:m,fn:h,waitFor:g}=__STORYBOOK_MODULE_TEST__,_=[`101동`,`102동`,`103동`,`104동`,`105동`],v=[`6월`,`7월`,`8월`,`9월`,`10월`],y={title:`Components/Chart/Chart`,id:`components-chart-chart`,component:s,tags:[`autodocs`],parameters:{docs:{description:{component:"수치의 추이와 항목 간 차이를 선 또는 막대 차트로 보여 줍니다. 툴팁으로 개별 값을 확인할 수 있습니다.계열은 `series`에 1개 또는 2개(두 번째는 비교 계열) 넣습니다."}}},args:{type:`bar-vertical`,variant:`default`,"aria-label":`동별 전력 사용량`,yAxisLabel:`Y축: 전력 사용량 (kWh)`,xAxisLabel:`X축: 동별 구분`,categories:_,series:[{label:`조회 기간`,data:[320,265,301,305,384]},{label:`이전 기간`,data:[330,273,311,314,396]}],onActiveIndexChange:h()},argTypes:{highlightedIndex:{control:{type:`number`,min:0,step:1},description:`툴팁 없이 선택 영역 배경을 강조합니다. null이면 해제합니다.`},type:{control:`inline-radio`,options:c,description:`종류 — 선(line) · 세로 막대(bar-vertical) · 가로 막대(bar-horizontal)`,table:{defaultValue:{summary:`bar-vertical`}}},variant:{control:`inline-radio`,options:l,description:`스타일 — 기본(default) · 간단(simple)`,table:{defaultValue:{summary:`default`}}}},render:e=>(0,p.jsx)(`div`,{style:{width:e.variant===`simple`?320:600,maxWidth:`100%`},children:(0,p.jsx)(s,{...e})})},b={name:`Playground`},x={name:`Single Series`,args:{series:[{label:`조회 기간`,data:[320,265,301,305,384]}]}},S={name:`Horizontal Bar`,args:{type:`bar-horizontal`,yAxisLabel:`Y축: 동별 구분`,xAxisLabel:`X축: 전력 사용량 (kWh)`}},C={name:`Line`,args:{type:`line`,"aria-label":`일별 전력 사용량`,xAxisLabel:`X축: 날짜 (월.일)`,categories:[`10.07`,`10.08`,`10.09`,`10.10`,`10.11`,`10.12`,`10.13`],ticks:[0,60,120,180,240],series:[{label:`전기`,data:[140,194,132,186,159,219,219]},{label:`가스`,data:[175,185,171,199,205,209,216]}]},render:e=>(0,p.jsx)(`div`,{style:{width:984,maxWidth:`100%`},children:(0,p.jsx)(s,{...e})})},w={name:`Simple`,args:{variant:`simple`,"aria-label":`월별 사용량`,categories:v,series:[{label:`사용량`,data:[148,198,136,224,184]},{label:`비교 기간`,data:[170,185,168,204,212]}]}},T={name:`Entrance`,render:function(e){let[t,n]=(0,f.useState)(0);return(0,p.jsxs)(`div`,{style:{display:`grid`,gap:16,justifyItems:`start`,width:e.variant===`simple`?320:600,maxWidth:`100%`},children:[(0,p.jsx)(a,{size:`sm`,variant:`secondary`,onClick:()=>n(e=>e+1),children:`다시 그리기`}),(0,p.jsx)(s,{...e,style:{width:`100%`}},t)]})}},E={name:`Controlled Tooltip`,args:{activeIndex:3}},D={name:`Highlighted`,args:{highlightedIndex:3},play:async({canvas:e,canvasElement:t,userEvent:n})=>{let r=e.getByRole(`group`),i=t.querySelector(`.ds-chart`);await g(()=>m(i.querySelector(`.ds-chart__highlight`)).not.toBeNull());let a=i.querySelector(`.ds-chart__highlight`).getAttribute(`x`),o=()=>[...i.querySelectorAll(`.ds-chart__bar`)].map(e=>e.getAttribute(`data-color`)),s=o();await m(i).toHaveAttribute(`data-state`,`highlighted`),await m(i.querySelector(`.ds-chart__tooltip`)).toBeNull();let c=r.getBoundingClientRect();await n.pointer({target:r,coords:{clientX:c.left+90,clientY:c.top+100}}),await g(()=>m(i).toHaveAttribute(`data-state`,`hover`)),await m(i.querySelector(`.ds-chart__tooltip`)).not.toBeNull(),await m(i.querySelector(`.ds-chart__highlight`).getAttribute(`x`)).not.toBe(a),await m(o()).toEqual(s),await n.unhover(r),await g(()=>m(i).toHaveAttribute(`data-state`,`highlighted`)),await m(i.querySelector(`.ds-chart__highlight`)).toHaveAttribute(`x`,a),await n.tab(),await n.keyboard(`{Home}`),await m(i).toHaveAttribute(`data-state`,`hover`),await n.keyboard(`{Escape}`),await m(i).toHaveAttribute(`data-state`,`highlighted`),await m(i.querySelector(`.ds-chart__tooltip`)).toBeNull()}},O=[`Playground`,`SingleSeries`,`BarHorizontal`,`Line`,`Simple`,`Entrance`,`ControlledTooltip`,`Highlighted`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: "Playground"
}`,...b.parameters?.docs?.source},description:{story:`두 계열을 비교하는 세로 막대 차트입니다. 종류와 스타일을 바꿔 볼 수 있습니다.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: "Single Series",
  args: {
    series: [{
      label: '조회 기간',
      data: [320, 265, 301, 305, 384]
    }]
  }
}`,...x.parameters?.docs?.source},description:{story:`계열이 하나인 차트입니다.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: "Horizontal Bar",
  args: {
    type: 'bar-horizontal',
    yAxisLabel: 'Y축: 동별 구분',
    xAxisLabel: 'X축: 전력 사용량 (kWh)'
  }
}`,...S.parameters?.docs?.source},description:{story:`가로 막대 차트입니다.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: "Line",
  args: {
    type: 'line',
    'aria-label': '일별 전력 사용량',
    xAxisLabel: 'X축: 날짜 (월.일)',
    categories: ['10.07', '10.08', '10.09', '10.10', '10.11', '10.12', '10.13'],
    ticks: [0, 60, 120, 180, 240],
    series: [{
      label: '전기',
      data: [140, 194, 132, 186, 159, 219, 219]
    }, {
      label: '가스',
      data: [175, 185, 171, 199, 205, 209, 216]
    }]
  },
  render: args => <div style={{
    width: 984,
    maxWidth: '100%'
  }}>\r
      <Chart {...args} />\r
    </div>
}`,...C.parameters?.docs?.source},description:{story:'날짜별 선 차트입니다. 첫 계열의 가장 큰 값에 "최고" 배지(`maxLabel`)가 붙고, 계열이 하나면 선 아래 면도 채워집니다.',...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: "Simple",
  args: {
    variant: 'simple',
    'aria-label': '월별 사용량',
    categories: MONTHS,
    series: [{
      label: '사용량',
      data: [148, 198, 136, 224, 184]
    }, {
      label: '비교 기간',
      data: [170, 185, 168, 204, 212]
    }]
  }
}`,...w.parameters?.docs?.source},description:{story:`축과 범례를 생략해 좁은 공간에 사용하는 스타일입니다. 모든 항목에서 계열 색상을 유지합니다.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: 'Entrance',
  render: function Render(args) {
    const [round, setRound] = useState(0);
    return <div style={{
      display: 'grid',
      gap: 16,
      justifyItems: 'start',
      width: args.variant === 'simple' ? 320 : 600,
      maxWidth: '100%'
    }}>\r
        <Button size="sm" variant="secondary" onClick={() => setRound(r => r + 1)}>\r
          다시 그리기\r
        </Button>\r
        <Chart key={round} {...args} style={{
        width: '100%'
      }} />\r
      </div>;
  }
}`,...T.parameters?.docs?.source},description:{story:'처음 화면에 보일 때 데이터가 그려집니다(선은 왼쪽부터, 막대는 기준선부터). "다시 그리기"는 차트를 새로 표시해(`key` 변경)\r\n움직임을 다시 보여 줍니다. 종류와 스타일을 바꿔 볼 수 있습니다.',...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: "Controlled Tooltip",
  args: {
    activeIndex: 3
  }
}`,...E.parameters?.docs?.source},description:{story:"툴팁을 표시할 항목을 `activeIndex`로 직접 정합니다. `null`이면 숨깁니다.",...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'Highlighted',
  args: {
    highlightedIndex: 3
  },
  play: async ({
    canvas,
    canvasElement,
    userEvent
  }) => {
    const plot = canvas.getByRole('group');
    const chart = canvasElement.querySelector('.ds-chart')!;
    await waitFor(() => expect(chart.querySelector('.ds-chart__highlight')).not.toBeNull());
    const originalX = chart.querySelector('.ds-chart__highlight')!.getAttribute('x');
    const colors = () => [...chart.querySelectorAll('.ds-chart__bar')].map(n => n.getAttribute('data-color'));
    const originalColors = colors();
    await expect(chart).toHaveAttribute('data-state', 'highlighted');
    await expect(chart.querySelector('.ds-chart__tooltip')).toBeNull();
    const box = plot.getBoundingClientRect();
    await userEvent.pointer({
      target: plot,
      coords: {
        clientX: box.left + 90,
        clientY: box.top + 100
      }
    });
    await waitFor(() => expect(chart).toHaveAttribute('data-state', 'hover'));
    await expect(chart.querySelector('.ds-chart__tooltip')).not.toBeNull();
    await expect(chart.querySelector('.ds-chart__highlight')!.getAttribute('x')).not.toBe(originalX);
    await expect(colors()).toEqual(originalColors);
    await userEvent.unhover(plot);
    await waitFor(() => expect(chart).toHaveAttribute('data-state', 'highlighted'));
    await expect(chart.querySelector('.ds-chart__highlight')).toHaveAttribute('x', originalX!);
    await userEvent.tab();
    await userEvent.keyboard('{Home}');
    await expect(chart).toHaveAttribute('data-state', 'hover');
    await userEvent.keyboard('{Escape}');
    await expect(chart).toHaveAttribute('data-state', 'highlighted');
    await expect(chart.querySelector('.ds-chart__tooltip')).toBeNull();
  }
}`,...D.parameters?.docs?.source},description:{story:`선택 영역 배경만 강조합니다. 마우스나 키보드로 탐색하면 툴팁이 보이고, 탐색을 마치면 기존 강조 위치로 돌아옵니다.`,...D.parameters?.docs?.description}}}})))()}export{w as a,b as i,T as n,k as o,D as r,d as t};