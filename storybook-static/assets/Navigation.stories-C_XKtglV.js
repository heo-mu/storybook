import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{T as n,z as r}from"./icons-BBhgUJaS.js";import{Bt as i,Ft as a,It as o,Lt as s,zt as c}from"./iframe-C7glEa0_.js";var l,u,d,f,p,m;function h(){return(h=e((()=>{i(),r(),l=t(),u={title:`Components/Navigation/Navigation`,id:`components-navigation-navigation`,component:c,tags:[`autodocs`],parameters:{docs:{description:{component:`화면의 주요 페이지로 이동하는 사이드 내비게이션입니다. 링크와 펼칠 수 있는 메뉴 그룹으로 구성합니다.`}}},args:{"aria-label":`주 메뉴`,style:{width:240},children:null},argTypes:{children:{control:!1},header:{control:!1}},render:e=>(0,l.jsxs)(c,{...e,children:[(0,l.jsxs)(o,{label:`에너지 관리`,icon:(0,l.jsx)(n,{}),defaultExpanded:!0,children:[(0,l.jsx)(a,{href:`#usage`,children:`사용량`}),(0,l.jsx)(a,{href:`#saving`,selected:!0,children:`에너지 절약`}),(0,l.jsx)(a,{href:`#report`,children:`리포트`})]}),(0,l.jsx)(o,{label:`설비`,icon:(0,l.jsx)(n,{}),children:(0,l.jsx)(a,{href:`#devices`,children:`장비 목록`})}),(0,l.jsx)(s,{href:`#dashboard`,icon:(0,l.jsx)(n,{}),children:`대시보드`}),(0,l.jsx)(s,{href:`#settings`,icon:(0,l.jsx)(n,{}),children:`설정`})]})},d={name:`Playground`},f={name:`선택된 링크`,render:e=>(0,l.jsxs)(c,{...e,children:[(0,l.jsx)(s,{href:`#dashboard`,icon:(0,l.jsx)(n,{}),selected:!0,children:`대시보드`}),(0,l.jsx)(s,{href:`#settings`,icon:(0,l.jsx)(n,{}),children:`설정`})]})},p={name:`Without Icons`,render:e=>(0,l.jsxs)(c,{...e,children:[(0,l.jsx)(o,{label:`에너지 관리`,defaultExpanded:!0,children:(0,l.jsx)(a,{href:`#usage`,selected:!0,children:`사용량`})}),(0,l.jsx)(s,{href:`#dashboard`,children:`대시보드`})]})},m=[`Playground`,`SelectedLink`,`WithoutIcons`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "Playground"
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: '선택된 링크',
  render: args => <Navigation {...args}>\r
      <NavLink href="#dashboard" icon={<ListIcon />} selected>\r
        대시보드\r
      </NavLink>\r
      <NavLink href="#settings" icon={<ListIcon />}>\r
        설정\r
      </NavLink>\r
    </Navigation>
}`,...f.parameters?.docs?.source},description:{story:`첫 단계 메뉴가 현재 페이지로 선택된 모양입니다.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "Without Icons",
  render: args => <Navigation {...args}>\r
      <NavGroup label="에너지 관리" defaultExpanded>\r
        <NavChild href="#usage" selected>\r
          사용량\r
        </NavChild>\r
      </NavGroup>\r
      <NavLink href="#dashboard">대시보드</NavLink>\r
    </Navigation>
}`,...p.parameters?.docs?.source},description:{story:`아이콘 없이 글자만 있는 메뉴입니다.`,...p.parameters?.docs?.description}}}})))()}h();export{d as Playground,f as SelectedLink,p as WithoutIcons,m as __namedExportsOrder,u as default};