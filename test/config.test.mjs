// Checks on the repository's security settings. Finding numbers are from docs/perplexity-security-neon.md.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { read, dist, siteHeaders } from './helpers.mjs';

test('1: the signing key is only used on main, is removed afterwards, and the token is read-only', () => {
  const yml = read('.github', 'workflows', 'android.yml');
  assert.match(yml, /^permissions:\n  contents: read$/m);
  const steps = yml.split(/\n      - /).slice(1);
  const withSecrets = steps.filter((s) => s.includes('secrets.'));
  assert.equal(withSecrets.length, 2);
  for (const s of withSecrets) assert.match(s, /^\s+if: github\.ref == 'refs\/heads\/main'$/m);
  assert.ok(steps.some((s) => /^\s+if: always\(\)$/m.test(s) && s.includes('rm -f "$RUNNER_TEMP/upload.jks"')));
});

test('2: workflow actions are pinned to a commit and the Gradle download to a checksum', () => {
  for (const f of ['android.yml', 'pdf.yml']) {
    const uses = [...read('.github', 'workflows', f).matchAll(/uses: (.+)/g)].map((m) => m[1]);
    assert.ok(uses.length > 0);
    for (const u of uses) assert.match(u, /^[\w./-]+@[0-9a-f]{40} # v\d+$/, `${f}: ${u}`);
  }
  assert.match(read('android', 'gradle', 'wrapper', 'gradle-wrapper.properties'), /^distributionSha256Sum=[0-9a-f]{64}$/m);
});

test('3: Netlify sends the protective headers and no page has inline scripts', () => {
  const h = siteHeaders();
  assert.equal(h['X-Frame-Options'], 'DENY');
  assert.match(h['Content-Security-Policy'], /script-src 'self';/);
  assert.match(h['Content-Security-Policy'], /frame-ancestors 'none'/);
  assert.ok(h['Permissions-Policy']);
  for (const f of readdirSync(dist).filter((n) => n.endsWith('.html'))) {
    assert.doesNotMatch(read('dist', f), /<script(?![^>]*\ssrc=)[^>]*>|\son[a-z]+="/i, f);
  }
});

test('5: links that open a new tab have rel="noopener noreferrer"', () => {
  let count = 0;
  for (const f of readdirSync(dist).filter((n) => n.endsWith('.html'))) {
    for (const [link] of read('dist', f).matchAll(/<a [^>]*target="_blank"[^>]*>/g)) { count++; assert.match(link, /rel="noopener noreferrer"/, f); }
  }
  assert.equal(count, 24); // 12 procedure pages, and the same 12 links in the booklet
});

test('7: the Android app shares only its PDF folder and is left out of backups', () => {
  assert.match(read('android', 'app', 'src', 'main', 'AndroidManifest.xml'), /android:allowBackup="false"/);
  assert.match(read('android', 'app', 'src', 'main', 'res', 'xml', 'file_paths.xml'), /<cache-path name="cache" path="pdf\/" \/>/);
});
