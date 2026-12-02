import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-CkfmTWDH.js";import{i as n,r}from"./react-DITjJg24.js";import{c as i,l as a,n as o,r as s,u as c}from"./blocks-3vmpHj2W.js";import{r as l,t as u}from"./UsageGuidelines-RTp2rEGA.js";import{n as d,t as f}from"./FileUploader-CgM_YFVP.js";import{n as p,t as m}from"./Loading-vqsz6vh0.js";import{n as h,t as g}from"./FileUploaderItem-1k5DYVjU.js";import{i as _,n as v,r as y}from"./FileUploader.showcase.stories-QU1s6hsh.js";function b(e){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...n(),...e.components};return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(i,{title:`Components/FileUploader/Usage`,id:`components-fileuploader-usage`,name:`Docs`}),`
`,(0,S.jsx)(t.h1,{id:`fileuploader`,children:`FileUploader`}),`
`,(0,S.jsx)(t.p,{children:`드래그 앤 드롭 또는 파일 선택 창으로 파일을 받습니다. 선택한 파일은 FileUploaderItem으로 표시합니다.`}),`
`,(0,S.jsx)(s,{of:v}),`
`,(0,S.jsx)(u,{names:[`file-uploader`]}),`
`,(0,S.jsx)(t.h2,{id:`사용-시점`,children:`사용 시점`}),`
`,(0,S.jsxs)(t.table,{children:[(0,S.jsx)(t.thead,{children:(0,S.jsxs)(t.tr,{children:[(0,S.jsx)(t.th,{children:`컴포넌트`}),(0,S.jsx)(t.th,{children:`쓰임`})]})}),(0,S.jsxs)(t.tbody,{children:[(0,S.jsxs)(t.tr,{children:[(0,S.jsx)(t.td,{children:(0,S.jsx)(t.code,{children:`FileUploader`})}),(0,S.jsx)(t.td,{children:`파일을 끌어다 놓거나 파일 선택 창에서 고르는 영역`})]}),(0,S.jsxs)(t.tr,{children:[(0,S.jsx)(t.td,{children:(0,S.jsx)(t.code,{children:`FileUploaderItem`})}),(0,S.jsx)(t.td,{children:`고른 파일 하나를 목록에 보여 주는 줄. 삭제 · 다운로드 버튼이나 업로드 중 표시가 붙습니다`})]}),(0,S.jsxs)(t.tr,{children:[(0,S.jsx)(t.td,{children:(0,S.jsx)(t.code,{children:`Loading`})}),(0,S.jsx)(t.td,{children:`불러오거나 처리하는 중임을 알리는 회전 표시`})]})]})]}),`
`,(0,S.jsx)(t.h2,{id:`종류`,children:`종류`}),`
`,(0,S.jsxs)(t.ul,{children:[`
`,(0,S.jsxs)(t.li,{children:[(0,S.jsx)(t.code,{children:`FileUploader`}),`는 제목 `,(0,S.jsx)(t.code,{children:`title`}),`과 안내 문구 `,(0,S.jsx)(t.code,{children:`helperText`}),`(허용 형식 · 크기 제한 등)를 보여 줍니다.`]}),`
`,(0,S.jsxs)(t.li,{children:[`제목을 지정하지 않으면 "파일을 끌어다 놓거나 선택하세요"가 보입니다. 업로드 아이콘은 `,(0,S.jsx)(t.code,{children:`showIcon`}),`으로 숨길 수 있습니다.`]}),`
`,(0,S.jsxs)(t.li,{children:[(0,S.jsx)(t.code,{children:`Loading`}),`은 `,(0,S.jsx)(t.code,{children:`size`}),`(`,(0,S.jsx)(t.code,{children:`md`}),` · `,(0,S.jsx)(t.code,{children:`sm`}),`)로 크기를 고르고, `,(0,S.jsx)(t.code,{children:`label`}),`로 아래에 글자를 붙입니다.`]}),`
`]}),`
`,(0,S.jsxs)(t.p,{children:[(0,S.jsx)(t.code,{children:`FileUploaderItem`}),`은 `,(0,S.jsx)(t.code,{children:`status`}),`에 따라 오른쪽 끝이 바뀝니다.`]}),`
`,(0,S.jsxs)(t.table,{children:[(0,S.jsx)(t.thead,{children:(0,S.jsxs)(t.tr,{children:[(0,S.jsx)(t.th,{children:(0,S.jsx)(t.code,{children:`status`})}),(0,S.jsx)(t.th,{children:`모양`})]})}),(0,S.jsxs)(t.tbody,{children:[(0,S.jsxs)(t.tr,{children:[(0,S.jsxs)(t.td,{children:[(0,S.jsx)(t.code,{children:`completed`}),` (기본)`]}),(0,S.jsxs)(t.td,{children:[`"삭제" 버튼 — 누르면 `,(0,S.jsx)(t.code,{children:`onRemove`})]})]}),(0,S.jsxs)(t.tr,{children:[(0,S.jsx)(t.td,{children:(0,S.jsx)(t.code,{children:`uploading`})}),(0,S.jsx)(t.td,{children:`회전하는 로딩 표시`})]}),(0,S.jsxs)(t.tr,{children:[(0,S.jsx)(t.td,{children:(0,S.jsx)(t.code,{children:`download`})}),(0,S.jsxs)(t.td,{children:[`"다운로드" 버튼 — 누르면 `,(0,S.jsx)(t.code,{children:`onDownload`})]})]}),(0,S.jsxs)(t.tr,{children:[(0,S.jsx)(t.td,{children:(0,S.jsx)(t.code,{children:`error`})}),(0,S.jsxs)(t.td,{children:[`업로드 실패 — 파일 정보(`,(0,S.jsx)(t.code,{children:`fileInfo`}),`)가 오류 색으로 바뀌고 "삭제" 버튼은 그대로 — 누르면 `,(0,S.jsx)(t.code,{children:`onRemove`})]})]})]})]}),`
`,(0,S.jsx)(t.h2,{id:`상태`,children:`상태`}),`
`,(0,S.jsx)(s,{of:y}),`
`,(0,S.jsxs)(t.ul,{children:[`
`,(0,S.jsx)(t.li,{children:`마우스를 올리거나 누르면 업로드 영역의 모양이 바뀝니다.`}),`
`,(0,S.jsx)(t.li,{children:`파일을 영역 위로 끌어오면 놓을 수 있다는 모양으로 바뀝니다.`}),`
`,(0,S.jsxs)(t.li,{children:[(0,S.jsx)(t.code,{children:`disabled`}),`이면 Figma Disabled 상태로 보입니다 — 배경 `,(0,S.jsx)(t.code,{children:`surface/container`}),`, 점선 테두리 `,(0,S.jsx)(t.code,{children:`border/disabled`}),`, 제목 `,(0,S.jsx)(t.code,{children:`text/inactive`}),`(안내 문구는 `,(0,S.jsx)(t.code,{children:`text/tertiary`}),`, 아이콘 색은 그대로, 흐림 효과 없음).
누를 수 없고 Tab 순서에서 빠지며, 파일을 끌어다 놓으면 "놓을 수 없음" 커서가 보이고 받지 않습니다(브라우저가 파일을 여는 기본 동작도 막습니다).`]}),`
`,(0,S.jsx)(t.li,{children:`키보드 포커스를 받으면 포커스 테두리가 보입니다.`}),`
`,(0,S.jsx)(t.li,{children:`긴 파일 이름은 말줄임표(…)로 줄여 보여 줍니다.`}),`
`]}),`
`,(0,S.jsx)(t.h2,{id:`사용-예시`,children:`사용 예시`}),`
`,(0,S.jsx)(a,{language:`tsx`,code:`import { FileUploader, FileUploaderItem } from '@jhsolution0408/platform-design-system';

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
`,(0,S.jsxs)(t.ul,{children:[`
`,(0,S.jsxs)(t.li,{children:[`선택 창에서 고른 파일과 끌어다 놓은 파일 모두 `,(0,S.jsx)(t.code,{children:`accept`}),`에 맞는 것만 `,(0,S.jsx)(t.code,{children:`onFilesSelected`}),`로 전달됩니다.`]}),`
`,(0,S.jsxs)(t.li,{children:[(0,S.jsx)(t.code,{children:`multiple`}),`이 아니면 첫 파일 하나만 전달됩니다.`]}),`
`,(0,S.jsx)(t.li,{children:`파일 크기 · 개수 검사와 실제 업로드는 사용하는 화면에서 처리합니다.`}),`
`,(0,S.jsxs)(t.li,{children:[`업로드에 실패한 파일은 목록에 남겨 `,(0,S.jsx)(t.code,{children:`status="error"`}),`로 보여 주고, `,(0,S.jsx)(t.code,{children:`fileInfo`}),`에 실패 이유를 적습니다(예: "24 MB · 파일당 10 MB를 넘어 업로드 실패").`]}),`
`]}),`
`,(0,S.jsx)(t.h2,{id:`접근성`,children:`접근성`}),`
`,(0,S.jsxs)(t.ul,{children:[`
`,(0,S.jsxs)(t.li,{children:[`업로드 영역은 버튼입니다. Enter · Space로도 파일 선택 창을 엽니다. `,(0,S.jsx)(t.code,{children:`disabled`}),`이면 버튼과 숨은 파일 입력이 모두 비활성이라 선택 창이 열리지 않습니다.`]}),`
`,(0,S.jsxs)(t.li,{children:[`화면 낭독기는 `,(0,S.jsx)(t.code,{children:`helperText`}),`를 업로드 영역의 설명으로 함께 읽습니다.`]}),`
`,(0,S.jsxs)(t.li,{children:[`"삭제" · "다운로드" 버튼은 파일 이름을 설명으로 함께 읽어, 어느 파일의 버튼인지 구분됩니다. 업로드에 실패한 파일(`,(0,S.jsx)(t.code,{children:`error`}),`)의 "삭제" 버튼은 실패 이유도 함께 읽습니다.`]}),`
`,(0,S.jsxs)(t.li,{children:[(0,S.jsx)(t.code,{children:`Loading`}),`은 화면 낭독기가 `,(0,S.jsx)(t.code,{children:`label`}),`을 읽습니다. `,(0,S.jsx)(t.code,{children:`label`}),`이 없으면 `,(0,S.jsx)(t.code,{children:`aria-label`}),`로 이름을 붙이고, 그것도 없으면 "로딩 중"으로 읽습니다.`]}),`
`,(0,S.jsx)(t.li,{children:`기기에서 움직임 줄이기를 켜면 로딩 표시가 더 천천히 돕니다.`}),`
`]}),`
`,(0,S.jsx)(t.h2,{id:`props`,children:`Props`}),`
`,(0,S.jsx)(t.h3,{id:`fileuploader-1`,children:`FileUploader`}),`
`,(0,S.jsx)(o,{of:f}),`
`,(0,S.jsx)(t.h3,{id:`fileuploaderitem`,children:`FileUploaderItem`}),`
`,(0,S.jsx)(o,{of:g}),`
`,(0,S.jsx)(t.h3,{id:`loading`,children:`Loading`}),`
`,(0,S.jsx)(o,{of:m})]})}function x(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,S.jsx)(t,{...e,children:(0,S.jsx)(b,{...e})}):b(e)}var S;function C(){return(C=e((()=>{S=t(),r(),c(),_(),d(),h(),p(),l()})))()}C();export{x as default};