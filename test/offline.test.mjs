// Offline checks: the real service worker, with the local server stopped. Run `npm run build` first.
// Finding IDs are from docs/perplexity-review-astra.md and docs/perplexity-security-neon.md.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { serve, launch, slugs, dist } from './helpers.mjs';

const PDF = 'HALO-QRH-Adults.pdf';
let browser;
before(async () => { browser = await launch(); });
after(async () => { await browser?.close(); });

const cached = (page, path) => page.evaluate(async (p) => {
  const r = await caches.match(p);
  return r ? { type: r.headers.get('content-type'), size: (await r.arrayBuffer()).byteLength } : null;
}, path);

// Opens the home page and waits until its service worker is in charge
async function install(t, prepare = () => {}) {
  const site = await serve();
  prepare(site);
  const context = await browser.newContext({ acceptDownloads: true });
  t.after(async () => { await context.close(); await site.stop(); });
  const page = await context.newPage();
  await page.goto(`${site.url}/`);
  await page.waitForFunction(() => navigator.serviceWorker.controller);
  return { site, page };
}
async function waitForPdf(page) {
  for (let i = 0; i < 50; i++) {
    const r = await cached(page, PDF);
    if (r) return r;
    await page.waitForTimeout(100);
  }
  return null;
}

test('B04: the PDF is saved with the website and opens and downloads with no signal', async (t) => {
  const { site, page } = await install(t);
  const size = readFileSync(join(dist, PDF)).length;
  assert.deepEqual(await waitForPdf(page), { type: 'application/pdf', size });
  await site.stop();
  const fetched = await page.evaluate((p) => fetch(p).then(async (r) => ({ ok: r.ok, size: (await r.arrayBuffer()).byteLength })), PDF);
  assert.deepEqual(fetched, { ok: true, size });
  const [download] = await Promise.all([page.waitForEvent('download'), page.click('.pdf-btn')]);
  assert.equal(await download.failure(), null);
  assert.equal(download.suggestedFilename(), PDF);
  assert.equal(readFileSync(await download.path()).length, size);
});

test('B04: with a signal the PDF button still downloads the current file from the website', async (t) => {
  const { site, page } = await install(t);
  await waitForPdf(page);
  site.overrides[`/${PDF}`] = () => ({ type: 'application/pdf', body: '%PDF-newer' });
  const [download] = await Promise.all([page.waitForEvent('download'), page.click('.pdf-btn')]);
  assert.equal(readFileSync(await download.path(), 'utf8'), '%PDF-newer');
});

test('B04: a PDF that is not saved gives an honest message, never the home page', async (t) => {
  const { site, page } = await install(t);
  await waitForPdf(page);
  await page.evaluate(async (p) => { for (const k of await caches.keys()) await (await caches.open(k)).delete(p); }, PDF);
  await site.stop();
  const res = await page.goto(`${site.url}/${PDF}`);
  assert.equal(res.status(), 503);
  assert.match(await page.textContent('body'), /not saved on this device/i);
  await page.click('a');
  await page.click('.pdf-btn');
  await page.waitForURL(`**/${PDF}`);
  assert.match(await page.textContent('body'), /not saved on this device/i);
});

test('B05: procedure links without .html open the right card offline; unknown links say so', async (t) => {
  const { site, page } = await install(t);
  await site.stop();
  for (const slug of slugs) {
    for (const path of [slug, `${slug}.html`]) {
      await page.goto(`${site.url}/${path}#action`);
      assert.match(await page.getAttribute('link[rel="canonical"]', 'href'), new RegExp(`/${slug}\\.html$`), path);
      assert.ok(await page.isVisible('#action'), path);
    }
  }
  for (const path of ['', 'index.html', 'index']) {
    await page.goto(`${site.url}/${path}`);
    assert.ok(await page.isVisible('#q'), `home from "${path}"`);
  }
  const res = await page.goto(`${site.url}/no-such-card`);
  assert.equal(res.status(), 503);
  assert.match(await page.textContent('body'), /not saved on this device/i);
  await page.click('a');
  assert.ok(await page.isVisible('#q'));
});

test('Security 6: a sign-in page sent in place of the PDF or a card does not replace the saved copy', async (t) => {
  const { site, page } = await install(t);
  const saved = await waitForPdf(page);
  assert.equal(saved?.type, 'application/pdf');
  site.overrides[`/${PDF}`] = () => ({ type: 'text/html', body: '<h1>Sign in to guest Wi-Fi</h1>' });
  site.overrides['/last.html'] = () => ({ type: 'text/plain', body: 'Blocked' });
  const type = await page.evaluate((p) => fetch(p).then((r) => r.headers.get('content-type')), PDF);
  assert.equal(type, 'application/pdf', 'the saved PDF is used instead');
  await page.goto(`${site.url}/last.html`);
  assert.ok(await page.isVisible('#tab-action'), 'the saved card is used instead');
  await page.waitForTimeout(200);
  assert.deepEqual(await cached(page, PDF), saved);
  assert.match((await cached(page, 'last.html')).type, /text\/html/);
});

test('a filter\'s error page or a hanging network gives the saved card, not an error', async (t) => {
  const { site, page } = await install(t);
  await page.goto(`${site.url}/last.html`);
  site.overrides['/last.html'] = () => ({ type: 'text/html', body: '<h1>403 Blocked by web filter</h1>', status: 403 });
  await page.goto(`${site.url}/last.html`);
  assert.ok(await page.isVisible('#tab-action'), 'saved card shown in place of a 403 page');
  site.overrides['/last.html'] = () => ({ hang: true });
  const start = Date.now();
  await page.goto(`${site.url}/last.html`, { timeout: 15000 });
  assert.ok(await page.isVisible('#tab-action'), 'saved card shown when the network hangs');
  assert.ok(Date.now() - start < 10000, 'no long wait for a hanging network');
});
