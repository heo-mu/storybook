import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{n as r,t as i}from"./TextButton-BViFesEZ.js";import{t as a,z as o}from"./icons-BBhgUJaS.js";import{n as s,t as c}from"./SelectOption-YsPKWxMQ.js";import{n as l,t as u}from"./FilterChip-BaV4oSis.js";import{Dn as d,En as f,H as p,Hn as m,Kn as h,Tn as g,U as _,Un as v,V as y,et as b,hn as x,mn as S,mr as C,or as w,pr as T,qn as E,sr as D,wn as O}from"./iframe-C7glEa0_.js";import{i as k,n as A,t as j}from"./pseudo-Dvf3Oq_a.js";function M({disabled:e,reset:t,open:n}){let[r,o]=(0,F.useState)([`a`,`b`]);return(0,I.jsxs)(y,{children:[(0,I.jsx)(f,{label:`선택유형`,options:B,value:r,onChange:o,disabled:e,defaultOpen:n,maxDisplayed:2}),t&&(0,I.jsx)(i,{rightIcon:(0,I.jsx)(a,{}),onClick:()=>o([]),children:`초기화`})]})}function N({type:e,state:t,content:n}){let r=n===`Filled`,i=t===`Disabled`,a=t===`Hover`||t===`Editing`,o=t===`Hover`?j.hover:t===`Editing`?j.focus:void 0,s=t===`Editing`?j.focus:void 0,l={"data-figma":`Type=${e}, State=${t}, Content=${n}`,className:o},d=(e,t={})=>(0,I.jsx)(p,{label:`항목명`,editable:t.editable,disabled:i,unit:t.unit?`단위`:void 0,stack:t.stack,valueProps:l,children:e}),f=a?`내용 텍스트`:`내용 입력`;switch(e){case`Input`:return d((0,I.jsx)(w,{size:`sm`,"aria-label":`항목명`,placeholder:`내용 입력`,defaultValue:r?f:void 0,disabled:i,className:s}),{editable:!0,unit:!0});case`Phone Number`:return d((0,I.jsx)(w,{size:`sm`,type:`tel`,"aria-label":`전화번호`,placeholder:`-를 제외하고 번호만 입력`,defaultValue:r?`010-1234-7806`:void 0,disabled:i,className:s}),{editable:!0});case`Textarea`:return d((0,I.jsx)(w,{size:`sm`,"aria-label":`항목명`,placeholder:`내용 입력`,defaultValue:r?`내용 텍스트`:void 0,disabled:i,className:s}),{editable:!0});case`Select`:return d((0,I.jsxs)(m,{size:`sm`,"aria-label":`항목명`,placeholder:t===`Hover`?`내용 선택`:`내용 입력`,defaultValue:r?`value`:null,disabled:i,className:s,children:[(0,I.jsx)(c,{id:`value`,children:f}),(0,I.jsx)(c,{id:`a`,children:`옵션명`})]}),{editable:!0,unit:!0});case`Date Picker`:return d((0,I.jsx)(O,{"aria-label":`날짜`,defaultValue:r?`2026-10-01`:null,disabled:i,className:s}),{editable:!0});case`Date Range Picker`:return d((0,I.jsx)(O,{"aria-label":`기간`,selectionMode:`range`,defaultRangeValue:r?{start:`2026-10-01`,end:`2026-10-10`}:null,disabled:i,className:s}),{editable:!0});case`Filter`:return d(r?(0,I.jsx)(M,{disabled:i,reset:t===`Hover`,open:t===`Editing`}):(0,I.jsx)(u,{size:`md`,disabled:i,children:`텍스트 선택`}));case`Switch`:return d((0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(h,{size:`md`,"aria-label":`사용`,disabled:i}),(0,I.jsx)(`span`,{className:`ds-kv__hint`,children:`설명`})]}));case`File Upload`:return d((0,I.jsxs)(I.Fragment,{children:[(0,I.jsxs)(y,{children:[(0,I.jsx)(T,{variant:`tertiary`,appearance:`outline`,size:`xs`,style:{minWidth:80},children:`파일 선택`}),(0,I.jsx)(`span`,{className:`ds-kv__hint`,children:`권장 비율 1:1, JPG/PNG, 최대 5MB `})]}),(0,I.jsx)(S,{src:V,alt:`업로드한 이미지`,onRemove:()=>{}})]}),{stack:!0})}}function P({type:e,cells:t}){return(0,I.jsxs)(_,{style:{width:480},children:[(0,I.jsx)(p,{label:e,children:e}),t.map(([t,n])=>(0,I.jsx)(N,{type:e,state:t,content:n},`${t}-${n}`))]})}var F,I,L,R,z,B,V,H,U,W,G,K;function q(){return(q=e((()=>{F=t(),b(),C(),r(),l(),d(),g(),x(),D(),v(),s(),E(),o(),k(),I=n(),{expect:L,within:R}=__STORYBOOK_MODULE_TEST__,z={title:`Components/Table/Editable Cells`,id:`components-table-editable-showcase`,tags:[`!manifest`],parameters:{...A,controls:{disable:!0}}},B=[`a`,`b`,`c`,`d`,`e`].map(e=>({id:e,label:`옵션명`})),V=`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%3E%3Crect%20width%3D%22100%22%20height%3D%22100%22%20fill%3D%22%23e9ebee%22%2F%3E%3Cpath%20d%3D%22M0%200L100%20100M100%200L0%20100%22%20stroke%3D%22%23a1a8b5%22%2F%3E%3C%2Fsvg%3E`,H=[[`Default`,`Empty`],[`Disabled`,`Empty`],[`Default`,`Filled`],[`Disabled`,`Filled`],[`Hover`,`Empty`],[`Hover`,`Filled`]],U={name:`Editable Cells`,render:()=>(0,I.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(2, 480px)`,gap:40,alignItems:`start`},children:[(0,I.jsx)(P,{type:`Input`,cells:[...H,[`Editing`,`Filled`]]}),(0,I.jsx)(P,{type:`Phone Number`,cells:[...H,[`Editing`,`Filled`]]}),(0,I.jsx)(P,{type:`Textarea`,cells:[...H,[`Editing`,`Filled`]]}),(0,I.jsx)(P,{type:`Date Range Picker`,cells:[...H,[`Editing`,`Filled`]]}),(0,I.jsx)(P,{type:`Select`,cells:H}),(0,I.jsx)(P,{type:`Date Picker`,cells:H}),(0,I.jsx)(P,{type:`Filter`,cells:H}),(0,I.jsx)(P,{type:`Switch`,cells:[[`Default`,`Empty`],[`Disabled`,`Empty`]]}),(0,I.jsx)(P,{type:`File Upload`,cells:[[`Default`,`Empty`]]})]})},W={name:`편집 칸 목록 열림`,args:{type:`Select`},render:({type:e})=>(0,I.jsx)(`div`,{style:{paddingBottom:320},children:(0,I.jsxs)(_,{style:{width:480},children:[(0,I.jsx)(p,{label:e,children:e}),e===`Select`?(0,I.jsx)(p,{label:`항목명`,editable:!0,unit:`단위`,valueProps:{"data-figma":`Type=Select, State=Editing, Content=Filled`},children:(0,I.jsxs)(m,{size:`sm`,"aria-label":`항목명`,defaultValue:`value`,defaultOpen:!0,children:[(0,I.jsx)(c,{id:`value`,children:`내용 텍스트`}),(0,I.jsx)(c,{id:`a`,children:`옵션명`})]})}):e===`Date Picker`?(0,I.jsx)(p,{label:`항목명`,editable:!0,valueProps:{"data-figma":`Type=Date Picker, State=Editing, Content=Filled`},children:(0,I.jsx)(O,{"aria-label":`날짜`,defaultValue:`2026-10-01`,defaultOpen:!0})}):(0,I.jsx)(p,{label:`항목명`,valueProps:{"data-figma":`Type=Filter, State=Editing, Content=Filled`},children:(0,I.jsx)(M,{open:!0})})]})})},G={name:`편집 칸 접근성`,render:()=>(0,I.jsxs)(_,{style:{width:480},children:[(0,I.jsx)(p,{label:`설비명`,required:!0,editable:!0,unit:`대`,children:(0,I.jsx)(w,{size:`sm`,"aria-label":`설비명`,defaultValue:`공조기`})}),(0,I.jsx)(p,{label:`점검일`,editable:!0,children:(0,I.jsx)(O,{"aria-label":`점검일`})})]}),play:async({canvasElement:e,userEvent:t})=>{let n=R(e);await t.tab(),await L(n.getByRole(`textbox`,{name:`설비명`})).toHaveFocus(),await L(n.getByText(`대`)).toBeVisible()}},K=[`EditableMatrix`,`EditableOpen`,`EditableAccessibility`],U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: "Editable Cells",
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 480px)',
    gap: 40,
    alignItems: 'start'
  }}>\r
      <TypeTable type="Input" cells={[...FIELD_CELLS, ['Editing', 'Filled']]} />\r
      <TypeTable type="Phone Number" cells={[...FIELD_CELLS, ['Editing', 'Filled']]} />\r
      <TypeTable type="Textarea" cells={[...FIELD_CELLS, ['Editing', 'Filled']]} />\r
      <TypeTable type="Date Range Picker" cells={[...FIELD_CELLS, ['Editing', 'Filled']]} />\r
      <TypeTable type="Select" cells={FIELD_CELLS} />\r
      <TypeTable type="Date Picker" cells={FIELD_CELLS} />\r
      <TypeTable type="Filter" cells={FIELD_CELLS} />\r
      <TypeTable type="Switch" cells={[['Default', 'Empty'], ['Disabled', 'Empty']]} />\r
      <TypeTable type="File Upload" cells={[['Default', 'Empty']]} />\r
    </div>
}`,...U.parameters?.docs?.source},description:{story:`값의 유형과 상태에 따른 편집 셀을 비교합니다.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: '편집 칸 목록 열림',
  args: {
    type: 'Select'
  },
  render: ({
    type
  }) => <div style={{
    paddingBottom: 320
  }}>\r
      <KeyValueTable style={{
      width: 480
    }}>\r
        <KeyValueItem label={type}>{type}</KeyValueItem>\r
        {type === 'Select' ? <KeyValueItem label="항목명" editable unit="단위" valueProps={{
        'data-figma': 'Type=Select, State=Editing, Content=Filled'
      }}>\r
            <Select size="sm" aria-label="항목명" defaultValue="value" defaultOpen>\r
              <SelectOption id="value">내용 텍스트</SelectOption>\r
              <SelectOption id="a">옵션명</SelectOption>\r
            </Select>\r
          </KeyValueItem> : type === 'Date Picker' ? <KeyValueItem label="항목명" editable valueProps={{
        'data-figma': 'Type=Date Picker, State=Editing, Content=Filled'
      }}>\r
            <DatePicker aria-label="날짜" defaultValue="2026-10-01" defaultOpen />\r
          </KeyValueItem> : <KeyValueItem label="항목명" valueProps={{
        'data-figma': 'Type=Filter, State=Editing, Content=Filled'
      }}>\r
            <TableFilter open />\r
          </KeyValueItem>}\r
      </KeyValueTable>\r
    </div>
}`,...W.parameters?.docs?.source},description:{story:`Editing with the list / calendar open (one at a time).`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: '편집 칸 접근성',
  render: () => <KeyValueTable style={{
    width: 480
  }}>\r
      <KeyValueItem label="설비명" required editable unit="대">\r
        <Input size="sm" aria-label="설비명" defaultValue="공조기" />\r
      </KeyValueItem>\r
      <KeyValueItem label="점검일" editable>\r
        <DatePicker aria-label="점검일" />\r
      </KeyValueItem>\r
    </KeyValueTable>,
  play: async ({
    canvasElement,
    userEvent
  }) => {
    const canvas = within(canvasElement);
    await userEvent.tab();
    await expect(canvas.getByRole('textbox', {
      name: '설비명'
    })).toHaveFocus();
    await expect(canvas.getByText('대')).toBeVisible();
  }
}`,...G.parameters?.docs?.source},description:{story:`In management mode the values are real fields: labelled, in the Tab order, each with its own keyboard behaviour.`,...G.parameters?.docs?.description}}}})))()}q();export{G as EditableAccessibility,U as EditableMatrix,W as EditableOpen,K as __namedExportsOrder,z as default};