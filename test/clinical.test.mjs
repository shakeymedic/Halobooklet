// Clinical wording checks on the built cards. Run `npm run build` first.
// Finding IDs and sources are in docs/perplexity-clinical-fixes.md. A failure means the wording changed: check the source, then update both.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseHTML } from 'linkedom';
import { read, serve, launch } from './helpers.mjs';

const card = (slug, tab) => parseHTML(read('dist', `${slug}.html`)).document.getElementById(tab).textContent.replace(/\s+/g, ' ');
const both = (slug) => ['prepare', 'action'].map((tab) => card(slug, tab));
const inOrder = (text, ...parts) => {
  let from = 0;
  for (const p of parts) { const i = text.indexOf(p, from); assert.ok(i >= 0, `"${p}" missing or out of order`); from = i + p.length; }
};

test('owner decisions: hysterotomy timing, chest drain site and no atropine after heart transplant are unchanged', () => {
  assert.match(card('resuscitative-hysterotomy', 'action'), /DELIVER AS SOON AS POSSIBLE AFTER THE 2ND CPR CYCLE/);
  assert.match(card('chest-drain', 'prepare'), /5th Intercostal Space, just anterior to the Mid-Axillary Line/);
  assert.match(card('chest-drain', 'action'), /5th ICS, just anterior to the Mid-Axillary Line/);
  assert.match(card('external-pacing', 'prepare'), /Heart transplant: Do not give atropine/);
});

test('C02, C03: hysterotomy bleeding and TXA', () => {
  const t = card('resuscitative-hysterotomy', 'action');
  assert.doesNotMatch(t, /Ignore bleeding|5iu/);
  assert.match(t, /Oxytocin 5 units slow IV over at least 2 min \(never rapid bolus\)/);
  assert.match(t, /If haemorrhage suspected: TXA 1g IV over 10 min/);
  assert.match(t, /If bleeding \(recheck after ROSC\): compress uterus with two hands/);
});

test('C05: both thoracotomy cards use the RCUK limit of under 15 minutes', () => {
  for (const t of both('resuscitative-thoracotomy')) { assert.match(t, /<15 min from loss of vital signs/); assert.doesNotMatch(t, /≤15/); }
});

test('C11, C13: lidocaine maximums and tension', () => {
  for (const t of both('chest-drain')) {
    assert.match(t, /Lidocaine 1%/i);
    assert.match(t, /3mg\/kg plain, cap 200mg.{1,3}7mg\/kg with adrenaline, cap 500mg/);
    assert.match(t, /unstable or severe respiratory compromise: open \(finger\) thoracostomy/);
    assert.doesNotMatch(t, /needle\/finger/);
  }
});

test('C15: pericardial position is confirmed before dilating', () => {
  const t = card('pericardiocentesis', 'action');
  inOrder(t, 'remove needle', 'Confirm BEFORE dilating', '5ml agitated saline', 'Once confirmed', 'dilate, railroad catheter');
});

test('C18: the subclavian cards mention IO access before the line steps', () => {
  inOrder(card('subclavian-central-line', 'prepare'), 'Consider IO access', 'POSITION');
  inOrder(card('subclavian-central-line', 'action'), 'Consider IO access', 'SELDINGER');
});

test('C20 to C22: max-fax Epistat position, skull-base warning, TXA and transfer', () => {
  for (const t of both('severe-max-fax-bleed')) {
    assert.match(t, /(past|pass) soft palate/);
    assert.doesNotMatch(t, /\bstat\b/);
    assert.match(t, /Suspected skull-base fracture/);
    assert.match(t, /TXA 1g IV over 10 min, if <3h from injury/);
    inOrder(t, 'Unstable, not responding: Theatre/Interventional Radiology first', 'Responding or stable: CT Head/Face');
  }
});

test('C23, C24, C27: LAST amiodarone, lipid order, stopping point and stock', () => {
  const [prepare, action] = both('last');
  assert.match(action, /Amiodarone only for VF\/pVT after 3 shocks/);
  inOrder(action, '1.5 ml/kg', 'Then start the infusion IMMEDIATELY', 'Repeat bolus', '15 ml/kg/hour');
  for (const t of [prepare, action]) assert.match(t, /Continue until stable\..{0,20}12 ml\/kg/);
  assert.match(prepare, /minimum 1\.5 Litres total stock/);
});

let site, browser;
before(async () => { site = await serve(); browser = await launch(); });
after(async () => { await browser?.close(); await site?.stop(); });

test('no printed booklet page overflows: anything past the bottom of a page is cut off', async () => {
  const page = await browser.newPage();
  await page.goto(`${site.url}/booklet.html`);
  await page.emulateMedia({ media: 'print' });
  await page.evaluate(() => document.fonts.ready);
  const over = await page.evaluate(() => [...document.querySelectorAll('.page')]
    .map((p, i) => ({ page: i + 1, by: p.scrollHeight - p.clientHeight })).filter((p) => p.by > 1));
  assert.deepEqual(over, []);
});

test('C09, C12, C14, C16, C20, C25, C26: source-checked points added 26 Dec 2026', () => {
  const html = readFileSync(new URL('../Index.html', import.meta.url), 'utf8');
  assert.match(html, /Act before pulses are lost/);
  assert.match(html, /NOT this landmark open technique/);
  assert.match(html, /None\? STOP<\/strong> and reassess site, depth and diagnosis/);
  assert.match(html, /usually &lt;500ml initially/);
  assert.doesNotMatch(html, /10-15ml<\/span> of (SALINE|saline)/);
  assert.match(html, /5-10ml<\/span> of (WATER|water)/);
  assert.match(html, /BEFORE declaring/);
  assert.match(html, /Do not pause\.<\/strong> Find the midline and cut/);
  assert.doesNotMatch(html, /Feel for "clicks" or "hold up"/);
  assert.match(html, /Remove BOUGIE\. Inflate cuff/);
});

test('Gemini check 30 Dec 2026: high-confidence source-checked changes', () => {
  assert.match(card('last', 'prepare'), /Propofol is NOT a substitute for Intralipid/);                // Association of Anaesthetists QRH 3-10
  assert.match(card('subclavian-central-line', 'prepare'), /Ultrasound \(sterile probe cover \+ gel\) \+ manometry tubing/);
  assert.match(card('escharotomy', 'prepare'), /> 30 cmH₂O/);
  assert.match(card('severe-max-fax-bleed', 'prepare'), /inflate with AIR/);                           // RCEMLearning nasal packing
  assert.match(card('emergency-breech-delivery', 'action'), /Rotate 180 degrees, back kept anterior/); // OAA QRH 3-2
  const all = ['resuscitative-thoracotomy', 'escharotomy', 'last'].flatMap(both).join(' ');
  assert.doesNotMatch(all, /\bQE\b|WMAS|MAJORS DRUG CUPBOARD/);                                       // EM Evidence branding: no local West Midlands text
});
