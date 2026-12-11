import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{b as n,z as r}from"./icons-BBhgUJaS.js";import{a as i,i as a,n as o,o as s,r as c,t as l}from"./DropdownMenu-CsRYUKu7.js";import{mr as u,pr as d}from"./iframe-C7glEa0_.js";var f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{s(),u(),r(),f=t(),{fn:p}=__STORYBOOK_MODULE_TEST__,m={title:`Components/DropdownMenu/DropdownMenu`,id:`components-dropdownmenu-dropdownmenu`,component:l,tags:[`autodocs`],parameters:{docs:{description:{component:`버튼을 누르면 관련 동작 목록이 열립니다. 이동·복제·삭제처럼 같은 대상에 적용할 작업을 모아 제공합니다.`}}},args:{"aria-label":`작업`,placement:`bottom start`,onAction:p(),trigger:(0,f.jsx)(d,{children:`메뉴`}),children:null},argTypes:{trigger:{control:!1},children:{control:!1},placement:{control:`select`,options:[`bottom start`,`bottom end`,`top start`,`top end`]}},decorators:[e=>(0,f.jsx)(`div`,{style:{minHeight:280},children:e()})],render:e=>(0,f.jsxs)(l,{...e,children:[(0,f.jsxs)(c,{title:`파일`,children:[(0,f.jsx)(o,{id:`new`,icon:(0,f.jsx)(n,{}),children:`새 폴더`}),(0,f.jsx)(o,{id:`move`,icon:(0,f.jsx)(n,{}),chevron:!0,children:`이동`}),(0,f.jsx)(o,{id:`lock`,icon:(0,f.jsx)(n,{}),disabled:!0,children:`잠금`})]}),(0,f.jsx)(a,{}),(0,f.jsx)(o,{id:`delete`,icon:(0,f.jsx)(n,{}),danger:!0,children:`삭제`})]})},h={name:`Playground`},g={name:`Open`,args:{open:!0},parameters:{docs:{story:{inline:!1,height:`300px`}}}},_={name:`Text Only`,args:{"aria-label":`정렬`,trigger:(0,f.jsx)(d,{variant:`secondary`,appearance:`outline`,children:`정렬`})},render:e=>(0,f.jsxs)(l,{...e,children:[(0,f.jsx)(o,{id:`latest`,children:`최신순`}),(0,f.jsx)(o,{id:`oldest`,children:`오래된순`}),(0,f.jsx)(o,{id:`name`,children:`이름순`})]})},v={name:`With Description`,args:{open:!0},parameters:{docs:{story:{inline:!1,height:`300px`}}},render:e=>(0,f.jsxs)(l,{...e,children:[(0,f.jsx)(o,{id:`share`,icon:(0,f.jsx)(n,{}),description:`링크가 있는 모든 사용자`,children:`공유`}),(0,f.jsx)(o,{id:`archive`,icon:(0,f.jsx)(n,{}),description:`목록에서 숨깁니다`,children:`보관`})]})},y={name:`하위 메뉴`,render:e=>(0,f.jsxs)(l,{...e,"aria-label":`파일 작업`,children:[(0,f.jsx)(o,{id:`new`,icon:(0,f.jsx)(n,{}),children:`새 폴더`}),(0,f.jsx)(o,{id:`copy`,icon:(0,f.jsx)(n,{}),children:`복제`}),(0,f.jsxs)(i,{id:`export`,label:`내보내기`,icon:(0,f.jsx)(n,{}),onAction:e.onAction,children:[(0,f.jsx)(o,{id:`pdf`,children:`PDF`}),(0,f.jsx)(o,{id:`xlsx`,children:`Excel`}),(0,f.jsx)(o,{id:`csv`,children:`CSV`}),(0,f.jsx)(a,{}),(0,f.jsx)(o,{id:`more`,children:`더보기...`})]}),(0,f.jsx)(a,{}),(0,f.jsx)(o,{id:`delete`,icon:(0,f.jsx)(n,{}),danger:!0,children:`삭제`})]})},b=[`Playground`,`Open`,`TextOnly`,`WithDescription`,`Submenu`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: "Playground"
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: "Open",
  args: {
    open: true
  },
  parameters: {
    docs: {
      story: {
        inline: false,
        height: '300px'
      }
    }
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: "Text Only",
  args: {
    'aria-label': '정렬',
    trigger: <Button variant="secondary" appearance="outline">정렬</Button>
  },
  render: args => <DropdownMenu {...args}>\r
      <DropdownMenuItem id="latest">최신순</DropdownMenuItem>\r
      <DropdownMenuItem id="oldest">오래된순</DropdownMenuItem>\r
      <DropdownMenuItem id="name">이름순</DropdownMenuItem>\r
    </DropdownMenu>
}`,..._.parameters?.docs?.source},description:{story:`아이콘 없이 글자만 있는 메뉴입니다(예: 정렬 메뉴).`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: "With Description",
  args: {
    open: true
  },
  parameters: {
    docs: {
      story: {
        inline: false,
        height: '300px'
      }
    }
  },
  render: args => <DropdownMenu {...args}>\r
      <DropdownMenuItem id="share" icon={<FolderSimpleDashedIcon />} description="링크가 있는 모든 사용자">\r
        공유\r
      </DropdownMenuItem>\r
      <DropdownMenuItem id="archive" icon={<FolderSimpleDashedIcon />} description="목록에서 숨깁니다">\r
        보관\r
      </DropdownMenuItem>\r
    </DropdownMenu>
}`,...v.parameters?.docs?.source},description:{story:"이름 아래에 설명(`description`)이 있는 항목입니다.",...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: '하위 메뉴',
  render: args => <DropdownMenu {...args} aria-label="파일 작업">\r
      <DropdownMenuItem id="new" icon={<FolderSimpleDashedIcon />}>\r
        새 폴더\r
      </DropdownMenuItem>\r
      <DropdownMenuItem id="copy" icon={<FolderSimpleDashedIcon />}>\r
        복제\r
      </DropdownMenuItem>\r
      <DropdownMenuSub id="export" label="내보내기" icon={<FolderSimpleDashedIcon />} onAction={args.onAction}>\r
        <DropdownMenuItem id="pdf">PDF</DropdownMenuItem>\r
        <DropdownMenuItem id="xlsx">Excel</DropdownMenuItem>\r
        <DropdownMenuItem id="csv">CSV</DropdownMenuItem>\r
        <DropdownMenuSeparator />\r
        <DropdownMenuItem id="more">더보기...</DropdownMenuItem>\r
      </DropdownMenuSub>\r
      <DropdownMenuSeparator />\r
      <DropdownMenuItem id="delete" icon={<FolderSimpleDashedIcon />} danger>\r
        삭제\r
      </DropdownMenuItem>\r
    </DropdownMenu>
}`,...y.parameters?.docs?.source},description:{story:"하위 메뉴(2단계): `DropdownMenuSub` 항목에 마우스를 올리거나 → · Enter를 누르면 옆에 글자만 있는 좁은 메뉴가 열리고, ← · Esc로 닫힙니다.\r\n하위 메뉴는 여는 항목의 오른쪽 끝에 붙어 열리고(Figma 사용 예시 217:6478), 상위 메뉴와 같은 움직임으로 나타나고 사라집니다.",...y.parameters?.docs?.description}}}})))()}x();export{g as Open,h as Playground,y as Submenu,_ as TextOnly,v as WithDescription,b as __namedExportsOrder,m as default};