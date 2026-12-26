# EM Evidence HALO QRH (Adults): fixes from the review reports

26 December 2026 · starting revision `511ec37` · nothing has been committed, pushed or deployed.

Source reports: `perplexity-review-astra.md` (C and B findings) and `perplexity-security-neon.md` (numbered here S1 to S8).

## Summary

- **Fixed:** all 9 functional findings (B01 to B09) and 6 of the 8 security findings (S2, S3, S5, S6, S7, S8). S6 has a small remaining gap.
- **Partly fixed:** S1. The repository side is done; the full protection needs a GitHub setting.
- **Needs owner decision:** all 28 clinical findings (C01 to C28) and S4 (published feedback email).
- **Not real:** none. Every finding was present in the code.
- **Clinical content is unchanged.** `Index.html`, `images/` and `pdf/` were not edited. The printed booklet was compared before and after: all 28 pages are identical at 60 dpi.
- **Database rules:** this project has no database, so there are no rules to publish.

**First for the clinical leads:** C01 (hysterotomy timing), C15 (pericardial position checked only after dilation) and C25 (pause after declaring CICO). The review rated these critical and the wording is still live.

## Functional findings

"Test" names are in `test/`. Each test failed on the original code and passes now.

| ID | Severity | Result | What changed | Files | Test | Confidence |
|---|---|---|---|---|---|---|
| B01 | High | Fixed | Switching tabs now always shows the start of the card. Also fixed: a card opened directly at `#action` had its first 131 px hidden behind the top bars. | `build/app.js` | `site.test.mjs` B01: all 12 cards, both directions, from the middle and the end | High |
| B02 | High | Fixed | On the web pages, the double non-breaking space after a label can now wrap, so "perpendicular" is no longer cut off. No wording changed. | `build/build.mjs` | `site.test.mjs` B02: all text on all 12 cards at 320, 360 and 375 px | High |
| B03 | Medium | Fixed | Search ignores hyphens, knows other procedure names, includes STOP 5 and lists name matches first. | `build/app.js`, `build/build.mjs` | `site.test.mjs` B03 | High |
| B04 | Medium | Fixed | The PDF is saved in the background after the pages, and the PDF button uses that copy when there is no signal. If it is not saved, the user is told so. | `build/app.js`, `build/sw.template.js`, `build/build.mjs` | `offline.test.mjs` B04 (three tests; the "with a signal" one is a safeguard that also passed before) | High in Chrome; medium in Safari and Firefox (not tested) |
| B05 | Medium | Fixed | Links without `.html` open the right card offline. Unknown links show "Not available offline", not Home. | `build/sw.template.js` | `offline.test.mjs` B05 | High |
| B06 | Medium | Fixed, one part for owner | Diagrams open with Enter or Space, focus stays in the viewer and returns to the diagram. A written equivalent of the diagrams is clinical text, so it is left to the owner. | `build/app.js` | `site.test.mjs` B06 | High for keyboard; medium for screen readers (not tested) |
| B07 | Medium | Fixed | Back closes the enlarged diagram and stays on the card. | `build/app.js` | `site.test.mjs` B07 | High in the browser; medium in the Android app (not run) |
| B08 | Medium | Fixed | The 92 booklet tick-boxes on the website work from the keyboard and announce their state. | `build/build.mjs`, `build/app.js` | `site.test.mjs` B08 | High |
| B09 | Medium | Fixed | Home and Print no longer overlap. In the Android app, Print opens the bundled PDF. | `build/build.mjs`, `build/app.js` | `site.test.mjs` B09 | High on the web; medium in the Android app (imitated in a browser) |

## Security findings

| ID | Severity | Result | What changed | Files | Test | Confidence |
|---|---|---|---|---|---|---|
| S1 | Medium | Partly fixed; owner action | Signing secrets are used only on `main`, the key file is deleted afterwards and the workflow token is read-only. Someone who can push a branch could still edit the workflow in that branch; only a protected GitHub Environment stops that. | `.github/workflows/android.yml`, `android/README.md` | `config.test.mjs` 1 | High for the file; the workflow has not been run |
| S2 | Medium | Fixed | All actions are pinned to the commits that the `v4` tags pointed to on 26 December 2026. The Gradle download is checked against its published checksum. | both workflows, `gradle-wrapper.properties` | `config.test.mjs` 2 | High; the workflows have not been run |
| S3 | Medium | Fixed | Added Content-Security-Policy, X-Frame-Options and Permissions-Policy. The booklet's inline scripts became a script file. | `netlify.toml`, `build/build.mjs`, `build/app.js` | `config.test.mjs` 3; `site.test.mjs` Security 3 loads every page under the new policy (a safeguard that also passed before) | High for the pages; see "Not checked" for the PDF viewer |
| S4 | Low | Needs owner decision | Not changed. See below. | none | none | High that it is present |
| S5 | Low | Fixed | Added `rel="noopener noreferrer"` to the guideline links during the build. Current browsers already block most of this risk. | `build/build.mjs` | `config.test.mjs` 5 | High |
| S6 | Low | Fixed, small gap remains | Only a proper page or PDF from the site replaces a saved copy. A filter that returns its own ordinary web page under the site's address still cannot be told apart from a card. | `build/sw.template.js` | `offline.test.mjs` Security 6 | High |
| S7 | Low | Fixed, not compiled | The app opens only its own handbook pages, `https` links and email links. File sharing is limited to the PDF folder; backup and unused web storage are off. | `MainActivity.kt`, `AndroidManifest.xml`, `file_paths.xml` | `config.test.mjs` 7 covers the two XML files only; there is no test for the Kotlin change | High for XML; medium for Kotlin |
| S8 | Low | Fixed by documenting | The README now says to open `dist/booklet.html`, because the raw `Index.html` fetches its font from Google. | `README.md` | none (documentation) | High |

`Strict-Transport-Security`, also suggested in S3, was left out. Browsers already force HTTPS for every `.app` address (high confidence, from general knowledge). Consider it if the site moves to another domain.

## Needs owner decision: clinical wording

I confirmed that each quoted instruction is in `Index.html` (high confidence). I did **not** independently re-check the review's guideline comparisons. Suggested wording and references are in `perplexity-review-astra.md` under the same ID.

| ID | Severity | What the booklet says now | Decision needed |
|---|---|---|---|
| C01 | Critical | Hysterotomy: deliver "AS SOON AS POSSIBLE AFTER THE 2ND CPR CYCLE" | Remove the wait for a second cycle? |
| C15 | Critical | Pericardiocentesis: wire, dilate and railroad come before the saline bubble check | Put a confirmation stop before dilation? |
| C25 | Critical | eFONA: "ONE final upper-airway oxygenation attempt" after declaring CICO, then "Pause for 5 seconds" | Move the attempt before the declaration, and exempt eFONA from the pause (including the guide page)? |
| C02 | High | Hysterotomy: "Ignore bleeding; there is no cardiac output" | Replace with bleeding control in parallel, especially after ROSC? |
| C03 | High | Oxytocin, antibiotics and "TXA 1g" on one line, with no indication or rate for TXA | Separate routine and haemorrhage drugs; add route and duration? |
| C05 | High | Thoracotomy: "≤15 min" and "<15 min" both appear | Choose one limit and state when the clock starts? |
| C09 | High | Escharotomy Action card omits "without systemic hypotension/hypoxia" | Restore the qualifier and add an earlier trigger? |
| C11 | High | Lidocaine per-kg limits with no absolute maximum; the Action card says only "LA" | Add maximum doses and name the drug? |
| C12 | High | Empyema and massive effusion lead into the open trauma drain technique | Limit the card to trauma, or add an ultrasound-guided pathway? |
| C13 | High | Tension: "Decompress with needle/finger FIRST if arresting" | Add an unstable-patient branch before arrest and state the technique? |
| C14 | High | Aspirate to confirm depth, with no instruction if nothing is aspirated | Add a stop-and-reassess step? |
| C16 | High | "not >1 L initially" for pericardial drainage | Adopt the newer, usually under 500 ml, advice? |
| C18 | High | Intraosseous access appears only under "FAILED ACCESS?" | Show it before the central-line steps? |
| C20 | High | Foley balloons "10-15ml", with no position check before inflation | Add a position check and confirm volume and device? |
| C21 | High | Max-fax: "TXA 1g IV stat" | Add the time window, check for earlier doses and give a rate? |
| C22 | High | "CT Head/Face" is listed before theatre or interventional radiology | Branch on whether the patient is responding to resuscitation? |
| C23 | High | LAST: "CPR: Avoid Lidocaine. Use Amiodarone." | Limit amiodarone to shockable rhythms? |
| C24 | High | Repeat boluses are listed before the infusion; no stopping point | Reorder, and state when to stop? |
| C26 | High | Feel for "clicks" or "hold up"; bougie removal is not mentioned | Remove the hold-up cue and add bougie removal (cards and diagram)? |
| C27 | High | "minimum 1 Litre total stock" of Intralipid | Change to 1.5 litres and agree with pharmacy? |
| C04 | Medium | Breech: oxytocin 10iu IM comes after perineal inspection and paediatric review | Move it to birth? |
| C06 | Medium | External shock "200J" for every defibrillator | Tie it to the device and ALS algorithm? |
| C07 | Medium | "O-negative blood" for everyone | Refer to the local major haemorrhage protocol? |
| C08 | Medium | Survival figures sit inside "STOP CRITERIA" | Move or label them? |
| C10 | Medium | "Brisk bleeding = too deep" on both cards | Reword as a prompt to control and reassess? |
| C17 | Medium | Atropine "repeat to max 3mg", no interval | Add the 3 to 5 minute interval? |
| C19 | Medium | "eye patch" after canthotomy | Specify protection without pressure? |
| C28 | Medium | "Sweep airway with gloved finger" | Specify visible debris only? This is a wording risk; the card does not tell anyone to sweep blind. |

Any of these changes means editing `Index.html`, which makes the PDF out of date until the **Update PDF** workflow runs on `main`.

## Needs owner decision: everything else

1. **Feedback email (S4).** A named NHS address is on every web page, in the app and in the printed booklet. The report suggests the EM Evidence contact address already in `android/play-listing.md`. Please confirm that inbox is monitored. Changing it means editing `Index.html` and `build/build.mjs` and refreshing the PDF.
2. **GitHub Environment (S1).** Create a protected environment limited to `main`, move the four `HALO_KEYSTORE_*` and `HALO_KEY_*` secrets into it, then name it in the workflow.
3. **PDF data use (B04).** Each device now downloads the 5.6 MB PDF once per handbook version so that it works offline. To undo this, remove the two `savePdf` lines at the end of `build/app.js`.
4. **Embedding (S3).** Other websites can no longer show the handbook inside a frame. Tell whoever maintains any page that does this.
5. **Search names (B03).** Please check the short `ALIASES` list in `build/build.mjs`. It affects search only and is never shown.
6. **Diagram text (B06).** Decide whether to write text equivalents for the diagrams.
7. **Pinned actions (S2).** They no longer update themselves. Consider turning on Dependabot for GitHub Actions.

## Tests and build

The project had no tests. I added `npm test`, using Node's built-in test runner and the Playwright package already in the lock file, so there are no new dependencies. It is not yet part of any GitHub workflow.

- **Build:** passed. 12 procedures from 28 pages, with no "PDF is older" warning.
- **Tests:** 18 run, 18 passed, 0 failed, in Google Chrome on Linux.
- **Same tests on the original code:** 16 failed and 2 passed. The 2 are the safeguards noted under B04 and S3.

## Not checked

- **Android:** no Android SDK here, so the app was not compiled or run. The Android workflow will compile it. Then check on a phone: Back from an enlarged diagram, booklet Print, a guideline link and the feedback email link.
- **PDF in the browser viewer under the new headers:** my check was inconclusive (blank with and without the headers). Open the PDF address directly on a deploy preview before release. Downloading works.
- **Other:** Safari, Firefox, iPhones, screen readers, a real printer and the live website.

## Files changed

- **Website:** `build/app.js`, `build/build.mjs`, `build/sw.template.js`, `netlify.toml`
- **Android:** `MainActivity.kt`, `AndroidManifest.xml`, `res/xml/file_paths.xml`, `gradle-wrapper.properties`
- **Workflows:** `.github/workflows/android.yml`, `.github/workflows/pdf.yml`
- **Tests:** `package.json` (test command), `test/helpers.mjs`, `test/site.test.mjs`, `test/offline.test.mjs`, `test/config.test.mjs`
- **Documentation:** `README.md`, `android/README.md`, this file

The untracked `.npm-review/` folder was already here and is a download cache. Leave it out of any commit.
