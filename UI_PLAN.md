# CareerLens UI plan — Wellfound-inspired refresh

Status: plan only. No UI code changes in this step.

## Goal

Make CareerLens feel closer to Wellfound: a clean startup-job board with clear job cards, strong company identity, simple filters, and a readable role page. Keep the current local, single-user workflow and all existing features.

## What to borrow from Wellfound

- Job cards with company logo, role, location, salary/equity when known, and clear tags.
- A short, scannable job list with a strong selected state.
- A job detail page that reads like a posting, not a dashboard.
- Simple filter chips: role, location, remote, early career.
- Clear "Apply" and "Save" actions.
- Light, neutral background with one strong accent color.

## What not to copy

- No login, accounts, messaging, or company pages.
- No scraping Wellfound. It has no free public API.
- No fake salary or equity data. Show only fields the source provides.
- No infinite feed or heavy animation.

## Phase 1 — Visual system (no behavior change)

1. Define tokens: spacing scale, card radius, border color, one accent, success/warning colors.
2. Use one font family and a clear type scale for page title, section title, card title, body, meta.
3. Add a compact top bar: page title, key status, upload action.
4. Keep the sidebar, but make it quieter and narrower on desktop.
5. Add a small "company mark" style: colored square with the first letter, consistent size.

## Phase 2 — Jobs page

1. Search row: role input, location input, "Remote only" and "Early career" toggles, one Find button.
2. Filter chips under the search row: source, remote, job type. Chips show active state and a clear reset.
3. Job list:
   - company mark + company name + source
   - role title, up to 2 lines
   - location, job type, posted time if available
   - up to 3 skill tags, then "+N"
   - clear selected card with accent border and light background
4. Job detail:
   - company header, role title, location/type
   - primary "Analyse & enhance", secondary "Open original posting"
   - short "Why this role" box
   - readable description with section headings
   - sticky actions on desktop, full-width on mobile
5. Empty and loading states use the same card style.

## Phase 3 — Comparison page

1. Summary row first: coverage before → after, wording edits, structure changes, excluded projects.
2. "What changed, and why" panel above the documents, open by default, collapsible.
3. Two resume columns with equal height and independent scroll on desktop.
4. Sticky column labels: "Original" and "Enhanced for this role".
5. Clear diff legend and color contrast that passes accessibility checks.
6. On mobile: stack columns, keep labels visible, limit each document height.

## Phase 4 — Small polish

1. Consistent button sizes and icon spacing.
2. Focus states on all interactive elements.
3. Copy buttons and saved/unsaved status in My resume.
4. History filters styled like the job filters.
5. Check 390px, 768px, 1280px, and 1600px widths.
6. Check reduced-motion mode.

## Data limits

- Salary and equity are not in the current Greenhouse, Lever, Ashby, or Workable payloads. Show them only if a source provides them.
- Posted time is available from Ashby and Workable. Greenhouse and Lever may need extra fields.
- Company logos are not provided by the APIs. Use a colored initial mark, not remote logo URLs.

## Implementation order for tomorrow

1. Add design tokens and shared card/button styles.
2. Rebuild the jobs search row and filter chips.
3. Rebuild the job card and selected state.
4. Rebuild the job detail header and action row.
5. Rebuild the comparison summary and changes panel.
6. Tune responsive rules at 390px, 768px, 1280px, 1600px.
7. Run `node --check app/static/app.js` and `pytest -q`.
8. Check the pages in the browser at each width.

## Acceptance checks

- No horizontal page overflow at any checked width.
- Job list and detail both scroll on desktop without moving the page.
- Every job card shows company, role, location, and skills.
- Comparison summary and reasons are visible before the long documents.
- All existing features still work: upload, confirm, discover, analyse, export, history, copy, key status.
