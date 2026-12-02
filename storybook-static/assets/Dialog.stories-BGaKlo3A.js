import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{n,t as r}from"./Dialog-giKIUR9c.js";import{n as i}from"./iframe-Cq_5q5OW.js";import{n as a,t as o}from"./Button-BPRM3zjj.js";var s=t({Confirm:()=>f,Playground:()=>d,WithContent:()=>p,__namedExportsOrder:()=>m,default:()=>u}),c,l,u,d,f,p,m;function h(){return(h=e((()=>{n(),a(),c=i(),{fn:l}=__STORYBOOK_MODULE_TEST__,u={title:`Components/Dialog/Dialog`,id:`components-dialog-dialog`,component:r,tags:[`autodocs`],parameters:{docs:{description:{component:`사용자의 확인이나 선택이 필요할 때 여는 모달 대화상자입니다. 열린 동안 배경 화면의 조작을 제한합니다.`}}},args:{title:`무엇을 하시겠어요?`,description:`무엇을 안내해 주세요.`,trigger:(0,c.jsx)(o,{children:`대화상자 열기`}),onOpenChange:l(),actions:e=>(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(o,{variant:`tertiary`,appearance:`solid`,size:`lg`,onClick:e,children:`취소`}),(0,c.jsx)(o,{size:`lg`,onClick:e,children:`확인`})]})},argTypes:{trigger:{control:!1},actions:{control:!1},children:{control:!1}},decorators:[e=>(0,c.jsx)(`div`,{style:{minHeight:320},children:e()})]},d={name:`Playground`},f={name:`확인 대화상자`,args:{role:`alertdialog`,title:`파일을 삭제할까요?`,description:`삭제한 파일은 되돌릴 수 없습니다.`,trigger:(0,c.jsx)(o,{children:`삭제`})}},p={name:`본문 콘텐츠`,args:{children:(0,c.jsx)(`p`,{style:{margin:0,textAlign:`center`},children:`추가 안내 내용`})}},m=[`Playground`,`Confirm`,`WithContent`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "Playground"
}`,...d.parameters?.docs?.source},description:{story:`모든 Props를 직접 바꿔 볼 수 있습니다. 버튼을 눌러 대화상자를 열어 보세요.`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: '확인 대화상자',
  args: {
    role: 'alertdialog',
    title: '파일을 삭제할까요?',
    description: '삭제한 파일은 되돌릴 수 없습니다.',
    trigger: <Button>삭제</Button>
  }
}`,...f.parameters?.docs?.source},description:{story:'삭제처럼 사용자의 흐름을 멈추고 확인받는 대화상자입니다(`role="alertdialog"`).',...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "본문 콘텐츠",
  args: {
    children: <p style={{
      margin: 0,
      textAlign: 'center'
    }}>추가 안내 내용</p>
  }
}`,...p.parameters?.docs?.source},description:{story:`제목과 버튼 사이에 내용을 넣은 예입니다.`,...p.parameters?.docs?.description}}}})))()}export{s as n,h as r,f as t};