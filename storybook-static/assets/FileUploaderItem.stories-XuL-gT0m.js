import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-CkfmTWDH.js";import{n,t as r}from"./FileUploaderItem-1k5DYVjU.js";var i;function a(){return(a=e((()=>{i=[`completed`,`uploading`,`download`,`error`]})))()}var o,s,c,l,u,d,f,p,m;function h(){return(h=e((()=>{n(),a(),o=t(),{fn:s}=__STORYBOOK_MODULE_TEST__,c={title:`Components/FileUploader/FileUploaderItem`,id:`components-fileuploader-fileuploaderitem`,component:r,tags:[`autodocs`],parameters:{docs:{description:{component:`파일 이름·정보와 업로드 상태를 표시합니다. 상태에 따라 삭제 또는 다운로드 동작을 제공합니다.`}}},args:{fileName:`에너지절약_참여안내.pdf`,fileInfo:`1.2 MB · 업로드 완료`,status:`completed`,onRemove:s(),onDownload:s()},argTypes:{status:{control:`inline-radio`,options:i,description:`상태 — 삭제 버튼 · 업로드 중 · 다운로드 버튼 · 업로드 실패`}},decorators:[e=>(0,o.jsx)(`div`,{style:{width:320},children:(0,o.jsx)(e,{})})]},l={name:`Playground`},u={name:`Uploading`,args:{status:`uploading`,fileInfo:`1.2 MB · 업로드 중`}},d={name:`Download`,args:{status:`download`,fileInfo:`1.2 MB`}},f={name:`Upload Error`,args:{status:`error`,fileInfo:`1.2 MB · 업로드 실패`}},p={name:`긴 파일명`,args:{fileName:`2026년_하반기_에너지절약_캠페인_참여안내_최종_수정본.pdf`}},m=[`Playground`,`Uploading`,`Download`,`Failed`,`LongName`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: "Playground"
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "Uploading",
  args: {
    status: 'uploading',
    fileInfo: '1.2 MB · 업로드 중'
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "Download",
  args: {
    status: 'download',
    fileInfo: '1.2 MB'
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "Upload Error",
  args: {
    status: 'error',
    fileInfo: '1.2 MB · 업로드 실패'
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "긴 파일명",
  args: {
    fileName: '2026년_하반기_에너지절약_캠페인_참여안내_최종_수정본.pdf'
  }
}`,...p.parameters?.docs?.source}}}})))()}h();export{d as Download,f as Failed,p as LongName,l as Playground,u as Uploading,m as __namedExportsOrder,c as default};