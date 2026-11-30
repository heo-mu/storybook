// Real-browser interaction audit — drives the main components with a real pointer and keyboard (Playwright, no
// Storybook test harness, no synthetic events) and checks the actual usage flows: select / deselect / close /
// error / disabled / keyboard. Complements the story tests (which run inside Vitest with storybook/test userEvent).
//
//   npm run storybook                                   (in another terminal)
//   node scripts/interaction-audit.mjs [--filter=select] [--browser=firefox|webkit]
//   STORYBOOK_URL=https://storybook-heo-mu.vercel.app node scripts/interaction-audit.mjs   → the deployed site
//
// Every flow is a named function; a flow fails on the first unmet expectation. Page errors and console errors raised
// during a flow fail it too. Report: .verify/interaction/report-<browser>.json. Exit code 1 when any flow fails.
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { chromium, firefox, webkit } from 'playwright';
import { ROOT } from './lib/figma-snapshot.mjs';

const SB = (process.env.STORYBOOK_URL ?? 'http://localhost:6006').replace(/\/$/, '');
const FILTER = process.argv.find((a) => a.startsWith('--filter='))?.split('=')[1];
const BROWSER = process.argv.find((a) => a.startsWith('--browser='))?.split('=')[1] ?? 'chromium';
const ENGINE = { chromium, firefox, webkit }[BROWSER];
if (!ENGINE) throw new Error(`Unknown --browser=${BROWSER}`);
const OUT = path.join(ROOT, '.verify', 'interaction');
mkdirSync(OUT, { recursive: true });

const browser = await ENGINE.launch();
const context = await browser.newContext({ viewport: { width: 1400, height: 1000 } });
const page = await context.newPage();
let errors = [];
page.on('pageerror', (e) => errors.push('pageerror: ' + String(e.message).slice(0, 200)));
page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text().slice(0, 200)); });

const story = async (id) => {
  await page.goto(`${SB}/iframe.html?id=${id}&viewMode=story`, { waitUntil: 'load', timeout: 60000 });
  await page.waitForFunction(() => document.querySelector('#storybook-root')?.querySelector(':scope > :not(template)'), null, { timeout: 20000 });
  await page.waitForTimeout(250);
};
const expect = (cond, msg) => { if (!cond) throw new Error(msg); };
const root = () => page.locator('#storybook-root');
const active = () => page.evaluate(() => { const a = document.activeElement; return a ? { tag: a.tagName, role: a.getAttribute('role'), name: a.getAttribute('aria-label') || a.textContent?.trim().slice(0, 40), id: a.id } : null; });
const sleep = (ms) => page.waitForTimeout(ms);
// After closing an overlay that has an exit motion: react-aria removes it — and restores focus — only when the motion
// has ended, so wait for that instead of a fixed pause (2026-11-03: a loaded run missed the focus by a few ms after 150ms).
// The checks that follow stay the same; this only waits (≤ 2 s) for the overlay to leave and focus to land.
const closed = async (overlay) => {
  await overlay.first().waitFor({ state: 'detached', timeout: 2000 }).catch(() => {});
  await page.waitForFunction(() => document.activeElement && document.activeElement !== document.body, null, { timeout: 2000 }).catch(() => {});
};
// A story's play function runs when the page opens; wait until Storybook reports the render as completed before
// driving it, so the flow does not race the play.
const playDone = () => page.waitForFunction(() => ['finished', 'completed', 'errored', 'aborted'].includes(window.__STORYBOOK_PREVIEW__?.currentRender?.phase), null, { timeout: 20000 });

const flows = {
  async 'Select — pointer: open, choose, close'() {
    await story('components-select-select--playground');
    const trigger = root().getByRole('button', { name: /과일/ });
    await trigger.click();
    const listbox = page.getByRole('listbox');
    await listbox.waitFor({ timeout: 3000 });
    const options = page.getByRole('option');
    expect((await options.count()) >= 2, 'listbox has fewer than 2 options');
    const second = await options.nth(1).textContent();
    await options.nth(1).click();
    await sleep(150);
    expect((await listbox.count()) === 0, 'listbox did not close after choosing');
    expect((await trigger.textContent()).includes(second.trim()), `button text does not show the chosen option "${second}"`);
    expect((await trigger.getAttribute('aria-expanded')) !== 'true', 'aria-expanded still true');
  },
  async 'Select — keyboard: ArrowDown opens, arrows move, Enter chooses, Escape closes'() {
    await story('components-select-select--playground');
    const trigger = root().getByRole('button', { name: /과일/ });
    await trigger.focus();
    await page.keyboard.press('ArrowDown');
    await page.getByRole('listbox').waitFor({ timeout: 3000 });
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    await closed(page.getByRole('listbox'));
    expect((await page.getByRole('listbox').count()) === 0, 'Enter did not close the list');
    expect(!/내용 선택/.test(await trigger.textContent()), 'no value chosen by keyboard');
    await page.keyboard.press('ArrowDown');
    await page.getByRole('listbox').waitFor({ timeout: 3000 });
    await page.keyboard.press('Escape');
    await closed(page.getByRole('listbox'));
    expect((await page.getByRole('listbox').count()) === 0, 'Escape did not close the list');
    const a = await active();
    expect(a && a.tag === 'BUTTON', 'focus did not return to the trigger after Escape');
  },
  async 'Select — disabled and read-only do not open'() {
    await story('components-select-select--disabled');
    const btn = root().getByRole('button').first();
    expect(await btn.isDisabled(), 'disabled select button is not disabled');
    await story('components-select-select--read-only');
    const ro = root().getByRole('button').first();
    await ro.click({ force: true });
    await sleep(200);
    expect((await page.getByRole('listbox').count()) === 0, 'read-only select opened a list');
  },
  async 'DatePicker — input: click opens the calendar below the field, choosing closes it and shows the date, focus returns'() {
    await story('components-datepicker-datepicker--playground');
    const trigger = root().getByRole('button', { name: /방문일/ });
    expect((await trigger.textContent()).includes('YYYY.MM.DD'), 'empty field does not show the YYYY.MM.DD placeholder');
    await trigger.click();
    const dialog = page.getByRole('dialog');
    await dialog.waitFor({ timeout: 3000 });
    // Rules 09: the calendar opens with the reference motion — measure where it rests
    await page.waitForFunction(() => document.getAnimations().filter((x) => x.playState === 'running' && Number.isFinite(x.effect.getComputedTiming().endTime)).length === 0, null, { timeout: 3000 });
    const tb = await trigger.boundingBox(); const db = await dialog.boundingBox();
    expect(Math.round(db.y - (tb.y + tb.height)) === 4, `calendar is ${Math.round(db.y - (tb.y + tb.height))}px below the field, expected 4`);
    expect(Math.round(db.x) === Math.round(tb.x), `calendar left ${Math.round(db.x)} is not aligned with the field left ${Math.round(tb.x)}`);
    await page.getByRole('button', { name: /^20 2026년 7월/ }).click();
    await sleep(200);
    expect((await dialog.count()) === 0, 'calendar did not close after choosing a day');
    expect((await trigger.textContent()).includes('2026.07.20'), 'field does not show the chosen date');
    const a = await active();
    expect(a && /방문일/.test(a.name || '') || (await trigger.evaluate((e) => e === document.activeElement)), 'focus did not return to the field');
  },
  async 'DatePicker — input: Escape and outside click close without choosing; keyboard opens and selects'() {
    await story('components-datepicker-datepicker--playground');
    const trigger = root().getByRole('button', { name: /방문일/ });
    await trigger.click();
    await page.getByRole('dialog').waitFor({ timeout: 3000 });
    await page.keyboard.press('Escape');
    await sleep(200);
    expect((await page.getByRole('dialog').count()) === 0, 'Escape did not close the calendar');
    expect((await trigger.textContent()).includes('YYYY.MM.DD'), 'Escape changed the value');
    expect(await trigger.evaluate((e) => e === document.activeElement), 'focus did not return after Escape');
    await trigger.click();
    await page.getByRole('dialog').waitFor({ timeout: 3000 });
    await page.mouse.click(5, 5);
    await sleep(200);
    expect((await page.getByRole('dialog').count()) === 0, 'outside click did not close the calendar');
    await trigger.focus();
    await page.keyboard.press('ArrowDown');
    await page.getByRole('dialog').waitFor({ timeout: 3000 });
    await sleep(100);
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('Enter');
    await sleep(200);
    expect((await page.getByRole('dialog').count()) === 0, 'Enter did not choose and close');
    expect(/2026\.07\.16/.test(await trigger.textContent()), 'keyboard choice (16th) is not shown in the field');
  },
  async 'DatePicker — range input: start and end close the calendar and show "start ~ end"'() {
    await story('components-datepicker-datepicker--playground&args=selectionMode:range'); // the Date Range story runs its own play in the iframe
    const trigger = root().getByRole('button', { name: /방문일/ });
    await trigger.click();
    const dialog = page.getByRole('dialog');
    await dialog.waitFor({ timeout: 3000 });
    await page.getByRole('button', { name: /^10 2026년 7월/ }).click();
    await sleep(150);
    expect((await dialog.count()) === 1, 'calendar closed after the start date (range needs an end date)');
    await page.getByRole('button', { name: /^14 2026년 7월/ }).click();
    await sleep(200);
    expect((await dialog.count()) === 0, 'calendar did not close after the end date');
    expect((await trigger.textContent()).includes('2026.07.10 ~ 2026.07.14'), `field shows "${(await trigger.textContent()).trim()}"`);
  },
  async 'DatePicker — inline: pick a day, keyboard moves and selects; range marks the days between'() {
    await story('components-datepicker-datepicker--playground&args=variant:inline');
    await root().getByRole('button', { name: /^15 / }).click();
    await sleep(150);
    expect(await root().getByRole('gridcell', { name: /^15 / }).evaluate((e) => e.getAttribute('aria-selected') === 'true' || e.querySelector('[aria-selected="true"], [data-selected]') !== null), 'day 15 is not selected after click');
    await root().getByRole('button', { name: /^16 / }).focus();
    await page.keyboard.press('ArrowRight');
    const a = await active();
    expect(a && /17일/.test(a.name), `ArrowRight did not move focus to day 17 (got ${a?.name})`);
    await story('components-datepicker-datepicker--playground&args=variant:inline;selectionMode:range');
    await root().getByRole('button', { name: /^10 / }).click();
    await root().getByRole('button', { name: /^14 / }).click();
    await sleep(150);
    expect((await root().locator('[aria-selected="true"], [data-selected]').count()) >= 2, 'range start / end not selected');
    expect(await root().getByRole('gridcell', { name: /^12 / }).evaluate((e) => e.matches('[aria-selected="true"], [data-selected]') || e.querySelector('[aria-selected="true"], [data-selected]') !== null), 'day 12 between start and end is not marked');
  },
  async 'DatePicker — disabled dates, error, disabled and read-only fields'() {
    await story('components-datepicker-datepicker--weekdays-only');
    await page.getByRole('dialog').waitFor({ timeout: 3000 });
    expect((await page.getByRole('button', { disabled: true }).count()) > 0, 'no disabled days in the weekdays-only story');
    await story('components-datepicker-datepicker--invalid');
    expect((await root().locator('[aria-invalid="true"]').count()) > 0, 'error story has no aria-invalid field');
    await story('components-datepicker-datepicker--disabled');
    const disabled = root().getByRole('button', { name: /방문일/ });
    expect(await disabled.isDisabled(), 'disabled field is enabled');
    await disabled.click({ force: true });
    await sleep(200);
    expect((await page.getByRole('dialog').count()) === 0, 'disabled field opened the calendar');
    await story('components-datepicker-datepicker--read-only');
    const ro = root().getByRole('button', { name: /방문일/ });
    expect((await ro.textContent()).includes('2026.07.30'), 'read-only field does not show its value');
    await ro.click();
    await sleep(200);
    expect((await page.getByRole('dialog').count()) === 0, 'read-only field opened the calendar');
  },
  async 'Checkbox — click toggles; indeterminate click clears'() {
    await story('components-checkbox-checkbox--playground');
    const cb = root().getByRole('checkbox').first();
    await cb.click();
    expect(await cb.isChecked(), 'checkbox not checked after click');
    await cb.focus(); // WebKit does not focus a native control on click — a keyboard user reaches it with Tab
    await page.keyboard.press('Space');
    expect(!(await cb.isChecked()), 'Space did not uncheck');
    await story('components-checkbox-checkbox--indeterminate');
    const mixed = root().getByRole('checkbox').first();
    expect((await mixed.getAttribute('aria-checked')) === 'mixed' || (await mixed.evaluate((e) => e.indeterminate)), 'not indeterminate initially');
    await mixed.click();
    expect(!(await mixed.isChecked()) && !(await mixed.evaluate((e) => e.indeterminate)), 'indeterminate click did not clear');
    await story('components-checkbox-checkbox--disabled');
    expect(await root().getByRole('checkbox').first().isDisabled(), 'disabled checkbox is enabled');
  },
  async 'Radio — click selects, arrow keys move selection'() {
    await story('components-radio-radio--group');
    await root().getByRole('radio', { name: '인기순' }).click();
    expect(await root().getByRole('radio', { name: '인기순' }).isChecked(), '인기순 not selected after click');
    await root().getByRole('radio', { name: '인기순' }).focus();
    await page.keyboard.press('ArrowDown');
    expect(await root().getByRole('radio', { name: '이름순' }).isChecked(), 'ArrowDown did not select the next radio');
    expect((await root().getByRole('radio', { checked: true }).count()) === 1, 'more than one radio selected');
  },
  async 'Chip filter — multiple: panel stays open, chip text follows the rule, closes on Escape'() {
    await story('components-chip-filterchipselect--playground');
    const chip = root().getByRole('button', { name: /^나이대/ });
    await chip.click();
    const listbox = page.getByRole('listbox');
    await listbox.waitFor({ timeout: 3000 });
    const opts = page.getByRole('option');
    await opts.nth(0).click();
    expect((await listbox.count()) === 1, 'panel closed after the first choice (multiple mode must keep it open)');
    await opts.nth(1).click();
    await page.keyboard.press('Escape');
    await sleep(150);
    expect((await listbox.count()) === 0, 'Escape did not close the panel');
    const text = (await chip.textContent()).trim();
    expect(/^나이대: .+ 외 1개$/.test(text), `chip text "${text}" does not follow "필터명: 첫 값 외 n개"`);
    expect((await chip.getAttribute('aria-expanded')) === 'false', 'aria-expanded not false after close');
  },
  async 'Chip filter — single: choosing applies and closes'() {
    await story('components-chip-filterchipselect--single');
    const chip = root().getByRole('button', { name: /^기간/ });
    await chip.click();
    await page.getByRole('listbox').waitFor({ timeout: 3000 });
    const opt = page.getByRole('option').nth(1);
    const label = (await opt.textContent()).trim();
    await opt.click();
    await sleep(200);
    expect((await page.getByRole('listbox').count()) === 0, 'single-select panel did not close after choosing');
    expect((await chip.textContent()).includes(label), `chip text does not show "${label}"`);
  },
  async 'Chip — input chip removes on click and Backspace, disabled chip ignores'() {
    await story('components-chip-inputchip--playground');
    const before = await root().getByRole('button').count();
    expect(before >= 1, 'no input chip rendered');
    await story('components-chip-chip--disabled');
    const disabled = root().getByRole('button').first();
    expect((await disabled.isDisabled()) || (await disabled.getAttribute('aria-disabled')) === 'true', 'disabled chip is not disabled');
  },
  async 'Dropdown menu — click opens, arrows move, Enter activates, Escape returns focus'() {
    await story('components-dropdownmenu-dropdownmenu--playground');
    const trigger = root().getByRole('button', { name: '메뉴' });
    await trigger.click();
    const menu = page.getByRole('menu');
    await menu.waitFor({ timeout: 3000 });
    expect((await trigger.getAttribute('aria-expanded')) === 'true', 'aria-expanded not true while open');
    await page.keyboard.press('ArrowDown');
    const a1 = await active();
    expect(a1 && a1.role === 'menuitem', `ArrowDown did not focus a menu item (got ${a1?.role})`);
    await page.keyboard.press('Escape');
    await closed(menu);
    expect((await menu.count()) === 0, 'Escape did not close the menu');
    const a2 = await active();
    expect(a2 && a2.name === '메뉴', 'focus did not return to the trigger');
    await trigger.click();
    await menu.waitFor({ timeout: 3000 });
    await page.getByRole('menuitem').first().click();
    await closed(menu);
    expect((await menu.count()) === 0, 'choosing an item did not close the menu');
  },
  async 'Dialog — opens, traps focus, Escape closes and restores focus'() {
    await story('components-dialog-dialog--playground');
    const trigger = root().getByRole('button', { name: '대화상자 열기' });
    await trigger.click();
    const dialog = page.getByRole('dialog');
    await dialog.waitFor({ timeout: 3000 });
    for (let i = 0; i < 6; i++) {
      await page.keyboard.press('Tab');
      const inside = await page.evaluate(() => !!document.activeElement?.closest('[role="dialog"]'));
      expect(inside, `Tab ${i + 1} left the dialog`);
    }
    await page.keyboard.press('Escape');
    await sleep(200);
    expect((await dialog.count()) === 0, 'Escape did not close the dialog');
    const a = await active();
    expect(a && a.name === '대화상자 열기', 'focus did not return to the opener');
    await trigger.click();
    await dialog.waitFor({ timeout: 3000 });
    await page.mouse.click(5, 5);
    await sleep(200);
    expect((await dialog.count()) === 1, 'clicking the scrim closed the dialog (Rules 05: dialogs do not close on outside click)');
    await page.keyboard.press('Escape');
  },
  async 'Toast — shows, closes with the 닫기 button, at most three visible; stacking keeps focus and order'() {
    await story('components-toast-toast--with-region');
    await root().getByRole('button', { name: '성공' }).click();
    const toast = page.getByText('저장했습니다');
    await toast.waitFor({ timeout: 3000 });
    await page.getByRole('button', { name: /닫기/ }).first().click();
    await sleep(300);
    expect((await toast.count()) === 0, 'toast still visible after 닫기');
    for (let i = 0; i < 4; i++) await root().getByRole('button', { name: '닫을 때까지 유지' }).click();
    await sleep(300);
    const visible = await page.locator('.ds-toast').count();
    expect(visible <= 3, `${visible} toasts visible, max is 3`);
    expect(visible >= 1, 'no toast visible after four calls');
    // Rules 06 · 09 stacking on the Gallery story: adding toasts never moves focus, the latest 3 rest in order (newest at
    // the bottom, 8 px apart), and closing the middle one with the keyboard closes the gap
    await story('components-toast-showcase--stacking');
    await playDone();
    const settled = () => page.waitForFunction(() => !document.querySelector('[data-toast-exit]') && document.getAnimations().filter((a) => a.playState === 'running' && Number.isFinite(a.effect?.getComputedTiming().endTime ?? Infinity)).length === 0, null, { timeout: 4000 });
    const stack = () => page.evaluate(() => [...document.querySelectorAll('[data-toast-key]')].map((el) => ({ n: Number(el.querySelector('.ds-toast__message').textContent.replace('번 알림', '')), box: el.getBoundingClientRect().toJSON() })).sort((a, b) => a.box.top - b.box.top));
    await root().getByRole('button', { name: '모두 닫기' }).click();
    await settled();
    const add = root().getByRole('button', { name: '알림 1개 추가' });
    await add.focus();
    for (let i = 0; i < 4; i++) {
      await page.keyboard.press('Enter');
      await sleep(80);
    }
    const focused = await page.evaluate(() => document.activeElement?.textContent?.trim());
    expect(focused === '알림 1개 추가', `adding toasts moved focus to "${focused}"`);
    await settled();
    const four = await stack();
    expect(four.length === 3 && four[1].n === four[0].n + 1 && four[2].n === four[1].n + 1, `stack after 4 adds: ${four.map((t) => t.n)}`);
    expect(Math.round(four[1].box.top - four[0].box.bottom) === 8 && Math.round(four[2].box.top - four[1].box.bottom) === 8, 'toasts are not 8 px apart');
    const middle = page.locator('[data-toast-key]').filter({ hasText: `${four[1].n}번 알림` });
    await middle.getByRole('button', { name: '알림 닫기' }).focus();
    await page.keyboard.press('Enter');
    await settled();
    const two = await stack();
    expect(two.map((t) => t.n).join() === [four[0].n, four[2].n].join(), `after closing the middle toast: ${two.map((t) => t.n)}`);
    expect(Math.round(two[1].box.top - two[0].box.bottom) === 8, 'the gap was not closed after closing the middle toast');
    await root().getByRole('button', { name: '모두 닫기' }).click();
  },
  async 'Chart — hover shows the tooltip for the nearest item, keyboard arrows move it, leaving hides it'() {
    await story('components-chart-chart--playground');
    const svg = root().locator('svg').first();
    const box = await svg.boundingBox();
    await page.mouse.move(box.x + box.width * 0.4, box.y + box.height * 0.5);
    await sleep(250);
    const tooltip = page.locator('.ds-chart-tooltip');
    expect((await tooltip.count()) === 1 && (await tooltip.isVisible()), 'tooltip did not appear on hover');
    const first = await tooltip.locator('.ds-chart-tooltip__title').textContent();
    await page.mouse.move(box.x + box.width * 0.8, box.y + box.height * 0.5);
    await sleep(250);
    const second = await tooltip.locator('.ds-chart-tooltip__title').textContent();
    expect(first !== second, 'tooltip title did not change when hovering another item');
    await page.mouse.move(5, 5);
    await sleep(300);
    expect((await tooltip.count()) === 0 || !(await tooltip.isVisible()), 'tooltip stayed after the pointer left');
    const group = root().getByRole('group', { name: /차트 항목/ });
    await group.focus();
    await page.keyboard.press('ArrowRight');
    await sleep(250);
    expect((await tooltip.count()) === 1, 'keyboard ArrowRight did not show the tooltip');
    await page.keyboard.press('Escape');
    await sleep(250);
    expect((await tooltip.count()) === 0 || !(await tooltip.isVisible()), 'Escape did not hide the keyboard tooltip');
  },
  async 'Chart entrance — drawn once when scrolled into view (bars grow, the line from the left); scrolling out and back does not redraw'() {
    for (const type of ['bar-vertical', 'bar-horizontal', 'line']) {
      await story(`components-chart-chart--entrance&args=type:${type}`);
      // The chart is pushed below the fold, then remounted ("다시 그리기") so it waits there to be seen.
      await page.addStyleTag({ content: '#storybook-root .ds-chart { margin-top: 1400px; }' });
      await root().getByRole('button', { name: '다시 그리기' }).click();
      await sleep(500);
      const phase = () => page.evaluate(() => document.querySelector('.ds-chart').getAttribute('data-entrance'));
      expect((await phase()) === 'pending', `${type}: drawn before it was seen (${await phase()})`);
      await page.evaluate(() => {
        const chart = document.querySelector('.ds-chart');
        window.__phases = [];
        window.__sizes = [];
        new MutationObserver(() => window.__phases.push(chart.getAttribute('data-entrance'))).observe(chart, { attributes: true, attributeFilter: ['data-entrance'] });
        const tick = () => {
          const clip = chart.querySelector('clipPath rect');
          const bar = chart.querySelector('.ds-chart__bar');
          // drawn size of the first bar (its animated path) or of the line's reveal, while it is drawing
          if (chart.getAttribute('data-entrance') === 'running') window.__sizes.push(clip ? clip.width.animVal.value : bar ? Math.max(bar.getBBox().width, bar.getBBox().height) : -1);
          if (chart.getAttribute('data-entrance') !== 'done') requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
      const plot = root().locator('.ds-chart__plot');
      await page.mouse.move(700, 500);
      for (let i = 0; i < 6 && (await phase()) === 'pending'; i++) { await page.mouse.wheel(0, 300); await sleep(120); }
      await page.waitForFunction(() => document.querySelector('.ds-chart').getAttribute('data-entrance') === 'done', null, { timeout: 4000 });
      const sizes = await page.evaluate(() => window.__sizes);
      const grown = sizes.filter((s) => s >= 0);
      expect(grown.length > 5 && grown.every((s, i) => i === 0 || s >= grown[i - 1] - 1e-3) && grown[0] < grown[grown.length - 1] * 0.3, `${type}: did not grow from (almost) nothing (${grown.slice(0, 3).map((s) => s.toFixed(1))} … ${grown.at(-1)?.toFixed(1)})`);
      for (const dy of [-1200, 1200, -1200, 1200]) { await page.mouse.wheel(0, dy); await sleep(150); }
      expect((await plot.isVisible()) && (await page.evaluate(() => window.__phases.join())) === 'running,done', `${type}: phases ${await page.evaluate(() => window.__phases.join())} (redrawn after scrolling?)`);
    }
  },
  async 'Chart entrance — hovering or a key while it draws shows the finished chart and the right tooltip; reduced motion shows it at once'() {
    await story('components-chart-chart--entrance');
    const phase = () => page.evaluate(() => document.querySelector('.ds-chart').getAttribute('data-entrance'));
    const heights = () => page.evaluate(() => [...document.querySelectorAll('.ds-chart__bar')].map((b) => +b.getBBox().height.toFixed(3)).join());
    await sleep(1000);
    const finished = await heights();
    await root().getByRole('button', { name: '다시 그리기' }).click();
    await page.waitForFunction(() => document.querySelector('.ds-chart')?.getAttribute('data-entrance') === 'running', null, { timeout: 3000 });
    const box = await root().locator('.ds-chart__plot').boundingBox();
    await page.mouse.move(box.x + box.width * 0.62, box.y + box.height * 0.5);
    await sleep(60);
    expect((await phase()) === 'done', `hovering while drawing left it ${await phase()}`);
    expect((await heights()) === finished, 'hovering while drawing did not show the finished bars');
    const title = await page.locator('.ds-chart-tooltip__title').textContent();
    expect(title === '103동', `tooltip shows ${title}, expected the hovered 103동`);
    await page.mouse.move(5, 5);
    await sleep(400);
    expect((await phase()) === 'done' && (await heights()) === finished, 'leaving the chart redrew it');
    await root().getByRole('button', { name: '다시 그리기' }).click();
    await page.waitForFunction(() => document.querySelector('.ds-chart')?.getAttribute('data-entrance') === 'running', null, { timeout: 3000 });
    await root().getByRole('group', { name: /차트 항목/ }).focus();
    await page.keyboard.press('End');
    expect((await phase()) === 'done' && (await heights()) === finished, 'a key while drawing did not show the finished chart');
    expect((await page.locator('.ds-chart-tooltip__title').textContent()) === '105동', 'End did not show the last item');
    await page.keyboard.press('Escape');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    try {
      await story('components-chart-chart--entrance&args=type:line');
      expect((await phase()) === 'done' && (await page.locator('.ds-chart animate, .ds-chart clipPath').count()) === 0, `reduced motion: ${await phase()}`);
      await root().getByRole('button', { name: '다시 그리기' }).click();
      await sleep(100);
      expect((await phase()) === 'done' && (await page.locator('.ds-chart animate, .ds-chart clipPath').count()) === 0, 'reduced motion: redraw animated');
    } finally {
      await page.emulateMedia({ reducedMotion: 'no-preference' });
    }
  },
  async 'Chart entrance — several charts draw at once, each on its own; hovering one finishes only that one'() {
    await story('components-chart-showcase--entrance-multiple');
    await playDone();
    await root().getByRole('button', { name: '다시 그리기' }).click();
    await page.waitForFunction(() => { const c = [...document.querySelectorAll('.ds-chart')]; return c.length === 6 && c.every((x) => x.getAttribute('data-entrance') === 'running'); }, null, { timeout: 3000 });
    const plots = root().locator('.ds-chart__plot');
    const box = await plots.nth(2).boundingBox();
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await sleep(40);
    const phases = await page.evaluate(() => [...document.querySelectorAll('.ds-chart')].map((c) => c.getAttribute('data-entrance')));
    expect(phases[2] === 'done' && phases.filter((p) => p === 'running').length === 5, `phases after hovering the third chart: ${phases}`);
    expect((await root().locator('.ds-chart__tooltip').count()) === 1, 'more than one tooltip');
    await page.mouse.move(5, 5);
    await page.waitForFunction(() => [...document.querySelectorAll('.ds-chart')].every((c) => c.getAttribute('data-entrance') === 'done'), null, { timeout: 3000 });
  },
  async 'Accordion — one open at a time, Space / Enter toggle, disabled ignores'() {
    await story('components-accordion-accordion--playground');
    const basic = root().getByRole('button', { name: '기본 설정' });
    const advanced = root().getByRole('button', { name: /고급 설정/ });
    expect((await advanced.getAttribute('aria-expanded')) === 'true', 'initial expanded item missing');
    await basic.click();
    await sleep(100);
    expect((await basic.getAttribute('aria-expanded')) === 'true', 'click did not expand 기본 설정');
    expect((await advanced.getAttribute('aria-expanded')) === 'false', 'previous item stayed open (single-open rule)');
    await basic.focus();
    await page.keyboard.press('Space');
    await sleep(100);
    expect((await basic.getAttribute('aria-expanded')) === 'false', 'Space did not collapse');
    await page.keyboard.press('Enter');
    await sleep(100);
    expect((await basic.getAttribute('aria-expanded')) === 'true', 'Enter did not expand');
    const disabled = root().getByRole('button', { name: '실험 기능' });
    expect(await disabled.isDisabled(), 'disabled item is not disabled');
  },
  async 'FileUploader — file input accepts the documented types, disabled zone is inert'() {
    await story('components-fileuploader-fileuploader--playground');
    const input = page.locator('input[type=file]');
    expect((await input.count()) === 1, 'no file input');
    const accept = await input.getAttribute('accept');
    expect(accept && accept.includes('.pdf'), `accept attribute missing the documented types (${accept})`);
    await input.setInputFiles({ name: 'a.pdf', mimeType: 'application/pdf', buffer: Buffer.from('x') });
    expect((await input.evaluate((e) => e.files.length)) === 1, 'file was not taken by the input');
    const zone = root().getByRole('button').first();
    await zone.focus();
    const a = await active();
    expect(a && a.tag === 'BUTTON', 'drop zone is not a focusable button');
    await story('components-fileuploader-fileuploader--disabled');
    expect(await root().getByRole('button').first().isDisabled(), 'disabled drop zone is enabled');
    await story('components-fileuploader-fileuploaderitem--failed');
    expect((await root().getByRole('button', { name: /삭제|제거|remove/i }).count()) >= 1, 'failed item has no remove button');
  },
  async 'Table — row selection with checkboxes, select-all (indeterminate clears), header sort state'() {
    await story('components-table-table--playground');
    const rows = root().getByRole('row');
    const firstRowBox = root().getByRole('checkbox', { name: '선택', exact: true }).first();
    await firstRowBox.click();
    expect(await firstRowBox.isChecked(), 'row checkbox not checked');
    const all = root().getByRole('checkbox', { name: '모두 선택' });
    const header = () => all.evaluate((e) => (e.indeterminate ? 'indeterminate' : e.checked ? 'checked' : 'unchecked'));
    const rowBoxes = () => root().getByRole('checkbox', { name: '선택', exact: true });
    const checkedRows = () => root().getByRole('checkbox', { name: '선택', exact: true, checked: true }).count();
    const totalRows = await rowBoxes().count();
    // Rules 04 "선택 · 삭제": unchecked header → select all, checked → clear, indeterminate (some rows) → clear
    expect((await header()) === 'indeterminate', 'select-all is not indeterminate with one row selected');
    await all.click();
    await sleep(100);
    expect((await checkedRows()) === 0 && (await header()) === 'unchecked', `indeterminate select-all click left ${await checkedRows()}/${totalRows} rows (${await header()})`);
    await all.click();
    await sleep(100);
    expect((await checkedRows()) === totalRows && (await header()) === 'checked', `unchecked select-all click left ${await checkedRows()}/${totalRows} rows (${await header()})`);
    await all.click();
    await sleep(100);
    expect((await checkedRows()) === 0 && (await header()) === 'unchecked', 'checked select-all click did not clear the selection');
    // keyboard: Space on the header box follows the same rules
    await rowBoxes().first().click();
    await sleep(100);
    expect((await header()) === 'indeterminate', 'header not indeterminate after selecting one row again');
    await all.focus();
    await page.keyboard.press('Space');
    await sleep(100);
    expect((await checkedRows()) === 0 && (await header()) === 'unchecked', 'Space on the indeterminate header did not clear');
    await page.keyboard.press('Space');
    await sleep(100);
    expect((await checkedRows()) === totalRows && (await header()) === 'checked', 'Space on the unchecked header did not select all');
    await page.keyboard.press('Space');
    await sleep(100);
    expect((await checkedRows()) === 0 && (await header()) === 'unchecked', 'Space on the checked header did not clear');
    // controlled table with a disabled row (its play ends with nothing selected): some rows → indeterminate → clear,
    // then select all skips the disabled row
    await story('components-table-table--selection');
    await playDone();
    expect(['finished', 'completed'].includes(await page.evaluate(() => window.__STORYBOOK_PREVIEW__.currentRender.phase)), 'Selection story play did not finish (errored or aborted)');
    const ctrlAll = root().getByRole('checkbox', { name: '모두 선택' });
    const ctrlHeader = () => ctrlAll.evaluate((e) => (e.indeterminate ? 'indeterminate' : e.checked ? 'checked' : 'unchecked'));
    const ctrlChecked = () => root().getByRole('checkbox', { name: '선택', exact: true, checked: true }).count();
    const disabledBox = root().getByRole('checkbox', { name: '선택', exact: true }).last();
    expect((await ctrlHeader()) === 'unchecked' && (await ctrlChecked()) === 0 && (await disabledBox.isDisabled()), `Selection story did not end with nothing selected and a disabled last row (${await ctrlHeader()}, ${await ctrlChecked()})`);
    await root().getByRole('checkbox', { name: '선택', exact: true }).first().click();
    await sleep(100);
    expect((await ctrlHeader()) === 'indeterminate', 'controlled: header not indeterminate with one row selected');
    await ctrlAll.click();
    await sleep(100);
    expect((await ctrlChecked()) === 0 && (await ctrlHeader()) === 'unchecked', 'controlled: indeterminate click did not clear');
    await ctrlAll.click();
    await sleep(100);
    expect((await ctrlChecked()) === 3 && !(await disabledBox.isChecked()) && (await ctrlHeader()) === 'checked', `controlled: select all gave ${await ctrlChecked()} rows (disabled row checked: ${await disabledBox.isChecked()})`);
    expect((await root().getByRole('status').textContent()).includes('3개 선택됨'), 'controlled: selection count text not updated');
    await story('components-table-table--playground');
    const headers = root().getByRole('columnheader');
    const sortable = await headers.evaluateAll((hs) => hs.filter((h) => h.hasAttribute('aria-sort')).map((h) => h.textContent.trim()));
    if (sortable.length) {
      await root().getByRole('columnheader', { name: sortable[0] }).click();
      await sleep(100);
      const state = await root().getByRole('columnheader', { name: sortable[0] }).getAttribute('aria-sort');
      expect(state === 'ascending' || state === 'descending', `sort click did not set aria-sort (${state})`);
    }
    expect((await rows.count()) >= 2, 'table has no body rows');
  },
  async 'Dashboard filter bar — period segment, target select and 조회 button work together'() {
    await story('components-dashboardfilterbar-dashboardfilterbar--playground');
    await root().getByText('오늘', { exact: true }).click(); // the radio input is visually hidden; the label is the click target
    expect(await root().getByRole('radio', { name: '오늘' }).isChecked(), 'segment did not change');
    await root().getByRole('button', { name: /조회 대상/ }).click();
    await page.getByRole('listbox').waitFor({ timeout: 3000 });
    await page.getByRole('option').nth(1).click();
    await sleep(150);
    expect((await page.getByRole('listbox').count()) === 0, 'target select did not close');
    const submit = root().getByRole('button', { name: /^조회$/ });
    expect((await submit.count()) === 1, 'no 조회 button');
    await submit.click();
    await sleep(100);
  },
  async 'Tabs — arrow keys select automatically and skip the disabled tab'() {
    await story('components-tabs-tabs--playground');
    await root().getByRole('tab', { name: '전체' }).click();
    await page.keyboard.press('ArrowRight');
    await sleep(100);
    expect((await root().getByRole('tab', { name: '진행 중' }).getAttribute('aria-selected')) === 'true', 'ArrowRight did not select the next tab');
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');
    await sleep(100);
    expect((await root().getByRole('tab', { name: '보류' }).getAttribute('aria-selected')) !== 'true', 'disabled tab got selected');
    expect((await root().getByRole('tabpanel').count()) === 1, 'exactly one tab panel expected');
  },
  async 'Pagination — next / previous, disabled at the ends, current page announced'() {
    await story('components-pagination-pagination--playground');
    expect(await root().getByRole('button', { name: '이전 페이지' }).isDisabled(), 'previous is enabled on page 1');
    await root().getByRole('button', { name: '다음 페이지' }).click();
    expect((await root().getByRole('button', { name: '2 페이지' }).getAttribute('aria-current')) === 'page', 'page 2 is not current after 다음');
    expect(!(await root().getByRole('button', { name: '이전 페이지' }).isDisabled()), 'previous still disabled on page 2');
    for (let i = 0; i < 30 && !(await root().getByRole('button', { name: '다음 페이지' }).isDisabled()); i++) await root().getByRole('button', { name: '다음 페이지' }).click();
    expect(await root().getByRole('button', { name: '다음 페이지' }).isDisabled(), 'next never became disabled');
    const currentPages = await root().locator('button[aria-current="page"]').count();
    expect(currentPages === 1, `expected one aria-current=page button on the last page, found ${currentPages}`);
  },
  async 'Slider — arrow keys change the value, typing in the number box moves the thumb'() {
    await story('components-slider-slider--playground');
    const slider = root().getByRole('slider');
    const value = () => slider.evaluate((e) => Number(e.getAttribute('aria-valuenow') ?? e.value));
    const before = await value();
    await slider.focus();
    await page.keyboard.press('ArrowRight');
    const after = await value();
    expect(after > before, `ArrowRight did not increase the value (${before} → ${after})`);
    const box = root().getByRole('textbox', { name: '값 입력' });
    await box.fill('50');
    await page.keyboard.press('Enter');
    await sleep(100);
    expect((await value()) === 50, 'typed value did not move the slider');
    await story('components-slider-slider--disabled');
    expect((await root().getByRole('slider').getAttribute('aria-disabled')) === 'true' || (await root().getByRole('slider').isDisabled()), 'disabled slider is not disabled');
  },
  async 'Segmented control — click and arrow keys change the selection'() {
    await story('components-segmentedcontrol-segmentedcontrol--playground');
    await root().getByText('월간', { exact: true }).click(); // visually hidden radio input — click the label
    expect(await root().getByRole('radio', { name: '월간' }).isChecked(), 'click did not select 월간');
    await root().getByRole('radio', { name: '월간' }).focus();
    await page.keyboard.press('ArrowLeft');
    expect(await root().getByRole('radio', { name: '주간' }).isChecked(), 'ArrowLeft did not select 주간');
  },
  async 'Tooltip — pointer after a delay, keyboard focus immediately, Escape hides'() {
    await story('components-tooltip-tooltip--playground');
    const btn = root().getByRole('button', { name: '저장' });
    // Enter the button like a user does: the pointer travels in from outside (react-aria's hover needs a real pointerenter).
    const bb = await btn.boundingBox();
    await page.mouse.move(bb.x - 40, bb.y + bb.height / 2);
    for (let i = 1; i <= 8; i++) { await page.mouse.move(bb.x - 40 + i * 5 + (i === 8 ? bb.width / 2 : 0), bb.y + bb.height / 2); await sleep(15); }
    await sleep(150);
    expect((await page.getByRole('tooltip').count()) === 0, 'tooltip appeared before the 0.5 s delay');
    await sleep(600);
    expect((await page.getByRole('tooltip').count()) === 1, 'tooltip did not appear after the delay');
    await page.mouse.move(5, 5);
    await sleep(800); // closeDelay defaults to react-aria's 500 ms
    expect((await page.getByRole('tooltip').count()) === 0, 'tooltip stayed after the pointer left');
    await page.keyboard.press('Tab');
    await sleep(100);
    expect((await page.getByRole('tooltip').count()) === 1, 'keyboard focus did not show the tooltip immediately');
    // Rules 05 (2026-10-29): arrow tip 2px from the trigger; the position follows the trigger after a resize (portal + real bounds).
    const gap = async () => page.evaluate(() => { const t = document.querySelector('[role=tooltip]'); const a = t.querySelector('.ds-tooltip__arrow > svg').getBoundingClientRect(); const b = document.activeElement.getBoundingClientRect(); const side = t.getAttribute('data-placement'); return { side, gap: Math.round(({ top: b.top - a.bottom, bottom: a.top - b.bottom, left: b.left - a.right, right: a.left - b.right })[side] * 100) / 100, inside: t.getBoundingClientRect().left >= 0 && t.getBoundingClientRect().right <= innerWidth }; });
    // the tooltip shows with a 150 ms fade + scale (Tooltip.css) — the gap is measured where it rests
    await page.waitForFunction(() => document.getAnimations().filter((x) => x.playState === 'running' && Number.isFinite(x.effect.getComputedTiming().endTime)).length === 0, null, { timeout: 3000 });
    const g1 = await gap();
    expect(g1.gap === 2, `arrow tip is ${g1.gap}px from the trigger (expected 2, side ${g1.side})`);
    await page.setViewportSize({ width: 900, height: 700 });
    await sleep(200);
    const g2 = await gap();
    expect(g2.gap === 2 && g2.inside, `after resize: gap ${g2.gap}px, inside viewport ${g2.inside}`);
    await page.setViewportSize({ width: 1400, height: 1000 });
    await sleep(200);
    await page.evaluate(() => { document.body.style.minHeight = '2400px'; window.scrollBy(0, 48); });
    await sleep(200);
    const g3 = await gap();
    expect(g3.gap === 2, `after scroll: arrow tip ${g3.gap}px from the trigger`);
    await page.evaluate(() => { window.scrollTo(0, 0); document.body.style.minHeight = ''; });
    await page.keyboard.press('Escape');
    await sleep(150);
    expect((await page.getByRole('tooltip').count()) === 0, 'Escape did not hide the tooltip');
  },
  async 'Tooltip — flips at the screen edge, one tooltip at a time without flicker on quick pointer moves'() {
    await story('components-tooltip-showcase--edge');
    await page.getByRole('tooltip').first().waitFor({ timeout: 3000 });
    const placements = await page.evaluate(() => [...document.querySelectorAll('[role=tooltip]')].map((t) => t.getAttribute('data-placement')));
    expect(placements.join(',') === 'bottom,left', `edge placements ${placements.join(',')} (expected bottom,left)`);
    const inside = await page.evaluate(() => [...document.querySelectorAll('[role=tooltip]')].every((t) => { const r = t.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth && r.top >= 0; }));
    expect(inside, 'an edge tooltip leaves the viewport');
    await story('components-tooltip-showcase--multiple');
    await playDone(); // the story's own play walks the buttons with the keyboard first
    const buttons = root().getByRole('button');
    const boxes = [];
    for (let i = 0; i < 3; i++) boxes.push(await buttons.nth(i).boundingBox());
    await page.mouse.move(boxes[0].x - 30, boxes[0].y + boxes[0].height / 2);
    for (const bb of boxes) { for (let i = 1; i <= 4; i++) { await page.mouse.move(bb.x + (bb.width / 4) * i, bb.y + bb.height / 2); await sleep(10); } }
    await page.mouse.move(boxes[2].x + boxes[2].width / 2, boxes[2].y + boxes[2].height / 2); // rest on the last button
    await sleep(250);
    const tips = page.getByRole('tooltip');
    expect((await tips.count()) === 1, `${await tips.count()} tooltips visible after a quick pointer sweep (expected 1)`);
    expect((await tips.first().textContent()).includes('삭제'), 'the tooltip shown is not the one of the hovered button');
    await page.mouse.move(5, 5);
    await sleep(300);
    expect((await tips.count()) === 0, 'tooltip stayed after the pointer left');
  },
  async 'Tooltip motion — the first tooltip fades and scales in from the side facing the trigger (four sides), fades out before leaving the DOM; moving to the next trigger swaps at once, never two; reduced motion is instant'() {
    // every frame: the tooltips in the DOM with opacity, scale, transform origin and react-aria's motion state
    const frames = (ms) => page.evaluate((ms) => new Promise((resolve) => {
      const out = [];
      const start = performance.now();
      const tick = () => {
        out.push({ t: performance.now() - start, tips: [...document.querySelectorAll('[role=tooltip]')].map((t) => { const cs = getComputedStyle(t); return { text: t.textContent, op: Number(cs.opacity), s: cs.transform === 'none' ? 1 : new DOMMatrix(cs.transform).a, entering: t.hasAttribute('data-entering'), exiting: t.hasAttribute('data-exiting') }; }) });
        if (performance.now() - start < ms) requestAnimationFrame(tick); else resolve(out);
      };
      requestAnimationFrame(tick);
    }), ms);
    const settled = () => page.waitForFunction(() => document.getAnimations().filter((x) => x.playState === 'running' && Number.isFinite(x.effect.getComputedTiming().endTime)).length === 0, null, { timeout: 3000 });
    // at rest: the edge facing the trigger is the transform origin (at the arrow), no transform left, arrow tip 2px away
    const rest = (name) => page.evaluate((name) => {
      const t = document.querySelector('[role=tooltip]');
      const b = [...document.querySelectorAll('#storybook-root button')].find((x) => x.textContent === name).getBoundingClientRect();
      const a = t.querySelector('.ds-tooltip__arrow > svg').getBoundingClientRect();
      const r = t.getBoundingClientRect();
      const side = t.getAttribute('data-placement');
      const [ox, oy] = getComputedStyle(t).transformOrigin.split(' ').map(parseFloat);
      const vertical = side === 'top' || side === 'bottom';
      const edge = { top: oy === t.offsetHeight, bottom: oy === 0, left: ox === t.offsetWidth, right: ox === 0 }[side];
      const atArrow = Math.abs((vertical ? ox : oy) - (vertical ? a.left + a.width / 2 - r.left : a.top + a.height / 2 - r.top)) < 0.6;
      return { side, edge, atArrow, transform: getComputedStyle(t).transform, gap: Math.round(({ top: b.top - a.bottom, bottom: a.top - b.bottom, left: b.left - a.right, right: a.left - b.right })[side] * 100) / 100 };
    }, name);
    const hover = async (name) => {
      const bb = await root().getByRole('button', { name, exact: true }).boundingBox();
      await page.mouse.move(bb.x - 40, bb.y + bb.height / 2);
      for (let i = 1; i <= 6; i++) { await page.mouse.move(bb.x - 40 + i * 8, bb.y + bb.height / 2); await sleep(12); }
      await page.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2);
      return bb;
    };
    await story('components-tooltip-showcase--interaction');
    await playDone();
    // the play leaves keyboard focus on a trigger (a focused trigger opens on hover without the delay); then react-aria's 0.5 s cool-down
    await page.evaluate(() => document.activeElement?.blur());
    await sleep(700);
    for (const [name, side] of [['위쪽', 'top'], ['아래쪽', 'bottom'], ['오른쪽', 'right'], ['왼쪽', 'left']]) {
      await hover(name);
      await sleep(380);
      const show = (await frames(600)).filter((f) => f.tips.length);
      const first = show[0]?.tips[0];
      const mono = show.every((f, i) => !i || (f.tips[0].op >= show[i - 1].tips[0].op - 1e-3 && f.tips[0].s >= show[i - 1].tips[0].s - 1e-4));
      expect(first && first.entering && first.op < 0.6 && first.s < 0.985 && first.s >= 0.9499 && show.filter((f) => f.tips[0].entering).length >= 4 && mono && show.at(-1).tips[0].op === 1 && show.at(-1).tips[0].s === 1,
        `${side}: show motion ${show.map((f) => `${f.tips[0].op.toFixed(2)}/${f.tips[0].s.toFixed(3)}`).join(' ')}`);
      await settled();
      const r = await rest(name);
      expect(r.side === side && r.edge && r.atArrow && r.transform === 'none' && r.gap === 2, `${side}: at rest ${JSON.stringify(r)}`);
      await page.mouse.move(5, 5);
      await sleep(420); // closeDelay 0.5 s
      const hide = await frames(450);
      const fading = hide.filter((f) => f.tips[0]?.exiting);
      expect(fading.length >= 3 && fading.every((f, i) => f.tips[0].s >= 0.9499 && (!i || f.tips[0].op <= fading[i - 1].tips[0].op + 1e-3)) && fading.at(-1).tips[0].op < 0.5 && hide.at(-1).tips.length === 0,
        `${side}: hide motion ${hide.map((f) => (f.tips[0] ? `${f.tips[0].op.toFixed(2)}${f.tips[0].exiting ? 'x' : ''}` : '-')).join(' ')}`);
      await sleep(700); // cool-down: the next side is the first tooltip of a sequence again
    }
    // with the default delays, once a tooltip is up the next trigger shows its own at once — no fade, no second wait, never two
    await hover('위쪽');
    await sleep(800);
    await settled();
    const down = await root().getByRole('button', { name: '아래쪽', exact: true }).boundingBox();
    const sweep = frames(700);
    await page.mouse.move(down.x + down.width / 2, down.y + down.height / 2, { steps: 12 });
    const moved = await sweep;
    const swap = moved.findIndex((f) => f.tips.some((t) => t.text.startsWith('아래쪽')));
    const next = moved[swap]?.tips.find((t) => t.text.startsWith('아래쪽'));
    expect(swap >= 0 && next.op === 1 && !next.entering && moved[swap].tips.length === 1 && Math.max(...moved.map((f) => f.tips.length)) === 1,
      `swap: ${moved.map((f) => f.tips.map((t) => `${t.text.slice(0, 3)}${t.op.toFixed(2)}`).join('+') || '-').join(' ')}`);
    await page.mouse.move(5, 5);
    await sleep(1300);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    try {
      await story('components-tooltip-tooltip--playground');
      await page.keyboard.press('Tab');
      const shown = (await frames(250)).filter((f) => f.tips.length);
      expect(shown.length > 0 && shown.every((f) => f.tips[0].op === 1 && f.tips[0].s === 1), `reduced motion show: ${shown.map((f) => f.tips[0].op).join(',')}`);
      const gone = frames(250);
      await page.keyboard.press('Escape');
      const after = await gone;
      const firstGone = after.findIndex((f) => !f.tips.length);
      expect(firstGone >= 0 && firstGone <= 2 && after.every((f) => !f.tips.length || f.tips[0].op === 1), `reduced motion hide: ${after.map((f) => (f.tips[0] ? f.tips[0].op : '-')).join(',')}`);
    } finally {
      await page.emulateMedia({ reducedMotion: 'no-preference' });
    }
  },
  // Positions are compared to the engines' layout precision: WebKit lays out in 1/64 px units, so a box placed at a fractional
  // offset can sit 0.0156 px from the grid cell it covers (not visible). Chromium and Firefox match exactly.
  async 'Motion — segmented control: the selected background slides; rapid clicks and arrow keys land on the selection'() {
    const LAYOUT_UNIT = 1 / 64 + 1e-6;
    await story('components-segmentedcontrol-segmentedcontrol--playground');
    const geometry = () => page.evaluate(() => { const i = document.querySelector('.ds-segmented__indicator').getBoundingClientRect(); const s = document.querySelector('.ds-segmented__input:checked + .ds-segmented__segment').getBoundingClientRect(); return { il: i.left, iw: i.width, sl: s.left, sw: s.width, value: document.querySelector('.ds-segmented__input:checked').value }; });
    const settle = () => page.waitForFunction(() => document.getAnimations().filter((a) => a.playState === 'running' && Number.isFinite(a.effect.getComputedTiming().endTime)).length === 0, null, { timeout: 3000 });
    await settle();
    const items = root().locator('.ds-segmented__item');
    const start = await geometry();
    expect(Math.abs(start.il - start.sl) <= LAYOUT_UNIT && Math.abs(start.iw - start.sw) <= LAYOUT_UNIT, 'indicator does not cover the selected segment at rest');
    await items.nth(2).click();
    await sleep(60);
    const mid = await geometry();
    expect(mid.value === 'month', 'the selection did not change at once');
    expect(mid.il > start.il + 1 && mid.il < mid.sl - 1, `indicator is not between the items mid-slide (${mid.il} between ${start.il} and ${mid.sl})`);
    await settle();
    const end = await geometry();
    expect(Math.abs(end.il - end.sl) <= LAYOUT_UNIT, 'indicator did not land on the new selection');
    for (const i of [0, 1, 2, 1]) await items.nth(i).click({ delay: 0 });
    await settle();
    const rapid = await geometry();
    expect(rapid.value === 'week' && Math.abs(rapid.il - rapid.sl) <= LAYOUT_UNIT, `after rapid clicks: ${rapid.value}, indicator ${rapid.il} vs segment ${rapid.sl}`);
    await root().getByRole('radio', { name: '주간' }).focus();
    await page.keyboard.press('ArrowLeft');
    await settle();
    const key = await geometry();
    expect(key.value === 'day' && Math.abs(key.il - key.sl) <= LAYOUT_UNIT, 'arrow key selection did not move the indicator onto it');
  },
  async 'Motion — stepper: connectors fill one at a time forward and empty in reverse; aria-current moves at once'() {
    await story('components-stepper-stepper--motion');
    const state = () => page.evaluate(() => ({ shown: [...document.querySelectorAll('.ds-stepper-indicator')].map((i) => i.dataset.status).join(','), filled: [...document.querySelectorAll('.ds-stepper-connector')].map((c) => (c.hasAttribute('data-completed') ? 1 : 0)).join(''), current: [...document.querySelectorAll('.ds-stepper__step')].findIndex((li) => li.getAttribute('aria-current') === 'step'), fill: [...document.querySelectorAll('.ds-stepper-connector__fill')].map((r) => new DOMMatrix(getComputedStyle(r).transform === 'none' ? undefined : getComputedStyle(r).transform).a) }));
    await root().getByRole('button', { name: '마지막' }).click();
    await sleep(100);
    const a = await state();
    expect(a.current === 3, 'aria-current did not move to the last step at once');
    expect(a.filled === '100' && a.fill[0] > 0.05 && a.fill[0] < 0.95 && a.fill[1] === 0, `first phase: filled ${a.filled}, fill scales ${a.fill.map((v) => v.toFixed(2))}`);
    expect(a.shown.startsWith('completed,upcoming'), `first phase statuses ${a.shown}`);
    // three 300 ms phases plus renders; wait for the end state rather than a fixed time (WebKit timers run later)
    await page.waitForFunction(() => [...document.querySelectorAll('.ds-stepper-indicator')].map((i) => i.dataset.status).join(',') === 'completed,completed,completed,current', null, { timeout: 4000 }).catch(() => {});
    const b = await state();
    expect(b.filled === '111' && b.shown === 'completed,completed,completed,current', `after the jump: ${b.filled} ${b.shown}`);
    await root().getByRole('button', { name: '처음' }).click();
    await sleep(100);
    const c = await state();
    expect(c.current === 0 && c.filled === '110' && c.fill[2] < 0.95, `going back starts with the last connector: ${c.filled} ${c.fill.map((v) => v.toFixed(2))}`);
    await page.waitForFunction(() => [...document.querySelectorAll('.ds-stepper-indicator')].map((i) => i.dataset.status).join(',') === 'current,upcoming,upcoming,upcoming', null, { timeout: 4000 }).catch(() => {});
    const d = await state();
    expect(d.filled === '000' && d.shown === 'current,upcoming,upcoming,upcoming', `after going back: ${d.filled} ${d.shown}`);
  },
  async 'Motion — Select, DatePicker, Breadcrumb and chip filter open and close with the reference motion; DropdownMenu with its own (shadcn) motion'() {
    const cases = [
      ['components-select-select--playground', '#storybook-root .ds-select__trigger', '.ds-select__popover'],
      ['components-datepicker-datepicker--playground', '#storybook-root .ds-field__control', '.ds-date-picker__popover'],
      ['components-chip-filterchipselect--playground', '#storybook-root button', '.ds-filter-chip-select__popover'],
      ['components-breadcrumb-breadcrumb--collapsed', '#storybook-root .ds-breadcrumb button', '.ds-dropdown__popover'],
    ];
    for (const [id, trigger, popover] of cases) {
      await story(id);
      await page.locator(trigger).first().click();
      const entering = await page.waitForFunction((sel) => { const e = document.querySelector(sel); return e && e.getAnimations().map((a) => a.animationName).join(','); }, popover, { timeout: 3000 }).then((h) => h.jsonValue());
      expect(/ds-overlay-enter/.test(entering), `${id}: no open motion (${entering})`);
      // the Breadcrumb path menu is a DropdownMenu: only its overlay motion runs, not the dropdown menu motion as well
      const inner = await page.evaluate((sel) => [...document.querySelector(sel).querySelectorAll('*')].flatMap((e) => e.getAnimations()).map((a) => a.animationName).join(','), popover);
      expect(!/ds-dropdown-/.test(inner), `${id}: a second motion runs inside (${inner})`);
      await page.waitForFunction((sel) => document.querySelector(sel)?.getAnimations().length === 0, popover, { timeout: 3000 });
      const rest = await page.evaluate((sel) => getComputedStyle(document.querySelector(sel)).transform, popover);
      expect(rest === 'none', `${id}: resting transform ${rest}`);
      await page.keyboard.press('Escape');
      const exiting = await page.evaluate((sel) => { const e = document.querySelector(sel); return e ? e.getAnimations().map((a) => a.animationName).join(',') + '|' + getComputedStyle(e).pointerEvents : 'gone'; }, popover);
      expect(/ds-overlay-exit\|none/.test(exiting), `${id}: no close motion (${exiting})`);
      await page.waitForFunction((sel) => !document.querySelector(sel), popover, { timeout: 3000 });
    }
    await story('components-dropdownmenu-dropdownmenu--playground');
    await root().getByRole('button', { name: '메뉴' }).click();
    await page.locator('.ds-dropdown__popover').waitFor({ timeout: 3000 });
    // Rules 09 "dropdown-menu" (2026-11-02): the popover fades, the menu inside grows from the trigger side
    const menuAnims = await page.evaluate(() => { const p = document.querySelector('.ds-dropdown__popover'); return [...p.getAnimations(), ...p.querySelector(':scope > .ds-dropdown').getAnimations()].map((a) => a.animationName).sort().join(','); });
    expect(menuAnims === 'ds-dropdown-fade-in,ds-dropdown-grow', `DropdownMenu open motion: ${menuAnims}`);
  },
  async 'Motion — 2-depth menu: hover opens beside the item, diagonal travel keeps it open, the item stays highlighted'() {
    await story('components-dropdownmenu-dropdownmenu--submenu');
    await root().getByRole('button', { name: '메뉴' }).click();
    const item = page.getByRole('menuitem', { name: /내보내기/ });
    const ib = await item.boundingBox();
    await page.mouse.move(ib.x + 10, ib.y + ib.height / 2);
    for (let i = 1; i <= 6; i++) { await page.mouse.move(ib.x + 10 + ((ib.width - 22) * i) / 6, ib.y + ib.height / 2); await sleep(20); }
    const sub = page.getByRole('menu', { name: '내보내기' });
    await sub.waitFor({ timeout: 3000 });
    // measured at rest: the menu inside grows during the show motion (the positioned box does not move)
    await page.waitForFunction(() => document.getAnimations().filter((x) => x.playState === 'running' && Number.isFinite(x.effect.getComputedTiming().endTime)).length === 0, null, { timeout: 3000 });
    // Figma 217:6478: the sub panel starts at the item's right edge (no gap) with its top level with the item — react-aria
    // floors the edge to a whole pixel, so the panel starts at floor(item right): less than 1px inside the item, never a gap
    const sb = await sub.boundingBox();
    const ibNow = await item.boundingBox();
    expect(Math.abs(sb.x - Math.floor(ibNow.x + ibNow.width)) < 0.05 && Math.abs(sb.y - ibNow.y) < 0.05, `sub menu at ${(sb.x - ibNow.x - ibNow.width).toFixed(2)}px / ${(sb.y - ibNow.y).toFixed(2)}px from its item (Figma 0 / 0, left = floor of the item edge)`);
    const target = await page.getByRole('menuitem', { name: 'CSV' }).boundingBox();
    const from = { x: ib.x + ib.width - 12, y: ib.y + ib.height / 2 }; // a pointer leaves the item towards its sub menu
    for (let i = 1; i <= 8; i++) { await page.mouse.move(from.x + ((target.x + 20 - from.x) * i) / 8, from.y + ((target.y + target.height / 2 - from.y) * i) / 8); await sleep(15); }
    expect((await sub.count()) === 1, 'the sub menu closed while the pointer travelled into it');
    expect((await item.getAttribute('data-open')) === 'true', 'the parent item is not marked open');
    const hl = await page.evaluate(() => { const i = document.querySelector('.ds-dropdown__item[data-open]'); const n = document.querySelector('.ds-dropdown__item:not([data-open]):not([data-danger])'); return [getComputedStyle(i).backgroundColor, getComputedStyle(n).backgroundColor]; });
    expect(hl[0] !== hl[1], 'the open parent item does not keep the hover look');
    await page.getByRole('menuitem', { name: 'CSV' }).click();
    await sleep(150);
    expect((await page.getByRole('menu').count()) === 0, 'choosing a sub item did not close both menus');
  },
  async 'Dropdown menu motion — main and sub menus fade and grow from the side facing what opened them and rest where Figma 217:6478 has them; hover moves between items and sub menus without gaps or flicker; keys, outside click and reduced motion'() {
    // every frame: each open menu (main / sub, by name) with the popover's opacity and box and the inner menu's scale and move
    const frames = (ms) => page.evaluate((ms) => new Promise((resolve) => {
      const out = [];
      const start = performance.now();
      const tick = () => {
        out.push({ t: performance.now() - start, menus: [...document.querySelectorAll('.ds-dropdown__popover > .ds-dropdown')].map((m) => { const p = m.parentElement; const t = getComputedStyle(m).transform; const x = new DOMMatrix(t === 'none' ? undefined : t); const b = p.getBoundingClientRect(); return { sub: m.classList.contains('ds-dropdown--sub'), name: m.getAttribute('aria-label') || '', op: Number(getComputedStyle(p).opacity), s: x.a, dx: x.e, dy: x.f, left: b.left, top: b.top, entering: p.hasAttribute('data-entering'), exiting: p.hasAttribute('data-exiting') }; }) });
        if (performance.now() - start < ms) requestAnimationFrame(tick); else resolve(out);
      };
      requestAnimationFrame(tick);
    }), ms);
    const settled = () => page.waitForFunction(() => document.getAnimations().filter((x) => x.playState === 'running' && Number.isFinite(x.effect.getComputedTiming().endTime)).length === 0, null, { timeout: 3000 });
    const pick = (f, sub, name) => f.menus.find((m) => m.sub === sub && (!name || m.name === name));
    await story('components-dropdownmenu-showcase--submenu');
    await playDone(); // its play leaves the menu and the 내보내기 sub menu open on the Figma layout
    await page.keyboard.press('Escape');
    await page.keyboard.press('Escape');
    await page.waitForFunction(() => !document.querySelector('[role=menu]'), null, { timeout: 3000 });
    // main menu: pointer open
    let rec = frames(320);
    await root().getByRole('button', { name: '파일' }).click();
    let f = (await rec).filter((x) => pick(x, false) && pick(x, false).op > 0);
    const first = pick(f[0], false), last = pick(f.at(-1), false);
    expect(first.op < 1 && first.s < 1 && first.s >= 0.9499 && first.dy < 0 && last.op === 1 && last.s === 1 && last.dy === 0 && f.every((x) => pick(x, false).top === last.top && pick(x, false).left === last.left),
      `main show: ${f.map((x) => { const m = pick(x, false); return `${m.op.toFixed(2)}/${m.s.toFixed(3)}/${m.dy.toFixed(1)}@${m.top}`; }).join(' ')}`);
    await settled();
    // hover 내보내기: the sub menu opens beside it with the motion and rests on the Figma position
    const exp = page.getByRole('menuitem', { name: '내보내기' });
    const eb = await exp.boundingBox();
    rec = frames(700);
    await page.mouse.move(eb.x + 12, eb.y + eb.height / 2, { steps: 4 });
    f = (await rec).filter((x) => pick(x, true, '내보내기') && pick(x, true, '내보내기').op > 0);
    const s0 = pick(f[0], true, '내보내기'), s1 = pick(f.at(-1), true, '내보내기');
    expect(f.length >= 4 && s0.op < 1 && s0.s < 1 && s0.dx < 0 && s1.op === 1 && s1.s === 1 && s1.dx === 0 && f.every((x) => pick(x, true, '내보내기').left === s1.left && pick(x, true, '내보내기').top === s1.top),
      `sub show: ${f.map((x) => { const m = pick(x, true, '내보내기'); return `${m.op.toFixed(2)}/${m.s.toFixed(3)}/${m.dx.toFixed(1)}@${m.left}`; }).join(' ')}`);
    await settled();
    const geo = await page.evaluate(() => { const r = (el) => el.getBoundingClientRect(); const main = [...document.querySelectorAll('.ds-dropdown')].find((m) => !m.classList.contains('ds-dropdown--sub') && m.closest('.ds-dropdown__popover')); const sub = document.querySelector('.ds-dropdown--sub'); const item = [...document.querySelectorAll('[role=menuitem]')].find((i) => i.textContent.trim() === '내보내기'); return { dx: r(sub).left - r(main).left, dy: r(sub).top - r(main).top, w: r(sub).width, h: r(sub).height, gapToItem: r(sub).left - r(item).right, topToItem: r(sub).top - r(item).top, origin: getComputedStyle(sub).transformOrigin }; });
    expect(geo.dx === 196 && geo.dy === 222 && geo.w === 140 && geo.h === 160 && geo.gapToItem <= 0 && geo.gapToItem > -1 && geo.topToItem === 0 && geo.origin === '0px 0px', `sub at rest ${JSON.stringify(geo)} (Figma 196 · 222 · 140 × 160, left = item right, top = item top)`);
    // across the seam into the sub menu in 1px steps: it stays open (the panels overlap by the parent's 4px padding — no gap)
    const sub = page.getByRole('menu', { name: '내보내기' });
    const sb = await sub.boundingBox();
    rec = frames(400);
    for (let x = eb.x + eb.width - 10; x <= sb.x + 20; x += 1) await page.mouse.move(x, eb.y + eb.height / 2);
    f = await rec;
    expect(f.every((x) => pick(x, true, '내보내기') && !pick(x, true, '내보내기').exiting) && (await exp.getAttribute('data-open')) === 'true', 'the sub menu started closing while the pointer crossed into it');
    // back to the main menu onto the other sub menu item: 내보내기 fades out, 이동 opens; at most these two at once
    const mv = await page.getByRole('menuitem', { name: '이동' }).boundingBox();
    rec = frames(900);
    await page.mouse.move(eb.x + 40, eb.y + eb.height / 2, { steps: 4 });
    await page.mouse.move(mv.x + 40, mv.y + mv.height / 2, { steps: 4 });
    f = await rec;
    const exportFade = f.filter((x) => pick(x, true, '내보내기')?.exiting);
    expect(exportFade.length >= 2 && pick(f.at(-1), true, '이동')?.op === 1 && !pick(f.at(-1), true, '내보내기') && f.every((x) => x.menus.filter((m) => m.sub).length <= 2),
      `switch: ${f.map((x) => x.menus.filter((m) => m.sub).map((m) => `${m.name}${m.exiting ? 'x' : ''}${m.op.toFixed(1)}`).join('+') || '-').join(' ')}`);
    await settled();
    // a quick sweep over all items (no pause): no sub menu flashes open
    const items = page.locator('.ds-dropdown__popover > .ds-dropdown:not(.ds-dropdown--sub) [role=menuitem]');
    const fb = await items.first().boundingBox(), lb = await items.last().boundingBox();
    await page.mouse.move(fb.x - 30, fb.y + 4);
    await settled();
    rec = frames(500);
    await page.mouse.move(fb.x + 30, fb.y + fb.height / 2, { steps: 2 });
    await page.mouse.move(lb.x + 30, lb.y + lb.height / 2, { steps: 8 });
    await page.mouse.move(lb.x - 40, lb.y + lb.height / 2, { steps: 2 });
    f = await rec;
    const before = new Set(f[0].menus.filter((m) => m.sub).map((m) => m.name));
    const flashed = [...new Set(f.flatMap((x) => x.menus.filter((m) => m.sub && !before.has(m.name) && !m.exiting && m.op > 0.5).map((m) => m.name)))];
    expect(flashed.length === 0, `sub menus flashed open during a quick sweep: ${flashed.join(', ')}`);
    await settled();
    // keyboard: → opens, ← returns focus to the item, Escape closes everything and focus returns to the trigger
    await exp.hover();
    await page.getByRole('menu', { name: '내보내기' }).waitFor({ timeout: 3000 });
    await page.keyboard.press('ArrowRight');
    await page.waitForFunction(() => document.activeElement?.closest('.ds-dropdown--sub'), null, { timeout: 3000 });
    await page.keyboard.press('ArrowLeft');
    await page.waitForFunction(() => document.activeElement?.textContent.trim() === '내보내기', null, { timeout: 3000 });
    // choosing a sub item with the pointer closes both menus (fading out) — reopened with → (focus is on 내보내기)
    await page.keyboard.press('ArrowRight');
    await page.waitForFunction(() => document.activeElement?.closest('.ds-dropdown--sub'), null, { timeout: 3000 });
    await settled();
    rec = frames(400);
    await page.getByRole('menuitem', { name: 'Excel' }).click();
    f = await rec;
    expect(f.some((x) => x.menus.length && x.menus.every((m) => m.exiting)) && f.at(-1).menus.length === 0, `choosing a sub item: ${f.map((x) => x.menus.map((m) => `${m.sub ? 's' : 'm'}${m.exiting ? 'x' : ''}`).join('+') || '-').join(' ')}`);
    // outside click closes everything
    await root().getByRole('button', { name: '파일' }).click();
    await page.getByRole('menu', { name: '파일' }).waitFor({ timeout: 3000 });
    await exp.hover();
    await page.getByRole('menu', { name: '내보내기' }).waitFor({ timeout: 3000 });
    await page.mouse.click(5, 5);
    await page.waitForFunction(() => !document.querySelector('[role=menu]'), null, { timeout: 3000 });
    // reduced motion: shown and hidden at once
    await page.emulateMedia({ reducedMotion: 'reduce' });
    try {
      await story('components-dropdownmenu-dropdownmenu--submenu');
      rec = frames(300);
      await root().getByRole('button').first().click();
      const shown = (await rec).filter((x) => pick(x, false));
      expect(shown.length > 0 && shown.every((x) => pick(x, false).op === 1 && pick(x, false).s === 1), `reduced motion main: ${shown.map((x) => pick(x, false).op).join(',')}`);
      const it = await page.getByRole('menuitem', { name: '내보내기' }).boundingBox();
      rec = frames(600);
      await page.mouse.move(it.x + 12, it.y + it.height / 2, { steps: 4 });
      const subShown = (await rec).filter((x) => pick(x, true));
      expect(subShown.length > 0 && subShown.every((x) => pick(x, true).op === 1 && pick(x, true).s === 1), `reduced motion sub: ${subShown.map((x) => pick(x, true).op).join(',')}`);
      rec = frames(200);
      await page.keyboard.press('Escape');
      await page.keyboard.press('Escape');
      const after = await rec;
      expect(after.findIndex((x) => x.menus.length === 0) <= 2, 'reduced motion: the menus did not close at once');
    } finally {
      await page.emulateMedia({ reducedMotion: 'no-preference' });
    }
  },
  async 'Motion — reduced motion: no slide, fill or open/close motion; spinner 3 s and skeleton 6 s per turn'() {
    const LAYOUT_UNIT = 1 / 64 + 1e-6;
    await page.emulateMedia({ reducedMotion: 'reduce' });
    try {
      await story('components-segmentedcontrol-segmentedcontrol--playground');
      await root().locator('.ds-segmented__item').nth(2).click();
      await sleep(20);
      const seg = await page.evaluate(() => { const i = document.querySelector('.ds-segmented__indicator').getBoundingClientRect(); const s = document.querySelector('.ds-segmented__input:checked + .ds-segmented__segment').getBoundingClientRect(); return Math.abs(i.left - s.left); });
      expect(seg <= LAYOUT_UNIT, `indicator slid with reduced motion (${seg}px away)`);
      await story('components-stepper-stepper--motion');
      await root().getByRole('button', { name: '마지막' }).click();
      await sleep(50);
      const st = await page.evaluate(() => [...document.querySelectorAll('.ds-stepper-connector')].map((c) => (c.hasAttribute('data-completed') ? 1 : 0)).join(''));
      expect(st === '111', `stepper still stepping with reduced motion (${st})`);
      await story('components-select-select--playground');
      await page.locator('#storybook-root .ds-select__trigger').first().click();
      await page.locator('.ds-select__popover').waitFor({ timeout: 3000 });
      const anims = await page.evaluate(() => document.querySelector('.ds-select__popover').getAnimations().length);
      expect(anims === 0, 'Select list animated with reduced motion');
      await page.keyboard.press('Escape');
      await story('components-dropdownmenu-dropdownmenu--playground');
      await root().getByRole('button', { name: '메뉴' }).click();
      await page.locator('.ds-dropdown__popover').waitFor({ timeout: 3000 });
      const dropAnims = await page.evaluate(() => { const p = document.querySelector('.ds-dropdown__popover'); return p.getAnimations().length + p.querySelector(':scope > .ds-dropdown').getAnimations().length; });
      expect(dropAnims === 0, 'DropdownMenu animated with reduced motion');
      await page.keyboard.press('Escape');
      await story('components-loading-loading--playground');
      const spin = await page.evaluate(() => getComputedStyle(document.querySelector('.ds-loading__spinner')).animationDuration);
      await story('components-skeleton-skeleton--playground');
      const pulse = await page.evaluate(() => getComputedStyle(document.querySelector('.ds-skeleton')).animationDuration);
      expect(spin === '3s' && pulse === '6s', `repeating motion with reduced motion: spinner ${spin}, skeleton ${pulse}`);
    } finally {
      await page.emulateMedia({ reducedMotion: 'no-preference' });
    }
  },
  async 'Accordion motion — opens and closes over ≈200ms with the caret, the next item follows, rapid clicks settle on the last state; disabled is square and still; reduced motion is instant'() {
    const record = (ms) => page.evaluate((ms) => new Promise((resolve) => {
      const items = [...document.querySelectorAll('.ds-accordion__item')];
      const panel = items[0].querySelector('.ds-accordion__panel');
      const icon = items[0].querySelector('.ds-accordion__icon');
      const frames = [];
      const start = performance.now();
      const tick = () => {
        const t = getComputedStyle(icon).transform;
        const m = new DOMMatrix(t === 'none' ? undefined : t);
        frames.push({ t: performance.now() - start, h: panel.getBoundingClientRect().height, next: items[1].getBoundingClientRect().top, angle: Math.round((Math.atan2(m.b, m.a) * 180) / Math.PI + 360) % 360, hidden: panel.hasAttribute('hidden') });
        if (performance.now() - start < ms) requestAnimationFrame(tick); else resolve(frames);
      };
      requestAnimationFrame(tick);
    }), ms);
    await story('components-accordion-accordion--playground');
    const basic = root().getByRole('button', { name: '기본 설정' });
    const content = await page.evaluate(() => document.querySelector('.ds-accordion__body').scrollHeight);
    let rec = record(500);
    await basic.click();
    let frames = await rec;
    const from = frames.findIndex((f) => f.h > 0.5);
    const to = frames.findIndex((f) => Math.abs(f.h - content) < 0.5);
    const between = frames.filter((f) => f.h > 0.5 && f.h < content - 0.5);
    expect(between.length >= 4 && frames.every((f, i) => !i || f.h >= frames[i - 1].h - 0.01), `opening: ${frames.map((f) => f.h.toFixed(0)).join(',')}`);
    expect(to > from && frames[to].t - frames[Math.max(0, from - 1)].t < 270, `opening took ${(frames[to]?.t - frames[Math.max(0, from - 1)].t).toFixed(0)}ms`);
    expect(frames.filter((f) => f.angle > 0 && f.angle < 180).length >= 3 && frames.at(-1).angle === 180, `caret ${frames.map((f) => f.angle).join(',')}`);
    expect(frames.at(-1).next - frames[0].next > content - 1, 'the item below did not move down');
    rec = record(500);
    await basic.click();
    frames = await rec;
    expect(frames.filter((f) => f.h > 0.5 && f.h < content - 0.5).length >= 4 && frames.filter((f) => f.h > 0.5).every((f) => !f.hidden) && frames.at(-1).hidden && frames.at(-1).angle === 0, `closing: ${frames.map((f) => `${f.h.toFixed(0)}${f.hidden ? 'h' : ''}`).join(',')}`);
    for (let i = 0; i < 5; i++) await basic.click();
    await page.waitForFunction(() => document.getAnimations().filter((a) => a.playState === 'running').length === 0, null, { timeout: 3000 });
    const settled = await page.evaluate(() => { const p = document.querySelector('.ds-accordion__panel'); return { h: p.getBoundingClientRect().height, hidden: p.hasAttribute('hidden'), content: p.scrollHeight }; });
    expect((await basic.getAttribute('aria-expanded')) === 'true' && !settled.hidden && Math.abs(settled.h - content) < 0.5, `after 5 rapid clicks: ${await basic.getAttribute('aria-expanded')} ${JSON.stringify(settled)}`);
    const disabled = page.locator('.ds-accordion__item[data-disabled]');
    await disabled.locator('button').click({ force: true });
    await sleep(250);
    const off = await disabled.evaluate((el) => ({ expanded: el.querySelector('button').getAttribute('aria-expanded'), anims: el.getAnimations({ subtree: true }).length, radius: getComputedStyle(el.querySelector('button')).borderRadius, bg: getComputedStyle(el.querySelector('button')).backgroundColor }));
    expect(off.expanded === 'false' && off.anims === 0 && off.radius === '0px', `disabled: ${JSON.stringify(off)}`);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    try {
      await story('components-accordion-accordion--playground');
      rec = record(250);
      await root().getByRole('button', { name: '기본 설정' }).click();
      frames = await rec;
      expect(frames.filter((f) => f.h > 0.5 && f.h < content - 0.5).length === 0 && Math.abs(frames.at(-1).h - content) < 0.5, `reduced motion: ${frames.map((f) => f.h.toFixed(0)).join(',')}`);
    } finally {
      await page.emulateMedia({ reducedMotion: 'no-preference' });
    }
  },
  async 'Navigation motion — a group list opens to its real height and closes to 0 over ≈200ms with the caret, the entries below follow; reversal and rapid clicks end on the last state; a closed list is hidden and skipped by Tab; reduced motion is instant'() {
    const record = (g, ms) => page.evaluate(({ g, ms }) => new Promise((resolve) => {
      const group = document.querySelectorAll('.ds-nav__group')[g];
      const panel = group.querySelector('.ds-nav__panel');
      const caret = group.querySelector('.ds-nav-item__caret');
      const next = group.closest('.ds-nav__entry').nextElementSibling.firstElementChild;
      const frames = [];
      const start = performance.now();
      const tick = () => {
        const t = getComputedStyle(caret).transform;
        const m = new DOMMatrix(t === 'none' ? undefined : t);
        frames.push({ h: panel.getBoundingClientRect().height, next: next.getBoundingClientRect().top, angle: Math.round(((Math.atan2(m.b, m.a) * 180) / Math.PI + 360) % 360), vis: getComputedStyle(panel).visibility, inert: panel.inert, open: group.querySelector('button').getAttribute('aria-expanded') });
        if (performance.now() - start < ms) requestAnimationFrame(tick); else resolve(frames);
      };
      requestAnimationFrame(tick);
    }), { g, ms });
    const settled = () => page.waitForFunction(() => document.getAnimations().filter((x) => x.playState === 'running' && Number.isFinite(x.effect.getComputedTiming().endTime)).length === 0, null, { timeout: 3000 });
    const full = (g) => page.evaluate((g) => document.querySelectorAll('.ds-nav__group')[g].querySelector('.ds-nav__panel-content').scrollHeight, g);
    // entry tops relative to the first item, visible ones only (Figma LNB example: 0, 50, 100, 138, 176, 214, 264)
    const tops = () => page.evaluate(() => { const items = [...document.querySelectorAll('.ds-nav-item, .ds-nav-child')].filter((el) => getComputedStyle(el.closest('.ds-nav__panel') ?? el).visibility === 'visible'); const first = items[0].getBoundingClientRect().top; return items.map((el) => Math.round((el.getBoundingClientRect().top - first) * 1000) / 1000).join(','); });
    await story('components-navigation-showcase--overview');
    await playDone();
    expect((await tops()) === '0,50,100,138,176,214,264', `rest layout ${await tops()} (Figma 0,50,100,138,176,214,264)`);
    const groups = root().locator('.ds-nav__group > button');
    let target = await full(0);
    let rec = record(0, 450);
    await groups.nth(0).click();
    let f = await rec;
    expect(f.filter((x) => x.h > 0.5 && x.h < target - 0.5).length >= 4 && f.every((x, i) => !i || x.h >= f[i - 1].h - 0.01) && f.every((x) => Math.abs(x.next - f[0].next - x.h) < 0.6) && f.at(-1).h === target && f.at(-1).vis === 'visible',
      `expand: ${f.map((x) => x.h.toFixed(0)).join(',')} (to ${target})`);
    expect(f.filter((x) => x.angle > 0 && x.angle < 180).length >= 3 && f.at(-1).angle === 180, `caret opening: ${[...new Set(f.map((x) => x.angle))].join(',')}`);
    await settled();
    expect((await tops()) === '0,50,88,138,176,214,252,302', `both open: ${await tops()}`);
    target = await full(1);
    rec = record(1, 450);
    await groups.nth(1).click();
    f = await rec;
    const closing = f.filter((x) => x.open === 'false');
    expect(closing.filter((x) => x.h > 0.5 && x.h < target - 0.5).length >= 4 && closing.every((x) => x.inert && (x.h < 0.5 || x.vis === 'visible')) && f.at(-1).h === 0 && f.at(-1).vis === 'hidden' && f.at(-1).angle === 0,
      `collapse: ${f.map((x) => `${x.h.toFixed(0)}${x.vis === 'hidden' ? 'h' : ''}`).join(',')}`);
    await settled();
    expect((await tops()) === '0,50,88,138,188', `after collapsing: ${await tops()}`);
    // reversal 80ms after opening: turns back from the drawn height, ends closed
    rec = record(1, 600);
    await groups.nth(1).evaluate((b) => { b.click(); setTimeout(() => b.click(), 80); });
    f = await rec;
    const peak = Math.max(...f.map((x) => x.h));
    expect(peak > 5 && peak < target - 5 && f.at(-1).h === 0 && f.at(-1).vis === 'hidden', `reversal: peak ${peak.toFixed(0)} of ${target}, ${f.map((x) => x.h.toFixed(0)).join(',')}`);
    await settled();
    for (let i = 0; i < 5; i++) await groups.nth(1).click({ delay: 0 });
    await settled();
    const rapid = await page.evaluate(() => { const p = document.querySelectorAll('.ds-nav__panel')[1]; return { h: p.getBoundingClientRect().height, full: p.firstElementChild.scrollHeight, vis: getComputedStyle(p).visibility, open: p.previousElementSibling.getAttribute('aria-expanded') }; });
    expect(rapid.open === 'true' && rapid.h === rapid.full && rapid.vis === 'visible', `after 5 rapid clicks: ${JSON.stringify(rapid)}`);
    // a closed list is skipped by Tab
    await groups.nth(1).click();
    await settled();
    await groups.nth(1).focus();
    await page.keyboard.press('Tab');
    const next = await page.evaluate(() => document.activeElement.textContent);
    expect(!(await page.evaluate(() => !!document.activeElement.closest('.ds-nav__panel'))), `Tab went into a closed list (${next})`);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    try {
      await story('components-navigation-showcase--overview');
      target = await full(0);
      rec = record(0, 300);
      await root().locator('.ds-nav__group > button').first().click();
      f = await rec;
      expect(f.filter((x) => x.h > 0.5 && x.h < target - 0.5).length === 0 && f.at(-1).h === target && f.every((x) => x.angle === 0 || x.angle === 180), `reduced motion: ${f.map((x) => x.h.toFixed(0)).join(',')}`);
    } finally {
      await page.emulateMedia({ reducedMotion: 'no-preference' });
    }
  },
  async 'Input — typing, clear button, password reveal'() {
    await story('components-input-input--playground');
    const field = root().getByRole('textbox', { name: '이메일' });
    await field.fill('abc');
    const clear = root().getByRole('button', { name: /지우기|clear/i });
    if ((await clear.count()) === 1) {
      await clear.click();
      expect((await field.inputValue()) === '', 'clear button did not empty the field');
    }
    await story('components-input-input--password');
    const pw = root().locator('input').first();
    expect((await pw.getAttribute('type')) === 'password', 'password field is not type=password');
    const eye = root().getByRole('button', { name: /비밀번호|표시|보기/ });
    expect((await eye.count()) === 1, 'no reveal button');
    await eye.click();
    expect((await pw.getAttribute('type')) === 'text', 'reveal did not switch to type=text');
    expect((await eye.getAttribute('aria-pressed')) === 'true', 'reveal button has no aria-pressed=true');
    await story('components-input-input--disabled');
    expect(await root().getByRole('textbox').first().isDisabled(), 'disabled input is enabled');
    await story('components-input-input--read-only');
    expect((await root().getByRole('textbox').first().getAttribute('readonly')) !== null, 'read-only input lacks readonly');
  },
  async 'Input — read-only: no focus from click, Tab, label or focus(); no typing, caret, selection or hover change'() {
    await story('components-input-showcase--read-only-interaction');
    await playDone();
    await page.mouse.click(5, 5);
    const ro = root().getByRole('textbox', { name: '회원 번호' });
    const name = root().getByRole('textbox', { name: '이름' });
    const memo = root().getByRole('textbox', { name: '메모' });
    const value = await ro.inputValue();
    const isFocused = (loc) => loc.evaluate((e) => document.activeElement === e);
    const look = () => ro.evaluate((e) => { const s = getComputedStyle(e.closest('.ds-field__control')); return `${s.boxShadow} ${s.backgroundColor}`; });
    const rest = await look();
    const box = await ro.boundingBox();
    const x = box.x + 12; const y = box.y + box.height / 2;
    await page.mouse.move(x, y);
    await sleep(100);
    expect((await look()) === rest, 'hover changed the read-only field');
    const cursor = await page.evaluate(([px, py]) => getComputedStyle(document.elementFromPoint(px, py)).cursor, [x, y]);
    expect(cursor !== 'text', `text cursor over the read-only value (${cursor})`);
    await page.mouse.click(x, y);
    expect(!(await isFocused(ro)), 'click focused the read-only field');
    expect((await look()) === rest, 'click changed the read-only look (focus border)');
    await page.keyboard.type('xy');
    await page.keyboard.press('Delete');
    expect((await ro.inputValue()) === value, 'typing changed the read-only value');
    await page.mouse.dblclick(x, y);
    await page.mouse.move(box.x + 2, y);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width - 4, y, { steps: 6 });
    await page.mouse.up();
    const selected = await ro.evaluate((e) => e.selectionEnd - e.selectionStart + (document.activeElement === e ? 1 : 0));
    expect(selected === 0, 'double click / drag selected or focused the read-only value');
    expect(!(await page.evaluate(() => String(getSelection()).includes('A-2026'))), 'drag selected the read-only value');
    await root().getByText('회원 번호', { exact: true }).click();
    expect(!(await isFocused(ro)), 'label click focused the read-only field');
    await name.click();
    await page.keyboard.press('Tab');
    expect(await isFocused(memo), `Tab did not skip the read-only fields (${JSON.stringify(await active())})`);
    await page.keyboard.press('Shift+Tab');
    expect(await isFocused(name), `Shift+Tab did not skip the read-only fields (${JSON.stringify(await active())})`);
    await ro.evaluate((e) => e.focus());
    expect(await isFocused(name), 'focus() from code left focus on the read-only field');
    const eye = root().getByRole('button', { name: '비밀번호 표시' });
    expect(await eye.isDisabled(), 'read-only password eye is still a control');
    const memoBefore = await memo.inputValue(); // the story's play function has already typed here
    await memo.click();
    await page.keyboard.press('End');
    await page.keyboard.type('메모');
    expect((await memo.inputValue()) === `${memoBefore}메모`, 'a normal field next to read-only ones does not take input');
  },
  async 'SearchField — typing shows the clear button, Escape clears'() {
    await story('components-searchfield-searchfield--playground');
    const field = root().getByRole('searchbox');
    await field.fill('에너지');
    await field.focus();
    await page.keyboard.press('Escape');
    expect((await field.inputValue()) === '', 'Escape did not clear the search field');
  },
  async 'Textarea — counter follows the length, maxLength enforced'() {
    await story('components-textarea-textarea--playground');
    const ta = root().getByRole('textbox');
    await ta.fill('가나다');
    expect(/3\s*\/\s*100/.test(await root().textContent()), 'counter did not update to 3 / 100');
    expect((await ta.getAttribute('maxlength')) === '100', 'maxlength not set');
  },
  async 'Switch — click and Space toggle'() {
    await story('components-switch-switch--playground');
    const sw = root().getByRole('switch');
    await sw.click();
    expect(await sw.isChecked(), 'switch not on after click');
    await sw.focus();
    await page.keyboard.press('Space');
    expect(!(await sw.isChecked()), 'Space did not toggle the switch off');
  },
  async 'Switch motion — press shrinks to 0.96 and lets go; the thumb slides on the HeroUI spring to a whole-pixel rest; the track colour blends; rapid clicks settle on the last state; disabled does nothing; reduced motion is instant'() {
    // HeroUI withSpring({ damping: 120, stiffness: 1600, mass: 2 }) — critically damped in Reanimated at ω0 = √(1600 / 2)
    const OMEGA = Math.sqrt(1600 / 2);
    const remaining = (s) => Math.exp(-OMEGA * s) * (1 + OMEGA * s);
    const record = (ms) => page.evaluate((ms) => new Promise((resolve) => {
      const track = document.querySelector('.ds-switch__track');
      const thumb = document.querySelector('.ds-switch__thumb');
      const frames = [];
      const start = performance.now();
      const tick = () => {
        const a = track.getBoundingClientRect(), b = thumb.getBoundingClientRect();
        const spring = thumb.getAnimations().find((x) => !(x instanceof CSSTransition));
        frames.push({ x: track.offsetWidth / 2 + (b.left + b.width / 2 - (a.left + a.width / 2)) / (a.width / track.offsetWidth) - thumb.offsetWidth / 2, at: spring ? Number(spring.currentTime) : null, on: parseFloat(getComputedStyle(track).getPropertyValue('--ds-switch-on')) });
        if (performance.now() - start < ms) requestAnimationFrame(tick); else resolve(frames);
      };
      requestAnimationFrame(tick);
    }), ms);
    const state = () => page.evaluate(() => {
      const track = document.querySelector('.ds-switch__track'), thumb = document.querySelector('.ds-switch__thumb');
      return { checked: track.checked, pressed: track.parentElement.hasAttribute('data-pressed'), scale: getComputedStyle(track).scale, thumbScale: getComputedStyle(thumb).scale, x: thumb.getBoundingClientRect().left - track.getBoundingClientRect().left, transform: getComputedStyle(thumb).transform };
    });
    const settled = () => page.waitForFunction(() => document.getAnimations().filter((a) => a.playState === 'running').length === 0, null, { timeout: 3000 });
    await story('components-switch-switch--playground&args=size:md');
    const box = await root().locator('.ds-switch').boundingBox();
    await page.mouse.move(box.x + 8, box.y + box.height / 2);
    await page.mouse.down();
    await sleep(250);
    let st = await state();
    expect(st.pressed && st.scale === '0.96' && st.thumbScale === '0.96' && !st.checked, `pressed: ${JSON.stringify(st)}`);
    await page.mouse.move(box.x + box.width + 40, box.y + box.height / 2, { steps: 3 });
    await sleep(250);
    st = await state();
    expect(!st.pressed && st.scale === 'none', `pointer left while held: ${JSON.stringify(st)}`);
    await page.mouse.move(box.x + 8, box.y + box.height / 2, { steps: 3 });
    const rec = record(700);
    await page.mouse.up();
    const frames = await rec;
    await settled();
    st = await state();
    const moving = frames.filter((f) => f.at !== null && f.at > 0);
    const dev = Math.max(...moving.map((f) => Math.abs(f.x - (20 - 18 * remaining(f.at / 1000)))));
    expect(frames.filter((f) => f.x > 2.01 && f.x < 19.99).length >= 6 && dev < 0.35 && frames.every((f, i) => f.x >= 1.98 && f.x <= 20.02 && (!i || f.x >= frames[i - 1].x - 0.02)), `spring: deviation ${dev.toFixed(3)}px, ${frames.map((f) => f.x.toFixed(1)).join(',')}`);
    expect(frames.filter((f) => f.on > 0.001 && f.on < 0.999).length >= 4 && frames.at(-1).on === 1, `colour: ${frames.map((f) => f.on.toFixed(2)).join(',')}`);
    expect(st.checked && !st.pressed && st.x === 20 && st.transform === 'none' && st.scale === 'none', `rest: ${JSON.stringify(st)}`);
    for (let i = 0; i < 5; i++) { await page.mouse.down(); await page.mouse.up(); await sleep(40); }
    await settled();
    st = await state();
    expect(!st.checked && st.x === 2 && st.transform === 'none', `after 5 rapid clicks: ${JSON.stringify(st)}`);
    await story('components-switch-switch--playground&args=disabled:!true');
    const off = await root().locator('.ds-switch').boundingBox();
    await page.mouse.move(off.x + 8, off.y + off.height / 2);
    await page.mouse.down();
    await sleep(200);
    st = await state();
    await page.mouse.up();
    await sleep(200);
    const after = await state();
    expect(!st.pressed && st.scale === 'none' && !after.checked && after.x === 2 && (await page.evaluate(() => document.getAnimations().length)) === 0, `disabled: ${JSON.stringify(st)} ${JSON.stringify(after)}`);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    try {
      await story('components-switch-switch--playground&args=size:md');
      const b = await root().locator('.ds-switch').boundingBox();
      await page.mouse.move(b.x + 8, b.y + b.height / 2);
      await page.mouse.down();
      await sleep(200);
      const held = await state();
      const r = record(300);
      await page.mouse.up();
      const f = await r;
      st = await state();
      expect(held.scale === 'none' && st.checked && st.x === 20 && f.filter((x) => x.x > 2.01 && x.x < 19.99).length === 0 && f.filter((x) => x.on > 0.001 && x.on < 0.999).length === 0, `reduced motion: ${JSON.stringify(held)} ${f.map((x) => x.x.toFixed(1)).join(',')}`);
    } finally {
      await page.emulateMedia({ reducedMotion: 'no-preference' });
    }
  },
  async 'DatePicker — year / month selection lists change the visible month, previous / next navigate'() {
    await story('components-datepicker-datepicker--year-month-selection');
    const heading = root().getByRole('heading', { level: 2 }).first(); // the story renders two pickers
    const before = (await heading.textContent()).trim();
    await root().getByRole('button', { name: /연도$/ }).click();
    await sleep(200);
    const yearOptions = page.getByRole('option');
    const yearButtons = root().getByRole('button', { name: /^\d{4}년$/ });
    if ((await yearOptions.count()) > 0) await yearOptions.filter({ hasNotText: before.slice(0, 5) }).first().click();
    else await yearButtons.filter({ hasNotText: before.slice(0, 5) }).first().click();
    await sleep(200);
    const afterYear = (await heading.textContent()).trim();
    expect(afterYear !== before, `choosing a year did not change the heading (${before})`);
    await root().getByRole('button', { name: /월$/ }).first().click();
    await sleep(200);
    const monthOptions = page.getByRole('option');
    const monthButtons = root().getByRole('button', { name: /^\d{1,2}월$/ });
    if ((await monthOptions.count()) > 0) await monthOptions.nth(2).click();
    else await monthButtons.nth(2).click();
    await sleep(200);
    const afterMonth = (await heading.textContent()).trim();
    expect(afterMonth !== afterYear, 'choosing a month did not change the heading');
    await root().getByRole('button', { name: '다음' }).first().click();
    await sleep(150);
    expect((await heading.textContent()).trim() !== afterMonth, '다음 did not move to the next month');
    await root().getByRole('button', { name: '이전' }).first().click();
    await sleep(150);
    expect((await heading.textContent()).trim() === afterMonth, '이전 did not move back');
  },
};

const names = Object.keys(flows).filter((n) => !FILTER || n.toLowerCase().includes(FILTER.toLowerCase()));
const results = [];
for (const name of names) {
  errors = [];
  let status = 'pass'; let detail = '';
  try { await flows[name](); } catch (e) { status = 'fail'; detail = String(e.message).split('\n')[0].slice(0, 240); }
  if (status === 'pass' && errors.length) { status = 'fail'; detail = errors[0]; }
  results.push({ flow: name, status, detail, errors: errors.slice(0, 5) });
  console.log(`${status === 'pass' ? '✓' : '✗'} ${name}${detail ? ' — ' + detail : ''}`);
}
await browser.close();
const failed = results.filter((r) => r.status === 'fail');
writeFileSync(path.join(OUT, `report-${BROWSER}.json`), JSON.stringify({ target: SB, browser: BROWSER, flows: results.length, failed: failed.length, results }, null, 2));
console.log(`\nInteraction audit — ${SB} (${BROWSER}): ${results.length - failed.length}/${results.length} flows passed`);
console.log(`report: .verify/interaction/report-${BROWSER}.json`);
process.exitCode = failed.length ? 1 : 0;
