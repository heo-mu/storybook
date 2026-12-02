import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-Cq_5q5OW.js";import{n,r,t as i}from"./Field.options-DI9KDT1C.js";import{n as a,t as o}from"./SelectOption-aYUh-MTz.js";import{n as s,t as c}from"./Select-C7JQZ4iC.js";var l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{s(),a(),r(),l=t(),{expect:u,fn:d,within:f}=__STORYBOOK_MODULE_TEST__,p={title:`Components/Select/Select`,id:`components-select-select`,component:c,tags:[`autodocs`],parameters:{docs:{description:{component:`옵션 목록에서 항목 하나를 선택합니다. SelectOption으로 목록을 구성합니다.`}}},args:{label:`과일`,placeholder:`내용 선택`,size:`sm`,required:!1,invalid:!1,disabled:!1,readOnly:!1,onChange:d(),onOpenChange:d(),children:null},argTypes:{size:{control:`inline-radio`,options:n,description:`크기`,table:{defaultValue:{summary:`sm`}}},label:{control:`text`,description:`선택 필드 위 라벨`},placeholder:{control:`text`,description:`아무것도 고르지 않았을 때 보이는 글자`},message:{control:`text`,description:`선택 필드 아래 도움말 메시지`},messageType:{control:`inline-radio`,options:i,description:`도움말 메시지 종류 — 지정하지 않으면 오류일 때 error, 아니면 회색 도움말(helper)`},required:{control:`boolean`,description:`필수 — 라벨 뒤 점 표시, 화면 낭독기가 "필수"로 알림`},invalid:{control:`boolean`,description:`오류 — 오류 테두리로 표시`},disabled:{control:`boolean`,description:`비활성 — 고를 수 없음`},readOnly:{control:`boolean`,description:`읽기 전용 — 값만 보이고 목록이 펼쳐지지 않음`},children:{control:!1}},render:e=>(0,l.jsxs)(c,{...e,children:[(0,l.jsx)(o,{id:`apple`,children:`사과`}),(0,l.jsx)(o,{id:`banana`,children:`바나나`}),(0,l.jsx)(o,{id:`cherry`,disabled:!0,children:`체리 (품절)`}),(0,l.jsx)(o,{id:`grape`,children:`포도`})]}),decorators:[e=>(0,l.jsx)(`div`,{style:{width:320,paddingBottom:200},children:(0,l.jsx)(e,{})})]},m={name:`Playground`},h={name:`Required`,args:{label:`과일`,required:!0}},g={name:`Selected`,args:{defaultValue:`banana`}},_={name:`Helper Text`,args:{message:`인사 정보에 등록된 항목만 고를 수 있습니다.`}},v={name:`상태 메시지`,args:{defaultValue:`apple`,message:`하나를 선택하세요.`,messageType:`info`}},y={name:`Error`,args:{invalid:!0,message:`필수 항목입니다.`}},b={name:`Sizes`,args:{size:`lg`}},x={name:`Disabled`,args:{disabled:!0}},S={name:`Read Only`,args:{readOnly:!0,defaultValue:`grape`}},C={name:`Dynamic Items`,render:e=>(0,l.jsx)(c,{...e,items:[{id:`kr`,name:`대한민국`},{id:`jp`,name:`일본`},{id:`us`,name:`미국`}],children:e=>(0,l.jsx)(o,{id:e.id,children:e.name})})},w={name:`Without Check Icon`,args:{defaultValue:`banana`},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`));let n=await f(document.body).findByRole(`option`,{name:`바나나`});await u(n).toHaveAttribute(`aria-selected`,`true`),await u(n.querySelector(`.ds-option__check`)).toBeNull(),await t.keyboard(`{Escape}`)},render:e=>(0,l.jsx)(`div`,{style:{minHeight:200},children:(0,l.jsxs)(c,{...e,children:[(0,l.jsx)(o,{id:`apple`,checkIcon:!1,children:`사과`}),(0,l.jsx)(o,{id:`banana`,checkIcon:!1,children:`바나나`}),(0,l.jsx)(o,{id:`grape`,checkIcon:!1,children:`포도`})]})})},T=[`Playground`,`Required`,`WithValue`,`Helper`,`WithMessage`,`Invalid`,`Sizes`,`Disabled`,`ReadOnly`,`DynamicItems`,`WithoutCheckIcon`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Playground"
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: "Required",
  args: {
    label: '과일',
    required: true
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: "Selected",
  args: {
    defaultValue: 'banana'
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: "Helper Text",
  args: {
    message: '인사 정보에 등록된 항목만 고를 수 있습니다.'
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: "상태 메시지",
  args: {
    defaultValue: 'apple',
    message: '하나를 선택하세요.',
    messageType: 'info'
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: "Error",
  args: {
    invalid: true,
    message: '필수 항목입니다.'
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: "Sizes",
  args: {
    size: 'lg'
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: "Disabled",
  args: {
    disabled: true
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: "Read Only",
  args: {
    readOnly: true,
    defaultValue: 'grape'
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: "Dynamic Items",
  render: args => <Select {...args} items={[{
    id: 'kr',
    name: '대한민국'
  }, {
    id: 'jp',
    name: '일본'
  }, {
    id: 'us',
    name: '미국'
  }]}>\r
      {(item: {
      id: string;
      name: string;
    }) => <SelectOption id={item.id}>{item.name}</SelectOption>}\r
    </Select>
}`,...C.parameters?.docs?.source},description:{story:"데이터 목록(`items`)과 렌더 함수로 옵션을 만듭니다.",...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: "Without Check Icon",
  args: {
    defaultValue: 'banana'
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole('button'));
    const selected = await within(document.body).findByRole('option', {
      name: '바나나'
    });
    await expect(selected).toHaveAttribute('aria-selected', 'true');
    await expect(selected.querySelector('.ds-option__check')).toBeNull();
    await userEvent.keyboard('{Escape}');
  },
  render: args => <div style={{
    minHeight: 200
  }}>\r
      <Select {...args}>\r
        <SelectOption id="apple" checkIcon={false}>\r
          사과\r
        </SelectOption>\r
        <SelectOption id="banana" checkIcon={false}>\r
          바나나\r
        </SelectOption>\r
        <SelectOption id="grape" checkIcon={false}>\r
          포도\r
        </SelectOption>\r
      </Select>\r
    </div>
}`,...w.parameters?.docs?.source},description:{story:`체크 아이콘을 끄면 선택된 옵션은 굵은 글자로만 표시됩니다.`,...w.parameters?.docs?.description}}}})))()}E();export{x as Disabled,C as DynamicItems,_ as Helper,y as Invalid,m as Playground,S as ReadOnly,h as Required,b as Sizes,v as WithMessage,g as WithValue,w as WithoutCheckIcon,T as __namedExportsOrder,p as default};