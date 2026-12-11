import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{n as r,t as i}from"./Skeleton-BocEyxly.js";var a=t({Accessibility:()=>d,Figma:()=>l,Motion:()=>u,__namedExportsOrder:()=>f,default:()=>c}),o,s,c,l,u,d,f;function p(){return(p=e((()=>{r(),o=n(),{expect:s}=__STORYBOOK_MODULE_TEST__,c={title:`Components/Skeleton/Gallery`,id:`components-skeleton-showcase`,tags:[`!manifest`],parameters:{controls:{disable:!0}}},l={name:`Variants`,render:()=>(0,o.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:24},children:[(0,o.jsx)(i,{"data-figma":`Shape=Line`,shape:`line`}),(0,o.jsx)(i,{"data-figma":`Shape=Shape4`,shape:`shape4`}),(0,o.jsx)(i,{"data-figma":`Shape=Block`,shape:`block`}),(0,o.jsx)(i,{"data-figma":`Shape=Circle`,shape:`circle`})]})},u={name:`Motion`,render:()=>(0,o.jsx)(i,{"data-testid":`skeleton`,shape:`block`}),play:async({canvas:e})=>{let t=e.getByTestId(`skeleton`),n=getComputedStyle(t);await s(n.animationName).toBe(`ds-skeleton-pulse`),await s(n.animationDuration).toBe(`2s`),await s(n.animationIterationCount).toBe(`infinite`),await s(n.animationTimingFunction).toBe(`cubic-bezier(0.4, 0, 0.6, 1)`);let[r]=t.getAnimations();await s(r).toBeTruthy();let i=r.effect.getKeyframes().map(e=>String(e.opacity));await s(i).toContain(`0.5`),await s(n.opacity===`1`||Number(n.opacity)>=.5).toBe(!0)}},d={name:`Accessibility`,render:()=>(0,o.jsx)(i,{"data-testid":`skeleton`,shape:`block`}),play:async({canvas:e})=>{await s(e.getByTestId(`skeleton`)).toHaveAttribute(`aria-hidden`,`true`)}},f=[`Figma`,`Motion`,`Accessibility`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: "Variants",
  render: () => <div style={{
    display: 'flex',
    alignItems: 'center',
    gap: 24
  }}>\r
      <Skeleton data-figma="Shape=Line" shape="line" />\r
      <Skeleton data-figma="Shape=Shape4" shape="shape4" />\r
      <Skeleton data-figma="Shape=Block" shape="block" />\r
      <Skeleton data-figma="Shape=Circle" shape="circle" />\r
    </div>
}`,...l.parameters?.docs?.source},description:{story:`지원하는 구성과 상태를 비교합니다.`,...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'Motion',
  render: () => <Skeleton data-testid="skeleton" shape="block" />,
  play: async ({
    canvas
  }) => {
    const el = canvas.getByTestId('skeleton');
    const cs = getComputedStyle(el);
    await expect(cs.animationName).toBe('ds-skeleton-pulse');
    await expect(cs.animationDuration).toBe('2s');
    await expect(cs.animationIterationCount).toBe('infinite');
    await expect(cs.animationTimingFunction).toBe('cubic-bezier(0.4, 0, 0.6, 1)');
    const [anim] = el.getAnimations();
    await expect(anim).toBeTruthy();
    const opacities = (anim.effect as KeyframeEffect).getKeyframes().map(frame => String(frame.opacity));
    await expect(opacities).toContain('0.5');
    await expect(cs.opacity === '1' || Number(cs.opacity) >= 0.5).toBe(true);
  }
}`,...u.parameters?.docs?.source},description:{story:`Rules 09 (2026-10-28): the skeleton pulses like the reference — opacity 1 → 0.5 → 1 every 2 s, repeating.`,...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "Accessibility",
  render: () => <Skeleton data-testid="skeleton" shape="block" />,
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByTestId('skeleton')).toHaveAttribute('aria-hidden', 'true');
  }
}`,...d.parameters?.docs?.source},description:{story:`Skeletons are decorative.`,...d.parameters?.docs?.description}}}})))()}export{a as n,p as r,l as t};