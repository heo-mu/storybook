import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-Cq_5q5OW.js";import{n,t as r}from"./Button-BPRM3zjj.js";import{a as i,i as a,n as o,r as s,t as c}from"./Card-DxgI6v6T.js";var l,u,d,f,p,m,h;function g(){return(g=e((()=>{i(),n(),l=t(),{expect:u}=__STORYBOOK_MODULE_TEST__,d={title:`Components/Card/Gallery`,id:`components-card-showcase`,tags:[`!manifest`],parameters:{controls:{disable:!0}}},f=()=>(0,l.jsx)(`div`,{style:{height:100,background:`var(--colors-surface-container)`}}),p={name:`Variants`,render:()=>(0,l.jsxs)(`div`,{style:{display:`flex`,gap:40,alignItems:`flex-start`},children:[(0,l.jsxs)(`div`,{style:{display:`grid`,gap:24,width:320},children:[(0,l.jsx)(a,{"data-figma":`header:card_header`,title:`제목`,description:`서브 내용 최대 2줄`,action:(0,l.jsx)(r,{variant:`tertiary`,appearance:`outline`,size:`sm`,children:`버튼`})}),(0,l.jsxs)(s,{"data-figma":`footer:card_footer`,children:[(0,l.jsx)(r,{size:`md`,children:`버튼`}),(0,l.jsx)(r,{variant:`tertiary`,appearance:`outline`,size:`md`,children:`버튼`})]})]}),(0,l.jsxs)(c,{"data-figma":`card:card`,style:{width:320},children:[(0,l.jsx)(a,{title:`제목`,description:`서브 내용 최대 2줄`,action:(0,l.jsx)(r,{variant:`tertiary`,appearance:`outline`,size:`sm`,children:`버튼`})}),(0,l.jsx)(o,{children:(0,l.jsx)(f,{})}),(0,l.jsxs)(s,{children:[(0,l.jsx)(r,{size:`md`,children:`버튼`}),(0,l.jsx)(r,{variant:`tertiary`,appearance:`outline`,size:`md`,children:`버튼`})]})]})]})},m={name:`Accessibility`,render:()=>(0,l.jsxs)(c,{style:{width:320},children:[(0,l.jsx)(a,{title:`에너지 사용량`,description:`이번 달 누적`,headingLevel:2}),(0,l.jsx)(o,{children:`1,284 kWh`})]}),play:async({canvas:e})=>{await u(e.getByRole(`heading`,{level:2,name:`에너지 사용량`})).toBeInTheDocument()}},h=[`Figma`,`Accessibility`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "Variants",
  render: () => <div style={{
    display: 'flex',
    gap: 40,
    alignItems: 'flex-start'
  }}>\r
      <div style={{
      display: 'grid',
      gap: 24,
      width: 320
    }}>\r
        <CardHeader data-figma="header:card_header" title="제목" description="서브 내용 최대 2줄" action={<Button variant="tertiary" appearance="outline" size="sm">\r
              버튼\r
            </Button>} />\r
        <CardFooter data-figma="footer:card_footer">\r
          <Button size="md">버튼</Button>\r
          <Button variant="tertiary" appearance="outline" size="md">\r
            버튼\r
          </Button>\r
        </CardFooter>\r
      </div>\r
      <Card data-figma="card:card" style={{
      width: 320
    }}>\r
        <CardHeader title="제목" description="서브 내용 최대 2줄" action={<Button variant="tertiary" appearance="outline" size="sm">\r
              버튼\r
            </Button>} />\r
        <CardContent>\r
          <Placeholder />\r
        </CardContent>\r
        <CardFooter>\r
          <Button size="md">버튼</Button>\r
          <Button variant="tertiary" appearance="outline" size="md">\r
            버튼\r
          </Button>\r
        </CardFooter>\r
      </Card>\r
    </div>
}`,...p.parameters?.docs?.source},description:{story:`지원하는 구성과 상태를 비교합니다.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Accessibility",
  render: () => <Card style={{
    width: 320
  }}>\r
      <CardHeader title="에너지 사용량" description="이번 달 누적" headingLevel={2} />\r
      <CardContent>1,284 kWh</CardContent>\r
    </Card>,
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByRole('heading', {
      level: 2,
      name: '에너지 사용량'
    })).toBeInTheDocument();
  }
}`,...m.parameters?.docs?.source},description:{story:`The title is a heading (level 3 by default); actions are ordinary buttons.`,...m.parameters?.docs?.description}}}})))()}g();export{m as Accessibility,p as Figma,h as __namedExportsOrder,d as default};