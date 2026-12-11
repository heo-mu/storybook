import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{p as t,r as n,w as r,y as i}from"./blocks-XJwmpuIs.js";import{t as a}from"./jsx-runtime-MKhVqBIO.js";import{i as o,r as s}from"./react-DITjJg24.js";import{n as c,t as l}from"./Loading-B9VTP-C9.js";import{bn as u,n as d,r as f,vn as p,xn as m,yn as h}from"./iframe-C7glEa0_.js";import{r as g,t as _}from"./UsageGuidelines-xA3YIKGk.js";import{i as v,n as y,r as b}from"./FileUploader.showcase.stories-9OdGT-F2.js";function x(e){let r={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...o(),...e.components};return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(t,{title:`Components/FileUploader/Usage`,id:`components-fileuploader-usage`,name:`Docs`}),`
`,(0,C.jsx)(r.h1,{id:`fileuploader`,children:`FileUploader`}),`
`,(0,C.jsx)(r.p,{children:`드래그 앤 드롭 또는 파일 선택 창으로 파일을 받습니다. 선택한 파일은 FileUploaderItem으로 표시합니다.`}),`
`,(0,C.jsx)(n,{of:y}),`
`,(0,C.jsx)(_,{names:[`file-uploader`]}),`
`,(0,C.jsx)(r.h2,{id:`사용-시점`,children:`사용 시점`}),`
`,(0,C.jsxs)(r.table,{children:[(0,C.jsx)(r.thead,{children:(0,C.jsxs)(r.tr,{children:[(0,C.jsx)(r.th,{children:`컴포넌트`}),(0,C.jsx)(r.th,{children:`쓰임`})]})}),(0,C.jsxs)(r.tbody,{children:[(0,C.jsxs)(r.tr,{children:[(0,C.jsx)(r.td,{children:(0,C.jsx)(r.code,{children:`FileUploader`})}),(0,C.jsx)(r.td,{children:`파일을 끌어다 놓거나 파일 선택 창에서 고르는 영역`})]}),(0,C.jsxs)(r.tr,{children:[(0,C.jsx)(r.td,{children:(0,C.jsx)(r.code,{children:`FileUploaderItem`})}),(0,C.jsx)(r.td,{children:`고른 파일 하나를 목록에 보여 주는 줄. 삭제 · 다운로드 버튼이나 업로드 중 표시가 붙습니다`})]}),(0,C.jsxs)(r.tr,{children:[(0,C.jsx)(r.td,{children:(0,C.jsx)(r.code,{children:`Loading`})}),(0,C.jsx)(r.td,{children:`불러오거나 처리하는 중임을 알리는 회전 표시`})]})]})]}),`
`,(0,C.jsx)(r.h2,{id:`종류`,children:`종류`}),`
`,(0,C.jsxs)(r.ul,{children:[`
`,(0,C.jsxs)(r.li,{children:[(0,C.jsx)(r.code,{children:`FileUploader`}),`는 제목 `,(0,C.jsx)(r.code,{children:`title`}),`과 안내 문구 `,(0,C.jsx)(r.code,{children:`helperText`}),`(허용 형식 · 크기 제한 등)를 보여 줍니다.`]}),`
`,(0,C.jsxs)(r.li,{children:[`제목을 지정하지 않으면 "파일을 끌어다 놓거나 선택하세요"가 보입니다. 업로드 아이콘은 `,(0,C.jsx)(r.code,{children:`showIcon`}),`으로 숨길 수 있습니다.`]}),`
`,(0,C.jsxs)(r.li,{children:[(0,C.jsx)(r.code,{children:`Loading`}),`은 `,(0,C.jsx)(r.code,{children:`size`}),`(`,(0,C.jsx)(r.code,{children:`md`}),` · `,(0,C.jsx)(r.code,{children:`sm`}),`)로 크기를 고르고, `,(0,C.jsx)(r.code,{children:`label`}),`로 아래에 글자를 붙입니다.`]}),`
`]}),`
`,(0,C.jsxs)(r.p,{children:[(0,C.jsx)(r.code,{children:`FileUploaderItem`}),`은 `,(0,C.jsx)(r.code,{children:`status`}),`에 따라 오른쪽 끝이 바뀝니다.`]}),`
`,(0,C.jsxs)(r.table,{children:[(0,C.jsx)(r.thead,{children:(0,C.jsxs)(r.tr,{children:[(0,C.jsx)(r.th,{children:(0,C.jsx)(r.code,{children:`status`})}),(0,C.jsx)(r.th,{children:`모양`})]})}),(0,C.jsxs)(r.tbody,{children:[(0,C.jsxs)(r.tr,{children:[(0,C.jsxs)(r.td,{children:[(0,C.jsx)(r.code,{children:`completed`}),` (기본)`]}),(0,C.jsxs)(r.td,{children:[`"삭제" 버튼 — 누르면 `,(0,C.jsx)(r.code,{children:`onRemove`})]})]}),(0,C.jsxs)(r.tr,{children:[(0,C.jsx)(r.td,{children:(0,C.jsx)(r.code,{children:`uploading`})}),(0,C.jsx)(r.td,{children:`회전하는 로딩 표시`})]}),(0,C.jsxs)(r.tr,{children:[(0,C.jsx)(r.td,{children:(0,C.jsx)(r.code,{children:`download`})}),(0,C.jsxs)(r.td,{children:[`"다운로드" 버튼 — 누르면 `,(0,C.jsx)(r.code,{children:`onDownload`})]})]}),(0,C.jsxs)(r.tr,{children:[(0,C.jsx)(r.td,{children:(0,C.jsx)(r.code,{children:`error`})}),(0,C.jsxs)(r.td,{children:[`업로드 실패 — 파일 정보(`,(0,C.jsx)(r.code,{children:`fileInfo`}),`)가 오류 색으로 바뀌고 "삭제" 버튼은 그대로 — 누르면 `,(0,C.jsx)(r.code,{children:`onRemove`})]})]})]})]}),`
`,(0,C.jsx)(r.h2,{id:`상태`,children:`상태`}),`
`,(0,C.jsx)(n,{of:b}),`
`,(0,C.jsxs)(r.ul,{children:[`
`,(0,C.jsx)(r.li,{children:`마우스를 올리거나 누르면 업로드 영역의 모양이 바뀝니다.`}),`
`,(0,C.jsx)(r.li,{children:`파일을 영역 위로 끌어오면 놓을 수 있다는 모양으로 바뀝니다.`}),`
`,(0,C.jsxs)(r.li,{children:[(0,C.jsx)(r.code,{children:`disabled`}),`이면 Figma Disabled 상태로 보입니다 — 배경 `,(0,C.jsx)(r.code,{children:`surface/container`}),`, 점선 테두리 `,(0,C.jsx)(r.code,{children:`border/disabled`}),`, 제목 `,(0,C.jsx)(r.code,{children:`text/inactive`}),`(안내 문구는 `,(0,C.jsx)(r.code,{children:`text/tertiary`}),`, 아이콘 색은 그대로, 흐림 효과 없음).
누를 수 없고 Tab 순서에서 빠지며, 파일을 끌어다 놓으면 "놓을 수 없음" 커서가 보이고 받지 않습니다(브라우저가 파일을 여는 기본 동작도 막습니다).`]}),`
`,(0,C.jsx)(r.li,{children:`키보드 포커스를 받으면 포커스 테두리가 보입니다.`}),`
`,(0,C.jsx)(r.li,{children:`긴 파일 이름은 말줄임표(…)로 줄여 보여 줍니다.`}),`
`]}),`
`,(0,C.jsx)(r.h2,{id:`사용-예시`,children:`사용 예시`}),`
`,(0,C.jsx)(i,{language:`tsx`,code:`import { FileUploader, FileUploaderItem } from '@jhsolution0408/platform-design-system';

const [files, setFiles] = useState<Upload[]>([]);

<FileUploader
helperText="PDF, HWP, DOCX, JPG, PNG · 파일당 10 MB · 최대 5개"
accept=".pdf,.hwp,.docx,.jpg,.png"
multiple
onFilesSelected={(picked) => startUpload(picked)}
/>

{files.map((f) => (
<FileUploaderItem
  key={f.id}
  fileName={f.name}
  fileInfo={f.failed ? \`\${f.size} · 업로드 실패\` : f.done ? \`\${f.size} · 업로드 완료\` : \`\${f.size} · 업로드 중\`}
  status={f.failed ? 'error' : f.done ? 'completed' : 'uploading'}
  onRemove={() => remove(f.id)}
/>
))}`}),`
`,(0,C.jsxs)(r.ul,{children:[`
`,(0,C.jsxs)(r.li,{children:[`선택 창에서 고른 파일과 끌어다 놓은 파일 모두 `,(0,C.jsx)(r.code,{children:`accept`}),`에 맞는 것만 `,(0,C.jsx)(r.code,{children:`onFilesSelected`}),`로 전달됩니다.`]}),`
`,(0,C.jsxs)(r.li,{children:[(0,C.jsx)(r.code,{children:`multiple`}),`이 아니면 첫 파일 하나만 전달됩니다.`]}),`
`,(0,C.jsx)(r.li,{children:`파일 크기 · 개수 검사와 실제 업로드는 사용하는 화면에서 처리합니다.`}),`
`,(0,C.jsxs)(r.li,{children:[`업로드에 실패한 파일은 목록에 남겨 `,(0,C.jsx)(r.code,{children:`status="error"`}),`로 보여 주고, `,(0,C.jsx)(r.code,{children:`fileInfo`}),`에 실패 이유를 적습니다(예: "24 MB · 파일당 10 MB를 넘어 업로드 실패").`]}),`
`]}),`
`,(0,C.jsx)(r.h2,{id:`접근성`,children:`접근성`}),`
`,(0,C.jsxs)(r.ul,{children:[`
`,(0,C.jsxs)(r.li,{children:[`업로드 영역은 버튼입니다. Enter · Space로도 파일 선택 창을 엽니다. `,(0,C.jsx)(r.code,{children:`disabled`}),`이면 버튼과 숨은 파일 입력이 모두 비활성이라 선택 창이 열리지 않습니다.`]}),`
`,(0,C.jsxs)(r.li,{children:[`화면 낭독기는 `,(0,C.jsx)(r.code,{children:`helperText`}),`를 업로드 영역의 설명으로 함께 읽습니다.`]}),`
`,(0,C.jsxs)(r.li,{children:[`"삭제" · "다운로드" 버튼은 파일 이름을 설명으로 함께 읽어, 어느 파일의 버튼인지 구분됩니다. 업로드에 실패한 파일(`,(0,C.jsx)(r.code,{children:`error`}),`)의 "삭제" 버튼은 실패 이유도 함께 읽습니다.`]}),`
`,(0,C.jsxs)(r.li,{children:[(0,C.jsx)(r.code,{children:`Loading`}),`은 화면 낭독기가 `,(0,C.jsx)(r.code,{children:`label`}),`을 읽습니다. `,(0,C.jsx)(r.code,{children:`label`}),`이 없으면 `,(0,C.jsx)(r.code,{children:`aria-label`}),`로 이름을 붙이고, 그것도 없으면 "로딩 중"으로 읽습니다.`]}),`
`,(0,C.jsx)(r.li,{children:`기기에서 움직임 줄이기를 켜면 로딩 표시가 더 천천히 돕니다.`}),`
`]}),`
`,(0,C.jsx)(r.h2,{id:`props`,children:`Props`}),`
`,(0,C.jsx)(r.h3,{id:`fileuploader-1`,children:`FileUploader`}),`
`,(0,C.jsx)(d,{of:u}),`
`,(0,C.jsx)(r.h3,{id:`fileuploaderitem`,children:`FileUploaderItem`}),`
`,(0,C.jsx)(d,{of:p}),`
`,(0,C.jsx)(r.h3,{id:`loading`,children:`Loading`}),`
`,(0,C.jsx)(d,{of:l})]})}function S(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,C.jsx)(t,{...e,children:(0,C.jsx)(x,{...e})}):x(e)}var C;function w(){return(w=e((()=>{C=a(),s(),r(),f(),v(),m(),h(),c(),g()})))()}w();export{S as default};