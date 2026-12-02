import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{n}from"./iframe-Cq_5q5OW.js";import{a as r,c as i,n as a,r as o,s,u as c}from"./Button.options-DyPoPRvK.js";import{n as l,t as u}from"./Button-BPRM3zjj.js";import{n as d,t as f}from"./IconButton-DZ35JiUj.js";import{n as p,t as m}from"./TextButton-ChbcDBrj.js";import{i as h,n as g,r as _,t as v}from"./figma-icons-CTme-Dbd.js";import{c as y,i as b,r as x,s as S}from"./story-helpers-BeGbhiW4.js";var C=t({Overview:()=>E,__namedExportsOrder:()=>D,default:()=>T}),w,T,E,D;function O(){return(O=e((()=>{l(),d(),p(),c(),h(),y(),b(),w=n(),T={title:`Components/Button/Gallery`,id:`components-button-overview`,tags:[`!manifest`],parameters:{controls:{disable:!0}}},E={name:`Overview`,render:()=>(0,w.jsxs)(`div`,{children:[(0,w.jsx)(S,{title:`Button — 종류 × 모양 (md)`,children:r.map(e=>(0,w.jsxs)(u,{...e,size:`md`,leftIcon:(0,w.jsx)(v,{}),rightIcon:(0,w.jsx)(g,{}),children:[x(e.variant),` `,x(e.appearance)]},`${e.variant}-${e.appearance}`))}),(0,w.jsx)(S,{title:`Button — 크기 (xs · sm · md · lg)`,children:o.map(e=>(0,w.jsx)(u,{size:e,leftIcon:(0,w.jsx)(v,{}),rightIcon:(0,w.jsx)(g,{}),children:`라벨명`},e))}),(0,w.jsx)(S,{title:`Button — 모서리 모양 (square · rounded)`,children:a.map(e=>(0,w.jsx)(u,{size:`md`,shape:e,variant:`tertiary`,appearance:`outline`,children:x(e)},e))}),(0,w.jsxs)(S,{title:`IconButton — 종류 × 모양 (md) · 크기 (xs · sm · md)`,children:[r.map(e=>(0,w.jsx)(f,{...e,size:`md`,icon:(0,w.jsx)(_,{}),"aria-label":`${e.variant} ${e.appearance}`},`${e.variant}-${e.appearance}`)),s.map(e=>(0,w.jsx)(f,{size:e,variant:`tertiary`,appearance:`outline`,icon:(0,w.jsx)(_,{}),"aria-label":e},e))]}),(0,w.jsx)(S,{title:`TextButton — 크기 (sm · md)`,children:i.map(e=>(0,w.jsx)(m,{size:e,leftIcon:(0,w.jsx)(v,{}),rightIcon:(0,w.jsx)(g,{}),children:`라벨명`},e))})]})},D=[`Overview`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: "Overview",
  render: () => <div>\r
      <Section title="Button — 종류 × 모양 (md)">\r
        {BUTTON_TONES.map(tone => <Button key={\`\${tone.variant}-\${tone.appearance}\`} {...tone} size="md" leftIcon={<CaretLeftIcon />} rightIcon={<CaretRightIcon />}>\r
            {figmaCase(tone.variant)} {figmaCase(tone.appearance)}\r
          </Button>)}\r
      </Section>\r
      <Section title="Button — 크기 (xs · sm · md · lg)">\r
        {BUTTON_SIZES.map(size => <Button key={size} size={size} leftIcon={<CaretLeftIcon />} rightIcon={<CaretRightIcon />}>\r
            라벨명\r
          </Button>)}\r
      </Section>\r
      <Section title="Button — 모서리 모양 (square · rounded)">\r
        {BUTTON_SHAPES.map(shape => <Button key={shape} size="md" shape={shape} variant="tertiary" appearance="outline">\r
            {figmaCase(shape)}\r
          </Button>)}\r
      </Section>\r
      <Section title="IconButton — 종류 × 모양 (md) · 크기 (xs · sm · md)">\r
        {BUTTON_TONES.map(tone => <IconButton key={\`\${tone.variant}-\${tone.appearance}\`} {...tone} size="md" icon={<PlusIcon />} aria-label={\`\${tone.variant} \${tone.appearance}\`} />)}\r
        {ICON_BUTTON_SIZES.map(size => <IconButton key={size} size={size} variant="tertiary" appearance="outline" icon={<PlusIcon />} aria-label={size} />)}\r
      </Section>\r
      <Section title="TextButton — 크기 (sm · md)">\r
        {TEXT_BUTTON_SIZES.map(size => <TextButton key={size} size={size} leftIcon={<CaretLeftIcon />} rightIcon={<CaretRightIcon />}>\r
            라벨명\r
          </TextButton>)}\r
      </Section>\r
    </div>
}`,...E.parameters?.docs?.source},description:{story:`주요 종류와 크기, 구성 방식을 한눈에 비교합니다.`,...E.parameters?.docs?.description}}}})))()}export{C as n,O as r,E as t};