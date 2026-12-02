import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-CkfmTWDH.js";import{n,t as r}from"./Button-BvOt7FUO.js";import{a as i,r as a}from"./Card-D_Wegn3U.js";var o,s,c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{i(),n(),o=t(),{expect:s,fn:c,userEvent:l}=__STORYBOOK_MODULE_TEST__,u=c(),d={title:`Components/Card/CardFooter`,component:a,tags:[`autodocs`],args:{layout:`vertical`,style:{width:320}},argTypes:{layout:{control:`inline-radio`,options:[`vertical`,`horizontal`]}},render:e=>(0,o.jsxs)(a,{...e,children:[(0,o.jsx)(r,{size:`md`,onClick:u,children:`확인`}),(0,o.jsx)(r,{size:`md`,variant:`tertiary`,appearance:`outline`,children:`취소`})]})},f={},p={args:{layout:`horizontal`},play:async({canvas:e})=>{let t=e.getByRole(`button`,{name:`확인`}),n=e.getByRole(`button`,{name:`취소`}),r=t.getBoundingClientRect(),i=n.getBoundingClientRect();await s(r.y).toBe(i.y),await s(r.width).toBe(i.width),await s(i.x-r.right).toBe(8),await l.click(t),await s(u).toHaveBeenCalledTimes(1)}},m={render:e=>(0,o.jsx)(a,{...e,children:(0,o.jsx)(r,{size:`md`,children:`확인`})})},h=[`Vertical`,`Horizontal`,`Single`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    layout: 'horizontal'
  },
  play: async ({
    canvas
  }) => {
    const confirm = canvas.getByRole('button', {
      name: '확인'
    });
    const cancel = canvas.getByRole('button', {
      name: '취소'
    });
    const first = confirm.getBoundingClientRect();
    const second = cancel.getBoundingClientRect();
    await expect(first.y).toBe(second.y);
    await expect(first.width).toBe(second.width);
    await expect(second.x - first.right).toBe(8);
    await userEvent.click(confirm);
    await expect(onConfirm).toHaveBeenCalledTimes(1);
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: args => <CardFooter {...args}><Button size="md">확인</Button></CardFooter>
}`,...m.parameters?.docs?.source}}}})))()}g();export{p as Horizontal,m as Single,f as Vertical,h as __namedExportsOrder,d as default};