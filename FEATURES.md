# CareerLens — existing features

Local, single-user career workspace. FastAPI + SQLite + plain HTML/CSS/JS. No login, no deploy, no payments.

## Pages

1. Overview
2. Find jobs
3. My resume
4. Application history
5. Role workspace (saved assessment with 4 tabs)

## 1. Overview

- Welcome panel with the next step.
- 3-step progress strip: upload, discover, enhance.
- Stats: saved skills, resumes prepared, local simulations.
- Recent activity list.
- Saved profile snapshot with skills.
- Upload dropzone when no resume exists.
- Key status warning when Gemini is not configured.

## 2. Find jobs

- Search by role title.
- Location filter.
- "Early-career titles only" checkbox.
- Fetches live jobs from 4 public boards: Greenhouse, Lever, Ashby, Workable.
- Source status pills: live count or "unavailable".
- Shows total listings checked and fetch time.
- Ranked list of up to 10 jobs.
- Job cards show company mark, company, source, title, location, job type, matched skills, and match reasons.
- Selected job detail pane with full description.
- "Analyse & enhance" action.
- "Open original posting" link on cards, detail, workspace, and history.
- Empty state with "Clear filters".
- Loading state with steps.
- Error notices for quota, busy model, and source failures.

## 3. My resume

- Upload PDF resume (max 10 MB, 1–15 pages).
- Gemini reads the PDF and extracts a structured profile.
- Editable profile: name, email, phone, location, links, skills, and facts by section.
- Sections: summary, education, experience, projects, certifications, achievements.
- Confirm profile before job search or analysis.
- Original PDF preview.
- Copy buttons for email, phone, location, and links.
- Saved / unsaved status while editing.
- Replace original resume.

## 4. Application history

- List of saved assessments.
- Filter by role, company, location, or status.
- Status: Prepared or Simulated.
- Coverage score per saved version.
- Open a saved role workspace.
- Download tailored PDF.
- Open original job posting.
- Older versions stay saved after profile edits.

## 5. Role workspace

Tabs:

1. Role analysis
   - Required skills with evidence quotes.
   - Present / Gap badges.
   - Preferred skills.
   - Responsibilities.
   - Qualification and location notes.
2. Resume comparison
   - Summary: coverage before → after, wording edits, structure changes, excluded projects.
   - "What changed, and why" panel with reasons.
   - Side-by-side original and enhanced resume.
   - Word-level diff: removed and revised text.
   - Document format details.
   - Original PDF preview.
3. Skill coverage
   - Original and enhanced coverage scores.
   - Matched and missing required skills.
   - Evidence for each match.
   - Readability checks for both PDFs.
4. Review application
   - Local review form: name, email, work authorization, availability, notes.
   - Local simulated submission with a receipt.
   - Clear warning that no employer receives it.

Workspace actions:

- Open original posting.
- Export as Word (.docx) or plain text (.txt).
- Preview PDF.
- Download PDF.
- Prepare updated version from the same saved requirements.

## AI features

- Native PDF resume extraction.
- Job requirement classification: required, preferred, responsibilities, notes.
- Fact-grounded resume tailoring.
- Independent verification of rewritten claims.
- Guards that keep names, metrics, technical terms, and facts.
- Project exclusion only with a job-based reason.
- Multiple Gemini API keys with rotation.
- Retry on busy model errors.
- Clear quota and model error messages.

## PDF features

- Generated A4 single-column resume.
- Bundled DejaVu Sans font.
- Text-extractable PDF.
- Original PDF preserved.
- Local PDF preview with page navigation.
- Word and plain text export.

## Data and safety

- SQLite stores profiles, jobs, assessments, answers, and timestamps.
- Uploaded and generated PDFs stored as files.
- API keys stay in local `.env`.
- Cross-origin writes blocked.
- Localhost-only host check.
- Escaped external content.
- No CDN, analytics, or remote fonts.

## Job data available

- Company name.
- Job title.
- Location.
- Job type (some sources).
- Description.
- Public URL.
- Source board.
- Matched skills (local calculation).

Not available from the current sources:

- Salary.
- Equity.
- Company logo image.
- Posted date for every source.
- Employer application form fields.

## Current UI patterns

- Left sidebar navigation.
- Sticky top bar with page title, key status, upload button.
- Cards with 1px borders and small shadows.
- Blue accent color.
- Tables for history.
- Tabs for the role workspace.
- Modal dialogs for upload, PDF preview, and key status.
- Toast messages.
- Responsive breakpoints at 1700, 1270, 1050, 760, and 520 px.
- Mobile slide-out sidebar.
