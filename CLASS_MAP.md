# CareerLens UI class map
Generated from `app/static/styles.css`, `app/static/app.js`, `app/static/index.html`, and `app/static/pdf-preview.js` on 2026-12-16.
Scope: Step 1 of the restyle. This file records the old UI before the token pass. It covers every class in `styles.css` (205 real classes; `.js`, `.woff2`, `.css`, `.svg` are not classes).
## How to read this
- **CSS line(s)**: line in the old `styles.css` (dense one-line rules).
- **Key properties**: first rule's declarations, shortened. Media-query overrides are included in the class's later rules.
- **Used in**: `app.js` function (line numbers), static `index.html`, or `pdf-preview.js`.
- `**NOT FOUND**` means the class exists in CSS but is not emitted or queried by the frontend.
## Classes built by string concatenation (easy to miss)
| Pattern | Where | Values |
|---|---|---|
| badge-${type} | `badge()` app.js:44-46 (`badge(text,type)`) | `badge-blue`, `badge-green`, `badge-amber` |
| skill-tag ${type} | `tag()` app.js:43 (`tag(text,type)`) | `matched`, `missing` |
| inline-notice ${type} | `notice()` app.js:79 | `warning`, `error` |
| toast ${error?'error':''} | `toast()` app.js:74-76 | `toast.error` |
| step-item ${...} | `renderOverview` app.js:130 | `step-item done`, `step-item current` |
| .loading-steps>span ${...} | `loading()` app.js:85 | `done`, `current` |
| source-item ${s.ok?'':'failed'} | `renderJobs` app.js:147 | `source-item failed` |
| job-card ${...?'selected':''} | `renderJobs` app.js:151 | `job-card selected` |
| check-row ${c.status} | `coverageView` app.js:265 | `pass`, `review`, `na` (backend `scoring.py:129` emits `na`; CSS has `.pass` and `.review` only, so `na` renders neutral) |
| tab button ${...?'active':''} | `renderAssessment` app.js:220 | `active` |
| matched-icon / missing-icon | `analysisView` app.js:240 via `.replace('<svg', ...)` | two icon classes on the same icon |
| modal.className / classList | `previewPDF` app.js:293-295; close handler app.js:357,443 | `pdf-dialog`, `pdf-content` |
| needs-key | `setSidebar` app.js:103 | `connection.needs-key` |
| dragover | drag handlers app.js:431-433 | `dropzone.dragover` / any `[data-drop]` |
| sidebar open | menu/hashchange/keydown/outside-click handlers (app.js:349, 386-390, 404-407, 440-445) | `sidebar.open` |

## Blue colour usages found before the restyle
### Token and global blue
| Location | Old value | Notes |
|---|---|---|
| `:root` `--accent` / `--accent-hover` / `--accent-light` | `#315be8` / `#2549c5` / `#eef2ff` | Main blue accent; drove links, selected states, tabs, focus, buttons |
| `:focus-visible` | `outline:3px solid #315be87a` | Blue focus ring |
| `::selection` | `background:#dce4ff` | Blue text selection |
| .button-primary / :hover / .button-secondary:hover / .button-secondary shadow | `#315be812`, `#315be825`, `#b9c5d1`, `#18212b04` | Blue-tinted button shadows and hover border |
| .badge-blue | `background:var(--accent-light); color:#3157c5` | Blue badge (used for Prepared, required-skill coverage, source-of-truth) |
| nav `.nav-count` | `border:#dbe3ff` | Blue border |
| .avatar | `border:#dce2eb; background:#f0f3f9; color:#405275` | Blue-grey avatar |
| .breadcrumb::after / .footer-dot | `#c1c7cb` / `#b0b8c1` | Cool grey separators |
| .skill-tag | `border:#e2e6eb; background:#f8f9fb; color:#4d596a` | Cool grey-neutral chip |
| .inline-notice / svg | `color:#4c5c72; border:#dde5f1; background:#f0f4fc; icon:#5b76aa` | Blue info notice |
| .company-logo | `border:#e1e5e7; color:#45536b` | Blue-grey initial mark |
| .job-card:hover / .job-card.selected | `#f8f9fc` / `#f0f3ff` | Blue-tinted hover and selected row |
| .job-match | `color:#50679d` | Blue match-reason text |
| .detail-match-note / strong | `#596a84` / `#354c77`; bg `#f5f7fc`; borders `#e6ebf5` | Blue "Why this role" box |
| .job-description / .resume-entry p,ul / .fact-text | `#4d5967` / `#4f5b69` / `#4b5765` | Blue-grey body copy |
| .resume-entry li::marker / .bullet-list li::marker | `#a5afbe` / `#99a6b6` | Cool grey list markers |
| input/textarea/select border, placeholder, focus | `#d7dfe2`, `#7b8695`, `#7994f2` + shadow `#315be813` | Blue-grey input border, placeholder, blue focus |
| .requirement>svg / .score-evidence summary | `#7e8eaa` / `#425e9c` | Blue icon and link |
| .comparison-column:last-child / .comparison-label.tailored | `#d6dff8`; bg `#f2f5ff`; border `#dfe6f9`; text `#3054bb` | Blue enhanced-resume column |
| .empty-icon | `border:#dce3f2; background:#f2f5fc; color:#5474bd` | Blue empty-state icon |
| .loading-steps svg / .spinner / .spinner-large | `#6e83b3`, `#b5c2de`, `#315be840` | Blue loading UI |
| .dropzone / :hover,.dragover / .upload-symbol / .file-selected | `#bdc9dc`, `#f0f4ff`, `#dce3f5`, `#d7e0f5` | Blue upload UI |
| dialog / ::backdrop | `border:#dde3e7`; backdrop `#18212b73` | Blue-grey border; ink backdrop (hex changed with ink) |
| .copy-button:hover | `border:#c9d4f5` | Blue hover border |
| `.job-list-item.selected` (dead CSS) | `background:#f0f3ff` | Blue selected row (selector unused in JS) |
| .export-options shadow / .toast / .pdf-stage / scrollbars | `#18212b1c`, `#18212b18`, `#e9edec`, `#ccd3dc`, `#d3dae2` | Cool grey shadows/scrollbars/stage |
| Favicon `app/static/favicon.svg` | `fill="#3156d9"` | Blue favicon background |
| `index.html` theme-color | `#F6F7F5` | Cool grey-green browser bar (not blue, but old palette) |

No colour literals were found in `app/static/app.js` or `app/static/pdf-preview.js`; all UI colour came from `styles.css`, `favicon.svg`, and the `theme-color` meta.

## Class table
Order: first CSS line. Classes in the same rule share a line.
| Class | CSS line(s) | Key properties (old) | Used in |
|---|---|---|---|
| `sr-only` | 18 | L18: `position:absolute; width:1px; height:1px; padding:0; margin:-1px; overflow:hidden; clip:rect(0,0,0,0); white-space:nowrap; border:0` | app.js: renderJobs (141); renderResume (186); renderHistory (211); openUpload (278) |
| `skip-link` | 19,19 | L19: `position:fixed; top:-80px; left:20px; z-index:200; background:var(--ink); color:white; padding:12px 20px; border-radius:8px` (+1 more) | app.js: openRecord (440)<br>index.html:15 |
| `sidebar` | 21,24,24,24,24,24,61,62,62,63,64,64,64 | L21: `position:fixed; inset:0 auto 0 0; width:var(--sidebar); background:#fff; border-right:1px solid var(--line); padding:32px 20px 20px; display:flex;…` (+12 more) | markup index.html:16 (`<aside class="sidebar" id="sidebar">`); `.open` toggled at app.js:348 (menu), 435 (Escape), 441 (outside click), 445 (hashchange); inert handling app.js:107 updateSidebarAccess |
| `brand` | 22,62,63,64 | L22: `display:flex; align-items:center; gap:10px; font-size:23px; font-weight:680; letter-spacing:-1.1px; padding:0 10px; min-height:40px; white-space:no…` (+3 more) | index.html:17 |
| `brand-dot` | 22 | L22: `color:var(--accent); margin-left:-9px` | index.html:17 |
| `brand-mark` | 22,22,63,64 | L22: `width:34px; height:36px; display:grid; place-items:center; background:var(--ink); border-radius:10px; color:#fff` (+3 more) | index.html:17 |
| `workspace-label` | 23,64 | L23: `margin:46px 12px 14px; color:var(--faint); font-size:12px; font-weight:550; letter-spacing:.1em` (+1 more) | index.html:18 |
| `active` | 24,48,48,68 | L24: `background:var(--accent-light); color:var(--accent); font-weight:620` (+3 more) | dynamic: .sidebar nav a.active (app.js:115 render), .tab-bar button.active (app.js:220) |
| `nav-count` | 24 | L24: `margin-left:auto; background:white; color:var(--accent); padding:0 7px; border:1px solid #dbe3ff; border-radius:5px; font-size:12px; line-height:23px` | index.html:21 |
| `avatar` | 25,39 | L25: `display:grid; place-items:center; width:36px; height:36px; flex-shrink:0; border:1px solid #dce2eb; border-radius:50%; background:#f0f3f9; font-siz…` (+1 more) | app.js: setSidebar (100); renderOverview (133)<br>index.html:28 |
| `live-dot` | 25,41,65,78 | L25: `display:inline-block; flex-shrink:0; width:6px; height:6px; border-radius:50%; background:var(--green)` (+3 more) | app.js: setSidebar (102); renderJobs (147)<br>index.html:26,34 |
| `local-note` | 25,63 | L25: `display:flex; gap:8px; align-items:center; font-size:12px; color:var(--muted); margin:0 10px 18px` (+1 more) | index.html:26 |
| `sidebar-bottom` | 25,25 | L25: `margin-top:auto; padding-top:36px` (+1 more) | index.html:25 |
| `sidebar-profile` | 25,25,25,25,62,63,64 | L25: `display:flex; align-items:center; gap:11px; padding:15px 9px 0; border-top:1px solid var(--line); min-width:0` (+6 more) | index.html:28 |
| `app-shell` | 26,64 | L26: `margin-left:var(--sidebar); min-height:100vh; display:flex; flex-direction:column; min-width:0` (+1 more) | index.html:31 |
| `breadcrumb` | 26,26,64 | L26: `font-weight:400; color:var(--faint)` (+2 more) | index.html:33 |
| `connection` | 26,63,64,65,65,76,77,78 | L26: `display:flex; align-items:center; gap:8px; color:var(--muted); font-size:12px; white-space:nowrap` (+7 more) | app.js: api (67); openKeyStatus (94); setSidebar (102,103,104); openRecord (450)<br>index.html:34 |
| `mobile-menu` | 26,64 | L26: `display:none!important` (+1 more) | app.js: openRecord (435,441,445)<br>index.html:33 |
| `topbar` | 26,63,63,64,64,64,65,65,65,65,65 | L26: `height:78px; position:sticky; top:0; z-index:30; background:#fffffff5; border-bottom:1px solid var(--line); display:flex; align-items:center; justi…` (+10 more) | index.html:32 |
| `topbar-actions` | 26,63,64,65,121 | L26: `display:flex; align-items:center; gap:18px` (+4 more) | index.html:34 |
| `topbar-divider` | 26,63 | L26: `height:22px; width:1px; background:var(--line)` (+1 more) | index.html:34 |
| `topbar-title` | 26,26,64,64,65,119,120 | L26: `display:flex; align-items:center; gap:12px; color:var(--ink); font-size:14px; font-weight:550` (+6 more) | index.html:33 |
| `app-footer` | 27,64,65,65 | L27: `max-width:var(--content); width:100%; margin:0 auto; padding:22px var(--space); border-top:1px solid var(--line); display:flex; justify-content:spa…` (+3 more) | index.html:37 |
| `footer-dot` | 27,65 | L27: `margin:0 10px; color:#b0b8c1` (+1 more) | index.html:37 |
| `date-label` | 28,64,65 | L28: `color:var(--muted); font-size:13px; white-space:nowrap` (+2 more) | app.js: renderOverview (127) |
| `eyebrow` | 28,36,39,45,48,53,58,65,65 | L28: `font-size:12px; font-weight:550; letter-spacing:.11em; color:var(--faint); line-height:1.5` (+8 more) | app.js: titleBlock (81); openKeyStatus (94); renderOverview (129,133); renderResume (188); renderAssessment (220); reviewView (270); openUpload (278) |
| `page-heading` | 28,28,28,28,63,63,64,64,65,65,65,65,137 | L28: `display:flex; align-items:center; justify-content:space-between; gap:24px; margin-bottom:30px` (+12 more) | app.js: titleBlock (81) |
| `responsive-actions` | 28,59,65,65,65,130 | L28: `display:flex; align-items:center; gap:10px; flex-wrap:wrap` (+5 more) | app.js: renderResume (185,186); previewPDF (294) |
| `button` | 30,30,41,45,48,50,53,62,63,63,64,64,64,65,65,65,65,65,65,65,65,65,65,65,65,123,130,211 | L30: `display:inline-flex; align-items:center; justify-content:center; gap:9px; min-height:44px; padding:10px 17px; border:1px solid transparent; border-…` (+27 more) | app.js: toast (76); empty (80); openKeyStatus (94); renderOverview (129,132,133); renderJobs (141,142,151); jobDetail (161); copyField (173); renderResume (185)<br>index.html:33,34 |
| `button-link` | 30,30,30,38,41,52,53,65,65,65,65,65,65 | L30: `background:none; border:0; display:inline-flex; align-items:center; justify-content:center; gap:7px; font-size:13px; font-weight:550; color:var(--a…` (+12 more) | app.js: renderOverview (132,133); renderJobs (142); historyRows (199); renderAssessment (220); analysisView (240); reviewView (270) |
| `button-primary` | 30,30,43,55,63,65 | L30: `background:var(--accent); color:white; box-shadow:0 2px 3px #315be812` (+5 more) | app.js: empty (80); openKeyStatus (94); renderOverview (129); renderJobs (141); jobDetail (161); renderResume (185,186,187,188); renderAssessment (220); reviewView (270); openUpload (278) |
| `button-quiet` | 30,30 | L30: `background:transparent; color:var(--muted)` (+1 more) | app.js: renderResume (188); openUpload (278)<br>index.html:34 |
| `button-secondary` | 30,30 | L30: `background:white; border-color:#dce1e3; color:var(--ink); box-shadow:0 1px 2px #18212b04` (+1 more) | app.js: renderOverview (133); jobDetail (161); renderResume (185,186,188); updateHistoryView (204); renderHistory (212); renderAssessment (220); savedVersionNotice (225); comparisonView (261); reviewView (270); openUpload (278) |
| `button-small` | 30 | L30: `min-height:38px; padding:8px 13px; font-size:13px` | app.js: updateHistoryView (204); renderHistory (212); savedVersionNotice (225); comparisonView (261); previewPDF (294)<br>index.html:34 |
| `icon-button` | 30,30,30,58,58,65,65 | L30: `display:inline-grid; place-items:center; width:40px; height:40px; flex-shrink:0; background:transparent; border:1px solid transparent; border-radiu…` (+6 more) | app.js: toast (76); openKeyStatus (94); openUpload (278); selectFile (288); previewPDF (294)<br>index.html:33 |
| `muted` | 31 | L31: `color:var(--muted)` | NOT FOUND (utility class, unused) |
| `no-margin` | 31 | L31: `margin:0!important` | NOT FOUND (utility class, unused) |
| `panel` | 31,45,62,63,65 | L31: `background:var(--surface); border:1px solid var(--line); border-radius:var(--radius); box-shadow:var(--shadow); min-width:0` (+4 more) | app.js: renderOverview (133); renderJobs (151); renderResume (186,188); analysisView (240); comparisonView (260); coverageView (265); reviewView (270) |
| `plain-note` | 31,50 | L31: `font-size:14px; line-height:1.8; color:var(--muted)` (+1 more) | app.js: openKeyStatus (94); pdfFormatNote (229); scoreEvidence (232); analysisView (240); reviewView (270) |
| `section-header` | 31,31,31,31,39,46,48,48,50,65,65,65,65,65,65,65,65,129 | L31: `display:flex; align-items:center; justify-content:space-between; gap:18px; margin-bottom:20px` (+17 more) | app.js: renderOverview (132); renderResume (186); analysisView (240); coverageView (265) |
| `text-accent` | 31 | L31: `color:var(--accent)` | NOT FOUND (utility class, unused) |
| `badge` | 32,48,50,50,65,65 | L32: `display:inline-flex; align-items:center; gap:6px; padding:4px 9px; border-radius:5px; background:#f0f2f2; color:#596575; font-size:12px; line-heigh…` (+5 more) | built by `badge()` (app.js:46): `class="badge ${type?'badge-'+type:''}"` |
| `badge-amber` | 32 | L32: `background:var(--amber-bg); color:var(--amber)` | dynamic: `badge(text,'amber')` at app.js:94 openKeyStatus, 133 renderOverview, 199 historyRows, 270 reviewView |
| `badge-blue` | 32 | L32: `background:var(--accent-light); color:#3157c5` | dynamic: `badge(text,'blue')` at app.js:186 renderResume, 199 historyRows, 220 renderAssessment, 261 comparisonView, 270 reviewView |
| `badge-green` | 32 | L32: `background:var(--green-bg); color:#14745e` | dynamic: `badge(text,'green')` at app.js:94 openKeyStatus, 133 renderOverview, 240 analysisView |
| `matched` | 33 | L33: `background:var(--green-bg); border-color:#d8ebe3; color:#15715d` | dynamic: `tag(s,'matched')` app.js:236 coveragePanel; `skill-tag.matched`; also `.matched-icon` via replace at app.js:240 |
| `missing` | 33 | L33: `background:var(--amber-bg); border-color:#eee0c9; color:#895a21` | dynamic: `tag(s,'missing')` app.js:236 coveragePanel; `skill-tag.missing`; also `.missing-icon` via replace at app.js:240 |
| `skill-tag` | 33,33,33,42,45,50,64 | L33: `display:inline-flex; align-items:center; padding:4px 9px; border:1px solid #e2e6eb; border-radius:5px; font-size:12px; line-height:1.5; background:…` (+6 more) | built by `tag()` (app.js:43): `class="skill-tag ${type}"`; modifier passed dynamically |
| `tag-list` | 33,39,42,45,65,149 | L33: `display:flex; flex-wrap:wrap; gap:7px` (+5 more) | app.js: renderOverview (133); renderJobs (151); profileDocument (179); coveragePanel (236) |
| `error` | 34,58,58 | L34: `background:var(--red-bg); border-color:#edcfcc; color:var(--red)` (+2 more) | dynamic: `.toast.error` (app.js:76), `.inline-notice.error` via notice(msg,'error') app.js:79; also data field `state.error` |
| `field-error` | 34 | L34: `font-size:14px; color:var(--red); padding:12px 0` | app.js: selectFile (285,286); openRecord (387,397,411,420) |
| `form-saved-note` | 34 | L34: `font-size:13px; color:var(--muted); line-height:1.8; margin-top:20px; max-width:850px` | app.js: renderResume (186) |
| `history-note` | 34 | L34: `font-size:13px; color:var(--muted); line-height:1.8; margin-top:20px; max-width:850px` | app.js: renderHistory (212); coverageView (265) |
| `inline-notice` | 34,34,34,34,34,34,65,65 | L34: `display:flex; align-items:flex-start; gap:11px; font-size:14px; line-height:1.75; color:#4c5c72; padding:15px 18px; border:1px solid #dde5f1; borde…` (+7 more) | built by `notice()` (app.js:79): `class="inline-notice ${type}"` |
| `warning` | 34,34 | L34: `background:var(--amber-bg); border-color:#eadfc9; color:#7e5b29` (+1 more) | dynamic: `.inline-notice.warning` via notice(msg,'warning') app.js:79 (calls 94,128,240,270) |
| `current` | 36,36,85,86 | L36: `background:var(--accent); border-color:var(--accent); color:#fff` (+3 more) | dynamic: .step-item.current (app.js:130), .loading-steps>span.current (app.js:85) |
| `done` | 36,87,88 | L36: `background:var(--green-bg); border-color:#d1e7dc; color:var(--green)` (+2 more) | dynamic: .step-item.done (app.js:130), .loading-steps>span.done (app.js:85) |
| `step-item` | 36,36,36,36,36,36,63,63,63,63,64,65,65,65 | L36: `display:flex; align-items:center; gap:13px` (+13 more) | app.js:130 renderOverview; .done/.current dynamic `${p?'done':'current'}` |
| `step-number` | 36,36,36,36,63,65 | L36: `display:grid; place-items:center; width:30px; height:30px; border:1px solid #dce2e5; color:var(--faint); border-radius:50%; font-size:12px; font-we…` (+5 more) | app.js: renderOverview (130) |
| `step-strip` | 36,62,63,64,65 | L36: `background:#f9faf9; border-left:1px solid var(--line); display:flex; flex-direction:column; justify-content:center; padding:26px 30px; gap:20px` (+4 more) | app.js: renderOverview (130) |
| `welcome-actions` | 36,36,65,65,65 | L36: `display:flex; align-items:center; gap:18px; margin-top:23px; flex-wrap:wrap` (+4 more) | app.js: renderOverview (129) |
| `welcome-copy` | 36,36,36,36,36,62,64,64,65,65,65 | L36: `padding:30px 32px` (+10 more) | app.js: renderOverview (129) |
| `welcome-panel` | 36,63,65 | L36: `display:grid; grid-template-columns:minmax(0,1.5fr) minmax(250px,1fr); border:1px solid var(--line); border-radius:var(--radius); overflow:hidden;…` (+2 more) | app.js: renderOverview (129) |
| `stat` | 37,37,37,37,37,64,64,64,65,65,65 | L37: `padding:0 30px` (+10 more) | app.js: renderOverview (131) |
| `stat-top` | 37,37,64,65,65 | L37: `display:flex; align-items:center; gap:8px; font-size:13px; color:var(--muted); margin-bottom:8px` (+4 more) | app.js: renderOverview (131) |
| `stats` | 37,64 | L37: `display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); border-bottom:1px solid var(--line); margin-bottom:34px; padding:0 0 28px` (+1 more) | app.js: renderOverview (131) |
| `activity-empty` | 38,38,38,38 | L38: `display:flex; align-items:flex-start; gap:16px; border-top:1px solid var(--line); border-bottom:1px solid var(--line); padding:30px 0` (+3 more) | app.js: renderOverview (132) |
| `company-logo` | 38,42,43,65 | L38: `width:40px; height:40px; border-radius:9px; border:1px solid #e1e5e7; background:white; display:grid; place-items:center; font-size:14px; color:#45…` (+3 more) | app.js: renderOverview (132); renderJobs (151); jobDetail (161) |
| `overview-grid` | 38,61,62,63,64 | L38: `display:grid; grid-template-columns:minmax(0,1.55fr) minmax(290px,1fr); gap:32px; align-items:start` (+4 more) | app.js: renderOverview (132) |
| `recent-item` | 38,38,38,38,38,65,65,65,65,65,65 | L38: `display:flex; align-items:center; gap:16px; padding:23px 0; border-bottom:1px solid var(--line); min-width:0` (+10 more) | app.js: renderOverview (132) |
| `recent-list` | 38 | L38: `border-top:1px solid var(--line)` | app.js: renderOverview (132) |
| `insight-panel` | 39,39,39,63,64 | L39: `margin-top:24px; padding:0 4px` (+4 more) | app.js: renderOverview (134) |
| `insight-row` | 39,39,39,39 | L39: `display:flex; gap:12px; padding:12px 0` (+3 more) | app.js: renderOverview (134) |
| `profile-snapshot` | 39,39,39,39,39,65 | L39: `padding:26px` (+5 more) | app.js: renderOverview (133) |
| `profile-snapshot-footer` | 39,39,65,65,65 | L39: `display:flex; align-items:center; justify-content:space-between; gap:16px; border-top:1px solid var(--line); padding-top:15px` (+4 more) | app.js: renderOverview (133) |
| `snapshot-name` | 39,39 | L39: `font-size:21px; letter-spacing:-.03em; display:flex; align-items:center; gap:12px; margin-bottom:14px` (+1 more) | app.js: renderOverview (133) |
| `check-label` | 41,46,46,53,63,65,154,155 | L41: `grid-column:1/-1; margin:0; padding-top:3px; font-size:12px` (+7 more) | app.js: renderJobs (141); reviewView (270) |
| `failed` | 41,41,143 | L41: `color:var(--amber)` (+2 more) | dynamic: .source-item.failed (app.js:147) |
| `input-wrap` | 41,41,41,65 | L41: `position:relative; display:flex; align-items:center; min-width:0` (+3 more) | app.js: renderJobs (141); renderHistory (211) |
| `profile-info-bar` | 41,41,41,41,41,64,65,65,65,139 | L41: `display:flex; align-items:center; justify-content:space-between; gap:20px; padding:15px 0; border-top:1px solid var(--line); border-bottom:1px soli…` (+9 more) | app.js: renderJobs (142); renderResume (187); savedVersionNotice (225) |
| `results-toolbar` | 41,41,41,65,65,65,140 | L41: `display:flex; align-items:center; justify-content:space-between; gap:18px; margin-bottom:11px` (+6 more) | app.js: renderJobs (148) |
| `search-bar` | 41,41,63,63,63,64,64,65,65,65,138,153,154,155 | L41: `display:grid; grid-template-columns:minmax(0,1.25fr) minmax(0,1fr) auto; align-items:center; gap:12px; padding:18px 20px; background:white; border:…` (+13 more) | app.js: renderJobs (141) |
| `source-item` | 41,41,41,142,143 | L41: `display:inline-flex; align-items:center; gap:7px` (+4 more) | app.js:147 renderJobs; .failed dynamic `${s.ok?'':'failed'}` |
| `source-status` | 41,65,141 | L41: `display:flex; flex-wrap:wrap; gap:9px 22px; font-size:12px; color:var(--muted); margin-bottom:22px` (+2 more) | app.js: renderJobs (147) |
| `company-name` | 42,43,65 | L42: `font-size:13px; font-weight:550; color:var(--ink)` (+2 more) | app.js: renderJobs (151); jobDetail (161) |
| `job-card` | 42,42,42,42,42,42,42,42,62,63,65,65,65,65,145,146,147,149 | L42: `display:block; text-align:left; width:100%; padding:23px 23px 20px; background:transparent; border:0; border-left:3px solid transparent; position:r…` (+17 more) | app.js:151 renderJobs template; .selected dynamic `${job.id===selected.id?'selected':''}` |
| `job-card-head` | 42,63,65,148 | L42: `display:flex; align-items:center; gap:11px; margin-bottom:17px` (+3 more) | app.js: renderJobs (151) |
| `job-layout` | 42,61,62,63,64,156,167 | L42: `display:grid; grid-template-columns:minmax(280px,.72fr) minmax(0,1.28fr); gap:24px; align-items:start` (+6 more) | app.js: renderJobs (151) |
| `job-list` | 42,42,63,65,157 | L42: `background:white; border:1px solid var(--line); border-radius:var(--radius); overflow:hidden; min-width:0` (+4 more) | app.js: renderJobs (151) |
| `job-match` | 42,42,65 | L42: `display:flex; align-items:flex-start; gap:7px; margin-top:15px; font-size:12px; color:#50679d; line-height:1.6` (+2 more) | app.js: renderJobs (151) |
| `job-meta` | 42,42,42,48,53,65,65 | L42: `display:flex; align-items:center; flex-wrap:wrap; gap:8px 17px; font-size:13px; line-height:1.7; color:var(--muted)` (+6 more) | app.js: renderJobs (151); jobDetail (161); renderAssessment (220); reviewView (270) |
| `job-source` | 42 | L42: `font-size:12px; color:var(--faint); line-height:1.6` | app.js: renderJobs (151); jobDetail (161) |
| `selected` | 42,144,145,151 | L42: `border-left-color:var(--accent); background:#f0f3ff` (+3 more) | dynamic: .job-card.selected (app.js:151); also data fields/option selected (not UI class) |
| `detail-actions` | 43,43,62,62,63,65,65,162,208 | L43: `display:flex; flex-wrap:wrap; gap:10px; margin-top:25px` (+8 more) | app.js: jobDetail (161) |
| `detail-body` | 43,43,61,61,62,63,65,164,203,209 | L43: `padding:26px 30px; max-height:64vh; overflow-y:auto; scrollbar-width:thin; scrollbar-color:#ccd3dc transparent` (+9 more) | app.js: jobDetail (161) |
| `detail-company` | 43,43,43,65,161,207 | L43: `display:flex; align-items:center; gap:12px; margin-bottom:23px` (+5 more) | app.js: jobDetail (161) |
| `detail-header` | 43,43,61,61,62,62,63,65,65,159,160,205,206 | L43: `padding:29px 30px 27px` (+12 more) | app.js: jobDetail (161) |
| `detail-match-note` | 43,43,61,62,65,163,203 | L43: `font-size:13px; color:#596a84; padding:18px 30px; background:#f5f7fc; border-top:1px solid #e6ebf5; border-bottom:1px solid #e6ebf5; line-height:1.8` (+6 more) | app.js: jobDetail (161) |
| `jd-heading` | 43,43 | L43: `font-size:16px; font-weight:620; color:var(--ink); margin:25px 0 12px; letter-spacing:-.02em` (+1 more) | app.js: jobDescription (158) |
| `job-description` | 43,43,61,65,67 | L43: `font-size:15px; line-height:1.85; color:#4d5967; overflow-wrap:anywhere; white-space:pre-line` (+4 more) | app.js: jobDetail (161) |
| `job-detail` | 43,63,158 | L43: `position:sticky; top:102px; overflow:hidden; min-width:0` (+2 more) | app.js: renderJobs (151); openRecord (366) |
| `contact-line` | 45,50,64,65 | L45: `font-size:13px; line-height:1.9; color:var(--muted); overflow-wrap:anywhere` (+3 more) | app.js: profileDocument (179) |
| `fact-text` | 45,45,50,61,64,70 | L45: `white-space:pre-wrap; font-size:15px; line-height:1.85; overflow-wrap:anywhere; color:#4b5765` (+5 more) | app.js: profileDocument (179) |
| `profile-document` | 45,62,65 | L45: `padding:36px 40px` (+2 more) | app.js: renderResume (188) |
| `profile-document-head` | 45,45,50,50,63,64,65,65,72 | L45: `padding-bottom:26px; border-bottom:1px solid var(--line); margin-bottom:26px` (+8 more) | app.js: profileDocument (179) |
| `profile-layout` | 45,62,63 | L45: `display:grid; grid-template-columns:minmax(0,1fr) 285px; gap:28px; align-items:start` (+2 more) | app.js: renderResume (188) |
| `profile-verified` | 45,45 | L45: `display:flex; align-items:flex-start; gap:8px; font-size:14px; font-weight:550; color:var(--green)` (+1 more) | app.js: renderResume (188) |
| `resume-entry` | 45,45,45,45,45,45,45,65,65,69 | L45: `margin-top:24px; padding-top:22px; border-top:1px solid #edf0ee` (+9 more) | app.js: profileFact (170,171) |
| `resume-section` | 45,45,45,45,50,50,65 | L45: `margin-top:31px` (+6 more) | app.js: profileDocument (179) |
| `resume-side` | 45,45,45,45,45,45,62,63,63,65,65 | L45: `display:grid; gap:18px` (+10 more) | app.js: renderResume (188) |
| `edit-form` | 46,46,65,65 | L46: `padding:30px 32px` (+3 more) | app.js: renderResume (186) |
| `edit-section` | 46,46,46,46,65 | L46: `margin-top:30px; padding-top:27px; border-top:1px solid var(--line)` (+4 more) | app.js: renderResume (186) |
| `form-actions` | 46,58,65,65,65,126 | L46: `display:flex; align-items:center; justify-content:flex-end; gap:10px; margin-top:28px; padding-top:24px; border-top:1px solid var(--line)` (+5 more) | app.js: openKeyStatus (94); renderResume (186); reviewView (270); openUpload (278) |
| `form-grid` | 46,46,62,62,63,63,65,65,65,65 | L46: `display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:22px 24px` (+9 more) | app.js: renderResume (186); reviewView (270) |
| `full` | 46,62,63,65,65 | L46: `grid-column:1/-1` (+4 more) | form field modifier in app.js:186 renderResume, 270 reviewView (`class="full"`) |
| `optional` | 46 | L46: `font-size:12px; color:var(--faint); font-weight:400; margin-left:5px` | app.js: renderResume (186); reviewView (270) |
| `analysis-panel` | 48,48,48,62,63,65,65 | L48: `padding:27px 28px; margin-bottom:22px` (+6 more) | app.js: analysisView (240) |
| `assessment-actions` | 48,48,62,65,65,122,123,210,211 | L48: `display:flex; align-items:center; justify-content:flex-end; flex-wrap:wrap; gap:9px; max-width:290px; flex-shrink:0` (+8 more) | app.js: renderAssessment (220) |
| `assessment-grid` | 48,62,63 | L48: `display:grid; grid-template-columns:minmax(0,1.8fr) minmax(265px,1fr); gap:26px; align-items:start` (+2 more) | app.js: analysisView (240) |
| `assessment-header` | 48,48,48,48,48,62,64,64,65,65,65,65,65 | L48: `display:flex; align-items:flex-start; justify-content:space-between; gap:28px; padding:30px 0 28px; border-top:1px solid var(--line)` (+12 more) | app.js: renderAssessment (220) |
| `assessment-side` | 48,63,63,65,65 | L48: `display:grid; gap:24px` (+4 more) | app.js: analysisView (240) |
| `back-link` | 48 | L48: `margin:0 0 16px; color:var(--muted)` | app.js: renderAssessment (220) |
| `bullet-list` | 48,48,48 | L48: `padding-left:20px; margin:0; color:#4f5b69; font-size:15px; line-height:1.85` (+2 more) | app.js: analysisView (240) |
| `gaps-box` | 48,48,53 | L48: `border-top:1px solid var(--line); margin-top:24px; padding-top:22px` (+2 more) | app.js: analysisView (240); reviewView (270) |
| `matched-icon` | 48 | L48: `color:var(--green)!important` | dynamic: icon class injected at app.js:240 analysisView (matched ? 'matched-icon' : 'missing-icon') |
| `mini-detail` | 48,48,48,53,63,63,64,65 | L48: `padding:0 7px` (+7 more) | app.js: analysisView (240); reviewView (270) |
| `missing-icon` | 48 | L48: `color:var(--amber)!important` | dynamic: icon class injected at app.js:240 analysisView (matched ? 'matched-icon' : 'missing-icon') |
| `requirement` | 48,48,48,48,48,48,48,65,65,65,65,65 | L48: `display:flex; align-items:flex-start; gap:13px; padding:19px 0` (+11 more) | app.js: analysisView (240) |
| `requirement-list` | 48 | L48: `display:grid; gap:0` | app.js: analysisView (240) |
| `tab-bar` | 48,48,48,48,48,48,64,64,65,65,68,68,68,68,68,68 | L48: `display:flex; gap:30px; border-bottom:1px solid #dce2e4; margin:0 0 30px; overflow-x:auto; scrollbar-width:thin` (+15 more) | app.js:220 renderAssessment tabs; button .active dynamic `${state.tab===id?'active':''}` |
| `check-row` | 49,49,49,49,49,49,49,65 | L49: `display:flex; align-items:flex-start; gap:12px; padding:18px 0` (+7 more) | app.js:265 coverageView: `class="check-row ${c.status}"`; child icon chosen by c.status |
| `checks-panel` | 49,49,64,65 | L49: `padding:27px 28px` (+3 more) | app.js: coverageView (265) |
| `coverage-big` | 49,49,64,65 | L49: `font-size:57px; letter-spacing:-.065em; color:var(--ink); font-weight:550; line-height:1.15; font-variant-numeric:tabular-nums` (+3 more) | app.js: coveragePanel (236) |
| `coverage-caption` | 49,64 | L49: `display:flex; justify-content:space-between; gap:15px; color:var(--muted); font-size:12px; margin-top:9px` (+1 more) | app.js: coveragePanel (236) |
| `coverage-disclaimer` | 49 | L49: `border-top:1px solid var(--line); padding-top:16px; font-size:12px!important; line-height:1.8!important; margin-top:23px!important` | app.js: coveragePanel (236) |
| `coverage-panel` | 49,49,49,49,49,62,64,65,65,65 | L49: `padding:27px 28px; background:white; border-radius:var(--radius); min-width:0` (+9 more) | app.js: coveragePanel (236) |
| `pass` | 49 | L49: `color:var(--green)` | dynamic: .check-row.pass via `${c.status}` app.js:265 coverageView |
| `progress-fill` | 49 | L49: `height:100%; border-radius:5px; background:var(--accent); transition:width .3s ease` | app.js: coveragePanel (236) |
| `progress-track` | 49 | L49: `height:5px; background:#edf0f2; border-radius:5px; margin-top:25px; overflow:hidden` | app.js: coveragePanel (236) |
| `readability-grid` | 49,64,65,73 | L49: `display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:24px` (+3 more) | app.js: coverageView (265) |
| `review` | 49 | L49: `color:var(--amber)` | dynamic: .check-row.review via `${c.status}` app.js:265 coverageView; also state.tab='review' and renderReview |
| `score-comparison` | 49,49,49,64,64,65,65,65,73 | L49: `display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:24px; margin-bottom:35px` (+8 more) | app.js: coverageView (265) |
| `score-evidence` | 49,49,49 | L49: `border-top:1px solid var(--line); padding:11px 0; margin-top:11px` (+2 more) | app.js: scoreEvidence (232) |
| `score-skills` | 49,49,49 | L49: `margin-top:24px` (+2 more) | app.js: coveragePanel (236) |
| `change-row` | 50,50,50,50,50,50,65 | L50: `padding:24px 28px` (+6 more) | app.js: comparisonView (258) |
| `change-text` | 50,65 | L50: `background:#f8f9f8; border:1px solid var(--line); border-radius:8px; padding:20px; margin-top:14px; font-size:14px; line-height:1.85; white-space:p…` (+1 more) | app.js: comparisonView (258) |
| `changes-section` | 50,50,65,65 | L50: `margin-top:35px` (+3 more) | NOT FOUND in app.js/index.html (dead CSS, leftover from earlier layout) |
| `comparison-column` | 50,50,189 | L50: `background:white; border:1px solid var(--line); border-radius:var(--radius); overflow:hidden; min-width:0` (+2 more) | app.js: comparisonView (261) |
| `comparison-document` | 50,50,50,50,50,50,50,50,50,61,61,63,63,64,64,64,64,64,65,65,70,72,72,191,194 | L50: `padding:30px 28px; max-height:1000px; overflow-y:auto; scrollbar-width:thin; scrollbar-color:#d3dae2 transparent` (+24 more) | app.js: comparisonView (261) |
| `comparison-grid` | 50,63,64,72,186,188 | L50: `display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:24px; align-items:start` (+5 more) | app.js: comparisonView (261) |
| `comparison-label` | 50,50,50,50,50,63,64,65,65,71,72,190 | L50: `display:flex; flex-direction:column; align-items:flex-start; justify-content:center; gap:8px; padding:21px 28px; min-height:100px; border-bottom:1p…` (+11 more) | app.js: comparisonView (261) |
| `comparison-toolbar` | 50,50,50,50,65,65,65 | L50: `display:flex; align-items:center; justify-content:space-between; gap:20px; margin-bottom:20px` (+6 more) | app.js: comparisonView (261) |
| `format-details` | 50,50,50 | L50: `margin-bottom:22px; color:var(--muted); font-size:13px` (+2 more) | app.js: comparisonView (261) |
| `tailored` | 50,50 | L50: `background:#f2f5ff; border-color:#dfe6f9` (+1 more) | dynamic: .comparison-label.tailored app.js:261 comparisonView; also data field r.tailored_profile |
| `coverage-number` | 52,52,53 | L52: `font-size:20px; letter-spacing:-.035em; font-weight:550; display:block; white-space:nowrap; color:var(--ink); font-variant-numeric:tabular-nums` (+2 more) | app.js: historyRows (199); reviewView (270) |
| `table-actions` | 52,52,109 | L52: `display:flex; align-items:center; gap:16px` (+2 more) | app.js: historyRows (199) |
| `table-company` | 52 | L52: `display:block; font-size:12px; line-height:1.8; color:var(--muted); max-width:420px` | app.js: historyRows (199) |
| `table-role` | 52 | L52: `font-size:16px; font-weight:550; line-height:1.55; display:block; color:var(--ink); letter-spacing:-.025em; margin-bottom:5px` | app.js: historyRows (199) |
| `table-wrap` | 52 | L52: `border:1px solid var(--line); background:white; border-radius:var(--radius); overflow:auto; scrollbar-width:thin` | app.js: renderHistory (212) |
| `attachment` | 53,53,53,53,53,53,65,65,65 | L53: `display:flex; align-items:center; gap:12px; background:#f7f9fc; border:1px solid #e1e6f0; border-radius:9px; padding:17px; margin-top:27px; min-wid…` (+8 more) | app.js: reviewView (270) |
| `receipt` | 53,53,53,53,65,65 | L53: `padding:25px 28px; border:1px solid #cfe6db; background:var(--green-bg); border-radius:var(--radius); margin-bottom:24px` (+5 more) | app.js: badge (47); reviewView (269,270); analyseJob (326); openRecord (339,419) |
| `review-form` | 53,53,53,53,62,62,62,63,63,65,65,65,65 | L53: `padding:30px` (+12 more) | app.js: reviewView (270); openRecord (382,415) |
| `review-layout` | 53,53,62,63,63,63,64,64 | L53: `display:grid; grid-template-columns:minmax(0,1.65fr) minmax(270px,1fr); gap:26px; align-items:start` (+7 more) | app.js: reviewView (270) |
| `review-summary` | 53,53,53,53,53,53,53,53,62,65 | L53: `padding:27px` (+9 more) | app.js: reviewView (270) |
| `empty-icon` | 55,55 | L55: `width:52px; height:52px; border:1px solid #dce3f2; background:#f2f5fc; color:#5474bd; border-radius:14px; display:grid; place-items:center; margin:…` (+1 more) | app.js: empty (80) |
| `empty-state` | 55,55,55,65,65,65 | L55: `padding:62px 28px; text-align:center; background:white; border:1px solid var(--line); border-radius:var(--radius); margin-top:18px` (+5 more) | app.js: empty (80) |
| `initial-loading` | 55 | L55: `min-height:55vh; display:flex; align-items:center; justify-content:center; gap:13px; font-size:15px; color:var(--muted)` | index.html:36 |
| `loading-panel` | 55,55,55,65,65,65 | L55: `padding:64px 32px; text-align:center; background:white; border:1px solid var(--line); border-radius:var(--radius); margin-top:24px` (+5 more) | app.js: loading (85) |
| `loading-steps` | 55,55,55,65,84,85,86,87,88 | L55: `display:flex; align-items:center; justify-content:center; gap:24px; flex-wrap:wrap; margin-top:28px; font-size:12px; color:var(--muted)` (+8 more) | app.js: loading (85) |
| `spinner` | 55,55,56,66 | L55: `display:inline-block; width:17px; height:17px; border:2px solid #b5c2de; border-right-color:transparent; border-radius:50%; animation:spin .8s line…` (+3 more) | app.js: loading (85); renderJobs (141); previewPDF (294); openRecord (391)<br>index.html:36<br>pdf-preview.js:18 |
| `spinner-large` | 55 | L55: `width:32px; height:32px; border-width:2px; border-color:#315be840; border-right-color:var(--accent)` | app.js: loading (85) |
| `dragover` | 56 | L56: `border-color:var(--accent); background:#f0f4ff` | dynamic: drag handlers app.js:431-433 add/remove 'dragover' |
| `dropzone` | 56,56,56,56,56,58,65,65 | L56: `background:#fafbf9; border:1px dashed #bdc9dc; border-radius:10px; text-align:center; padding:32px 24px; transition:border-color var(--ease),backgr…` (+7 more) | app.js: renderOverview (133); openUpload (278) |
| `file-selected` | 56,56,56,56 | L56: `display:flex; align-items:center; gap:11px; border:1px solid #d7e0f5; border-radius:8px; padding:15px; margin-top:17px; font-size:14px; background:…` (+3 more) | app.js: selectFile (288) |
| `panel-footnote` | 56,56 | L56: `display:flex; align-items:flex-start; justify-content:center; gap:7px; color:var(--muted); font-size:12px; line-height:1.8; margin-top:17px` (+1 more) | app.js: renderOverview (133); openUpload (278) |
| `upload-busy` | 56,56,56 | L56: `display:flex; align-items:flex-start; gap:12px; padding:20px; background:var(--accent-light); border-radius:8px; margin-top:18px; font-size:14px` (+2 more) | app.js: openRecord (391) |
| `upload-panel` | 56,65 | L56: `padding:23px` (+1 more) | app.js: renderOverview (133) |
| `upload-symbol` | 56,56 | L56: `display:grid; place-items:center; width:46px; height:46px; border:1px solid #dce3f5; border-radius:12px; color:var(--accent); background:white; mar…` (+1 more) | app.js: renderOverview (133); openUpload (278) |
| `modal-body` | 58,58,58,65,65,116 | L58: `padding:25px 30px 28px` (+5 more) | app.js: openKeyStatus (94); openUpload (278) |
| `modal-head` | 58,58,58,58,58,59,59,64,64,64,65,65,65,65,65,65,65,65,115 | L58: `padding:30px 30px 0; display:flex; align-items:flex-start; justify-content:space-between; gap:20px` (+18 more) | app.js: openKeyStatus (94); openUpload (278); previewPDF (294) |
| `toast` | 58,58,58,58,58,58,65 | L58: `display:flex; align-items:flex-start; gap:11px; background:white; color:var(--ink); border:1px solid #d9e3dd; border-radius:10px; padding:17px 17px…` (+6 more) | app.js:76 toast() template; error modifier dynamic `${error?'error':''}` |
| `toast-region` | 58,65,111 | L58: `position:fixed; bottom:24px; right:26px; z-index:160; width:min(470px,calc(100% - 32px))` (+2 more) | app.js: toast (76,77); openRecord (349)<br>index.html:39 |
| `pdf-dialog` | 59,59,59,59,64,64,64,64,65,65,65,65,65,65,65 | L59: `width:calc(100vw - 64px); max-width:1160px; height:calc(100dvh - 64px); max-height:none; overflow:hidden` (+14 more) | dynamic: modal.className='pdf-dialog' app.js:293 previewPDF |
| `pdf-loading` | 59,65 | L59: `display:flex; align-items:center; justify-content:center; gap:12px; min-height:250px; font-size:14px; color:var(--muted)` (+1 more) | app.js: previewPDF (294,298)<br>pdf-preview.js:18,31 |
| `pdf-page` | 59 | L59: `display:block; max-width:100%; height:auto; margin:0 auto; box-shadow:0 2px 10px #18212b15; background:white` | created in pdf-preview.js (querySelector/created canvas), not app.js |
| `pdf-stage` | 59,64,65 | L59: `height:calc(100dvh - 203px); overflow:auto; background:#e9edec; padding:30px 18px; scrollbar-width:thin; text-align:center` (+2 more) | app.js: previewPDF (294,298)<br>pdf-preview.js:16,44 |
| `pdf-toolbar` | 59,65 | L59: `display:flex; align-items:center; justify-content:center; gap:16px; padding:8px 16px; border-bottom:1px solid var(--line); font-size:13px; color:va…` (+1 more) | app.js: previewPDF (294) |
| `overview-aside` | 63,64 | L63: `display:grid; grid-template-columns:minmax(0,1.2fr) minmax(220px,1fr); gap:24px` (+1 more) | app.js: renderOverview (133) |
| `open` | 64 | L64: `transform:translateX(0); box-shadow:0 0 0 100vmax #18212b66` | dynamic: .sidebar.open toggled in app.js click/keydown/hashchange handlers; also HTML `open` attribute checks for modal/details |
| `needs-key` | 78 | L78: `background:var(--amber)` | dynamic: app.js:103 setSidebar classList.toggle('needs-key',!state.configured) |
| `contact-field` | 79,80 | L79: `display:inline-flex; align-items:center; gap:6px; max-width:100%` (+1 more) | app.js: copyField (173) |
| `copy-button` | 81,82,83 | L81: `display:inline-grid; place-items:center; width:26px; height:26px; flex-shrink:0; border:1px solid var(--line); background:#fff; border-radius:6px;…` (+2 more) | app.js: copyField (173) |
| `loading-progress` | 89 | L89: `margin-top:14px; font-size:12px; color:var(--faint); letter-spacing:.02em; text-align:center` | app.js: loading (85) |
| `job-external-link` | 90,91,92,114,150,151 | L90: `display:flex; align-items:center; justify-content:flex-end; gap:6px; padding:9px 23px 13px; font-size:12px; font-weight:500; color:var(--accent); b…` (+5 more) | app.js: renderJobs (151) |
| `history-filters` | 93,94,112,131 | L93: `display:grid; grid-template-columns:minmax(0,1fr) auto auto; gap:12px; align-items:center; margin-bottom:16px` (+3 more) | app.js: renderHistory (211) |
| `history-count` | 95,113 | L95: `font-size:12px; color:var(--muted); white-space:nowrap` (+1 more) | app.js: updateHistoryView (205); renderHistory (211) |
| `history-empty` | 96,97,98 | L96: `padding:38px 20px; text-align:center` (+2 more) | app.js: updateHistoryView (204); renderHistory (212) |
| `export-menu` | 99,100,101,123,124,133 | L99: `position:relative` (+5 more) | app.js:220 renderAssessment details; CSS uses [open] attribute |
| `export-options` | 102,103,104,125,133,134 | L102: `position:absolute; right:0; top:calc(100% + 6px); z-index:35; min-width:178px; background:#fff; border:1px solid var(--line); border-radius:10px; b…` (+5 more) | app.js: renderAssessment (220) |
| `key-rows` | 105,106,107,108,127 | L105: `display:grid; gap:0; border:1px solid var(--line); border-radius:10px; margin-bottom:18px` (+4 more) | app.js: openKeyStatus (94) |
| `job-list-item` | 144,145,151 | L144: `background:#f0f3ff` (+2 more) | NOT FOUND in app.js (dead CSS: renderJobs uses <div role="listitem">) |
| `comparison-summary` | 171 | L171: `display:grid; grid-template-columns:repeat(auto-fit,minmax(150px,1fr)); gap:12px; margin-bottom:16px` | app.js: comparisonView (259) |
| `compare-stat` | 172,173,174,175,199 | L172: `background:#fff; border:1px solid var(--line); border-radius:10px; padding:14px 16px; min-width:0` (+4 more) | app.js: comparisonView (259) |
| `comparison-changes` | 176,177,178,179,180,181,182,183,184,197 | L176: `margin-bottom:18px; overflow:hidden` (+9 more) | app.js: comparisonView (260) |
| `change-list` | 185,198 | L185: `border-top:1px solid var(--line); padding:0 20px` (+1 more) | app.js: comparisonView (260) |

## Dead or unused classes
- `.job-list-item` (lines 144,145,151) — CSS expects a wrapper class that `renderJobs` does not emit. It uses `<div role="listitem">` instead, so these three rules do nothing.
- `.changes-section` (lines 50, 65) — no template emits it.
- `.muted`, `.no-margin`, `.text-accent` (line 31) — utility classes with no current usage.
- `.pdf-page` (line 59) — not in app.js; `pdf-preview.js` creates the canvas separately.
