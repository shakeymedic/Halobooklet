// Browser checks on the built website. Run `npm run build` first. Finding IDs (B01 etc.) are from docs/perplexity-review-astra.md.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { serve, launch, slugs, phone, APP_UA } from './helpers.mjs';

let site, browser;
before(async () => { site = await serve(); browser = await launch(); });
after(async () => { await browser?.close(); await site?.stop(); });

// Opens a page in a fresh browser profile without the service worker, collecting script and policy errors
async function open(t, path, options = {}) {
  const context = await browser.newContext({ serviceWorkers: 'block', ...options });
  t.after(() => context.close());
  const page = await context.newPage();
  page.problems = [];
  page.on('pageerror', (e) => page.problems.push(e.message));
  page.on('console', (m) => { if (/Content Security Policy|Refused to/i.test(m.text())) page.problems.push(m.text()); });
  await page.goto(`${site.url}/${path}`);
  return page;
}

test('B01: switching tabs part-way down a card shows the start of the other card', async (t) => {
  assert.equal(slugs.length, 12);
  const page = await open(t, 'index.html', phone);
  for (const slug of slugs) {
    for (const [from, to] of [['prepare', 'action'], ['action', 'prepare']]) {
      for (const depth of [0.5, 1]) {
        await page.goto(`${site.url}/${slug}.html`);
        await page.click(`#tab-${from}`);
        await page.evaluate((d) => window.scrollTo(0, document.documentElement.scrollHeight * d), depth);
        await page.click(`#tab-${to}`);
        const gap = await page.evaluate((id) => {
          const bars = document.querySelector('.tabs').getBoundingClientRect().bottom;
          return document.getElementById(id).getBoundingClientRect().top - bars;
        }, to);
        assert.ok(gap >= -1 && gap < 60, `${slug}: ${to} starts ${Math.round(gap)}px from the tab bar (from ${depth} of ${from})`);
      }
    }
    await page.goto('about:blank');
    await page.goto(`${site.url}/${slug}.html#action`);
    await page.waitForTimeout(100);
    const gap = await page.evaluate(() => document.getElementById('action').getBoundingClientRect().top - document.querySelector('.tabs').getBoundingClientRect().bottom);
    assert.ok(gap >= -1, `${slug}: opened at #action, the first ${Math.round(-gap)}px are hidden`);
  }
});

test('B02: no card text is cut off at the side on narrow phones', async (t) => {
  const page = await open(t, 'index.html', phone);
  for (const width of [320, 360, 375]) {
    await page.setViewportSize({ width, height: 568 });
    for (const slug of slugs) {
      await page.goto(`${site.url}/${slug}.html`);
      for (const tab of ['prepare', 'action']) {
        await page.click(`#tab-${tab}`);
        await page.evaluate(() => document.fonts.ready);
        const cut = await page.evaluate((id) => {
          const out = [];
          const walker = document.createTreeWalker(document.getElementById(id), NodeFilter.SHOW_TEXT);
          for (let n = walker.nextNode(); n; n = walker.nextNode()) {
            const m = n.data.match(/\S(.*\S)?/s);
            if (!m) continue;
            const range = document.createRange();
            range.setStart(n, m.index);
            range.setEnd(n, m.index + m[0].length);
            let edge = document.documentElement.clientWidth;
            for (let el = n.parentElement; el; el = el.parentElement) {
              if (getComputedStyle(el).overflowX !== 'visible') edge = Math.min(edge, el.getBoundingClientRect().right);
            }
            for (const r of range.getClientRects()) if (r.right > edge + 1) { out.push(m[0].slice(0, 60)); break; }
          }
          return out;
        }, tab);
        assert.deepEqual(cut, [], `${slug} ${tab} at ${width}px`);
      }
    }
  }
});

const results = (page) => page.$$eval('.proc-card', (cards) => cards.filter((c) => c.checkVisibility()).map((c) => c.querySelector('.proc-name').textContent));

test('B03: search ignores hyphens, knows other names, includes STOP 5 and lists name matches first', async (t) => {
  const page = await open(t, 'index.html');
  const all = await results(page);
  const search = async (q) => { await page.fill('#q', q); return results(page); };
  for (const q of ['maxfax', 'max-fax', 'Max Fax', 'maxillofacial']) assert.equal((await search(q))[0], 'Severe Max-Fax Bleed', q);
  assert.deepEqual(await search('cricothyroidotomy'), ['Surgical Airway (eFONA)']);
  const debrief = await search('debrief');
  assert.equal(debrief[0], 'STOP 5 Hot Debrief');
  assert.ok(debrief.includes('Resuscitative Thoracotomy'));
  assert.equal((await search('pmcs oxytocin'))[0], 'Resuscitative Hysterotomy', 'another name and card text together');
  assert.equal((await search('ocs'))[0], 'Lateral Canthotomy');
  assert.equal((await search('epistaxis'))[0], 'Severe Max-Fax Bleed');
  assert.deepEqual(await search('zzzz'), []);
  assert.ok(await page.isVisible('#no-results'));
  assert.deepEqual(await search(''), all, 'clearing the search restores the original order');
});

test('B06: diagrams open from the keyboard, keep focus inside and give it back', async (t) => {
  const page = await open(t, 'surgical-airway.html#action');
  const trigger = page.locator('#action .diagram-img');
  assert.equal(await trigger.getAttribute('role'), 'button');
  await trigger.focus();
  const scrolled = await page.evaluate(() => window.scrollY);
  for (const [openKey, closeKey] of [['Enter', 'Escape'], ['Space', 'Enter']]) {
    await page.keyboard.press(openKey);
    assert.equal(await page.locator('.fig-zoom[aria-modal="true"]').count(), 1);
    for (const key of ['Shift+Tab', 'Tab', 'Tab']) {
      await page.keyboard.press(key);
      assert.ok(await page.evaluate(() => !!document.activeElement.closest('.fig-zoom')), `focus left the viewer on ${key}`);
    }
    await page.keyboard.press(closeKey);
    assert.equal(await page.locator('.fig-zoom').count(), 0);
    assert.ok(await trigger.evaluate((el) => el === document.activeElement), 'focus returns to the diagram');
    await page.waitForTimeout(100);
    assert.equal(await page.evaluate(() => window.scrollY), scrolled, 'the page behind has not moved');
  }
});

test('B07: Back closes the enlarged diagram and stays on the procedure', async (t) => {
  const page = await open(t, 'last.html');
  await page.goto(`${site.url}/surgical-airway.html#action`);
  const enlarge = () => page.click('#action .diagram-img');
  const viewer = page.locator('.fig-zoom');

  await enlarge();
  await page.goBack();
  assert.match(page.url(), /surgical-airway\.html#action$/);
  assert.equal(await viewer.count(), 0);

  // Close and Escape use up the extra history entry, so the next Back leaves the procedure as usual
  for (const shut of [() => page.click('.fig-zoom-close'), () => page.keyboard.press('Escape')]) {
    await enlarge();
    await shut();
    await page.waitForFunction(() => !history.state);
    assert.equal(await viewer.count(), 0);
    assert.match(page.url(), /surgical-airway\.html#action$/);
  }
  await page.goBack();
  assert.match(page.url(), /last\.html$/);
});

test('B08: booklet tick-boxes work from the keyboard and announce their state', async (t) => {
  const page = await open(t, 'booklet.html');
  const rows = page.locator('.checklist-item');
  assert.ok(await rows.count() > 0);
  assert.equal(await page.locator('.checklist-item[role="checkbox"][tabindex="0"]').count(), await rows.count());
  await page.keyboard.press('Tab');
  await rows.first().focus();
  await page.keyboard.press('Space');
  assert.equal(await rows.first().getAttribute('aria-checked'), 'true');
  assert.equal(await rows.first().locator('.checkbox.checked').count(), 1);
  await rows.first().click();
  assert.equal(await rows.first().getAttribute('aria-checked'), 'false');
});

test('B09: booklet Home and Print do not overlap, print on the web and open the PDF in the app', async (t) => {
  const page = await open(t, 'booklet.html');
  for (const width of [320, 360, 412]) {
    await page.setViewportSize({ width, height: 640 });
    const [a, b] = await page.$$eval('.print-btn', (els) => els.map((e) => e.getBoundingClientRect().toJSON()));
    assert.ok(a.right <= b.left || a.bottom <= b.top, `controls overlap at ${width}px`);
    assert.ok(a.left >= 0 && b.right <= width, `controls run off the screen at ${width}px`);
  }
  await page.evaluate(() => { window.print = () => { window.printed = true; }; });
  await page.click('button.print-btn');
  assert.equal(await page.evaluate(() => window.printed), true);
  await page.emulateMedia({ media: 'print' });
  assert.equal(await page.locator('.print-btn').filter({ visible: true }).count(), 0, 'controls are not printed');
  const card = await open(t, 'last.html');
  await card.emulateMedia({ media: 'print' });
  assert.ok(await card.isVisible('.adult-strip'), 'a printed card still says it is for adults');

  const app = await open(t, 'booklet.html', { userAgent: APP_UA });
  const request = app.waitForRequest(/HALO-QRH-Adults\.pdf$/, { timeout: 5000 });
  await app.click('button.print-btn');
  await request;
});

test('Security 3: every page works under the Content-Security-Policy in netlify.toml', async (t) => {
  for (const p of ['index', 'guide', 'debrief', 'booklet', ...slugs]) {
    const page = await open(t, `${p}.html`);
    assert.deepEqual(page.problems, [], p);
    assert.ok(await page.evaluate(() => document.fonts.ready.then(() => document.fonts.check('16px Inter'))), `${p}: fonts load`);
    assert.deepEqual(await page.$$eval('img', (imgs) => imgs.filter((i) => i.complete && !i.naturalWidth).map((i) => i.src)), [], `${p}: images load`);
    await page.context().close();
  }
});

test('UX wave 1: every card has a read-aloud mode that steps through its own Action sections', async (t) => {
  const page = await open(t, 'index.html', phone);
  for (const slug of slugs) {
    await page.goto(`${site.url}/${slug}.html#action`);
    const sections = await page.locator('#action .section').count();
    await page.click('.ra-open');
    assert.ok(await page.isVisible('.ra'), `${slug}: reader opens`);
    assert.match(await page.textContent('.ra-where'), new RegExp(`step 1 of ${sections}$`));
    const first = await page.textContent('.ra-body');
    const card = await page.locator('#action .section').first().textContent();
    assert.equal(first.replace(/\s+/g, ' ').trim(), card.replace(/\s+/g, ' ').trim(), `${slug}: step 1 is the card's first section`);
    const next = await page.evaluate(() => { const r = document.querySelector('.ra-next').getBoundingClientRect(); return { h: r.height, b: r.bottom, vh: innerHeight }; });
    assert.ok(next.h >= 56 && next.b <= next.vh, `${slug}: Next is large and on screen`);
    for (let i = 1; i < sections; i++) await page.click('.ra-next');
    assert.match(await page.textContent('.ra-next'), /Done/);
    await page.click('.ra-next');
    assert.ok(!(await page.isVisible('.ra')), `${slug}: Done closes the reader`);
    assert.ok(page.url().endsWith(`${slug}.html#action`), `${slug}: still on the card`);
  }
  assert.deepEqual(page.problems, []);
});

test('UX wave 1: Back and Escape close the reader without leaving the card', async (t) => {
  const page = await open(t, 'chest-drain.html#action', phone);
  await page.click('.ra-open');
  await page.goBack();
  assert.ok(!(await page.isVisible('.ra')));
  assert.ok(page.url().endsWith('chest-drain.html#action'));
  await page.click('.ra-open');
  await page.keyboard.press('ArrowRight');
  assert.match(await page.textContent('.ra-where'), /step 2 of/);
  await page.keyboard.press('Escape');
  assert.ok(!(await page.isVisible('.ra')));
});

test('UX wave 1: the tick counter follows the boxes and Reset clears them', async (t) => {
  const page = await open(t, 'chest-drain.html', phone);
  const total = await page.locator('#prepare .checklist-item .checkbox').count();
  assert.match(await page.textContent('#prepare .got-bar'), new RegExp(`0 of ${total} got`));
  assert.ok(!(await page.isVisible('#prepare .got-reset')));
  await page.locator('#prepare .checklist-item').nth(0).click();
  await page.locator('#prepare .checklist-item').nth(1).click();
  assert.match(await page.textContent('#prepare .got-bar'), new RegExp(`2 of ${total} got`));
  await page.click('#prepare .got-reset');
  assert.match(await page.textContent('#prepare .got-bar'), new RegExp(`0 of ${total} got`));
  assert.equal(await page.locator('#prepare .checklist-item[aria-checked="true"]').count(), 0);
});
