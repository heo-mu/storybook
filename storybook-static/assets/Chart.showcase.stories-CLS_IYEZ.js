import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{n}from"./iframe-Cz1xIMnm.js";import{n as r,t as i}from"./Button-DWR4XzVX.js";import{a,i as o,n as s,o as ee,r as te,t as c}from"./Chart-fTZBbu62.js";function l({name:e,...t}){let n=K(e);return(0,h.jsx)(c,{"aria-label":e,style:{width:n.width},...n.props,...t})}function u({children:e}){let[t,n]=(0,m.useState)(0);return(0,h.jsxs)(`div`,{style:{display:`grid`,gap:16,justifyItems:`start`},children:[(0,h.jsx)(i,{size:`sm`,variant:`secondary`,onClick:()=>n(e=>e+1),children:`다시 그리기`}),(0,h.jsx)(`div`,{"data-round":t,style:{display:`grid`,gap:32,justifyItems:`start`},children:e},t)]})}function d(e){let t=e.getAttribute(`data-type`)===`bar-horizontal`,n=[];return new Promise(r=>{let i=()=>{let a=e.querySelector(`clipPath rect`),o=e.querySelector(`.ds-chart__bar, .ds-chart__line`);n.push({phase:e.getAttribute(`data-entrance`),hidden:!!o&&getComputedStyle(o).visibility===`hidden`,sizes:[...e.querySelectorAll(`.ds-chart__bar`)].map(e=>t?e.getBBox().width:e.getBBox().height),reveal:a?a.width.animVal.value/(Number(e.querySelector(`.ds-chart__svg`).getAttribute(`width`))-a.x.baseVal.value):null}),n[n.length-1].phase===`done`?r(n):requestAnimationFrame(i)};i()})}async function f(e,t){let n=e.filter(e=>e.phase===`running`),r=e[e.length-1];if(await g(e.filter(e=>e.phase===`pending`).every(e=>e.hidden)).toBe(!0),await g(n.length).toBeGreaterThan(5),r.sizes.length){for(let e=0;e<r.sizes.length;e++){let t=n.map(t=>t.sizes[e]);await g(t[0]).toBeLessThanOrEqual(r.sizes[e]*.25),await g(t.every((e,n)=>n===0||e>=t[n-1]-.001)).toBe(!0),await g(Math.max(...t)).toBeLessThanOrEqual(r.sizes[e]+.001)}let e=r.sizes.map((e,t)=>n.findIndex(e=>e.sizes[t]>.5)),i=n=>Math.min(...e.slice(n*t,(n+1)*t).map(e=>e<0?1/0:e));for(let e=1;e<r.sizes.length/t;e++)await g(i(e)).toBeGreaterThanOrEqual(i(e-1));await g(i(r.sizes.length/t-1)).toBeGreaterThan(i(0))}else{let e=n.map(e=>e.reveal??1);await g(e[0]).toBeLessThan(.3),await g(e.every((t,n)=>n===0||t>=e[n-1]-1e-6)).toBe(!0),await g(r.reveal).toBeNull()}}async function p(e,t){let n=Number(e.querySelector(`[data-round]`).getAttribute(`data-round`))+1;await t.click(v(e).getByRole(`button`,{name:`다시 그리기`})),await _(()=>g(e.querySelector(`[data-round="${n}"] .ds-chart__svg`)).not.toBeNull());let r=[...e.querySelectorAll(`[data-round="${n}"] .ds-chart`)],i=r.map(d);for(let e of r)e.getAttribute(`data-entrance`)===`pending`&&(e.scrollIntoView({block:`center`}),await new Promise(e=>setTimeout(e,50)));let a=await Promise.all(i);for(let[e,t]of a.entries())await f(t,r[e].getAttribute(`data-group`)===`yes`?2:1);window.scrollTo(0,0)}var m,h,g,ne,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$,re;function ie(){return(ie=e((()=>{m=t(),r(),s(),ee(),o(),h=n(),{expect:g,fn:ne,waitFor:_,within:v}=__STORYBOOK_MODULE_TEST__,y={title:`Components/Chart/Gallery`,id:`components-chart-showcase`,tags:[`!manifest`],parameters:{controls:{disable:!0}}},b=[`101동`,`102동`,`103동`,`104동`,`105동`],x=[`10.07`,`10.08`,`10.09`,`10.10`,`10.11`,`10.12`,`10.13`],S=[`6월`,`7월`,`8월`,`9월`,`10월`],C=[0,100,200,300,400],w=[0,60,120,180,240],T={yAxisLabel:`Y축: 전력 사용량 (kWh)`,xAxisLabel:`X축: 동별 구분`},E={yAxisLabel:`Y축: 동별 구분`,xAxisLabel:`X축: 전력 사용량 (kWh)`},D={yAxisLabel:`Y축: 전력 사용량 (kWh)`,xAxisLabel:`X축: 날짜 (월.일)`},O=[{name:`Type=Line, Style=Default, Group=yes`,width:984,hover:4,props:{type:`line`,...D,categories:x,ticks:w,series:[{label:`전기`,data:[140.3337,194.4758,132.0042,185.5513,159.3727,218.8696,218.8696]},{label:`가스`,data:[175,185,171,199,205,209,216]}]}},{name:`Type=Line, Style=Default, Group=no`,width:984,hover:4,props:{type:`line`,...D,categories:x,ticks:w,series:[{label:`전기`,data:[140.3337,194.4758,132.0042,185.5513,159.3727,218.8696,218.8696]}]}},{name:`Type=Bar Horizontal, Style=Default, Group=no`,width:600,hover:1,props:{type:`bar-horizontal`,...E,categories:b,ticks:C,series:[{label:`유형`,data:[364.9124,323.7883,301.7372,251.4526,319.7883]}]}},{name:`Type=Bar Horizontal, Style=Default, Group=yes`,width:600,hover:1,props:{type:`bar-horizontal`,...E,categories:b,ticks:C,series:[{label:`유형`,data:[331.5036,289.1679,255.5474,276.4307,289.2482]},{label:`유형`,data:[367.1825,319.7372,283.0511,306.1825,320.3796]}]}},{name:`Type=Bar Vertical, Style=Default, Group=yes`,width:600,hover:3,props:{type:`bar-vertical`,...T,categories:b,ticks:C,series:[{label:`유형`,data:[320.2326,264.9302,301.2093,304.6744,384]},{label:`유형`,data:[330.2326,273.2093,310.6279,314.186,396]}]}},{name:`Type=Bar Vertical, Style=Default, Group=no`,width:600,hover:3,props:{type:`bar-vertical`,...T,categories:b,ticks:C,series:[{label:`유형`,data:[320.2326,264.9302,301.2093,304.6744,384]}]}},{name:`Type=Line, Style=Simple, Group=no`,width:320,hover:4,props:{type:`line`,variant:`simple`,categories:x.slice(0,5),series:[{label:`전기`,data:[83.0725,161,142.8,224,165.095]}]}},{name:`Type=Line, Style=Simple, Group=yes`,width:320,hover:4,props:{type:`line`,variant:`simple`,categories:x.slice(0,5),series:[{label:`전기`,data:[83.0725,161,142.8,224,165.095]},{label:`가스`,data:[97.0725,128.8,84.35,175,194.4075]}]}},{name:`Type=Bar Vertical, Style=Simple, Group=no`,width:320,hover:4,props:{type:`bar-vertical`,variant:`simple`,categories:S,series:[{label:`이번달`,data:[148,198,136,224,184]}]}},{name:`Type=Bar Vertical, Style=Simple, Group=yes`,width:320,hover:4,props:{type:`bar-vertical`,variant:`simple`,categories:S,series:[{label:`이번달`,data:[148,198,136,224,184]},{label:`저번달`,data:[170,185,168,204,212]}]}},{name:`Type=Bar Horizontal, Style=Simple, Group=no`,width:320,hover:3,props:{type:`bar-horizontal`,variant:`simple`,categories:S.slice(1),series:[{label:`이번달`,data:[198,136,224,184]}]}},{name:`Type=Bar Horizontal, Style=Simple, Group=yes`,width:320,hover:3,props:{type:`bar-horizontal`,variant:`simple`,categories:S.slice(1),series:[{label:`이번달`,data:[198,136,224,184]},{label:`저번달`,data:[185,168,204,212]}]}}],k=O.flatMap(({name:e,width:t,hover:n,props:r})=>[{name:`${e}, State=Default`,width:t,props:r},{name:`${e}, State=Hover`,width:t,props:{...r,activeIndex:n}},...r.type!==`line`||e===`Type=Line, Style=Default, Group=yes`?[{name:`${e}, State=Highlighted`,width:t,props:{...r,highlightedIndex:n}}]:[]]),A={name:`Variants`,play:async({canvasElement:e})=>{await _(()=>g(e.querySelectorAll(`.ds-chart__bar`).length).toBeGreaterThan(0));for(let t of e.querySelectorAll(`.ds-chart`)){let e=t.getAttribute(`data-state`),n=t.getAttribute(`data-type`)===`line`;if(!n){let e=[...t.querySelectorAll(`.ds-chart__bar`)].map(e=>e.getAttribute(`data-color`));await g(e.every(e=>e===`brand`||e===`compare`)).toBe(!0)}e===`highlighted`?(await g(t.querySelector(`.ds-chart__highlight`)).not.toBeNull(),await g(t.querySelector(`.ds-chart__tooltip`)).toBeNull(),n&&await g(t.querySelector(`.ds-chart__point[data-current]`)).toBeNull()):e==="default"&&await g(t.querySelector(`.ds-chart__highlight`)).toBeNull()}},render:()=>(0,h.jsx)(`div`,{style:{display:`grid`,gap:40,justifyItems:`start`},children:k.map(({name:e,width:t,props:n})=>(0,h.jsx)(c,{"data-figma":e,"aria-label":e,style:{width:t},...n},e))})},j={name:`Parts`,render:()=>(0,h.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(4, 120px)`,columnGap:40,alignItems:`start`,justifyItems:`start`},children:[(0,h.jsx)(a,{"data-figma":`legend:Type=Line`,type:`line`,children:`유형`}),(0,h.jsx)(a,{"data-figma":`legend:Type=Dash Line`,type:`dash-line`,children:`유형`}),(0,h.jsx)(a,{"data-figma":`legend:Type=Bar`,type:`bar`,children:`유형`}),(0,h.jsx)(te,{"data-figma":`tooltip:chart-tooltip`,title:`yyyy년 mm월 dd일`,items:[{label:`유형`,value:`1.025`,color:`brand`},{label:`유형`,value:`1.025`,color:`compare`}]})]})},M={name:`Interaction`,args:{onActiveIndexChange:ne()},render:e=>(0,h.jsx)(c,{style:{width:600},"aria-label":`동별 전력 사용량`,type:`bar-vertical`,...T,categories:b,series:[{label:`조회 기간`,data:[320,265,301,305,384]},{label:`이전 기간`,data:[330,273,311,314,396]}],onActiveIndexChange:e.onActiveIndexChange}),play:async({args:e,canvas:t,canvasElement:n,userEvent:r,step:i})=>{let a=t.getByRole(`group`,{name:`차트 항목: 화살표 키로 값 확인`});await i(`keyboard`,async()=>{await r.tab(),await g(a).toHaveFocus(),await r.keyboard(`{ArrowRight}`),await g(e.onActiveIndexChange).toHaveBeenLastCalledWith(0),await g(t.getByText(`101동: 조회 기간 320, 이전 기간 330`)).toBeInTheDocument(),await g(document.querySelector(`.ds-chart__tooltip`)).toHaveTextContent(`101동조회 기간320이전 기간330`),await r.keyboard(`{End}`),await g(e.onActiveIndexChange).toHaveBeenLastCalledWith(4),await r.keyboard(`{ArrowRight}`),await g(e.onActiveIndexChange).toHaveBeenLastCalledWith(4),await r.keyboard(`{Escape}`),await g(e.onActiveIndexChange).toHaveBeenLastCalledWith(null),await g(document.querySelector(`.ds-chart__tooltip`)).toBeNull()}),await i(`pointer`,async()=>{let t=a.getBoundingClientRect();await r.pointer({target:a,coords:{clientX:t.left+44+3*114.4+49,clientY:t.top+100}}),await _(()=>g(e.onActiveIndexChange).toHaveBeenLastCalledWith(3)),await g(n.querySelector(`.ds-chart__highlight`)).not.toBeNull(),await r.unhover(a),await _(()=>g(e.onActiveIndexChange).toHaveBeenLastCalledWith(null))}),await i(`the value-label column is not part of the hover area`,async()=>{let t=a.getBoundingClientRect();await r.pointer({target:a,coords:{clientX:t.left+44+49,clientY:t.top+100}}),await _(()=>g(e.onActiveIndexChange).toHaveBeenLastCalledWith(0)),await r.pointer({target:a,coords:{clientX:t.left+10,clientY:t.top+100}}),await _(()=>g(e.onActiveIndexChange).toHaveBeenLastCalledWith(null)),await g(document.querySelector(`.ds-chart__tooltip`)).toBeNull(),await r.unhover(a)}),await i(`touch: a tap shows the category until a press outside the plot`,async()=>{let t=a.getBoundingClientRect();await r.pointer({keys:`[TouchA]`,target:a,coords:{clientX:t.left+44+228.8+49,clientY:t.top+100}}),await _(()=>g(e.onActiveIndexChange).toHaveBeenLastCalledWith(2)),await g(document.querySelector(`.ds-chart__tooltip`)).toHaveTextContent(`103동`),await r.pointer({keys:`[TouchA]`,target:n.ownerDocument.body,coords:{clientX:5,clientY:5}}),await _(()=>g(e.onActiveIndexChange).toHaveBeenLastCalledWith(null)),await g(document.querySelector(`.ds-chart__tooltip`)).toBeNull()})}},N={name:`Simple Interaction`,render:()=>(0,h.jsx)(c,{style:{width:320},"aria-label":`월별 사용량`,type:`bar-vertical`,variant:`simple`,categories:S,series:[{label:`사용량`,data:[148,198,136,224,184]},{label:`비교 기간`,data:[170,185,168,204,212]}]}),play:async({canvas:e,canvasElement:t,userEvent:n})=>{let r=e.getByRole(`group`,{name:`차트 항목: 화살표 키로 값 확인`});await n.tab(),await g(r).toHaveFocus(),await n.keyboard(`{End}`),await g(e.getByText(`10월: 사용량 184, 비교 기간 212`)).toBeInTheDocument(),await g(t.querySelector(`.ds-chart__highlight`)).not.toBeNull();let i=document.querySelector(`.ds-chart__tooltip`);await g(i).toHaveTextContent(`10월사용량184비교 기간212`);let a=[...i.querySelectorAll(`.ds-chart-tooltip__indicator`)].map(e=>getComputedStyle(e).getPropertyValue(`--_c`).trim()),o=e=>getComputedStyle(document.documentElement).getPropertyValue(e).trim();await g(a).toEqual([o(`--colors-chart-bar-primary-gradient-start-default`),o(`--colors-chart-bar-compare-gradient-start-default`)]),await g(a.every(Boolean)).toBe(!0),await n.keyboard(`{Escape}`),await g(document.querySelector(`.ds-chart__tooltip`)).toBeNull()}},P={name:`Accessibility`,render:()=>(0,h.jsx)(c,{style:{width:320},"aria-label":`월별 사용량`,type:`bar-vertical`,variant:`simple`,categories:S,series:[{label:`사용량`,data:[148,198,136,224,184]}]}),play:async({canvas:e})=>{await g(e.getByRole(`figure`,{name:`월별 사용량`})).toBeInTheDocument();let t=e.getByRole(`table`,{name:`월별 사용량`});await g(t).toBeInTheDocument(),await g(e.getByRole(`columnheader`,{name:`10월`})).toBeInTheDocument(),await g(e.getByRole(`rowheader`,{name:`사용량`})).toBeInTheDocument(),await g(e.getByRole(`cell`,{name:`224`})).toBeInTheDocument(),await g(e.getByRole(`group`,{name:`차트 항목: 화살표 키로 값 확인`})).toHaveAttribute(`tabindex`,`0`)}},F=()=>{let e=document.querySelector(`.ds-chart__tooltip`);if(!e)throw Error(`no tooltip`);return e.getBoundingClientRect()},I=e=>{let t=e.getBoundingClientRect(),n=document.documentElement;return{left:Math.max(t.left,12),top:Math.max(t.top,12),right:Math.min(t.right,n.clientWidth-12),bottom:Math.min(t.bottom,n.clientHeight-12)}},L=[{label:`조회 기간`,data:[320,265,301,305,384]},{label:`이전 기간`,data:[330,273,311,314,396]}],R={name:`화면 가장자리의 툴팁`,render:()=>(0,h.jsx)(`div`,{style:{marginLeft:`calc(100vw - 340px)`,width:600},children:(0,h.jsx)(c,{"aria-label":`화면 경계`,type:`bar-vertical`,categories:b,series:L,activeIndex:4})}),play:async({canvasElement:e})=>{let t=I(e.querySelector(`.ds-chart__plot`)),n=F();await g(n.left).toBeGreaterThanOrEqual(t.left-.5),await g(n.right).toBeLessThanOrEqual(t.right+.5),await g(n.top).toBeGreaterThanOrEqual(t.top-.5),await g(n.bottom).toBeLessThanOrEqual(t.bottom+.5)}},z={name:`툴팁 위치 전환`,render:()=>(0,h.jsx)(`div`,{style:{width:360},children:(0,h.jsx)(c,{"aria-label":`뒤집기`,type:`line`,categories:[`10.07`,`10.08`,`10.09`,`10.10`],series:[{label:`전기`,data:[140,194,132,186]}],activeIndex:3})}),play:async({canvasElement:e})=>{let t=e.querySelector(`.ds-chart__plot`).getBoundingClientRect(),n=F();await g(Math.abs(n.right-(t.right-12))).toBeLessThan(1);let r=I(e.querySelector(`.ds-chart__plot`));await g(n.top).toBeGreaterThanOrEqual(r.top-.5),await g(n.bottom).toBeLessThanOrEqual(r.bottom+.5)}},B={name:`긴 범례의 툴팁`,render:()=>(0,h.jsx)(te,{title:`10월 1일`,items:[{label:`전기`,value:`324`,color:`brand`},{label:`공용 전기 사용량(지하 주차장)`,value:`332`,color:`compare`}]}),play:async({canvasElement:e})=>{let[t,n]=[...e.querySelectorAll(`.ds-chart-tooltip__text`)].map(e=>e.getBoundingClientRect());await g(t.width).toBeCloseTo(40,0),await g(n.width).toBeLessThanOrEqual(80),await g(n.height).toBeGreaterThan(t.height);let r=[...e.querySelectorAll(`.ds-chart-tooltip__value`)].map(e=>e.getBoundingClientRect().left);await g(r[0]).toBeCloseTo(r[1],1)}},V={name:`스크롤 영역의 툴팁`,render:()=>(0,h.jsx)(`div`,{"data-clip":``,style:{width:600,height:150,overflow:`hidden`},children:(0,h.jsx)(c,{"aria-label":`잘림`,type:`bar-horizontal`,categories:b,series:L,activeIndex:0})}),play:async({canvasElement:e})=>{let t=e.querySelector(`.ds-chart__tooltip`);await g(t.closest(`.ds-chart__plot`)).toBe(e.querySelector(`.ds-chart__plot`)),await g(getComputedStyle(t).position).toBe(`absolute`);let n=e.querySelector(`[data-clip]`).getBoundingClientRect(),r=t.getBoundingClientRect();await g(r.top).toBeGreaterThanOrEqual(n.top-.5),await g(r.bottom).toBeLessThanOrEqual(n.bottom+.5),await g(r.left).toBeGreaterThanOrEqual(n.left-.5),await g(r.right).toBeLessThanOrEqual(n.right+.5)}},H=e=>e.querySelector(`.ds-chart__tooltip`),U=e=>{let t=e.getBoundingClientRect().toJSON();for(let n=e.parentElement;n&&n!==document.body;n=n.parentElement){let e=getComputedStyle(n);if(e.overflowX===`visible`&&e.overflowY===`visible`)continue;let r=n.getBoundingClientRect();t={left:Math.max(t.left,r.left),top:Math.max(t.top,r.top),right:Math.min(t.right,r.right),bottom:Math.min(t.bottom,r.bottom)}}return t},W=e=>{let t=[...e.querySelectorAll(`.ds-chart__plot`)];return[...document.querySelectorAll(`.ds-chart__tooltip`)].every(e=>{let n=e.closest(`.ds-chart__plot`);if(!n||!t.includes(n))return!1;let r=e.getBoundingClientRect(),i=n.getBoundingClientRect(),a=r.left>=i.left-1&&r.right<=i.right+1&&r.top>=i.top-1&&r.bottom<=i.bottom+1,o=U(e);if(o.right-o.left<=1||o.bottom-o.top<=1)return a;let s=t.some(e=>{if(e===n)return!1;let t=e.getBoundingClientRect();return Math.min(o.right,t.right)-Math.max(o.left,t.left)>1&&Math.min(o.bottom,t.bottom)-Math.max(o.top,t.top)>1});return a&&!s})},G={name:`여러 차트 배치`,render:()=>(0,h.jsx)(`div`,{style:{display:`grid`,gap:24},children:(0,h.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(2, 600px)`,gap:24},children:[(0,h.jsx)(c,{"data-chart":`line`,"aria-label":`일별 사용량`,type:`line`,...D,categories:x,series:[{label:`전기`,data:[140,194,132,186,150,210,205]},{label:`가스`,data:[120,150,160,140,170,160,200]}]}),(0,h.jsx)(c,{"data-chart":`vertical`,"aria-label":`동별 사용량`,type:`bar-vertical`,...T,categories:b,series:L}),(0,h.jsx)(c,{"data-chart":`horizontal`,"aria-label":`동별 사용량 (가로)`,type:`bar-horizontal`,...E,categories:b,series:L}),(0,h.jsxs)(`div`,{"data-scroller":``,style:{height:220,overflow:`auto`,border:`1px dashed var(--colors-border-gray-subtler)`},children:[(0,h.jsx)(`div`,{style:{height:120}}),(0,h.jsx)(c,{"data-chart":`scrolled`,"aria-label":`스크롤 영역 안`,type:`bar-vertical`,variant:`simple`,style:{width:320},categories:S,series:[{label:`사용량`,data:[148,198,136,224,184]}],activeIndex:4}),(0,h.jsx)(`div`,{style:{height:400}})]})]})}),play:async({canvasElement:e,userEvent:t,step:n})=>{let r=t=>e.querySelector(`[data-chart="${t}"] .ds-chart__plot`),i=async(e,n,i=.5)=>{let a=r(e),o=a.getBoundingClientRect();await t.pointer({target:a,coords:{clientX:o.left+o.width*n,clientY:o.top+o.height*i}})},a=()=>[...e.querySelectorAll(`[data-chart]:not([data-chart="scrolled"]) .ds-chart__tooltip`)];await n(`each chart shows its own tooltip, in its own plot`,async()=>{for(let[t,n]of[[`line`,`10.11`],[`vertical`,`103동`],[`horizontal`,`103동`]])await i(t,t===`horizontal`?.5:.62,.5),await _(()=>g(H(r(t))).not.toBeNull()),await g(a()).toHaveLength(1),await g(H(r(t))).toHaveTextContent(n),await g(W(e)).toBe(!0)}),await n(`quick moves between charts leave one tooltip, no stale copy`,async()=>{for(let e of[`line`,`vertical`,`horizontal`,`vertical`,`line`])await i(e,.3);await _(()=>g(a()).toHaveLength(1)),await g(H(r(`line`))).not.toBeNull(),await t.unhover(r(`line`)),await _(()=>g(a()).toHaveLength(0))}),await n(`keyboard: focus and arrow keys open the tooltip of the focused chart only`,async()=>{r(`vertical`).focus(),await t.keyboard(`{End}`),await g(H(r(`vertical`))).toHaveTextContent(`105동`),await g(a()).toHaveLength(1),await t.keyboard(`{Escape}`),await g(a()).toHaveLength(0)}),await n(`a chart inside a scroll container keeps its tooltip in its plot while scrolled`,async()=>{let t=e.querySelector(`[data-scroller]`),n=H(r(`scrolled`));await g(n).toHaveTextContent(`10월`);for(let n of[0,60,140,260])t.scrollTop=n,await new Promise(e=>requestAnimationFrame(()=>e(null))),await g(W(e)).toBe(!0);let i=t.getBoundingClientRect(),a=n.getBoundingClientRect();await g(a.bottom<=i.top||a.top>=i.bottom).toBe(!0),t.scrollTop=0})}},K=e=>O.find(t=>t.name===e),q={name:`진입 — 선 차트`,render:()=>(0,h.jsxs)(u,{children:[(0,h.jsx)(l,{name:`Type=Line, Style=Default, Group=yes`}),(0,h.jsx)(l,{name:`Type=Line, Style=Default, Group=no`}),(0,h.jsxs)(`div`,{style:{display:`flex`,gap:40},children:[(0,h.jsx)(l,{name:`Type=Line, Style=Simple, Group=no`}),(0,h.jsx)(l,{name:`Type=Line, Style=Simple, Group=yes`})]})]}),play:async({canvasElement:e,userEvent:t})=>p(e,t)},J={name:`진입 — 세로 막대`,render:()=>(0,h.jsxs)(u,{children:[(0,h.jsx)(l,{name:`Type=Bar Vertical, Style=Default, Group=yes`}),(0,h.jsx)(l,{name:`Type=Bar Vertical, Style=Default, Group=no`}),(0,h.jsxs)(`div`,{style:{display:`flex`,gap:40},children:[(0,h.jsx)(l,{name:`Type=Bar Vertical, Style=Simple, Group=no`}),(0,h.jsx)(l,{name:`Type=Bar Vertical, Style=Simple, Group=yes`})]})]}),play:async({canvasElement:e,userEvent:t})=>p(e,t)},Y={name:`진입 — 가로 막대`,render:()=>(0,h.jsxs)(u,{children:[(0,h.jsx)(l,{name:`Type=Bar Horizontal, Style=Default, Group=yes`}),(0,h.jsx)(l,{name:`Type=Bar Horizontal, Style=Default, Group=no`}),(0,h.jsxs)(`div`,{style:{display:`flex`,gap:40},children:[(0,h.jsx)(l,{name:`Type=Bar Horizontal, Style=Simple, Group=no`}),(0,h.jsx)(l,{name:`Type=Bar Horizontal, Style=Simple, Group=yes`})]})]}),play:async({canvasElement:e,userEvent:t})=>p(e,t)},X={name:`진입 — 강조 상태와 툴팁`,render:()=>(0,h.jsxs)(u,{children:[(0,h.jsx)(l,{name:`Type=Bar Vertical, Style=Default, Group=yes`,highlightedIndex:3}),(0,h.jsx)(l,{name:`Type=Line, Style=Default, Group=yes`,highlightedIndex:4})]}),play:async({canvasElement:e,userEvent:t,step:n})=>{await n(`the highlight stays while the data draws in`,async()=>{await p(e,t);for(let t of e.querySelectorAll(`.ds-chart`))await g(t).toHaveAttribute(`data-state`,`highlighted`),await g(t.querySelector(`.ds-chart__highlight`)).not.toBeNull()}),await n(`hovering while it draws shows the finished chart and the right values`,async()=>{await t.click(v(e).getByRole(`button`,{name:`다시 그리기`}));let n=await _(()=>{let t=e.querySelector(`[data-round="2"] .ds-chart`);return g(t).toHaveAttribute(`data-entrance`,`running`),t}),r=n.querySelector(`.ds-chart__plot`),i=r.getBoundingClientRect();await t.pointer({target:r,coords:{clientX:i.left+i.width*.9,clientY:i.top+100}}),await g(n).toHaveAttribute(`data-entrance`,`done`),await g(n.querySelector(`animate`)).toBeNull(),await g(n.querySelector(`.ds-chart__tooltip`)).toHaveTextContent(`105동`);let a=[...n.querySelectorAll(`.ds-chart__bar`)].map(e=>e.getBBox().height);await t.unhover(r),await _(()=>g(n).toHaveAttribute(`data-state`,`highlighted`)),await g(n).toHaveAttribute(`data-entrance`,`done`),await g([...n.querySelectorAll(`.ds-chart__bar`)].map(e=>e.getBBox().height)).toEqual(a)}),await n(`the keyboard does the same`,async()=>{await t.click(v(e).getByRole(`button`,{name:`다시 그리기`}));let n=await _(()=>{let t=e.querySelectorAll(`[data-round="3"] .ds-chart`)[1];return g(t).toBeDefined(),t});n.scrollIntoView({block:`center`}),await _(()=>g(n).toHaveAttribute(`data-entrance`,`running`)),n.querySelector(`.ds-chart__plot`).focus(),await t.keyboard(`{End}`),await g(n).toHaveAttribute(`data-entrance`,`done`),await g(n.querySelector(`clipPath`)).toBeNull(),await g(n.querySelector(`.ds-chart__tooltip`)).toHaveTextContent(`10.13`),await t.keyboard(`{Escape}`),window.scrollTo(0,0)})}},Z={name:`진입 — 여러 차트`,render:()=>(0,h.jsx)(u,{children:(0,h.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(3, 320px)`,gap:32},children:[(0,h.jsx)(l,{name:`Type=Line, Style=Simple, Group=no`}),(0,h.jsx)(l,{name:`Type=Bar Vertical, Style=Simple, Group=no`}),(0,h.jsx)(l,{name:`Type=Bar Horizontal, Style=Simple, Group=no`}),(0,h.jsx)(l,{name:`Type=Line, Style=Simple, Group=yes`}),(0,h.jsx)(l,{name:`Type=Bar Vertical, Style=Simple, Group=yes`}),(0,h.jsx)(l,{name:`Type=Bar Horizontal, Style=Simple, Group=yes`})]})}),play:async({canvasElement:e,userEvent:t,step:n})=>{await n(`all draw in together`,async()=>p(e,t)),await n(`finishing one by hovering it leaves the others drawing`,async()=>{await t.click(v(e).getByRole(`button`,{name:`다시 그리기`}));let n=await _(()=>{let t=[...e.querySelectorAll(`[data-round="2"] .ds-chart`)];g(t).toHaveLength(6);for(let e of t)g(e).toHaveAttribute(`data-entrance`,`running`);return t}),r=n[1].querySelector(`.ds-chart__plot`),i=r.getBoundingClientRect();await t.pointer({target:r,coords:{clientX:i.left+i.width/2,clientY:i.top+i.height/2}}),await g(n[1]).toHaveAttribute(`data-entrance`,`done`);for(let e of[n[0],...n.slice(2)])await g(e).toHaveAttribute(`data-entrance`,`running`);await t.unhover(r),await _(()=>n.forEach(e=>g(e).toHaveAttribute(`data-entrance`,`done`)),{timeout:3e3})})}},Q={name:`진입 — 스크롤해서 보일 때`,render:()=>(0,h.jsxs)(`div`,{"data-scroller":``,style:{width:360,height:320,overflow:`auto`,border:`1px dashed var(--colors-border-gray-subtler)`},children:[(0,h.jsx)(`p`,{style:{margin:16,font:`inherit`,color:`var(--colors-text-tertiary)`},children:`아래로 스크롤하면 차트가 보일 때 그려집니다.`}),(0,h.jsx)(`div`,{style:{height:480}}),(0,h.jsx)(l,{name:`Type=Bar Vertical, Style=Simple, Group=yes`,style:{width:320,margin:16}}),(0,h.jsx)(`div`,{style:{height:480}})]}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-scroller]`),n=e.querySelector(`.ds-chart`),r=[],i=new MutationObserver(()=>r.push(n.getAttribute(`data-entrance`)));i.observe(n,{attributes:!0,attributeFilter:[`data-entrance`]}),await _(()=>g(n.querySelector(`.ds-chart__svg`)).not.toBeNull()),await new Promise(e=>setTimeout(e,300)),await g(n).toHaveAttribute(`data-entrance`,`pending`);let a=d(n);t.scrollTop=420,await f(await a,2);for(let e of[0,420,0,420])t.scrollTop=e,await new Promise(e=>setTimeout(e,120));i.disconnect(),await g(r).toEqual([`running`,`done`])}},$={name:`진입 — 동작 줄이기`,beforeEach:()=>{let e=window.matchMedia;return window.matchMedia=t=>{let n=e.call(window,t);return t.includes(`prefers-reduced-motion`)?{matches:!0,media:t,onchange:null,addEventListener:()=>{},removeEventListener:()=>{},addListener:()=>{},removeListener:()=>{},dispatchEvent:()=>!1}:n},()=>{window.matchMedia=e}},render:()=>(0,h.jsxs)(u,{children:[(0,h.jsx)(l,{name:`Type=Bar Vertical, Style=Default, Group=yes`}),(0,h.jsxs)(`div`,{style:{display:`flex`,gap:40},children:[(0,h.jsx)(l,{name:`Type=Line, Style=Simple, Group=yes`}),(0,h.jsx)(l,{name:`Type=Bar Horizontal, Style=Simple, Group=yes`})]})]}),play:async({canvasElement:e,userEvent:t})=>{for(let n=0;n<2;n++){n&&await t.click(v(e).getByRole(`button`,{name:`다시 그리기`}));let r=await _(()=>{let t=[...e.querySelectorAll(`[data-round="${n}"] .ds-chart`)];return g(t).toHaveLength(3),t.forEach(e=>g(e.querySelector(`.ds-chart__svg`)).not.toBeNull()),t});for(let e of r)await g(e).toHaveAttribute(`data-entrance`,`done`),await g(e.querySelector(`animate, clipPath`)).toBeNull()}}},re=[`Figma`,`FigmaParts`,`Interaction`,`SimpleInteraction`,`Accessibility`,`TooltipAtViewportEdge`,`TooltipFlip`,`TooltipLabelWidth`,`TooltipInClippingContainer`,`MultipleCharts`,`LineEntrance`,`BarVerticalEntrance`,`BarHorizontalEntrance`,`EntranceHighlighted`,`EntranceMultiple`,`EntranceOnScroll`,`EntranceReducedMotion`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: "Variants",
  play: async ({
    canvasElement
  }) => {
    await waitFor(() => expect(canvasElement.querySelectorAll('.ds-chart__bar').length).toBeGreaterThan(0));
    for (const chart of canvasElement.querySelectorAll('.ds-chart')) {
      const state = chart.getAttribute('data-state');
      const isLine = chart.getAttribute('data-type') === 'line';
      if (!isLine) {
        const colors = [...chart.querySelectorAll('.ds-chart__bar')].map(n => n.getAttribute('data-color'));
        await expect(colors.every(c => c === 'brand' || c === 'compare')).toBe(true);
      }
      if (state === 'highlighted') {
        await expect(chart.querySelector('.ds-chart__highlight')).not.toBeNull();
        await expect(chart.querySelector('.ds-chart__tooltip')).toBeNull();
        if (isLine) await expect(chart.querySelector('.ds-chart__point[data-current]')).toBeNull();
      } else if (state === 'default') {
        await expect(chart.querySelector('.ds-chart__highlight')).toBeNull();
      }
    }
  },
  render: () => <div style={{
    display: 'grid',
    gap: 40,
    justifyItems: 'start'
  }}>\r
      {FIGMA_CHARTS.map(({
      name,
      width,
      props
    }) => <Chart key={name} data-figma={name} aria-label={name} style={{
      width
    }} {...props} />)}\r
    </div>
}`,...A.parameters?.docs?.source},description:{story:`지원하는 구성과 상태를 비교합니다.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: "Parts",
  render: () =>
  // Whole-pixel 120px slots: without calc-size (Firefox, WebKit) a label is a fractional width, and a part laid out
  // after it would start between pixels.
  <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 120px)',
    columnGap: 40,
    alignItems: 'start',
    justifyItems: 'start'
  }}>\r
      <ChartLegendItem data-figma="legend:Type=Line" type="line">\r
        유형\r
      </ChartLegendItem>\r
      <ChartLegendItem data-figma="legend:Type=Dash Line" type="dash-line">\r
        유형\r
      </ChartLegendItem>\r
      <ChartLegendItem data-figma="legend:Type=Bar" type="bar">\r
        유형\r
      </ChartLegendItem>\r
      <ChartTooltip data-figma="tooltip:chart-tooltip" title="yyyy년 mm월 dd일" items={[{
      label: '유형',
      value: '1.025',
      color: 'brand'
    }, {
      label: '유형',
      value: '1.025',
      color: 'compare'
    }]} />\r
    </div>
}`,...j.parameters?.docs?.source},description:{story:`범례와 툴팁의 구성 요소를 비교합니다.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: "Interaction",
  args: {
    onActiveIndexChange: fn()
  },
  render: args => <Chart style={{
    width: 600
  }} aria-label="동별 전력 사용량" type="bar-vertical" {...AXES_BUILDINGS} categories={BUILDINGS} series={[{
    label: '조회 기간',
    data: [320, 265, 301, 305, 384]
  }, {
    label: '이전 기간',
    data: [330, 273, 311, 314, 396]
  }]} onActiveIndexChange={args.onActiveIndexChange} />,
  play: async ({
    args,
    canvas,
    canvasElement,
    userEvent,
    step
  }) => {
    const plot = canvas.getByRole('group', {
      name: '차트 항목: 화살표 키로 값 확인'
    });
    await step('keyboard', async () => {
      await userEvent.tab();
      await expect(plot).toHaveFocus();
      await userEvent.keyboard('{ArrowRight}');
      await expect(args.onActiveIndexChange).toHaveBeenLastCalledWith(0);
      await expect(canvas.getByText('101동: 조회 기간 320, 이전 기간 330')).toBeInTheDocument();
      await expect(document.querySelector('.ds-chart__tooltip')).toHaveTextContent('101동조회 기간320이전 기간330');
      await userEvent.keyboard('{End}');
      await expect(args.onActiveIndexChange).toHaveBeenLastCalledWith(4);
      await userEvent.keyboard('{ArrowRight}');
      await expect(args.onActiveIndexChange).toHaveBeenLastCalledWith(4);
      await userEvent.keyboard('{Escape}');
      await expect(args.onActiveIndexChange).toHaveBeenLastCalledWith(null);
      await expect(document.querySelector('.ds-chart__tooltip')).toBeNull();
    });
    await step('pointer', async () => {
      const box = plot.getBoundingClientRect();
      // Over the 4th category (plot area from x 44, five 98.4px columns 16px apart).
      await userEvent.pointer({
        target: plot,
        coords: {
          clientX: box.left + 44 + 3 * 114.4 + 49,
          clientY: box.top + 100
        }
      });
      await waitFor(() => expect(args.onActiveIndexChange).toHaveBeenLastCalledWith(3));
      await expect(canvasElement.querySelector('.ds-chart__highlight')).not.toBeNull();
      await userEvent.unhover(plot);
      await waitFor(() => expect(args.onActiveIndexChange).toHaveBeenLastCalledWith(null));
    });
    await step('the value-label column is not part of the hover area', async () => {
      const box = plot.getBoundingClientRect();
      await userEvent.pointer({
        target: plot,
        coords: {
          clientX: box.left + 44 + 49,
          clientY: box.top + 100
        }
      });
      await waitFor(() => expect(args.onActiveIndexChange).toHaveBeenLastCalledWith(0));
      await userEvent.pointer({
        target: plot,
        coords: {
          clientX: box.left + 10,
          clientY: box.top + 100
        }
      });
      await waitFor(() => expect(args.onActiveIndexChange).toHaveBeenLastCalledWith(null));
      await expect(document.querySelector('.ds-chart__tooltip')).toBeNull();
      await userEvent.unhover(plot);
    });
    await step('touch: a tap shows the category until a press outside the plot', async () => {
      const box = plot.getBoundingClientRect();
      // A tap fires pointerdown / pointerup / pointerleave (finger lifted) and no pointermove.
      await userEvent.pointer({
        keys: '[TouchA]',
        target: plot,
        coords: {
          clientX: box.left + 44 + 2 * 114.4 + 49,
          clientY: box.top + 100
        }
      });
      await waitFor(() => expect(args.onActiveIndexChange).toHaveBeenLastCalledWith(2));
      await expect(document.querySelector('.ds-chart__tooltip')).toHaveTextContent('103동');
      await userEvent.pointer({
        keys: '[TouchA]',
        target: canvasElement.ownerDocument.body,
        coords: {
          clientX: 5,
          clientY: 5
        }
      });
      await waitFor(() => expect(args.onActiveIndexChange).toHaveBeenLastCalledWith(null));
      await expect(document.querySelector('.ds-chart__tooltip')).toBeNull();
    });
  }
}`,...M.parameters?.docs?.source},description:{story:`Pointer and keyboard: the plot takes focus; arrow keys move the tooltip and announce the values.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: "Simple Interaction",
  render: () => <Chart style={{
    width: 320
  }} aria-label="월별 사용량" type="bar-vertical" variant="simple" categories={MONTHS} series={[{
    label: '사용량',
    data: [148, 198, 136, 224, 184]
  }, {
    label: '비교 기간',
    data: [170, 185, 168, 204, 212]
  }]} />,
  play: async ({
    canvas,
    canvasElement,
    userEvent
  }) => {
    const plot = canvas.getByRole('group', {
      name: '차트 항목: 화살표 키로 값 확인'
    });
    await userEvent.tab();
    await expect(plot).toHaveFocus();
    await userEvent.keyboard('{End}');
    await expect(canvas.getByText('10월: 사용량 184, 비교 기간 212')).toBeInTheDocument();
    await expect(canvasElement.querySelector('.ds-chart__highlight')).not.toBeNull();
    const tip = document.querySelector('.ds-chart__tooltip');
    await expect(tip).toHaveTextContent('10월사용량184비교 기간212');
    // Indicators use the bar tokens of the series: current period brand, comparison compare (Figma hover=yes).
    const indicators = [...tip!.querySelectorAll('.ds-chart-tooltip__indicator')].map(el => getComputedStyle(el).getPropertyValue('--_c').trim());
    const token = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    await expect(indicators).toEqual([token('--colors-chart-bar-primary-gradient-start-default'), token('--colors-chart-bar-compare-gradient-start-default')]);
    await expect(indicators.every(Boolean)).toBe(true);
    await userEvent.keyboard('{Escape}');
    await expect(document.querySelector('.ds-chart__tooltip')).toBeNull();
  }
}`,...N.parameters?.docs?.source},description:{story:`간결한 차트에서 키보드로 항목을 이동하며 툴팁을 확인합니다.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: "Accessibility",
  render: () => <Chart style={{
    width: 320
  }} aria-label="월별 사용량" type="bar-vertical" variant="simple" categories={MONTHS} series={[{
    label: '사용량',
    data: [148, 198, 136, 224, 184]
  }]} />,
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByRole('figure', {
      name: '월별 사용량'
    })).toBeInTheDocument();
    const table = canvas.getByRole('table', {
      name: '월별 사용량'
    });
    await expect(table).toBeInTheDocument();
    await expect(canvas.getByRole('columnheader', {
      name: '10월'
    })).toBeInTheDocument();
    await expect(canvas.getByRole('rowheader', {
      name: '사용량'
    })).toBeInTheDocument();
    await expect(canvas.getByRole('cell', {
      name: '224'
    })).toBeInTheDocument();
    // The plot is a focusable group in both styles (simple charts have a hover / keyboard tooltip since Figma hover=yes).
    await expect(canvas.getByRole('group', {
      name: '차트 항목: 화살표 키로 값 확인'
    })).toHaveAttribute('tabindex', '0');
  }
}`,...P.parameters?.docs?.source},description:{story:`The values are also a table for screen readers; the drawing is hidden from assistive technology.`,...P.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: '화면 가장자리의 툴팁',
  render: () => <div style={{
    marginLeft: 'calc(100vw - 340px)',
    width: 600
  }}>\r
      <Chart aria-label="화면 경계" type="bar-vertical" categories={BUILDINGS} series={PLACEMENT_SERIES} activeIndex={4} />\r
    </div>,
  play: async ({
    canvasElement
  }) => {
    const area = visiblePlot(canvasElement.querySelector('.ds-chart__plot')!);
    const tip = tooltipRect();
    await expect(tip.left).toBeGreaterThanOrEqual(area.left - 0.5);
    await expect(tip.right).toBeLessThanOrEqual(area.right + 0.5);
    await expect(tip.top).toBeGreaterThanOrEqual(area.top - 0.5);
    await expect(tip.bottom).toBeLessThanOrEqual(area.bottom + 0.5);
  }
}`,...R.parameters?.docs?.source},description:{story:`The last category of a chart that runs past the right edge of the screen: the tooltip stays on screen and in the plot.`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: "툴팁 위치 전환",
  render: () => <div style={{
    width: 360
  }}>\r
      <Chart aria-label="뒤집기" type="line" categories={['10.07', '10.08', '10.09', '10.10']} series={[{
      label: '전기',
      data: [140, 194, 132, 186]
    }]} activeIndex={3} />\r
    </div>,
  play: async ({
    canvasElement
  }) => {
    const plot = canvasElement.querySelector('.ds-chart__plot')!.getBoundingClientRect();
    const tip = tooltipRect();
    // The last point sits on the plot's right edge; the tooltip ends 12px (p-3) before it.
    await expect(Math.abs(tip.right - (plot.right - 12))).toBeLessThan(1);
    const area = visiblePlot(canvasElement.querySelector('.ds-chart__plot')!);
    await expect(tip.top).toBeGreaterThanOrEqual(area.top - 0.5);
    await expect(tip.bottom).toBeLessThanOrEqual(area.bottom + 0.5);
  }
}`,...z.parameters?.docs?.source},description:{story:`At the last point of a line chart the tooltip flips to the left of the point.`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: "긴 범례의 툴팁",
  render: () => <ChartTooltip title="10월 1일" items={[{
    label: '전기',
    value: '324',
    color: 'brand'
  }, {
    label: '공용 전기 사용량(지하 주차장)',
    value: '332',
    color: 'compare'
  }]} />,
  play: async ({
    canvasElement
  }) => {
    const [short, long] = [...canvasElement.querySelectorAll('.ds-chart-tooltip__text')].map(el => el.getBoundingClientRect());
    await expect(short.width).toBeCloseTo(40, 0);
    await expect(long.width).toBeLessThanOrEqual(80);
    await expect(long.height).toBeGreaterThan(short.height);
    const values = [...canvasElement.querySelectorAll('.ds-chart-tooltip__value')].map(el => el.getBoundingClientRect().left);
    await expect(values[0]).toBeCloseTo(values[1], 1);
  }
}`,...B.parameters?.docs?.source},description:{story:`짧거나 긴 범례 이름을 사용해도 툴팁의 값 열이 정렬되는지 확인합니다.`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: "스크롤 영역의 툴팁",
  render: () => <div data-clip="" style={{
    width: 600,
    height: 150,
    overflow: 'hidden'
  }}>\r
      <Chart aria-label="잘림" type="bar-horizontal" categories={BUILDINGS} series={PLACEMENT_SERIES} activeIndex={0} />\r
    </div>,
  play: async ({
    canvasElement
  }) => {
    const tip = canvasElement.querySelector('.ds-chart__tooltip')!;
    await expect(tip.closest('.ds-chart__plot')).toBe(canvasElement.querySelector('.ds-chart__plot'));
    await expect(getComputedStyle(tip).position).toBe('absolute');
    const clip = canvasElement.querySelector('[data-clip]')!.getBoundingClientRect();
    const r = tip.getBoundingClientRect();
    await expect(r.top).toBeGreaterThanOrEqual(clip.top - 0.5);
    await expect(r.bottom).toBeLessThanOrEqual(clip.bottom + 0.5);
    await expect(r.left).toBeGreaterThanOrEqual(clip.left - 0.5);
    await expect(r.right).toBeLessThanOrEqual(clip.right + 0.5);
  }
}`,...V.parameters?.docs?.source},description:{story:`높이가 제한된 컨테이너 안에서 툴팁이 잘리지 않고 표시되는지 확인합니다.`,...V.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: "여러 차트 배치",
  render: () => <div style={{
    display: 'grid',
    gap: 24
  }}>\r
      <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 600px)',
      gap: 24
    }}>\r
        <Chart data-chart="line" aria-label="일별 사용량" type="line" {...AXES_DATES} categories={DATES} series={[{
        label: '전기',
        data: [140, 194, 132, 186, 150, 210, 205]
      }, {
        label: '가스',
        data: [120, 150, 160, 140, 170, 160, 200]
      }]} />\r
        <Chart data-chart="vertical" aria-label="동별 사용량" type="bar-vertical" {...AXES_BUILDINGS} categories={BUILDINGS} series={PLACEMENT_SERIES} />\r
        <Chart data-chart="horizontal" aria-label="동별 사용량 (가로)" type="bar-horizontal" {...AXES_HORIZONTAL} categories={BUILDINGS} series={PLACEMENT_SERIES} />\r
        <div data-scroller="" style={{
        height: 220,
        overflow: 'auto',
        border: '1px dashed var(--colors-border-gray-subtler)'
      }}>\r
          <div style={{
          height: 120
        }} />\r
          <Chart data-chart="scrolled" aria-label="스크롤 영역 안" type="bar-vertical" variant="simple" style={{
          width: 320
        }} categories={MONTHS} series={[{
          label: '사용량',
          data: [148, 198, 136, 224, 184]
        }]} activeIndex={4} />\r
          <div style={{
          height: 400
        }} />\r
        </div>\r
      </div>\r
    </div>,
  play: async ({
    canvasElement,
    userEvent,
    step
  }) => {
    const plotOf = (name: string) => canvasElement.querySelector(\`[data-chart="\${name}"] .ds-chart__plot\`)!;
    const hoverAt = async (name: string, fx: number, fy = 0.5) => {
      const plot = plotOf(name);
      const b = plot.getBoundingClientRect();
      await userEvent.pointer({
        target: plot,
        coords: {
          clientX: b.left + b.width * fx,
          clientY: b.top + b.height * fy
        }
      });
    };
    const openTooltips = () => [...canvasElement.querySelectorAll('[data-chart]:not([data-chart="scrolled"]) .ds-chart__tooltip')];
    await step('each chart shows its own tooltip, in its own plot', async () => {
      for (const [name, title] of [['line', '10.11'], ['vertical', '103동'], ['horizontal', '103동']] as const) {
        await hoverAt(name, name === 'horizontal' ? 0.5 : 0.62, name === 'horizontal' ? 0.5 : 0.5);
        await waitFor(() => expect(ownTooltip(plotOf(name))).not.toBeNull());
        await expect(openTooltips()).toHaveLength(1);
        await expect(ownTooltip(plotOf(name))).toHaveTextContent(title);
        await expect(tooltipsStayHome(canvasElement)).toBe(true);
      }
    });
    await step('quick moves between charts leave one tooltip, no stale copy', async () => {
      for (const name of ['line', 'vertical', 'horizontal', 'vertical', 'line']) await hoverAt(name, 0.3);
      await waitFor(() => expect(openTooltips()).toHaveLength(1));
      await expect(ownTooltip(plotOf('line'))).not.toBeNull();
      await userEvent.unhover(plotOf('line'));
      await waitFor(() => expect(openTooltips()).toHaveLength(0));
    });
    await step('keyboard: focus and arrow keys open the tooltip of the focused chart only', async () => {
      (plotOf('vertical') as HTMLElement).focus();
      await userEvent.keyboard('{End}');
      await expect(ownTooltip(plotOf('vertical'))).toHaveTextContent('105동');
      await expect(openTooltips()).toHaveLength(1);
      await userEvent.keyboard('{Escape}');
      await expect(openTooltips()).toHaveLength(0);
    });
    await step('a chart inside a scroll container keeps its tooltip in its plot while scrolled', async () => {
      const scroller = canvasElement.querySelector('[data-scroller]')!;
      const tip = ownTooltip(plotOf('scrolled'))!;
      await expect(tip).toHaveTextContent('10월');
      for (const top of [0, 60, 140, 260]) {
        scroller.scrollTop = top;
        await new Promise(r => requestAnimationFrame(() => r(null)));
        await expect(tooltipsStayHome(canvasElement)).toBe(true);
      }
      // Scrolled out of the container: the tooltip went with its chart, it is not pinned over the visible area.
      const box = scroller.getBoundingClientRect();
      const r = tip.getBoundingClientRect();
      await expect(r.bottom <= box.top || r.top >= box.bottom).toBe(true);
      scroller.scrollTop = 0;
    });
  }
}`,...G.parameters?.docs?.source},description:{story:`A dashboard with three charts (line, vertical bar, horizontal bar). Each chart reacts only to its own data: hovering\r
one shows its tooltip in its own plot, moving to another closes the first, quick moves leave no stale tooltip,\r
keyboard focus works per chart, and scrolling the page or a scroll container keeps every tooltip with its chart.`,...G.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: '진입 — 선 차트',
  render: () => <Replay>\r
      <SampleChart name="Type=Line, Style=Default, Group=yes" />\r
      <SampleChart name="Type=Line, Style=Default, Group=no" />\r
      <div style={{
      display: 'flex',
      gap: 40
    }}>\r
        <SampleChart name="Type=Line, Style=Simple, Group=no" />\r
        <SampleChart name="Type=Line, Style=Simple, Group=yes" />\r
      </div>\r
    </Replay>,
  play: async ({
    canvasElement,
    userEvent
  }) => replayAndCheck(canvasElement, userEvent)
}`,...q.parameters?.docs?.source},description:{story:`선은 첫 점부터 오른쪽으로 그려지며, 두 계열 · 면 · 점이 같은 시간축으로 나타나고 "최고" 배지는 선이 닿을 때 보입니다.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: '진입 — 세로 막대',
  render: () => <Replay>\r
      <SampleChart name="Type=Bar Vertical, Style=Default, Group=yes" />\r
      <SampleChart name="Type=Bar Vertical, Style=Default, Group=no" />\r
      <div style={{
      display: 'flex',
      gap: 40
    }}>\r
        <SampleChart name="Type=Bar Vertical, Style=Simple, Group=no" />\r
        <SampleChart name="Type=Bar Vertical, Style=Simple, Group=yes" />\r
      </div>\r
    </Replay>,
  play: async ({
    canvasElement,
    userEvent
  }) => replayAndCheck(canvasElement, userEvent)
}`,...J.parameters?.docs?.source},description:{story:`세로 막대는 기준선에서 위로 실제 높이만큼 자랍니다(너비 · 모서리 유지). 항목마다 차례로, 비교 막대는 함께 나타납니다.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: '진입 — 가로 막대',
  render: () => <Replay>\r
      <SampleChart name="Type=Bar Horizontal, Style=Default, Group=yes" />\r
      <SampleChart name="Type=Bar Horizontal, Style=Default, Group=no" />\r
      <div style={{
      display: 'flex',
      gap: 40
    }}>\r
        <SampleChart name="Type=Bar Horizontal, Style=Simple, Group=no" />\r
        <SampleChart name="Type=Bar Horizontal, Style=Simple, Group=yes" />\r
      </div>\r
    </Replay>,
  play: async ({
    canvasElement,
    userEvent
  }) => replayAndCheck(canvasElement, userEvent)
}`,...Y.parameters?.docs?.source},description:{story:`가로 막대는 축에서 오른쪽으로 값만큼 채워집니다(높이 · 모서리 · 그라데이션 유지). 항목마다 차례로 나타납니다.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: '진입 — 강조 상태와 툴팁',
  render: () => <Replay>\r
      <SampleChart name="Type=Bar Vertical, Style=Default, Group=yes" highlightedIndex={3} />\r
      <SampleChart name="Type=Line, Style=Default, Group=yes" highlightedIndex={4} />\r
    </Replay>,
  play: async ({
    canvasElement,
    userEvent,
    step
  }) => {
    await step('the highlight stays while the data draws in', async () => {
      await replayAndCheck(canvasElement, userEvent);
      for (const chart of canvasElement.querySelectorAll('.ds-chart')) {
        await expect(chart).toHaveAttribute('data-state', 'highlighted');
        await expect(chart.querySelector('.ds-chart__highlight')).not.toBeNull();
      }
    });
    await step('hovering while it draws shows the finished chart and the right values', async () => {
      await userEvent.click(within(canvasElement).getByRole('button', {
        name: '다시 그리기'
      }));
      const chart = await waitFor(() => {
        const c = canvasElement.querySelector('[data-round="2"] .ds-chart');
        expect(c).toHaveAttribute('data-entrance', 'running');
        return c!;
      });
      const plot = chart.querySelector('.ds-chart__plot')!;
      const box = plot.getBoundingClientRect();
      await userEvent.pointer({
        target: plot,
        coords: {
          clientX: box.left + box.width * 0.9,
          clientY: box.top + 100
        }
      });
      await expect(chart).toHaveAttribute('data-entrance', 'done');
      await expect(chart.querySelector('animate')).toBeNull();
      await expect(chart.querySelector('.ds-chart__tooltip')).toHaveTextContent('105동');
      const heights = [...chart.querySelectorAll<SVGGraphicsElement>('.ds-chart__bar')].map(b => b.getBBox().height);
      await userEvent.unhover(plot);
      await waitFor(() => expect(chart).toHaveAttribute('data-state', 'highlighted'));
      await expect(chart).toHaveAttribute('data-entrance', 'done');
      await expect([...chart.querySelectorAll<SVGGraphicsElement>('.ds-chart__bar')].map(b => b.getBBox().height)).toEqual(heights);
    });
    await step('the keyboard does the same', async () => {
      await userEvent.click(within(canvasElement).getByRole('button', {
        name: '다시 그리기'
      }));
      const line = await waitFor(() => {
        const c = canvasElement.querySelectorAll('[data-round="3"] .ds-chart')[1];
        expect(c).toBeDefined();
        return c;
      });
      line.scrollIntoView({
        block: 'center'
      });
      await waitFor(() => expect(line).toHaveAttribute('data-entrance', 'running'));
      (line.querySelector('.ds-chart__plot') as HTMLElement).focus();
      await userEvent.keyboard('{End}');
      await expect(line).toHaveAttribute('data-entrance', 'done');
      await expect(line.querySelector('clipPath')).toBeNull();
      await expect(line.querySelector('.ds-chart__tooltip')).toHaveTextContent('10.13');
      await userEvent.keyboard('{Escape}');
      window.scrollTo(0, 0);
    });
  }
}`,...X.parameters?.docs?.source},description:{story:"강조 상태(`highlightedIndex`)의 배경은 그리는 동안에도 그대로이고, 그리는 중에 마우스를 올리거나 키보드로 항목을 고르면\r\n차트가 바로 완성된 뒤 툴팁이 열립니다. 다시 그리지는 않습니다.",...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: '진입 — 여러 차트',
  render: () => <Replay>\r
      <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 320px)',
      gap: 32
    }}>\r
        <SampleChart name="Type=Line, Style=Simple, Group=no" />\r
        <SampleChart name="Type=Bar Vertical, Style=Simple, Group=no" />\r
        <SampleChart name="Type=Bar Horizontal, Style=Simple, Group=no" />\r
        <SampleChart name="Type=Line, Style=Simple, Group=yes" />\r
        <SampleChart name="Type=Bar Vertical, Style=Simple, Group=yes" />\r
        <SampleChart name="Type=Bar Horizontal, Style=Simple, Group=yes" />\r
      </div>\r
    </Replay>,
  play: async ({
    canvasElement,
    userEvent,
    step
  }) => {
    await step('all draw in together', async () => replayAndCheck(canvasElement, userEvent));
    await step('finishing one by hovering it leaves the others drawing', async () => {
      await userEvent.click(within(canvasElement).getByRole('button', {
        name: '다시 그리기'
      }));
      const charts = await waitFor(() => {
        const list = [...canvasElement.querySelectorAll('[data-round="2"] .ds-chart')];
        expect(list).toHaveLength(6);
        for (const c of list) expect(c).toHaveAttribute('data-entrance', 'running');
        return list;
      });
      const plot = charts[1].querySelector('.ds-chart__plot')!;
      const box = plot.getBoundingClientRect();
      await userEvent.pointer({
        target: plot,
        coords: {
          clientX: box.left + box.width / 2,
          clientY: box.top + box.height / 2
        }
      });
      await expect(charts[1]).toHaveAttribute('data-entrance', 'done');
      for (const c of [charts[0], ...charts.slice(2)]) await expect(c).toHaveAttribute('data-entrance', 'running');
      await userEvent.unhover(plot);
      await waitFor(() => charts.forEach(c => expect(c).toHaveAttribute('data-entrance', 'done')), {
        timeout: 3000
      });
    });
  }
}`,...Z.parameters?.docs?.source},description:{story:`여러 차트가 함께 보이면 각자 그려지고, 한 차트를 조작해도 다른 차트의 움직임에는 영향이 없습니다.`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: '진입 — 스크롤해서 보일 때',
  render: () => <div data-scroller="" style={{
    width: 360,
    height: 320,
    overflow: 'auto',
    border: '1px dashed var(--colors-border-gray-subtler)'
  }}>\r
      <p style={{
      margin: 16,
      font: 'inherit',
      color: 'var(--colors-text-tertiary)'
    }}>아래로 스크롤하면 차트가 보일 때 그려집니다.</p>\r
      <div style={{
      height: 480
    }} />\r
      <SampleChart name="Type=Bar Vertical, Style=Simple, Group=yes" style={{
      width: 320,
      margin: 16
    }} />\r
      <div style={{
      height: 480
    }} />\r
    </div>,
  play: async ({
    canvasElement
  }) => {
    const scroller = canvasElement.querySelector<HTMLElement>('[data-scroller]')!;
    const chart = canvasElement.querySelector('.ds-chart')!;
    const phases: string[] = [];
    const observer = new MutationObserver(() => phases.push(chart.getAttribute('data-entrance')!));
    observer.observe(chart, {
      attributes: true,
      attributeFilter: ['data-entrance']
    });
    await waitFor(() => expect(chart.querySelector('.ds-chart__svg')).not.toBeNull());
    await new Promise(r => setTimeout(r, 300));
    await expect(chart).toHaveAttribute('data-entrance', 'pending');
    const recording = recordEntrance(chart);
    scroller.scrollTop = 420;
    await expectDrawnIn(await recording, 2);
    for (const top of [0, 420, 0, 420]) {
      scroller.scrollTop = top;
      await new Promise(r => setTimeout(r, 120));
    }
    observer.disconnect();
    await expect(phases).toEqual(['running', 'done']);
  }
}`,...Q.parameters?.docs?.source},description:{story:`화면 밖의 차트는 스크롤해서 보일 때 그려지고, 밖으로 나갔다 다시 들어와도 다시 그리지 않습니다.`,...Q.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  name: '진입 — 동작 줄이기',
  beforeEach: () => {
    const original = window.matchMedia;
    window.matchMedia = (query: string) => {
      const real = original.call(window, query);
      if (!query.includes('prefers-reduced-motion')) return real;
      return {
        matches: true,
        media: query,
        onchange: null,
        addEventListener: () => {},
        removeEventListener: () => {},
        addListener: () => {},
        removeListener: () => {},
        dispatchEvent: () => false
      } as MediaQueryList;
    };
    return () => {
      window.matchMedia = original;
    };
  },
  render: () => <Replay>\r
      <SampleChart name="Type=Bar Vertical, Style=Default, Group=yes" />\r
      <div style={{
      display: 'flex',
      gap: 40
    }}>\r
        <SampleChart name="Type=Line, Style=Simple, Group=yes" />\r
        <SampleChart name="Type=Bar Horizontal, Style=Simple, Group=yes" />\r
      </div>\r
    </Replay>,
  play: async ({
    canvasElement,
    userEvent
  }) => {
    for (let round = 0; round < 2; round++) {
      if (round) await userEvent.click(within(canvasElement).getByRole('button', {
        name: '다시 그리기'
      }));
      const charts = await waitFor(() => {
        const list = [...canvasElement.querySelectorAll(\`[data-round="\${round}"] .ds-chart\`)];
        expect(list).toHaveLength(3);
        list.forEach(c => expect(c.querySelector('.ds-chart__svg')).not.toBeNull());
        return list;
      });
      for (const chart of charts) {
        await expect(chart).toHaveAttribute('data-entrance', 'done');
        await expect(chart.querySelector('animate, clipPath')).toBeNull();
      }
    }
  }
}`,...$.parameters?.docs?.source},description:{story:'운영체제의 "동작 줄이기"를 켜면 차트는 처음부터 완성된 모습으로 표시됩니다. 이 스토리는 그 설정을 흉내 냅니다\r\n(이 화면에서만 `prefers-reduced-motion: reduce`로 응답).',...$.parameters?.docs?.description}}}})))()}ie();export{P as Accessibility,Y as BarHorizontalEntrance,J as BarVerticalEntrance,X as EntranceHighlighted,Z as EntranceMultiple,Q as EntranceOnScroll,$ as EntranceReducedMotion,A as Figma,j as FigmaParts,M as Interaction,q as LineEntrance,G as MultipleCharts,N as SimpleInteraction,R as TooltipAtViewportEdge,z as TooltipFlip,V as TooltipInClippingContainer,B as TooltipLabelWidth,re as __namedExportsOrder,y as default};