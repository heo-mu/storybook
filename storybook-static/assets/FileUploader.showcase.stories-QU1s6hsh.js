import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{n as r}from"./iframe-CkfmTWDH.js";import{n as i,r as a,t as o}from"./FigmaMatrix-BrxChTg8.js";import{i as s,n as c,t as l}from"./pseudo-Dvf3Oq_a.js";import{n as u,t as d}from"./FileUploader-CgM_YFVP.js";import{n as f,t as p}from"./Loading-vqsz6vh0.js";import{n as m,t as h}from"./FileUploaderItem-1k5DYVjU.js";var g=t({Accessibility:()=>F,DropzoneMatrix:()=>A,Interaction:()=>P,ItemMatrix:()=>j,LoadingMatrix:()=>M,Overview:()=>k,States:()=>N,__namedExportsOrder:()=>I,default:()=>T});function _({children:e}){let t=(0,y.useRef)(null);return(0,y.useLayoutEffect)(()=>{t.current?.querySelector(`.ds-file-uploader`)?.setAttribute(`data-drag-over`,``)}),(0,b.jsx)(`div`,{ref:t,children:e})}function v({onFilesSelected:e}){let[t,n]=(0,y.useState)([]);return(0,b.jsxs)(`div`,{style:{width:353,display:`grid`,gap:8},children:[(0,b.jsx)(d,{helperText:`PDF · 최대 3개`,accept:`.pdf`,multiple:!0,name:`attachments`,onFilesSelected:t=>{e(t),n(e=>[...e,...t])}}),t.map(e=>(0,b.jsx)(h,{fileName:e.name,fileInfo:`${e.size} B`,onRemove:()=>n(t=>t.filter(t=>t!==e))},e.name))]})}var y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{y=n(),b=r(),u(),m(),f(),a(),s(),{expect:x,fn:S,waitFor:C}=__STORYBOOK_MODULE_TEST__,w=e=>e,T={title:`Components/FileUploader/Gallery`,id:`components-fileuploader-showcase`,tags:[`!manifest`],parameters:{...c,controls:{disable:!0}}},E=`파일을 끌어다 놓거나 선택하세요`,D=`PDF, HWP, DOCX, JPG, PNG · 파일당 10 MB · 최대 5개`,O=[`Default`,`Hover`,`Pressed`,`Drag-over`,`Disabled`],k={name:`Overview`,render:()=>(0,b.jsxs)(`div`,{style:{width:353,display:`grid`,gap:16},children:[(0,b.jsx)(d,{helperText:D,multiple:!0,accept:`.pdf,.hwp,.docx,.jpg,.png`}),(0,b.jsx)(h,{fileName:`에너지절약_참여안내.pdf`,fileInfo:`1.2 MB · 업로드 완료`,status:`completed`}),(0,b.jsx)(h,{fileName:`설문결과_2026.xlsx`,fileInfo:`3.4 MB · 업로드 중`,status:`uploading`}),(0,b.jsx)(h,{fileName:`참가신청서_양식.hwp`,fileInfo:`85 KB`,status:`download`}),(0,b.jsx)(h,{fileName:`현장사진_원본.png`,fileInfo:`24 MB · 파일당 10 MB를 넘어 업로드 실패`,status:`error`}),(0,b.jsxs)(i,{title:`Loading (md · sm)`,children:[(0,b.jsx)(p,{label:`무엇하는 중...`}),(0,b.jsx)(p,{size:`sm`,label:`무엇하는 중...`}),(0,b.jsx)(p,{size:`sm`,"aria-label":`불러오는 중`})]})]})},A={name:`Dropzone`,render:()=>(0,b.jsx)(o,{cellWidth:353,columns:[`file-uploader`],rows:O.map(e=>{let t=(0,b.jsx)(d,{title:E,helperText:D,disabled:e===`Disabled`,className:e===`Hover`?l.hover:e===`Pressed`?l.pressed:void 0});return{label:e,cells:[{figma:`State=${e}`,node:e===`Drag-over`?(0,b.jsx)(_,{children:t}):t}]}})})},j={name:`Items`,render:()=>(0,b.jsx)(o,{cellWidth:320,columns:[`file-uploader-item`],rows:[`Completed`,`uploading`,`download`,`Error`].map(e=>({label:e,cells:[{figma:`State=${e}`,node:(0,b.jsx)(h,{fileName:`에너지절약_참여안내.pdf`,fileInfo:e===`Error`?`1.2 MB · 업로드 실패`:`1.2 MB · 업로드 완료`,status:e.toLowerCase()})}]}))})},M={name:`Loading`,render:()=>(0,b.jsx)(o,{columns:[`loading`],rows:[`md`,`sm`].map(e=>({label:e,cells:[{figma:`size=${e}`,node:(0,b.jsx)(p,{size:e,label:`무엇하는 중...`})}]}))})},N={name:`States`,render:()=>(0,b.jsx)(i,{title:`State`,direction:`column`,children:O.map(e=>{let t=(0,b.jsx)(`div`,{style:{width:353},children:(0,b.jsx)(d,{title:e,helperText:D,disabled:e===`Disabled`,className:e===`Hover`?l.hover:e===`Pressed`?l.pressed:void 0})},e);return e===`Drag-over`?(0,b.jsx)(_,{children:t},e):t})})},P={name:`Interaction`,args:{onFilesSelected:S()},render:e=>(0,b.jsx)(v,{onFilesSelected:e.onFilesSelected}),play:async({args:e,canvas:t,canvasElement:n,userEvent:r,step:i})=>{let a=n.querySelector(`.ds-file-uploader`),o=new DataTransfer;o.items.add(new File([`%PDF`],`보고서.pdf`,{type:`application/pdf`})),o.items.add(new File([`x`],`사진.png`,{type:`image/png`})),await i(`dragging files over the area shows Drag-over`,async()=>{a.dispatchEvent(new DragEvent(`dragenter`,{bubbles:!0,cancelable:!0,dataTransfer:o})),await C(()=>x(a).toHaveAttribute(`data-drag-over`))}),await i(`dropping delivers the accepted files only`,async()=>{a.dispatchEvent(new DragEvent(`drop`,{bubbles:!0,cancelable:!0,dataTransfer:o})),await C(()=>x(e.onFilesSelected).toHaveBeenCalledTimes(1)),await x(w(e.onFilesSelected).mock.calls[0][0].map(e=>e.name)).toEqual([`보고서.pdf`]),await x(a).not.toHaveAttribute(`data-drag-over`),await x(t.getByText(`보고서.pdf`)).toBeInTheDocument()}),await i(`remove deletes the item`,async()=>{await r.click(t.getByRole(`button`,{name:`삭제`,description:`보고서.pdf`})),await x(t.queryByText(`보고서.pdf`)).not.toBeInTheDocument()})}},F={name:`Accessibility`,render:()=>(0,b.jsxs)(`div`,{style:{width:353,display:`grid`,gap:8},children:[(0,b.jsx)(d,{helperText:D}),(0,b.jsx)(h,{fileName:`자료.pdf`,fileInfo:`업로드 중`,status:`uploading`}),(0,b.jsx)(h,{fileName:`사진.png`,fileInfo:`24 MB · 업로드 실패`,status:`error`})]}),play:async({canvas:e})=>{let t=e.getByRole(`button`,{name:e=>e.startsWith(E)&&e.endsWith(D)});await x(t).toBeInTheDocument(),await x(e.getByRole(`status`,{name:`업로드 중`})).toBeInTheDocument(),await x(e.getByRole(`button`,{name:`삭제`,description:`사진.png 24 MB · 업로드 실패`})).toBeInTheDocument()}},I=[`Overview`,`DropzoneMatrix`,`ItemMatrix`,`LoadingMatrix`,`States`,`Interaction`,`Accessibility`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: "Overview",
  render: () => <div style={{
    width: 353,
    display: 'grid',
    gap: 16
  }}>\r
      <FileUploader helperText={FIGMA_HELPER} multiple accept=".pdf,.hwp,.docx,.jpg,.png" />\r
      <FileUploaderItem fileName="에너지절약_참여안내.pdf" fileInfo="1.2 MB · 업로드 완료" status="completed" />\r
      <FileUploaderItem fileName="설문결과_2026.xlsx" fileInfo="3.4 MB · 업로드 중" status="uploading" />\r
      <FileUploaderItem fileName="참가신청서_양식.hwp" fileInfo="85 KB" status="download" />\r
      <FileUploaderItem fileName="현장사진_원본.png" fileInfo="24 MB · 파일당 10 MB를 넘어 업로드 실패" status="error" />\r
      <StorySection title="Loading (md · sm)">\r
        <Loading label="무엇하는 중..." />\r
        <Loading size="sm" label="무엇하는 중..." />\r
        <Loading size="sm" aria-label="불러오는 중" />\r
      </StorySection>\r
    </div>
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: "Dropzone",
  render: () => <FigmaMatrix cellWidth={353} columns={['file-uploader']} rows={STATES.map(state => {
    const node = <FileUploader title={FIGMA_TITLE} helperText={FIGMA_HELPER} disabled={state === 'Disabled'} className={state === 'Hover' ? PSEUDO.hover : state === 'Pressed' ? PSEUDO.pressed : undefined} />;
    return {
      label: state,
      cells: [{
        figma: \`State=\${state}\`,
        node: state === 'Drag-over' ? <DragOver>{node}</DragOver> : node
      }]
    };
  })} />
}`,...A.parameters?.docs?.source},description:{story:`파일 첨부 영역의 기본·드래그·비활성 상태를 비교합니다.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: "Items",
  render: () => <FigmaMatrix cellWidth={320} columns={['file-uploader-item']} rows={(['Completed', 'uploading', 'download', 'Error'] as const).map(state => ({
    label: state,
    cells: [{
      figma: \`State=\${state}\`,
      node: <FileUploaderItem fileName="에너지절약_참여안내.pdf" fileInfo={state === 'Error' ? '1.2 MB · 업로드 실패' : '1.2 MB · 업로드 완료'} status={state.toLowerCase() as FileUploaderItemStatus} />
    }]
  }))} />
}`,...j.parameters?.docs?.source},description:{story:`항목의 크기와 상태별 표현을 비교합니다.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: "Loading",
  render: () => <FigmaMatrix columns={['loading']} rows={(['md', 'sm'] as const).map(size => ({
    label: size,
    cells: [{
      figma: \`size=\${size}\`,
      node: <Loading size={size} label="무엇하는 중..." />
    }]
  }))} />
}`,...M.parameters?.docs?.source},description:{story:`로딩 표시의 크기를 비교합니다.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: "States",
  render: () => <StorySection title="State" direction="column">\r
      {STATES.map(state => {
      const node = <div key={state} style={{
        width: 353
      }}>\r
            <FileUploader title={state} helperText={FIGMA_HELPER} disabled={state === 'Disabled'} className={state === 'Hover' ? PSEUDO.hover : state === 'Pressed' ? PSEUDO.pressed : undefined} />\r
          </div>;
      return state === 'Drag-over' ? <DragOver key={state}>{node}</DragOver> : node;
    })}\r
    </StorySection>
}`,...N.parameters?.docs?.source},description:{story:`Every drop-area state.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: "Interaction",
  args: {
    onFilesSelected: fn()
  },
  render: args => <Uploads onFilesSelected={args.onFilesSelected} />,
  play: async ({
    args,
    canvas,
    canvasElement,
    userEvent,
    step
  }) => {
    const zone = canvasElement.querySelector<HTMLButtonElement>('.ds-file-uploader')!;
    const transfer = new DataTransfer();
    transfer.items.add(new File(['%PDF'], '보고서.pdf', {
      type: 'application/pdf'
    }));
    transfer.items.add(new File(['x'], '사진.png', {
      type: 'image/png'
    }));
    await step('dragging files over the area shows Drag-over', async () => {
      zone.dispatchEvent(new DragEvent('dragenter', {
        bubbles: true,
        cancelable: true,
        dataTransfer: transfer
      }));
      await waitFor(() => expect(zone).toHaveAttribute('data-drag-over'));
    });
    await step('dropping delivers the accepted files only', async () => {
      zone.dispatchEvent(new DragEvent('drop', {
        bubbles: true,
        cancelable: true,
        dataTransfer: transfer
      }));
      await waitFor(() => expect(args.onFilesSelected).toHaveBeenCalledTimes(1));
      await expect(vi(args.onFilesSelected).mock.calls[0][0].map((f: File) => f.name)).toEqual(['보고서.pdf']);
      await expect(zone).not.toHaveAttribute('data-drag-over');
      await expect(canvas.getByText('보고서.pdf')).toBeInTheDocument();
    });
    await step('remove deletes the item', async () => {
      await userEvent.click(canvas.getByRole('button', {
        name: '삭제',
        description: '보고서.pdf'
      }));
      await expect(canvas.queryByText('보고서.pdf')).not.toBeInTheDocument();
    });
  }
}`,...P.parameters?.docs?.source},description:{story:"Dropping files (filtered by `accept`) lists them; the remove button deletes an item.",...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: "Accessibility",
  render: () => <div style={{
    width: 353,
    display: 'grid',
    gap: 8
  }}>\r
      <FileUploader helperText={FIGMA_HELPER} />\r
      <FileUploaderItem fileName="자료.pdf" fileInfo="업로드 중" status="uploading" />\r
      <FileUploaderItem fileName="사진.png" fileInfo="24 MB · 업로드 실패" status="error" />\r
    </div>,
  play: async ({
    canvas
  }) => {
    // The name is the visible text (title + helper), as WCAG 2.5.3 (label in name) asks.
    const zone = canvas.getByRole('button', {
      name: name => name.startsWith(FIGMA_TITLE) && name.endsWith(FIGMA_HELPER)
    });
    await expect(zone).toBeInTheDocument();
    await expect(canvas.getByRole('status', {
      name: '업로드 중'
    })).toBeInTheDocument();
    await expect(canvas.getByRole('button', {
      name: '삭제',
      description: '사진.png 24 MB · 업로드 실패'
    })).toBeInTheDocument();
  }
}`,...F.parameters?.docs?.source},description:{story:`The drop area is a button described by the helper text; the spinner is a status; a failed file's remove button reads the reason.`,...F.parameters?.docs?.description}}}})))()}export{L as i,k as n,N as r,g as t};