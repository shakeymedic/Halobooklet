// Shared by the tests: serves dist/ on localhost with the headers from netlify.toml, and starts Chromium.
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join, dirname, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

export const root = join(dirname(fileURLToPath(import.meta.url)), '..');
export const dist = join(root, 'dist');
export const read = (...p) => readFileSync(join(root, ...p), 'utf8');

export const slugs = [...read('dist', 'index.html').matchAll(/class="proc-card" href="([a-z0-9-]+)\.html"/g)]
  .map((m) => m[1]).filter((s) => s !== 'debrief' && s !== 'booklet');

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2', '.pdf': 'application/pdf',
};

// The headers netlify.toml sets for every path
export function siteHeaders() {
  const block = read('netlify.toml').split('[[headers]]').find((b) => /for = "\/\*"/.test(b));
  return Object.fromEntries([...block.matchAll(/^\s+([A-Za-z-]+) = "(.*)"$/gm)].map((m) => [m[1], m[2]]));
}

// `overrides` maps a path to a function returning { type, body }, to imitate a changed or intercepted response
export async function serve() {
  const headers = siteHeaders();
  const overrides = {};
  const server = createServer((req, res) => {
    let path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (path.endsWith('/')) path += 'index.html';
    const file = join(dist, path);
    if (overrides[path]) {
      const o = overrides[path]();
      if (o.hang) return;   // never answers, like a stalled hospital Wi-Fi connection
      res.writeHead(o.status || 200, { ...headers, 'Content-Type': o.type });
      return res.end(o.body);
    }
    if (!existsSync(file) || statSync(file).isDirectory()) { res.writeHead(404, headers); return res.end('Not found'); }
    let body = readFileSync(file);
    // app.js only registers the service worker over https; localhost is the one place http is allowed to do it
    if (path === '/assets/app.js') body = body.toString().replace("location.protocol === 'https:'", 'true');
    res.writeHead(200, { ...headers, 'Content-Type': TYPES[extname(path)] || 'application/octet-stream' });
    res.end(body);
  });
  const start = (port) => new Promise((ok) => server.listen(port, '127.0.0.1', ok));
  await start(0);
  const { port } = server.address();
  const stop = () => new Promise((ok) => { server.close(ok); server.closeAllConnections(); });
  return { url: `http://127.0.0.1:${port}`, overrides, stop };
}

export const launch = () => chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
export const phone = { viewport: { width: 320, height: 568 }, hasTouch: true, isMobile: true };
export const APP_UA = 'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/130 Mobile Safari/537.36 HaloQrhApp/2.9';
