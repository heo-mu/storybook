import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{n}from"./iframe-Cq_5q5OW.js";import{a as r,c as i,i as a,u as o}from"./Button.options-DyPoPRvK.js";import{n as s,t as c}from"./Button-BPRM3zjj.js";import{n as l,t as u}from"./IconButton-DZ35JiUj.js";import{n as d,t as f}from"./TextButton-ChbcDBrj.js";import{i as p,n as m,r as h,t as g}from"./figma-icons-CTme-Dbd.js";import{a as _,c as v,i as y,n as b,o as x,r as S}from"./story-helpers-BeGbhiW4.js";var C=t({ButtonStates:()=>E,IconButtonStates:()=>D,TextButtonStates:()=>O,__namedExportsOrder:()=>k,default:()=>T}),w,T,E,D,O,k;function A(){return(A=e((()=>{s(),l(),d(),o(),p(),v(),y(),w=n(),T={title:`Components/Button/Gallery`,id:`components-button-states`,tags:[`!manifest`],parameters:{...b,controls:{disable:!0}}},E={name:`States · Button`,render:()=>(0,w.jsx)(x,{columns:a.map(S),rows:r.map(e=>({label:`${S(e.variant)} / ${S(e.appearance)}`,cells:a.map(t=>(0,w.jsx)(c,{...e,size:`md`,..._(t),leftIcon:(0,w.jsx)(g,{}),rightIcon:(0,w.jsx)(m,{}),children:`라벨명`},t))}))})},D={name:`States · IconButton`,render:()=>(0,w.jsx)(x,{columns:a.map(S),rows:r.map(e=>({label:`${S(e.variant)} / ${S(e.appearance)}`,cells:a.map(t=>(0,w.jsx)(u,{...e,size:`md`,..._(t),icon:(0,w.jsx)(h,{}),"aria-label":`추가`},t))}))})},O={name:`States · TextButton`,render:()=>(0,w.jsx)(x,{columns:a.map(S),rows:i.flatMap(e=>[!1,!0].map(t=>({label:`${e} · ${t?`오른쪽 아이콘`:`아이콘 없음`}`,cells:a.map(n=>(0,w.jsx)(f,{size:e,..._(n),rightIcon:t?(0,w.jsx)(m,{}):void 0,children:`라벨명`},n))})))})},k=[`ButtonStates`,`IconButtonStates`,`TextButtonStates`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'States · Button',
  render: () => <MatrixTable columns={BUTTON_STATES.map(figmaCase)} rows={BUTTON_TONES.map(tone => ({
    label: \`\${figmaCase(tone.variant)} / \${figmaCase(tone.appearance)}\`,
    cells: BUTTON_STATES.map(state => <Button key={state} {...tone} size="md" {...stateProps(state)} leftIcon={<CaretLeftIcon />} rightIcon={<CaretRightIcon />}>\r
            라벨명\r
          </Button>)
  }))} />
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'States · IconButton',
  render: () => <MatrixTable columns={BUTTON_STATES.map(figmaCase)} rows={BUTTON_TONES.map(tone => ({
    label: \`\${figmaCase(tone.variant)} / \${figmaCase(tone.appearance)}\`,
    cells: BUTTON_STATES.map(state => <IconButton key={state} {...tone} size="md" {...stateProps(state)} icon={<PlusIcon />} aria-label="추가" />)
  }))} />
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'States · TextButton',
  render: () => <MatrixTable columns={BUTTON_STATES.map(figmaCase)} rows={TEXT_BUTTON_SIZES.flatMap(size => [false, true].map(withIcon => ({
    label: \`\${size} · \${withIcon ? '오른쪽 아이콘' : '아이콘 없음'}\`,
    cells: BUTTON_STATES.map(state => <TextButton key={state} size={size} {...stateProps(state)} rightIcon={withIcon ? <CaretRightIcon /> : undefined}>\r
              라벨명\r
            </TextButton>)
  })))} />
}`,...O.parameters?.docs?.source},description:{story:`Label and icon colours also change with the state.`,...O.parameters?.docs?.description}}}})))()}export{C as n,A as r,E as t};