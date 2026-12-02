import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-Cz1xIMnm.js";import{n,t as r}from"./Button-DWR4XzVX.js";import{n as i,t as a}from"./Alert.options-BozhR2FS.js";import{n as o,t as s}from"./Alert-BH7WhXOW.js";var c,l,u,d,f,p,m;function h(){return(h=e((()=>{o(),i(),n(),c=t(),l={title:`Components/Alert/Alert`,id:`components-alert-alert`,component:s,tags:[`autodocs`],parameters:{docs:{description:{component:`현재 화면에서 알아야 할 상태나 안내를 지속적으로 표시합니다. 일시적인 작업 결과는 Toast를 사용합니다.`}}},args:{status:`information`,title:`점검 예정`,description:`7월 30일 02:00 – 04:00에 서비스를 점검합니다.`,showIcon:!0},argTypes:{status:{control:`inline-radio`,options:a,description:`종류 — 안내 · 성공 · 주의 · 오류`,table:{defaultValue:{summary:`information`}}},action:{control:!1}},decorators:[e=>(0,c.jsx)(`div`,{style:{width:360},children:e()})]},u={name:`Playground`},d={name:`Action`,args:{status:`error`,title:`연결이 끊겼습니다`,description:`네트워크를 확인한 뒤 다시 시도하세요.`,action:(0,c.jsx)(r,{variant:`tertiary`,appearance:`outline`,size:`xs`,children:`재시도`})}},f={name:`Title Only`,args:{status:`success`,title:`저장했습니다`,description:void 0}},p={name:`주의`,args:{status:`warning`,title:`일부 데이터만 표시됩니다`,description:`설비 3대의 데이터가 늦게 들어오고 있습니다.`}},m=[`Playground`,`WithAction`,`TitleOnly`,`Warning`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "Playground"
}`,...u.parameters?.docs?.source},description:{story:`모든 Props를 직접 바꿔 볼 수 있습니다.`,...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "Action",
  args: {
    status: 'error',
    title: '연결이 끊겼습니다',
    description: '네트워크를 확인한 뒤 다시 시도하세요.',
    action: <Button variant="tertiary" appearance="outline" size="xs">\r
        재시도\r
      </Button>
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "Title Only",
  args: {
    status: 'success',
    title: '저장했습니다',
    description: undefined
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: '주의',
  args: {
    status: 'warning',
    title: '일부 데이터만 표시됩니다',
    description: '설비 3대의 데이터가 늦게 들어오고 있습니다.'
  }
}`,...p.parameters?.docs?.source},description:{story:"작업은 계속할 수 있지만 확인이 필요할 때 씁니다. 작업을 막는 문제는 오류(`error`)로 알립니다.",...p.parameters?.docs?.description}}}})))()}h();export{u as Playground,f as TitleOnly,p as Warning,d as WithAction,m as __namedExportsOrder,l as default};