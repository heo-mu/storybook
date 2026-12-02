import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-Cz1xIMnm.js";import{n,t as r}from"./Button-DWR4XzVX.js";import{R as i,y as a}from"./icons-DGnyei2w.js";import{a as o,i as s,n as c,o as l,r as u,t as d}from"./DropdownMenu-DmD1rXgV.js";var f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{l(),n(),i(),f=t(),{fn:p}=__STORYBOOK_MODULE_TEST__,m={title:`Components/DropdownMenu/DropdownMenu`,id:`components-dropdownmenu-dropdownmenu`,component:d,tags:[`autodocs`],parameters:{docs:{description:{component:`버튼을 누르면 관련 동작 목록이 열립니다. 이동·복제·삭제처럼 같은 대상에 적용할 작업을 모아 제공합니다.`}}},args:{"aria-label":`작업`,placement:`bottom start`,onAction:p(),trigger:(0,f.jsx)(r,{children:`메뉴`}),children:null},argTypes:{trigger:{control:!1},children:{control:!1},placement:{control:`select`,options:[`bottom start`,`bottom end`,`top start`,`top end`]}},decorators:[e=>(0,f.jsx)(`div`,{style:{minHeight:280},children:e()})],render:e=>(0,f.jsxs)(d,{...e,children:[(0,f.jsxs)(u,{title:`파일`,children:[(0,f.jsx)(c,{id:`new`,icon:(0,f.jsx)(a,{}),children:`새 폴더`}),(0,f.jsx)(c,{id:`move`,icon:(0,f.jsx)(a,{}),chevron:!0,children:`이동`}),(0,f.jsx)(c,{id:`lock`,icon:(0,f.jsx)(a,{}),disabled:!0,children:`잠금`})]}),(0,f.jsx)(s,{}),(0,f.jsx)(c,{id:`delete`,icon:(0,f.jsx)(a,{}),danger:!0,children:`삭제`})]})},h={name:`Playground`},g={name:`Open`,args:{open:!0},parameters:{docs:{story:{inline:!1,height:`300px`}}}},_={name:`Text Only`,args:{"aria-label":`정렬`,trigger:(0,f.jsx)(r,{variant:`secondary`,appearance:`outline`,children:`정렬`})},render:e=>(0,f.jsxs)(d,{...e,children:[(0,f.jsx)(c,{id:`latest`,children:`최신순`}),(0,f.jsx)(c,{id:`oldest`,children:`오래된순`}),(0,f.jsx)(c,{id:`name`,children:`이름순`})]})},v={name:`With Description`,args:{open:!0},parameters:{docs:{story:{inline:!1,height:`300px`}}},render:e=>(0,f.jsxs)(d,{...e,children:[(0,f.jsx)(c,{id:`share`,icon:(0,f.jsx)(a,{}),description:`링크가 있는 모든 사용자`,children:`공유`}),(0,f.jsx)(c,{id:`archive`,icon:(0,f.jsx)(a,{}),description:`목록에서 숨깁니다`,children:`보관`})]})},y={name:`하위 메뉴`,render:e=>(0,f.jsxs)(d,{...e,"aria-label":`파일 작업`,children:[(0,f.jsx)(c,{id:`new`,icon:(0,f.jsx)(a,{}),children:`새 폴더`}),(0,f.jsx)(c,{id:`copy`,icon:(0,f.jsx)(a,{}),children:`복제`}),(0,f.jsxs)(o,{id:`export`,label:`내보내기`,icon:(0,f.jsx)(a,{}),onAction:e.onAction,children:[(0,f.jsx)(c,{id:`pdf`,children:`PDF`}),(0,f.jsx)(c,{id:`xlsx`,children:`Excel`}),(0,f.jsx)(c,{id:`csv`,children:`CSV`}),(0,f.jsx)(s,{}),(0,f.jsx)(c,{id:`more`,children:`더보기...`})]}),(0,f.jsx)(s,{}),(0,f.jsx)(c,{id:`delete`,icon:(0,f.jsx)(a,{}),danger:!0,children:`삭제`})]})},b=[`Playground`,`Open`,`TextOnly`,`WithDescription`,`Submenu`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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