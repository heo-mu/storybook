import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./Dialog-BNSbzrEQ.js";import{n as r}from"./iframe-CkfmTWDH.js";import{n as i,t as a}from"./Button-BvOt7FUO.js";var o,s,c,l,u,d,f,p,m;function h(){return(h=e((()=>{t(),i(),o=r(),{expect:s,fn:c,waitFor:l,within:u}=__STORYBOOK_MODULE_TEST__,d={title:`Components/Dialog/Gallery`,id:`components-dialog-showcase`,tags:[`!manifest`],parameters:{controls:{disable:!0},layout:`fullscreen`}},f={name:`Variants`,render:()=>(0,o.jsx)(`div`,{style:{height:400},children:(0,o.jsx)(n,{open:!0,"data-figma":`dialog`,title:`무엇을 하시겠어요?`,description:`무엇을 안내해 주세요.`,actions:(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(a,{variant:`tertiary`,appearance:`solid`,size:`lg`,children:`취소`}),(0,o.jsx)(a,{size:`lg`,children:`사용자 행동`})]})})})},p={name:`Interaction`,args:{onConfirm:c()},render:e=>(0,o.jsx)(`div`,{style:{padding:24,height:400},children:(0,o.jsx)(n,{trigger:(0,o.jsx)(a,{children:`삭제`}),role:`alertdialog`,title:`파일을 삭제할까요?`,description:`삭제한 파일은 되돌릴 수 없습니다.`,actions:t=>(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(a,{variant:`tertiary`,appearance:`solid`,size:`lg`,onClick:t,children:`취소`}),(0,o.jsx)(a,{size:`lg`,onClick:()=>{e.onConfirm(),t()},children:`삭제`})]})})}),play:async({args:e,canvas:t,canvasElement:n,userEvent:r,step:i})=>{let a=u(n.ownerDocument.body),o=t.getByRole(`button`,{name:`삭제`});await i(`the trigger opens the dialog and focus moves into it`,async()=>{await r.click(o);let e=await a.findByRole(`alertdialog`,{name:`파일을 삭제할까요?`});await s(e).toHaveAccessibleDescription(`삭제한 파일은 되돌릴 수 없습니다.`),await l(()=>s(e.contains(n.ownerDocument.activeElement)).toBe(!0))}),await i(`the modal backdrop is colors/dialog/scrim/default (black 50%, Design System Rules 05)`,async()=>{let e=n.ownerDocument.querySelector(`.ds-dialog-overlay`),t=getComputedStyle(n.ownerDocument.documentElement).getPropertyValue(`--colors-dialog-scrim-default`).trim();await s(t).toBe(`#00000080`),await s(getComputedStyle(e).backgroundColor).toBe(`rgba(0, 0, 0, 0.5)`)}),await i(`Tab stays inside the dialog`,async()=>{let e=a.getByRole(`alertdialog`);for(let t=0;t<4;t++)await r.tab(),await s(e.contains(n.ownerDocument.activeElement)).toBe(!0)}),await i(`Escape closes it and focus returns to the trigger`,async()=>{await r.keyboard(`{Escape}`),await l(()=>s(a.queryByRole(`alertdialog`)).not.toBeInTheDocument()),await l(()=>s(o).toHaveFocus())}),await i(`the confirm button runs its action and closes the dialog`,async()=>{await r.click(o);let t=await a.findByRole(`alertdialog`);await r.click(u(t).getByRole(`button`,{name:`삭제`})),await s(e.onConfirm).toHaveBeenCalledTimes(1),await l(()=>s(a.queryByRole(`alertdialog`)).not.toBeInTheDocument())})}},m=[`Figma`,`Interaction`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "Variants",
  render: () => <div style={{
    height: 400
  }}>\r
      <Dialog open data-figma="dialog" title="무엇을 하시겠어요?" description="무엇을 안내해 주세요." actions={<>\r
            <Button variant="tertiary" appearance="solid" size="lg">\r
              취소\r
            </Button>\r
            <Button size="lg">사용자 행동</Button>\r
          </>} />\r
    </div>
}`,...f.parameters?.docs?.source},description:{story:`지원하는 구성과 상태를 비교합니다.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "Interaction",
  args: {
    onConfirm: fn()
  },
  render: args => <div style={{
    padding: 24,
    height: 400
  }}>\r
      <Dialog trigger={<Button>삭제</Button>} role="alertdialog" title="파일을 삭제할까요?" description="삭제한 파일은 되돌릴 수 없습니다." actions={close => <>\r
            <Button variant="tertiary" appearance="solid" size="lg" onClick={close}>\r
              취소\r
            </Button>\r
            <Button size="lg" onClick={() => {
        args.onConfirm();
        close();
      }}>\r
              삭제\r
            </Button>\r
          </>} />\r
    </div>,
  play: async ({
    args,
    canvas,
    canvasElement,
    userEvent,
    step
  }) => {
    const body = within(canvasElement.ownerDocument.body);
    const trigger = canvas.getByRole('button', {
      name: '삭제'
    });
    await step('the trigger opens the dialog and focus moves into it', async () => {
      await userEvent.click(trigger);
      const dialog = await body.findByRole('alertdialog', {
        name: '파일을 삭제할까요?'
      });
      await expect(dialog).toHaveAccessibleDescription('삭제한 파일은 되돌릴 수 없습니다.');
      await waitFor(() => expect(dialog.contains(canvasElement.ownerDocument.activeElement)).toBe(true));
    });
    await step('the modal backdrop is colors/dialog/scrim/default (black 50%, Design System Rules 05)', async () => {
      const overlay = canvasElement.ownerDocument.querySelector('.ds-dialog-overlay')!;
      const token = getComputedStyle(canvasElement.ownerDocument.documentElement).getPropertyValue('--colors-dialog-scrim-default').trim();
      await expect(token).toBe('#00000080');
      await expect(getComputedStyle(overlay).backgroundColor).toBe('rgba(0, 0, 0, 0.5)');
    });
    await step('Tab stays inside the dialog', async () => {
      const dialog = body.getByRole('alertdialog');
      for (let i = 0; i < 4; i++) {
        await userEvent.tab();
        await expect(dialog.contains(canvasElement.ownerDocument.activeElement)).toBe(true);
      }
    });
    await step('Escape closes it and focus returns to the trigger', async () => {
      await userEvent.keyboard('{Escape}');
      await waitFor(() => expect(body.queryByRole('alertdialog')).not.toBeInTheDocument());
      await waitFor(() => expect(trigger).toHaveFocus());
    });
    await step('the confirm button runs its action and closes the dialog', async () => {
      await userEvent.click(trigger);
      const dialog = await body.findByRole('alertdialog');
      await userEvent.click(within(dialog).getByRole('button', {
        name: '삭제'
      }));
      await expect(args.onConfirm).toHaveBeenCalledTimes(1);
      await waitFor(() => expect(body.queryByRole('alertdialog')).not.toBeInTheDocument());
    });
  }
}`,...p.parameters?.docs?.source},description:{story:`Opening moves focus into the dialog, Tab stays inside, Escape closes and focus returns to the trigger.`,...p.parameters?.docs?.description}}}})))()}h();export{f as Figma,p as Interaction,m as __namedExportsOrder,d as default};