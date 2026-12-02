import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{a as r,d as i,f as a,i as o,m as s,n as c,o as l,p as u,r as d,s as f,u as p}from"./Table-DbfI5bB4.js";import{n as m}from"./iframe-Cq_5q5OW.js";import{n as h,t as g}from"./Button-BPRM3zjj.js";import{i as _,t as v}from"./Badge-CT7IAfnU.js";var y=t({KeyValue:()=>M,Playground:()=>D,Selection:()=>j,WithoutSelection:()=>O,__namedExportsOrder:()=>N,default:()=>E}),b,x,S,C,w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{b=n(),s(),_(),h(),x=m(),{expect:S,fn:C,waitFor:w,within:T}=__STORYBOOK_MODULE_TEST__,E={title:`Components/Table/Table`,id:`components-table-table`,component:o,tags:[`autodocs`],parameters:{docs:{description:{component:"여러 항목의 데이터를 비교하고 선택·정렬할 수 있는 표입니다. 단일 항목의 상세 정보는 KeyValueTable을 사용합니다.한 항목의 속성은 `KeyValueTable`로 보여 줍니다."}}},args:{"aria-label":`설비 목록`,selectionMode:`multiple`,onRowAction:C(),onSelectionChange:C(),children:null},argTypes:{children:{control:!1,description:"헤더(`TableHeader`)과 본문(`TableBody`)"},selectionMode:{control:`inline-radio`,options:[`none`,`single`,`multiple`],description:`행 선택 방식 — 없음(none) · 하나(single) · 여러 개(multiple)`}},render:e=>(0,x.jsxs)(o,{...e,children:[(0,x.jsxs)(p,{children:[e.selectionMode===`multiple`?(0,x.jsx)(u,{}):null,(0,x.jsx)(f,{isRowHeader:!0,children:`설비명`}),(0,x.jsx)(f,{info:`설비가 설치된 건물`,children:`위치`}),(0,x.jsx)(f,{children:`상태`}),(0,x.jsx)(f,{children:`작업`})]}),(0,x.jsx)(r,{children:[[`1`,`1호기 공조`,`본관`,`운영`],[`2`,`2호기 공조`,`별관`,`점검`]].map(([t,n,r,o])=>(0,x.jsxs)(i,{id:t,children:[e.selectionMode===`multiple`?(0,x.jsx)(a,{}):null,(0,x.jsx)(l,{variant:`strong`,children:n}),(0,x.jsx)(l,{children:r}),(0,x.jsx)(l,{children:(0,x.jsx)(v,{dot:!1,status:o===`운영`?`success`:`warning`,children:o})}),(0,x.jsx)(l,{children:(0,x.jsx)(g,{variant:`tertiary`,appearance:`outline`,size:`xs`,children:`상세`})})]},t))})]})},D={name:`Playground`},O={name:`Without Selection`,args:{selectionMode:`none`}},k=[{id:`1`,name:`1호기 공조`,site:`본관`,status:`운영`},{id:`2`,name:`2호기 공조`,site:`별관`,status:`점검`},{id:`3`,name:`3호기 냉동기`,site:`본관`,status:`운영`},{id:`4`,name:`4호기 보일러`,site:`별관`,status:`점검`}],A=[`4`],j={name:`Selection`,render:function(e){let[t,n]=(0,b.useState)(new Set([`2`])),s=t===`all`?k.length-A.length:t.size;return(0,x.jsxs)(`div`,{style:{display:`grid`,gap:8},children:[(0,x.jsxs)(o,{...e,selectionMode:`multiple`,selectedKeys:t,disabledKeys:A,onSelectionChange:t=>{n(t),e.onSelectionChange?.(t)},children:[(0,x.jsxs)(p,{children:[(0,x.jsx)(u,{}),(0,x.jsx)(f,{isRowHeader:!0,children:`설비명`}),(0,x.jsx)(f,{children:`위치`}),(0,x.jsx)(f,{children:`상태`})]}),(0,x.jsx)(r,{items:k,children:e=>(0,x.jsxs)(i,{id:e.id,children:[(0,x.jsx)(a,{}),(0,x.jsx)(l,{variant:`strong`,children:e.name}),(0,x.jsx)(l,{children:e.site}),(0,x.jsx)(l,{children:(0,x.jsx)(v,{dot:!1,status:e.status===`운영`?`success`:`warning`,children:e.status})})]})})]}),(0,x.jsxs)(`p`,{role:`status`,style:{margin:0,font:`var(--typography-sm-leading-normal-normal-font-weight) var(--typography-sm-leading-normal-normal-font-size) / var(--typography-sm-leading-normal-normal-line-height) var(--typography-sm-leading-normal-normal-font-family), sans-serif`,color:`var(--colors-text-secondary)`},children:[s,`개 선택됨`]})]})},play:async({args:e,canvasElement:t,userEvent:n,step:r})=>{let i=T(t),a=i.getByRole(`grid`);await w(()=>S(T(a).getAllByRole(`row`)).toHaveLength(1+k.length));let o=()=>T(a).getByRole(`checkbox`,{name:`모두 선택`}),s=e=>T(T(a).getAllByRole(`row`)[e+1]).getByRole(`checkbox`),c=()=>T(a).getAllByRole(`row`).slice(1).filter(e=>e.getAttribute(`aria-selected`)===`true`).length,l=async e=>{await w(()=>S({checked:o().checked,indeterminate:o().indeterminate}).toEqual({checked:e===`checked`,indeterminate:e===`indeterminate`}))},u=()=>i.getByRole(`status`);await r(`one row selected → header shows indeterminate`,async()=>{await l(`indeterminate`),await S(c()).toBe(1),await S(s(3)).toBeDisabled()}),await r(`indeterminate header click → every row cleared`,async()=>{await n.click(o()),await l(`unchecked`),await S(c()).toBe(0),await S(u()).toHaveTextContent(`0개 선택됨`);let t=e.onSelectionChange.mock.lastCall?.[0];await S(t instanceof Set&&t.size===0).toBe(!0)}),await r(`unchecked header click → every selectable row selected (disabled row stays unselected)`,async()=>{await n.click(o()),await l(`checked`),await S(c()).toBe(3),await S(s(3).checked).toBe(!1),await S(u()).toHaveTextContent(`3개 선택됨`)}),await r(`checked header click → every row cleared`,async()=>{await n.click(o()),await l(`unchecked`),await S(c()).toBe(0)}),await r(`row checkboxes update the header: some → indeterminate, all selectable → checked`,async()=>{await n.click(s(0)),await l(`indeterminate`),await n.click(s(1)),await n.click(s(2)),await l(`checked`),await n.click(s(2)),await l(`indeterminate`),await S(u()).toHaveTextContent(`2개 선택됨`)}),await r(`Space on the header checkbox does the same: indeterminate → cleared → all → cleared`,async()=>{o().focus(),await n.keyboard(` `),await l(`unchecked`),await S(c()).toBe(0),await n.keyboard(` `),await l(`checked`),await S(c()).toBe(3),await n.keyboard(` `),await l(`unchecked`),await S(c()).toBe(0)})}},M={name:`키-값 표`,render:()=>(0,x.jsxs)(d,{style:{width:480,maxWidth:`100%`},children:[(0,x.jsx)(c,{label:`설비명`,required:!0,children:`1호기 공조`}),(0,x.jsx)(c,{label:`위치`,children:`본관 3층`}),(0,x.jsx)(c,{label:`상태`,children:(0,x.jsx)(v,{size:`md`,dot:!1,status:`success`,children:`운영`})})]})},N=[`Playground`,`WithoutSelection`,`Selection`,`KeyValue`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: "Playground"
}`,...D.parameters?.docs?.source},description:{story:"행 선택 방식을 바꿔 볼 수 있습니다. 행을 누르면 `onRowAction`이 호출됩니다.",...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: "Without Selection",
  args: {
    selectionMode: 'none'
  }
}`,...O.parameters?.docs?.source},description:{story:`행 선택 체크박스 없이 쓰는 표입니다.`,...O.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: "Selection",
  render: function SelectionTable(args) {
    const [selected, setSelected] = useState<SelectionKeys>(new Set(['2']));
    const count = selected === 'all' ? SELECTION_ROWS.length - DISABLED_ROWS.length : selected.size;
    return <div style={{
      display: 'grid',
      gap: 8
    }}>\r
        <Table {...args} selectionMode="multiple" selectedKeys={selected} disabledKeys={DISABLED_ROWS} onSelectionChange={keys => {
        setSelected(keys);
        args.onSelectionChange?.(keys);
      }}>\r
          <TableHeader>\r
            <TableSelectionColumn />\r
            <TableColumn isRowHeader>설비명</TableColumn>\r
            <TableColumn>위치</TableColumn>\r
            <TableColumn>상태</TableColumn>\r
          </TableHeader>\r
          <TableBody items={SELECTION_ROWS}>\r
            {row => <TableRow id={row.id}>\r
                <TableSelectionCell />\r
                <TableCell variant="strong">{row.name}</TableCell>\r
                <TableCell>{row.site}</TableCell>\r
                <TableCell>\r
                  <Badge dot={false} status={row.status === '운영' ? 'success' : 'warning'}>\r
                    {row.status}\r
                  </Badge>\r
                </TableCell>\r
              </TableRow>}\r
          </TableBody>\r
        </Table>\r
        <p role="status" style={{
        margin: 0,
        font: 'var(--typography-sm-leading-normal-normal-font-weight) var(--typography-sm-leading-normal-normal-font-size) / var(--typography-sm-leading-normal-normal-line-height) var(--typography-sm-leading-normal-normal-font-family), sans-serif',
        color: 'var(--colors-text-secondary)'
      }}>\r
          {count}개 선택됨\r
        </p>\r
      </div>;
  },
  play: async ({
    args,
    canvasElement,
    userEvent,
    step
  }) => {
    const canvas = within(canvasElement);
    const grid = canvas.getByRole('grid');
    await waitFor(() => expect(within(grid).getAllByRole('row')).toHaveLength(1 + SELECTION_ROWS.length));
    const all = () => within(grid).getByRole('checkbox', {
      name: '모두 선택'
    }) as HTMLInputElement;
    const rowBox = (i: number) => within(within(grid).getAllByRole('row')[i + 1]).getByRole('checkbox') as HTMLInputElement;
    const selectedRows = () => within(grid).getAllByRole('row').slice(1).filter(r => r.getAttribute('aria-selected') === 'true').length;
    const header = async (state: 'checked' | 'unchecked' | 'indeterminate') => {
      await waitFor(() => expect({
        checked: all().checked,
        indeterminate: all().indeterminate
      }).toEqual({
        checked: state === 'checked',
        indeterminate: state === 'indeterminate'
      }));
    };
    const status = () => canvas.getByRole('status');
    await step('one row selected → header shows indeterminate', async () => {
      await header('indeterminate');
      await expect(selectedRows()).toBe(1);
      await expect(rowBox(3)).toBeDisabled();
    });
    await step('indeterminate header click → every row cleared', async () => {
      await userEvent.click(all());
      await header('unchecked');
      await expect(selectedRows()).toBe(0);
      await expect(status()).toHaveTextContent('0개 선택됨');
      // controlled: onSelectionChange receives an empty selection (react-aria passes its Set subclass)
      const last = (args.onSelectionChange as Mock<(keys: SelectionKeys) => void>).mock.lastCall?.[0];
      await expect(last instanceof Set && last.size === 0).toBe(true);
    });
    await step('unchecked header click → every selectable row selected (disabled row stays unselected)', async () => {
      await userEvent.click(all());
      await header('checked');
      await expect(selectedRows()).toBe(3);
      await expect(rowBox(3).checked).toBe(false);
      await expect(status()).toHaveTextContent('3개 선택됨');
    });
    await step('checked header click → every row cleared', async () => {
      await userEvent.click(all());
      await header('unchecked');
      await expect(selectedRows()).toBe(0);
    });
    await step('row checkboxes update the header: some → indeterminate, all selectable → checked', async () => {
      await userEvent.click(rowBox(0));
      await header('indeterminate');
      await userEvent.click(rowBox(1));
      await userEvent.click(rowBox(2));
      await header('checked');
      await userEvent.click(rowBox(2));
      await header('indeterminate');
      await expect(status()).toHaveTextContent('2개 선택됨');
    });
    await step('Space on the header checkbox does the same: indeterminate → cleared → all → cleared', async () => {
      all().focus();
      await userEvent.keyboard(' ');
      await header('unchecked');
      await expect(selectedRows()).toBe(0);
      await userEvent.keyboard(' ');
      await header('checked');
      await expect(selectedRows()).toBe(3);
      await userEvent.keyboard(' ');
      await header('unchecked');
      await expect(selectedRows()).toBe(0);
    });
  }
}`,...j.parameters?.docs?.source},description:{story:"머리글의 전체 선택 체크박스는 아무 행도 선택되지 않았을 때 누르면 모두 선택하고, 모두 또는 일부만 선택되었을 때(일부 선택 표시) 누르면\r\n모두 해제합니다. 행을 선택하거나 해제하면 머리글 체크박스가 따라 바뀝니다. 비활성 행(4호기)은 선택되지 않습니다.\r\n선택 상태를 앱에서 관리할 때는 `selectedKeys`와 `onSelectionChange`를 함께 넘깁니다.",...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: '키-값 표',
  render: () => <KeyValueTable style={{
    width: 480,
    maxWidth: '100%'
  }}>\r
      <KeyValueItem label="설비명" required>\r
        1호기 공조\r
      </KeyValueItem>\r
      <KeyValueItem label="위치">본관 3층</KeyValueItem>\r
      <KeyValueItem label="상태">\r
        <Badge size="md" dot={false} status="success">\r
          운영\r
        </Badge>\r
      </KeyValueItem>\r
    </KeyValueTable>
}`,...M.parameters?.docs?.source},description:{story:`한 항목의 속성을 이름과 값으로 보여 주는 키-값 표입니다.`,...M.parameters?.docs?.description}}}})))()}export{P as i,j as n,y as r,M as t};