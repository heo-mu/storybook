import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{n as r}from"./iframe-Cq_5q5OW.js";import{n as i,t as a}from"./Button-BPRM3zjj.js";import{r as o,t as s}from"./FigmaMatrix-NpXjmftN.js";import{a as c,i as l,n as u,o as d,r as f,s as p}from"./Stepper.options-BXEZb824.js";var m=t({Accessibility:()=>A,ConnectorMatrix:()=>D,IndicatorMatrix:()=>E,Interaction:()=>k,Motion:()=>j,Overview:()=>T,StepperMatrix:()=>O,__namedExportsOrder:()=>M,default:()=>b}),h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M;function N(){return(N=e((()=>{h=n(),p(),f(),i(),o(),g=r(),{expect:_,waitFor:v,within:y}=__STORYBOOK_MODULE_TEST__,b={title:`Components/Stepper/Gallery`,id:`components-stepper-showcase`,tags:[`!manifest`],parameters:{controls:{disable:!0}}},x={upcoming:`Upcoming`,current:`Current`,completed:`Completed`,locked:`Locked`,error:`Error`},S={upcoming:1,current:2,completed:1,locked:2,error:1},C=e=>Array.from({length:e},()=>({label:`라벨명`,description:`서브 라벨명`})),w=e=>e===`horizontal`?`Horizontal`:`Vertical`,T={name:`Overview`,render:()=>(0,g.jsxs)(`div`,{style:{display:`grid`,gap:40,padding:`0 24px`},children:[(0,g.jsx)(l,{"aria-label":`가입 절차`,currentStep:1,steps:[{label:`약관 동의`,description:`필수 항목`},{label:`정보 입력`,description:`이름 · 연락처`},{label:`본인 확인`,description:`휴대폰 인증`},{label:`완료`,description:`가입 완료`}]}),(0,g.jsx)(l,{"aria-label":`설비 등록`,orientation:`vertical`,currentStep:2,steps:[{label:`기본 정보`,description:`설비 이름`},{label:`위치`,description:`건물 · 층`,status:`error`},{label:`센서 연결`,description:`게이트웨이`},{label:`승인`,description:`관리자 승인`,status:`locked`}]})]})},E={name:`Indicators`,render:()=>(0,g.jsx)(`div`,{style:{padding:`0 24px`},children:(0,g.jsx)(s,{columns:u.map(e=>x[e]),rows:[`horizontal`,`vertical`].map(e=>({label:e,cells:u.map(t=>({figma:`${e}:Variant=${x[t]}`,node:(0,g.jsx)(d,{orientation:e,status:t,step:S[t],label:`라벨명`,description:`서브 라벨명`})}))}))})})},D={name:`Connectors`,render:()=>(0,g.jsx)(s,{columns:[`Default`,`Completed`],rows:[`horizontal`,`vertical`].map(e=>({label:e,cells:[!1,!0].map(t=>({figma:`${e}:State=${t?`Completed`:`Default`}, Type=${w(e)}`,node:(0,g.jsx)(c,{orientation:e,completed:t})}))}))})},O={name:`Stepper Variants`,render:()=>(0,g.jsx)(`div`,{style:{padding:`12px 24px`},children:(0,g.jsx)(s,{columns:[`Steps=3`,`Steps=4`,`Steps=5`],rows:[`horizontal`,`vertical`].map(e=>({label:e,cells:[3,4,5].map(t=>({figma:`${e}:Type=${w(e)}, Steps=${t}`,node:(0,g.jsx)(l,{"aria-label":`${t}단계`,orientation:e,steps:C(t),currentStep:e===`vertical`&&t===5?3:1})}))}))})})},k={name:`Interaction`,render:function(){let[e,t]=(0,h.useState)(0),n=[{label:`약관 동의`},{label:`정보 입력`},{label:`완료`}];return(0,g.jsxs)(`div`,{style:{display:`grid`,gap:40,padding:`0 24px`},children:[(0,g.jsx)(l,{"aria-label":`가입 절차`,steps:n,currentStep:e}),(0,g.jsxs)(`div`,{style:{display:`flex`,gap:8},children:[(0,g.jsx)(a,{variant:`secondary`,appearance:`outline`,disabled:e===0,onClick:()=>t(e=>e-1),children:`이전`}),(0,g.jsx)(a,{disabled:e===n.length-1,onClick:()=>t(e=>e+1),children:`다음`})]})]})},play:async({canvas:e,userEvent:t,step:n})=>{let r=e.getByRole(`list`,{name:`가입 절차`}),i=()=>y(r).getAllByRole(`listitem`).findIndex(e=>e.getAttribute(`aria-current`)===`step`);await _(i()).toBe(0),await n(`next: step 1 completed, step 2 current`,async()=>{await t.click(e.getByRole(`button`,{name:`다음`})),await _(i()).toBe(1),await _(y(r).getAllByRole(`listitem`)[0]).toHaveTextContent(`1단계, 완료`)}),await n(`previous: back to step 1`,async()=>{await t.click(e.getByRole(`button`,{name:`이전`})),await _(i()).toBe(0)})}},A={name:`Accessibility`,render:()=>(0,g.jsx)(`div`,{style:{padding:`0 24px`},children:(0,g.jsx)(l,{"aria-label":`설비 등록`,currentStep:1,steps:[{label:`기본 정보`},{label:`위치`,status:`error`},{label:`승인`,status:`locked`}]})}),play:async({canvas:e})=>{let t=y(e.getByRole(`list`,{name:`설비 등록`})).getAllByRole(`listitem`);await _(t).toHaveLength(3),await _(t[0]).toHaveTextContent(`1단계, 완료`),await _(t[1]).toHaveTextContent(`2단계, 오류`),await _(t[2]).toHaveTextContent(`3단계, 잠김`)}},j={name:`단계 이동`,render:function(){let[e,t]=(0,h.useState)(0),n=[{label:`약관 동의`},{label:`정보 입력`},{label:`본인 확인`},{label:`완료`}];return(0,g.jsxs)(`div`,{style:{display:`grid`,gap:24,padding:`0 24px`},children:[(0,g.jsx)(l,{"aria-label":`가입 절차`,steps:n,currentStep:e}),(0,g.jsxs)(`div`,{style:{display:`flex`,gap:8},children:[(0,g.jsx)(a,{variant:`secondary`,appearance:`outline`,onClick:()=>t(0),children:`처음`}),(0,g.jsx)(a,{onClick:()=>t(n.length-1),children:`마지막`})]})]})},play:async({canvas:e,step:t})=>{let n=e.getByRole(`list`,{name:`가입 절차`}),r=()=>[...n.querySelectorAll(`.ds-stepper-indicator`)].map(e=>e.dataset.status),i=()=>[...n.querySelectorAll(`.ds-stepper-connector`)].map(e=>e.hasAttribute(`data-completed`)),a=()=>y(n).getAllByRole(`listitem`).findIndex(e=>e.getAttribute(`aria-current`)===`step`);await t(`jump forward: aria-current moves at once, the drawing goes step by step`,async()=>{e.getByRole(`button`,{name:`마지막`}).click(),await v(()=>_(a()).toBe(3)),await v(()=>_(r()).toEqual([`completed`,`upcoming`,`upcoming`,`upcoming`])),await _(i()).toEqual([!0,!1,!1]),await v(()=>_(r()).toEqual([`completed`,`completed`,`upcoming`,`upcoming`])),await _(i()).toEqual([!0,!0,!1]),await v(()=>_(r()).toEqual([`completed`,`completed`,`completed`,`current`]),{timeout:3e3}),await _(i()).toEqual([!0,!0,!0])}),await t(`jump back: the lines empty in reverse order, ending at the first step`,async()=>{e.getByRole(`button`,{name:`처음`}).click(),await v(()=>_(a()).toBe(0)),await v(()=>_(i()).toEqual([!0,!0,!1])),await v(()=>_(r()).toEqual([`current`,`upcoming`,`upcoming`,`upcoming`]),{timeout:3e3}),await _(i()).toEqual([!1,!1,!1])})}},M=[`Overview`,`IndicatorMatrix`,`ConnectorMatrix`,`StepperMatrix`,`Interaction`,`Accessibility`,`Motion`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: "Overview",
  render: () => <div style={{
    display: 'grid',
    gap: 40,
    padding: '0 24px'
  }}>\r
      <Stepper aria-label="가입 절차" currentStep={1} steps={[{
      label: '약관 동의',
      description: '필수 항목'
    }, {
      label: '정보 입력',
      description: '이름 · 연락처'
    }, {
      label: '본인 확인',
      description: '휴대폰 인증'
    }, {
      label: '완료',
      description: '가입 완료'
    }]} />\r
      <Stepper aria-label="설비 등록" orientation="vertical" currentStep={2} steps={[{
      label: '기본 정보',
      description: '설비 이름'
    }, {
      label: '위치',
      description: '건물 · 층',
      status: 'error'
    }, {
      label: '센서 연결',
      description: '게이트웨이'
    }, {
      label: '승인',
      description: '관리자 승인',
      status: 'locked'
    }]} />\r
    </div>
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: "Indicators",
  render: () => <div style={{
    padding: '0 24px'
  }}>\r
      <FigmaMatrix columns={STEPPER_STATUSES.map(s => VARIANT_NAME[s])} rows={(['horizontal', 'vertical'] as const).map(orientation => ({
      label: orientation,
      cells: STEPPER_STATUSES.map(status => ({
        figma: \`\${orientation}:Variant=\${VARIANT_NAME[status]}\`,
        node: <StepperIndicator orientation={orientation} status={status} step={FIGMA_NUMBER[status]} label="라벨명" description="서브 라벨명" />
      }))
    }))} />\r
    </div>
}`,...E.parameters?.docs?.source},description:{story:`완료·현재·대기·잠김·오류 단계를 비교합니다.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: "Connectors",
  render: () => <FigmaMatrix columns={['Default', 'Completed']} rows={(['horizontal', 'vertical'] as const).map(orientation => ({
    label: orientation,
    cells: [false, true].map(completed => ({
      figma: \`\${orientation}:State=\${completed ? 'Completed' : 'Default'}, Type=\${capital(orientation)}\`,
      node: <StepperConnector orientation={orientation} completed={completed} />
    }))
  }))} />
}`,...D.parameters?.docs?.source},description:{story:`단계 사이 연결선의 방향과 완료 상태를 비교합니다.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: "Stepper Variants",
  render: () => <div style={{
    padding: '12px 24px'
  }}>\r
      <FigmaMatrix columns={['Steps=3', 'Steps=4', 'Steps=5']} rows={(['horizontal', 'vertical'] as const).map(orientation => ({
      label: orientation,
      cells: [3, 4, 5].map(n => ({
        figma: \`\${orientation}:Type=\${capital(orientation)}, Steps=\${n}\`,
        node: <Stepper aria-label={\`\${n}단계\`} orientation={orientation} steps={steps(n)} currentStep={orientation === 'vertical' && n === 5 ? 3 : 1} />
      }))
    }))} />\r
    </div>
}`,...O.parameters?.docs?.source},description:{story:`단계 수와 배치 방향을 비교합니다.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: "Interaction",
  render: function Render() {
    const [current, setCurrent] = useState(0);
    const items = [{
      label: '약관 동의'
    }, {
      label: '정보 입력'
    }, {
      label: '완료'
    }];
    return <div style={{
      display: 'grid',
      gap: 40,
      padding: '0 24px'
    }}>\r
        <Stepper aria-label="가입 절차" steps={items} currentStep={current} />\r
        <div style={{
        display: 'flex',
        gap: 8
      }}>\r
          <Button variant="secondary" appearance="outline" disabled={current === 0} onClick={() => setCurrent(c => c - 1)}>\r
            이전\r
          </Button>\r
          <Button disabled={current === items.length - 1} onClick={() => setCurrent(c => c + 1)}>\r
            다음\r
          </Button>\r
        </div>\r
      </div>;
  },
  play: async ({
    canvas,
    userEvent,
    step
  }) => {
    const list = canvas.getByRole('list', {
      name: '가입 절차'
    });
    const current = () => within(list).getAllByRole('listitem').findIndex(li => li.getAttribute('aria-current') === 'step');
    await expect(current()).toBe(0);
    await step('next: step 1 completed, step 2 current', async () => {
      await userEvent.click(canvas.getByRole('button', {
        name: '다음'
      }));
      await expect(current()).toBe(1);
      await expect(within(list).getAllByRole('listitem')[0]).toHaveTextContent('1단계, 완료');
    });
    await step('previous: back to step 1', async () => {
      await userEvent.click(canvas.getByRole('button', {
        name: '이전'
      }));
      await expect(current()).toBe(0);
    });
  }
}`,...k.parameters?.docs?.source},description:{story:"The current step moves with `currentStep`: earlier steps become completed, connectors follow.",...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: "Accessibility",
  render: () => <div style={{
    padding: '0 24px'
  }}>\r
      <Stepper aria-label="설비 등록" currentStep={1} steps={[{
      label: '기본 정보'
    }, {
      label: '위치',
      status: 'error'
    }, {
      label: '승인',
      status: 'locked'
    }]} />\r
    </div>,
  play: async ({
    canvas
  }) => {
    const items = within(canvas.getByRole('list', {
      name: '설비 등록'
    })).getAllByRole('listitem');
    await expect(items).toHaveLength(3);
    await expect(items[0]).toHaveTextContent('1단계, 완료');
    await expect(items[1]).toHaveTextContent('2단계, 오류');
    await expect(items[2]).toHaveTextContent('3단계, 잠김');
  }
}`,...A.parameters?.docs?.source},description:{story:`Ordered list, aria-current="step", status text for icon-only states.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: '단계 이동',
  render: function Render() {
    const [current, setCurrent] = useState(0);
    const items = [{
      label: '약관 동의'
    }, {
      label: '정보 입력'
    }, {
      label: '본인 확인'
    }, {
      label: '완료'
    }];
    return <div style={{
      display: 'grid',
      gap: 24,
      padding: '0 24px'
    }}>\r
        <Stepper aria-label="가입 절차" steps={items} currentStep={current} />\r
        <div style={{
        display: 'flex',
        gap: 8
      }}>\r
          <Button variant="secondary" appearance="outline" onClick={() => setCurrent(0)}>\r
            처음\r
          </Button>\r
          <Button onClick={() => setCurrent(items.length - 1)}>마지막</Button>\r
        </div>\r
      </div>;
  },
  play: async ({
    canvas,
    step
  }) => {
    const list = canvas.getByRole('list', {
      name: '가입 절차'
    });
    const shown = () => [...list.querySelectorAll<HTMLElement>('.ds-stepper-indicator')].map(i => i.dataset.status);
    const filled = () => [...list.querySelectorAll<HTMLElement>('.ds-stepper-connector')].map(c => c.hasAttribute('data-completed'));
    const current = () => within(list).getAllByRole('listitem').findIndex(li => li.getAttribute('aria-current') === 'step');
    await step('jump forward: aria-current moves at once, the drawing goes step by step', async () => {
      canvas.getByRole('button', {
        name: '마지막'
      }).click();
      await waitFor(() => expect(current()).toBe(3));
      // first phase: step 1 completed, the first connector filling, no current step drawn yet
      await waitFor(() => expect(shown()).toEqual(['completed', 'upcoming', 'upcoming', 'upcoming']));
      await expect(filled()).toEqual([true, false, false]);
      // a step passed on the way turns completed when its incoming line arrives, as the next line starts
      await waitFor(() => expect(shown()).toEqual(['completed', 'completed', 'upcoming', 'upcoming']));
      await expect(filled()).toEqual([true, true, false]);
      await waitFor(() => expect(shown()).toEqual(['completed', 'completed', 'completed', 'current']), {
        timeout: 3000
      });
      await expect(filled()).toEqual([true, true, true]);
    });
    await step('jump back: the lines empty in reverse order, ending at the first step', async () => {
      canvas.getByRole('button', {
        name: '처음'
      }).click();
      await waitFor(() => expect(current()).toBe(0));
      await waitFor(() => expect(filled()).toEqual([true, true, false]));
      await waitFor(() => expect(shown()).toEqual(['current', 'upcoming', 'upcoming', 'upcoming']), {
        timeout: 3000
      });
      await expect(filled()).toEqual([false, false, false]);
    });
  }
}`,...j.parameters?.docs?.source},description:{story:`Rules 09 "Stepper" (reference HeroUI Stepper): moving forward fills one connector at a time and the next step becomes\r
current when its line arrives; a jump plays the steps in order; moving back empties them in reverse. Screen readers\r
get the new current step at once (aria-current), only the drawing follows step by step.`,...j.parameters?.docs?.description}}}})))()}export{N as i,T as n,m as r,E as t};