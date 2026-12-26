# Defensive Security and Privacy Review: HALO QRH (Adults)

**Repository:** `/home/user/halobooklet` (`halo-qrh-adults`, commit `511ec37`)  
**Scope:** Static web handbook (`Index.html`, `build/`, `netlify.toml`), downloadable PDF (`pdf/HALO-QRH-Adults.pdf`), Android WebView app (`android/`), CI/CD workflows (`.github/workflows/`), dependencies (`package.json`, `package-lock.json`), and full git history (118 commits).

## Summary of Findings

| # | Finding | Severity | Location | Confidence |
|---|---------|----------|----------|------------|
| 1 | Android release signing secrets exposed to same-repo pull request runs and missing least-privilege workflow permissions | Medium | `.github/workflows/android.yml:8-9, 11-44` | High |
| 2 | GitHub Actions workflows pin actions to mutable version tags in privileged jobs | Medium | `.github/workflows/android.yml:15-20, 39`; `.github/workflows/pdf.yml:16-17` | High |
| 3 | Missing Content-Security-Policy, clickjacking, and Permissions-Policy headers on Netlify | Medium | `netlify.toml:21-25`; `Index.html:503, 2383-2391` | High (repo config); Medium (live edge defaults) |
| 4 | Personal NHS email address published across the website, Android app, and downloadable PDF | Low | `build/build.mjs:182`; `Index.html:796, 949, 1101, 1245, 1383, 1514, 1648, 1787, 1930, 2077, 2207, 2350` | High |
| 5 | External guideline links omit `rel="noopener noreferrer"` | Low | `Index.html:800, 953, 1105, 1249, 1387, 1518, 1652, 1791, 1934, 2081, 2211, 2354` | High |
| 6 | Service worker may overwrite offline clinical cache with captive-portal or redirected responses | Low | `build/sw.template.js:20-25` | High (code behaviour); Medium (real-world trigger) |
| 7 | Android WebView URL routing lacks a scheme allowlist, and `FileProvider` / backup settings are broader than needed | Low | `android/app/src/main/java/org/emevidence/haloqrh/MainActivity.kt:88, 140-153`; `android/app/src/main/res/xml/file_paths.xml:4`; `android/app/src/main/AndroidManifest.xml:8` | High |
| 8 | Direct viewing of raw `Index.html` contacts Google Fonts | Low | `Index.html:8-10` | High |

No Critical or High severity vulnerabilities were identified. Overall, the architecture has a small attack surface: it is a static, offline-first clinical reference handbook with no backend, no user accounts, no database, no analytics, and no Android `INTERNET` permission.

## Areas Checked and Confirmed Clean or Not Applicable

- **Firebase / Firestore / Realtime Database / Storage security rules (High confidence):** Not present in this repository. There is no Firebase SDK, database, cloud storage, or user/department data model anywhere in the codebase.
- **Browser-only authentication and role checks (High confidence):** Not applicable. All content is public clinical reference material with no login, roles, sessions, or per-user data.
- **Netlify functions and input validation (High confidence):** Not present. There is no `netlify/functions` directory and no serverless functions configured in `netlify.toml`.
- **Committed secrets and keys (High confidence):** Checked the current working tree and all 118 commits in git history for private keys, API keys, tokens, keystores, and credentials. None were found. Android release signing material is supplied solely through GitHub Actions secrets (`HALO_KEYSTORE_*`), and `.gitignore` excludes `android/*.keystore`, `android/*.jks`, and `android/local.properties`.
- **Cross-site scripting (XSS) through user-entered text (High confidence):** Checked `build/app.js`, `Index.html`, and `build/build.mjs`. The only user input is the home page search box (`#q`, `build/app.js:12-31`), which performs case-insensitive substring matching (`indexOf`) and toggles the boolean `.hidden` property on existing list elements without writing user text to the DOM (`innerHTML`, `outerHTML`, `document.write`, or `eval` are never used). `location.hash` (`build/app.js:51`) is compared strictly against the literal `'#action'`. The diagram lightbox (`build/app.js:73-96`) constructs elements via `document.createElement` and sets `.textContent`.
- **Third-party trackers, cookies, and image/PDF metadata (High confidence):** Checked `dist/` output, `package-lock.json` (56 dev-only packages, zero runtime dependencies, all resolved from `registry.npmjs.org` with integrity hashes), EXIF/IPTC/XMP metadata across all 12 images in `images/` (none present), and `pdf/HALO-QRH-Adults.pdf` metadata via `pdfinfo` (contains only title, Chromium/Skia producer, and UTC timestamp; no author, JavaScript, or forms). The built website (`dist/`) and Android app self-host Inter fonts via `@fontsource/inter` and make zero third-party network calls on load; the Android manifest declares zero permissions (including no `INTERNET` permission).
- **Existing tests and build checks (High confidence):** No unit, end-to-end, or rules test suites exist in the repository (`package.json` defines only `build`, `pdf`, and `serve`). Running `npm run build` succeeded cleanly (`Built 12 procedures from 28 booklet pages (Version 2.9 (Sep 2026)) into dist/. PDF: 5.6 MB`), and `pdf/source.sha256` matched the current `sourceHash()` output.

## Detailed Findings

### 1. Android release signing secrets exposed to same-repo pull request runs and missing least-privilege workflow permissions

- **Severity:** Medium
- **File and line:** `.github/workflows/android.yml:8-9, 11-44`
- **Why it is exploitable or risky:** The workflow triggers on `pull_request` for changes to `build/**`, `android/**`, and `.github/workflows/android.yml` itself, and passes `HALO_KEYSTORE_BASE64`, `HALO_KEYSTORE_PASSWORD`, `HALO_KEY_ALIAS`, and `HALO_KEY_PASSWORD` unconditionally into the build steps. While GitHub does not supply repository secrets to pull requests opened from external forks, it does supply them to pull requests opened from branches within the same repository. Any contributor or automation able to push a branch can execute unreviewed build scripts (`build/build.mjs`, `android/gradlew`, `android/app/build.gradle.kts`) with full access to the Google Play upload signing keystore and produce a signed `app-release.aab` before code review. In addition, the workflow omits an explicit top-level `permissions:` block (inheriting the repository default for `GITHUB_TOKEN` rather than least-privilege `contents: read`), and `$RUNNER_TEMP/upload.jks` (`android.yml:27`) is left on disk for the remainder of the job after Gradle finishes.
- **Suggested fix:**
  1. Add a top-level `permissions: { contents: read }` block to `.github/workflows/android.yml`.
  2. Split release signing into a separate job (or gate the decode/release-signing steps) that runs only on `push` to `main` (or `workflow_dispatch` on `main`), backed by a protected GitHub Environment (for example `release`) restricted to `main` and holding the `HALO_KEYSTORE_*` secrets. Run only `assembleDebug` on `pull_request`.
  3. Add an `if: always()` cleanup step to remove `"$RUNNER_TEMP/upload.jks"` once the build completes.
- **Confidence:** High — confirmed directly in `.github/workflows/android.yml` and `android/app/build.gradle.kts:30-49`.

### 2. GitHub Actions workflows pin actions to mutable version tags in privileged jobs

- **Severity:** Medium
- **File and line:** `.github/workflows/android.yml:15, 16, 18, 20, 39` and `.github/workflows/pdf.yml:16, 17`
- **Why it is exploitable or risky:** Both workflows invoke actions by mutable major tags (`actions/checkout@v4`, `actions/setup-node@v4`, `actions/setup-java@v4`, `gradle/actions/setup-gradle@v4`, `actions/upload-artifact@v4`). Because `.github/workflows/android.yml` handles the Google Play upload signing keystore and `.github/workflows/pdf.yml` runs with `permissions: contents: write` and pushes commits directly to `main` (which Netlify deploys), a compromised or re-pointed upstream tag could exfiltrate the signing key or commit altered clinical content or scripts to `main`.
- **Suggested fix:** Pin every `uses:` directive in both workflows to a full 40-character commit SHA (keeping the tag as a trailing comment for readability, for example `actions/checkout@<40-char-sha> # v4`). Consider also adding `distributionSha256Sum` to `android/gradle/wrapper/gradle-wrapper.properties` so the Gradle wrapper verifies the downloaded distribution checksum.
- **Confidence:** High — confirmed directly in both workflow files and `gradle-wrapper.properties`.

### 3. Missing Content-Security-Policy, clickjacking, and Permissions-Policy headers on Netlify

- **Severity:** Medium
- **File and line:** `netlify.toml:21-25`; `Index.html:503, 2383-2391`
- **Why it is exploitable or risky:** `netlify.toml` sets `X-Content-Type-Options = "nosniff"` and `Referrer-Policy = "strict-origin-when-cross-origin"`, but omits `Content-Security-Policy` (including `frame-ancestors`), `X-Frame-Options`, `Permissions-Policy`, and `Strict-Transport-Security`. Without `frame-ancestors 'none'` or `X-Frame-Options: DENY`, any third-party site can embed the live clinical handbook in an iframe (clickjacking or misleading UI overlay). Without a CSP, the browser has no defence-in-depth boundary against unexpected script execution or third-party requests if future edits introduce an injection bug. Note that while all generated site pages load only external `assets/app.js`, `dist/booklet.html` inherits two inline scripts from `Index.html` (`onclick="window.print()"` at line 503 and the checklist `<script>` block at lines 2383-2391), which currently prevent deploying `script-src 'self'` across the entire site without breaking `booklet.html`.
- **Suggested fix:**
  1. Remove the inline `onclick` handler (`Index.html:503`) and inline `<script>` (`Index.html:2383-2391`), moving both behaviours into an external script loaded by `booklet.html` (or wiring them in `build/build.mjs`).
  2. Add the following headers under `[[headers]]` for `/*` in `netlify.toml`:
     - `X-Frame-Options = "DENY"`
     - `Content-Security-Policy = "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self'; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'; frame-ancestors 'none'"`
     - `Permissions-Policy = "camera=(), microphone=(), geolocation=(), payment=(), usb=()"`
     - `Strict-Transport-Security = "max-age=31536000; includeSubDomains"`
     (Inline styles are used across the booklet cards, so `'unsafe-inline'` in `style-src` is required unless those attributes and `<style>` block are moved to stylesheets.)
- **Confidence:** High for repository configuration (`netlify.toml` and generated `dist/*.html` inspected directly); Medium regarding whether Netlify injects a platform-level HSTS header in production (live production was not contacted).

### 4. Personal NHS email address published across the website, Android app, and downloadable PDF

- **Severity:** Low
- **File and line:** `build/build.mjs:182`; `Index.html:796, 949, 1101, 1245, 1383, 1514, 1648, 1787, 1930, 2077, 2207, 2350` (and rendered into `pdf/HALO-QRH-Adults.pdf`)
- **Why it is exploitable or risky:** Every generated page footer (`build/build.mjs:182`), all 12 procedure pages in `Index.html`, the bundled Android assets, and the downloadable PDF expose an individual clinician's personal NHS Trust email address as the feedback contact, whereas `android/play-listing.md:13` was already updated to use a generic EM Evidence contact address. Publishing a personal NHS email address exposes an individual's name and NHS employer publicly to scraping, spam, and targeted phishing, goes stale when rotating between trusts, and risks clinicians sending clinical queries or inadvertent patient-identifiable context to a personal or former NHS mailbox rather than a managed organisational address.
- **Suggested fix:** Replace the personal NHS email address in `build/build.mjs:182` and all 12 `.footer-email` blocks in `Index.html` with the generic organisational contact address already used in `android/play-listing.md:13`, then regenerate `pdf/HALO-QRH-Adults.pdf`.
- **Confidence:** High — confirmed across `build/build.mjs`, `Index.html`, and generated `dist/*.html`.

### 5. External guideline links omit `rel="noopener noreferrer"`

- **Severity:** Low
- **File and line:** `Index.html:800, 953, 1105, 1249, 1387, 1518, 1652, 1791, 1934, 2081, 2211, 2354`
- **Why it is exploitable or risky:** All 12 `Open Guideline` links use `target="_blank"` without `rel="noopener noreferrer"`. Although current mainstream browsers imply `noopener`, older browsers and embedded WebViews (still present on some managed hospital workstations) expose `window.opener`, permitting reverse tabnabbing if an external domain is compromised or expires. In addition, omitting `noreferrer` allows the site origin to be sent in the `Referer` header under `strict-origin-when-cross-origin` (and full URLs if `Index.html` is viewed outside Netlify).
- **Suggested fix:** Add `rel="noopener noreferrer"` to all 12 `target="_blank"` links in `Index.html` (and add `noreferrer` alongside `noopener` on the external link in `build/build.mjs:182` if full referrer suppression is desired).
- **Confidence:** High — verified directly in `Index.html` and all generated procedure pages in `dist/`.

### 6. Service worker may overwrite offline clinical cache with captive-portal or redirected responses

- **Severity:** Low
- **File and line:** `build/sw.template.js:20-25`
- **Why it is exploitable or risky:** For HTML navigations and `HALO-QRH-Adults.pdf`, the service worker runs network-first and caches any response where `res.ok` is true (`caches.open(CACHE).then((c) => c.put(req, copy))`). It does not verify `res.type === 'basic'`, `!res.redirected`, or the response `Content-Type` (`text/html` for pages, `application/pdf` for the PDF). On hospital guest Wi-Fi or corporate NHS networks with TLS-inspecting proxies or captive portals that return an HTTP 200 HTML login or block page, an online visit could silently overwrite a clinician's valid offline-cached procedure card or PDF with the interstitial HTML.
- **Suggested fix:** In `build/sw.template.js:21-24`, validate the response before caching: check `res.ok && res.type === 'basic' && !res.redirected` and verify that `(res.headers.get('content-type') || '').toLowerCase().includes(isPdf ? 'application/pdf' : 'text/html')`. If the check fails, return the cached copy when available rather than overwriting it.
- **Confidence:** High on the service worker code path; Medium on practical likelihood (requires a same-origin redirect or a device-trusted TLS-intercepting proxy returning HTTP 200).

### 7. Android WebView URL routing lacks a scheme allowlist, and `FileProvider` / backup settings are broader than needed

- **Severity:** Low
- **File and line:** `android/app/src/main/java/org/emevidence/haloqrh/MainActivity.kt:88, 140-153`; `android/app/src/main/res/xml/file_paths.xml:4`; `android/app/src/main/AndroidManifest.xml:8`
- **Why it is exploitable or risky:**
  - `shouldOverrideUrlLoading` (`MainActivity.kt:142`) checks only `url.host == WebViewAssetLoader.DEFAULT_DOMAIN` without confirming `url.scheme == "https"` and `url.path?.startsWith("/assets/site/") == true`, and forwards every other URL straight to `Intent(Intent.ACTION_VIEW, url).addCategory(Intent.CATEGORY_BROWSABLE)` (`MainActivity.kt:148`) without restricting `url.scheme`. Although bundled HTML is repo-controlled and `CATEGORY_BROWSABLE` blocks non-browsable components, an unintended or altered link could invoke arbitrary browsable schemes (`intent:`, `tel:`, `sms:`, `file:`, or third-party app deep links).
  - `file_paths.xml:4` exposes the entire app cache directory (`<cache-path name="cache" path="." />`) to `FileProvider`, whereas `MainActivity.kt:219` only writes fallback PDFs into `File(cacheDir, "pdf")`.
  - `AndroidManifest.xml:8` sets `android:allowBackup="true"` without exclusion rules, and `MainActivity.kt:88` sets `settings.domStorageEnabled = true` even though neither `build/app.js` nor `Index.html` uses `localStorage` or `sessionStorage`.
- **Suggested fix:**
  1. In `MainActivity.kt:140-153`, allow in-WebView navigation only when `url.scheme == "https" && url.host == WebViewAssetLoader.DEFAULT_DOMAIN && url.path?.startsWith("/assets/site/") == true`, and allow external intents only when `url.scheme == "https" || url.scheme == "mailto"` (returning `true` and ignoring any other scheme).
  2. In `android/app/src/main/res/xml/file_paths.xml:4`, narrow the path to `<cache-path name="cache" path="pdf/" />`.
  3. In `android/app/src/main/AndroidManifest.xml:8`, set `android:allowBackup="false"`, and in `MainActivity.kt:88`, set `settings.domStorageEnabled = false`.
- **Confidence:** High — confirmed directly in Kotlin and Android XML source files.

### 8. Direct viewing of raw `Index.html` contacts Google Fonts

- **Severity:** Low
- **File and line:** `Index.html:8-10`
- **Why it is exploitable or risky:** `Index.html` loads the Inter font family directly from `https://fonts.googleapis.com` and `https://fonts.gstatic.com`. The build script (`build/build.mjs:119-127, 276-277`) strips these tags and bundles local `.woff2` fonts, so users of the deployed Netlify site and Android app do **not** contact Google. However, anyone opening `Index.html` directly from the repository or a local clone sends their IP address and User-Agent to Google servers.
- **Suggested fix:** Either remove the Google Fonts `<link>` tags from `Index.html` (relying on the existing system-font fallback `'Inter', system-ui, -apple-system, sans-serif` at `Index.html:34` when opened raw, while `build/build.mjs` continues injecting `assets/fonts.css` for `dist/booklet.html`) or clearly document that `dist/booklet.html` is the privacy-preserving printable copy.
- **Confidence:** High — verified in `Index.html:8-10`, `build/build.mjs:275-280`, and generated `dist/booklet.html`.

## Areas Not Checked

- **Live production deployment and Netlify dashboard settings:** Live production (`wmebemhaloqrh.netlify.app`) was not contacted per session rules, so platform-level Netlify headers (such as any default HSTS header), DNS/TLS settings, redirect behaviour in production, and Netlify access logs/retention settings were not inspected.
- **GitHub repository settings and secrets configuration:** Branch protection rules, default `GITHUB_TOKEN` permissions, GitHub Environments, and Play Console / Play App Signing configuration live outside the repository and were not inspected.
- **Android Gradle build, Lint, and runtime WebView behaviour:** No Android SDK is installed in this environment (`ANDROID_HOME` unset), so `./gradlew assembleDebug`, Android Lint, ProGuard/R8 shrinking output, and merged manifest permissions could not be built or executed locally.
- **Playwright PDF generation (`npm run pdf`):** No Playwright Chromium browser binary was installed in the local cache, so `build/pdf.mjs` was reviewed statically rather than executed.
- **QR code image decoding:** No QR decoding library (`zbarimg` or OpenCV) was installed locally, so the 12 PNG files in `images/qr/` were not decoded to verify byte-for-byte parity with the 12 `Open Guideline` URLs in `Index.html`.
- **Online vulnerability database lookup (`npm audit` / Gradle dependency CVEs):** No live advisory lookup was run against the npm registry or Maven Central; `package-lock.json` and `android/app/build.gradle.kts` were checked locally only.
- **Clinical accuracy of procedure content and external guideline URLs:** Out of scope for a security and privacy review; external guideline domains were not fetched.
