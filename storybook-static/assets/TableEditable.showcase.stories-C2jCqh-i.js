import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{n,t as r}from"./DatePicker-DAkNgzNl.js";import{m as i,n as a,r as o,t as s}from"./Table-fu87gRg5.js";import{n as c}from"./iframe-Cz1xIMnm.js";import{t as l}from"./cx-BOo3OvTL.js";import{n as u,t as d}from"./Button-DWR4XzVX.js";import{n as f,t as p}from"./TextButton-Cyk0mAIO.js";import{L as m,R as h,t as g}from"./icons-DGnyei2w.js";import{i as _,n as v,t as y}from"./pseudo-Dvf3Oq_a.js";import{n as b,t as x}from"./FilterChip-DfbX2jmR.js";import{n as S,t as C}from"./SelectOption-DOhWOnRM.js";import{n as w,t as T}from"./FilterChipSelect-BWPQRP8R.js";import{n as E,t as D}from"./Select-CDFjFX79.js";import{n as O,t as k}from"./Input-84GO2ZM9.js";import{n as A,t as j}from"./Switch-DfUbEcZ8.js";var M,N,P;function F(){return(F=e((()=>{M=t(),h(),N=c(),P=(0,M.forwardRef)(function({src:e,alt:t,onRemove:n,removeLabel:r=`이미지 삭제`,className:i,...a},o){return(0,N.jsxs)(`div`,{...a,ref:o,className:l(`ds-image-preview`,i),children:[(0,N.jsx)(`img`,{className:`ds-image-preview__image`,src:e,alt:t}),n&&(0,N.jsx)(`button`,{type:`button`,className:`ds-image-preview__remove`,"aria-label":r,onClick:()=>n(),children:(0,N.jsx)(m,{})})]})})})))()}function I({disabled:e,reset:t,open:n}){let[r,i]=(0,z.useState)([`a`,`b`]);return(0,B.jsxs)(s,{children:[(0,B.jsx)(T,{label:`선택유형`,options:W,value:r,onChange:i,disabled:e,defaultOpen:n,maxDisplayed:2}),t&&(0,B.jsx)(p,{rightIcon:(0,B.jsx)(g,{}),onClick:()=>i([]),children:`초기화`})]})}function L({type:e,state:t,content:n}){let i=n===`Filled`,o=t===`Disabled`,c=t===`Hover`||t===`Editing`,l=t===`Hover`?y.hover:t===`Editing`?y.focus:void 0,u=t===`Editing`?y.focus:void 0,f={"data-figma":`Type=${e}, State=${t}, Content=${n}`,className:l},p=(e,t={})=>(0,B.jsx)(a,{label:`항목명`,editable:t.editable,disabled:o,unit:t.unit?`단위`:void 0,stack:t.stack,valueProps:f,children:e}),m=c?`내용 텍스트`:`내용 입력`;switch(e){case`Input`:return p((0,B.jsx)(k,{size:`sm`,"aria-label":`항목명`,placeholder:`내용 입력`,defaultValue:i?m:void 0,disabled:o,className:u}),{editable:!0,unit:!0});case`Phone Number`:return p((0,B.jsx)(k,{size:`sm`,type:`tel`,"aria-label":`전화번호`,placeholder:`-를 제외하고 번호만 입력`,defaultValue:i?`010-1234-7806`:void 0,disabled:o,className:u}),{editable:!0});case`Textarea`:return p((0,B.jsx)(k,{size:`sm`,"aria-label":`항목명`,placeholder:`내용 입력`,defaultValue:i?`내용 텍스트`:void 0,disabled:o,className:u}),{editable:!0});case`Select`:return p((0,B.jsxs)(D,{size:`sm`,"aria-label":`항목명`,placeholder:t===`Hover`?`내용 선택`:`내용 입력`,defaultValue:i?`value`:null,disabled:o,className:u,children:[(0,B.jsx)(C,{id:`value`,children:m}),(0,B.jsx)(C,{id:`a`,children:`옵션명`})]}),{editable:!0,unit:!0});case`Date Picker`:return p((0,B.jsx)(r,{"aria-label":`날짜`,defaultValue:i?`2026-10-01`:null,disabled:o,className:u}),{editable:!0});case`Date Range Picker`:return p((0,B.jsx)(r,{"aria-label":`기간`,selectionMode:`range`,defaultRangeValue:i?{start:`2026-10-01`,end:`2026-10-10`}:null,disabled:o,className:u}),{editable:!0});case`Filter`:return p(i?(0,B.jsx)(I,{disabled:o,reset:t===`Hover`,open:t===`Editing`}):(0,B.jsx)(x,{size:`md`,disabled:o,children:`텍스트 선택`}));case`Switch`:return p((0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(j,{size:`md`,"aria-label":`사용`,disabled:o}),(0,B.jsx)(`span`,{className:`ds-kv__hint`,children:`설명`})]}));case`File Upload`:return p((0,B.jsxs)(B.Fragment,{children:[(0,B.jsxs)(s,{children:[(0,B.jsx)(d,{variant:`tertiary`,appearance:`outline`,size:`xs`,style:{minWidth:80},children:`파일 선택`}),(0,B.jsx)(`span`,{className:`ds-kv__hint`,children:`권장 비율 1:1, JPG/PNG, 최대 5MB `})]}),(0,B.jsx)(P,{src:G,alt:`업로드한 이미지`,onRemove:()=>{}})]}),{stack:!0})}}function R({type:e,cells:t}){return(0,B.jsxs)(o,{style:{width:480},children:[(0,B.jsx)(a,{label:e,children:e}),t.map(([t,n])=>(0,B.jsx)(L,{type:e,state:t,content:n},`${t}-${n}`))]})}var z,B,V,H,U,W,G,K,q,J,Y,X;function Z(){return(Z=e((()=>{z=t(),i(),u(),f(),b(),w(),n(),F(),O(),E(),S(),A(),h(),_(),B=c(),{expect:V,within:H}=__STORYBOOK_MODULE_TEST__,U={title:`Components/Table/Editable Cells`,id:`components-table-editable-showcase`,tags:[`!manifest`],parameters:{...v,controls:{disable:!0}}},W=[`a`,`b`,`c`,`d`,`e`].map(e=>({id:e,label:`옵션명`})),G=`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%3E%3Crect%20width%3D%22100%22%20height%3D%22100%22%20fill%3D%22%23e9ebee%22%2F%3E%3Cpath%20d%3D%22M0%200L100%20100M100%200L0%20100%22%20stroke%3D%22%23a1a8b5%22%2F%3E%3C%2Fsvg%3E`,K=[[`Default`,`Empty`],[`Disabled`,`Empty`],[`Default`,`Filled`],[`Disabled`,`Filled`],[`Hover`,`Empty`],[`Hover`,`Filled`]],q={name:`Editable Cells`,render:()=>(0,B.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(2, 480px)`,gap:40,alignItems:`start`},children:[(0,B.jsx)(R,{type:`Input`,cells:[...K,[`Editing`,`Filled`]]}),(0,B.jsx)(R,{type:`Phone Number`,cells:[...K,[`Editing`,`Filled`]]}),(0,B.jsx)(R,{type:`Textarea`,cells:[...K,[`Editing`,`Filled`]]}),(0,B.jsx)(R,{type:`Date Range Picker`,cells:[...K,[`Editing`,`Filled`]]}),(0,B.jsx)(R,{type:`Select`,cells:K}),(0,B.jsx)(R,{type:`Date Picker`,cells:K}),(0,B.jsx)(R,{type:`Filter`,cells:K}),(0,B.jsx)(R,{type:`Switch`,cells:[[`Default`,`Empty`],[`Disabled`,`Empty`]]}),(0,B.jsx)(R,{type:`File Upload`,cells:[[`Default`,`Empty`]]})]})},J={name:`편집 칸 목록 열림`,args:{type:`Select`},render:({type:e})=>(0,B.jsx)(`div`,{style:{paddingBottom:320},children:(0,B.jsxs)(o,{style:{width:480},children:[(0,B.jsx)(a,{label:e,children:e}),e===`Select`?(0,B.jsx)(a,{label:`항목명`,editable:!0,unit:`단위`,valueProps:{"data-figma":`Type=Select, State=Editing, Content=Filled`},children:(0,B.jsxs)(D,{size:`sm`,"aria-label":`항목명`,defaultValue:`value`,defaultOpen:!0,children:[(0,B.jsx)(C,{id:`value`,children:`내용 텍스트`}),(0,B.jsx)(C,{id:`a`,children:`옵션명`})]})}):e===`Date Picker`?(0,B.jsx)(a,{label:`항목명`,editable:!0,valueProps:{"data-figma":`Type=Date Picker, State=Editing, Content=Filled`},children:(0,B.jsx)(r,{"aria-label":`날짜`,defaultValue:`2026-10-01`,defaultOpen:!0})}):(0,B.jsx)(a,{label:`항목명`,valueProps:{"data-figma":`Type=Filter, State=Editing, Content=Filled`},children:(0,B.jsx)(I,{open:!0})})]})})},Y={name:`편집 칸 접근성`,render:()=>(0,B.jsxs)(o,{style:{width:480},children:[(0,B.jsx)(a,{label:`설비명`,required:!0,editable:!0,unit:`대`,children:(0,B.jsx)(k,{size:`sm`,"aria-label":`설비명`,defaultValue:`공조기`})}),(0,B.jsx)(a,{label:`점검일`,editable:!0,children:(0,B.jsx)(r,{"aria-label":`점검일`})})]}),play:async({canvasElement:e,userEvent:t})=>{let n=H(e);await t.tab(),await V(n.getByRole(`textbox`,{name:`설비명`})).toHaveFocus(),await V(n.getByText(`대`)).toBeVisible()}},X=[`EditableMatrix`,`EditableOpen`,`EditableAccessibility`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
}`,...q.parameters?.docs?.source},description:{story:`값의 유형과 상태에 따른 편집 셀을 비교합니다.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...J.parameters?.docs?.source},description:{story:`Editing with the list / calendar open (one at a time).`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
}`,...Y.parameters?.docs?.source},description:{story:`In management mode the values are real fields: labelled, in the Tab order, each with its own keyboard behaviour.`,...Y.parameters?.docs?.description}}}})))()}Z();export{Y as EditableAccessibility,q as EditableMatrix,J as EditableOpen,X as __namedExportsOrder,U as default};