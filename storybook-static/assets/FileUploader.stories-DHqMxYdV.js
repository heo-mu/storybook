import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{bn as n,xn as r}from"./iframe-C7glEa0_.js";var i,a,o,s,c,l,u,d;function f(){return(f=e((()=>{r(),i=t(),{expect:a,fn:o}=__STORYBOOK_MODULE_TEST__,s={title:`Components/FileUploader/FileUploader`,id:`components-fileuploader-fileuploader`,component:n,tags:[`autodocs`],parameters:{docs:{description:{component:`드래그 앤 드롭 또는 파일 선택 창으로 파일을 받습니다. 선택한 파일은 FileUploaderItem으로 표시합니다.`}}},args:{helperText:`PDF, HWP, DOCX, JPG, PNG · 파일당 10 MB · 최대 5개`,accept:`.pdf,.hwp,.docx,.jpg,.png`,multiple:!0,showIcon:!0,disabled:!1,onFilesSelected:o()},decorators:[e=>(0,i.jsx)(`div`,{style:{width:353},children:(0,i.jsx)(e,{})})]},c={name:`Playground`},l={name:`Without Icon`,args:{showIcon:!1}},u={name:`Disabled`,args:{disabled:!0},play:async({canvas:e,canvasElement:t,userEvent:n,args:r})=>{let i=e.getByRole(`button`,{name:/파일을 끌어다 놓거나 선택하세요/}),o=t.querySelector(`input[type="file"]`);await a(i).toBeDisabled(),await a(o).toBeDisabled(),await a(getComputedStyle(i).backgroundColor).toBe(`rgb(239, 240, 243)`),await a(getComputedStyle(e.getByText(/파일을 끌어다 놓거나 선택하세요/)).color).toBe(`rgb(161, 168, 181)`),await a(getComputedStyle(e.getByText(/PDF, HWP/)).color).toBe(`rgb(89, 100, 117)`),await a(getComputedStyle(t.querySelector(`.ds-file-uploader__border rect`)).stroke).toBe(`rgb(201, 206, 214)`);let s=0;o.addEventListener(`click`,()=>s++),await n.click(i.parentElement),i.click(),await n.tab(),await a(i).not.toHaveFocus(),await n.keyboard(`{Enter} `),await a(s).toBe(0),await a(r.onFilesSelected).not.toHaveBeenCalled();let c=new DataTransfer;c.items.add(new File([`x`],`a.pdf`,{type:`application/pdf`}));for(let e of[i,i.parentElement])for(let t of[`dragenter`,`dragover`,`drop`]){let n=new DragEvent(t,{bubbles:!0,cancelable:!0,dataTransfer:c});e.dispatchEvent(n),await a(n.defaultPrevented).toBe(!0),await a(n.dataTransfer.dropEffect).toBe(`none`)}await a(i).not.toHaveAttribute(`data-drag-over`),await a(r.onFilesSelected).not.toHaveBeenCalled()}},d=[`Playground`,`WithoutIcon`,`Disabled`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: "Playground"
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: "Without Icon",
  args: {
    showIcon: false
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "Disabled",
  args: {
    disabled: true
  },
  play: async ({
    canvas,
    canvasElement,
    userEvent,
    args
  }) => {
    const area = canvas.getByRole('button', {
      name: /파일을 끌어다 놓거나 선택하세요/
    });
    const input = canvasElement.querySelector<HTMLInputElement>('input[type="file"]')!;
    await expect(area).toBeDisabled();
    await expect(input).toBeDisabled();
    await expect(getComputedStyle(area).backgroundColor).toBe('rgb(239, 240, 243)');
    await expect(getComputedStyle(canvas.getByText(/파일을 끌어다 놓거나 선택하세요/)).color).toBe('rgb(161, 168, 181)');
    // helper/default → text/tertiary since the 2026-10-27 Figma token fix (title stays label/disabled = text/inactive)
    await expect(getComputedStyle(canvas.getByText(/PDF, HWP/)).color).toBe('rgb(89, 100, 117)');
    await expect(getComputedStyle(canvasElement.querySelector('.ds-file-uploader__border rect')!).stroke).toBe('rgb(201, 206, 214)');
    // Pointer and keyboard: no file dialog, no callback, not in the Tab order.
    let dialogOpened = 0;
    input.addEventListener('click', () => dialogOpened++);
    // A real pointer lands on the root (the disabled button ignores the pointer); a programmatic click on the button is inert too.
    await userEvent.click(area.parentElement!);
    area.click();
    await userEvent.tab();
    await expect(area).not.toHaveFocus();
    await userEvent.keyboard('{Enter} ');
    await expect(dialogOpened).toBe(0);
    await expect(args.onFilesSelected).not.toHaveBeenCalled();
    // Drag and drop: the drop is refused (default prevented, dropEffect none) so the browser does not open the file.
    const data = new DataTransfer();
    data.items.add(new File(['x'], 'a.pdf', {
      type: 'application/pdf'
    }));
    for (const target of [area, area.parentElement!]) {
      for (const type of ['dragenter', 'dragover', 'drop'] as const) {
        const event = new DragEvent(type, {
          bubbles: true,
          cancelable: true,
          dataTransfer: data
        });
        target.dispatchEvent(event);
        await expect(event.defaultPrevented).toBe(true);
        await expect(event.dataTransfer!.dropEffect).toBe('none');
      }
    }
    await expect(area).not.toHaveAttribute('data-drag-over');
    await expect(args.onFilesSelected).not.toHaveBeenCalled();
  }
}`,...u.parameters?.docs?.source},description:{story:`Figma State=Disabled: surface/container background, border/disabled dashes, text/inactive title, text/tertiary helper — and nothing can be dropped or picked.`,...u.parameters?.docs?.description}}}})))()}f();export{u as Disabled,c as Playground,l as WithoutIcon,d as __namedExportsOrder,s as default};