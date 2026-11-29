# Compare section: adversarial review, round 2

Reviewed 2026-11-29. Checked against `copy.md`, `ux.md` and `research/*.md`. Browser checks ran in Chrome
(claude-in-chrome) on `python3 -m http.server 8124`, which was stopped afterwards and its tab closed. 1440px was
a real window; 390 and 320px were same-origin iframes.

## What passed

- **Round 1 fixes are in.** I checked all seven: the overprint wording, `--body` on the note and the "pick it
  when" spans, the 15 cut cells, the four no-break joins, the date and unit joins, the back link (the hash is kept
  and no history entry is added), and the DTP preview cell.
- **Copy is verbatim.** A script pulled 428 text blocks from `section#compare` and found each one in `copy.md`.
  The only misses were compound blocks (label plus hint, h4 plus span) whose parts are in the deck, and "Compare
  with another tool", which comes from ux.md. All `data-column` values match the column headers.
- **Facts trace.** I re-traced every cut cell, and every price, date and count in all six tables: Typst 57.5k
  stars, v0.15.1, Pro US$7.99; TeX Live 1 March 2026, 7+ GB, Overleaf £0; Prince US$3,800; PDFreactor
  US$199 and US$399; Paged.js July 2023; react-pdf 9,107,881 downloads a week, 16.9k stars, issue #1399 from
  7 July 2021; InDesign US$22.99 and US$2,100 to 13,500; Affinity October 2025; Scribus 400+ palettes; CHILI
  US$1,050 for 250 renders, founded 2010; Bannerbear US$49; Canva US$18 and 0.125 in. Every one has a line in
  research. The pxml facts trace to `pxml.md` and to `pxml/docs/REFERENCE.md`. The v0.1.0 tag date,
  2026-11-28, matches "first released 28 November 2026".
- **Keyboard (real key presses).** Right wraps from the last tab to the first. End, Home, Enter and Space all
  behave as specified. Tab moves into the `tabpanel` and Shift+Tab returns to the selected tab. Scroll and
  `history.length` stay unchanged.
- **ARIA.** The list gets `tablist`, each `li` gets `presentation`, each tab gets `tab` with `aria-selected`,
  `aria-controls` and a roving tabindex, and each panel gets `tabpanel` with `tabindex=0`. The table roles are in
  the markup.
- **Hash.** Loading `/#compare-react-pdf` selects react-pdf. After the fragment scroll, the panel sits at 140px
  and the tab row at 40px.
- **No JavaScript.** In a sandboxed iframe, `(scripting: none)` matches. All six panels show, each with its
  visible name and back link.
- **Reduced motion.** The only motion is the 160ms tab transition, which `base.css` removes. There are no
  keyframes. Scrolling uses the page's `scroll-behavior`.
- **Overflow.** `scrollWidth` equals the viewport at 1440, 390 and 320 for all six options. At 390 the tabs form a
  2 by 3 grid, 175 by 44px each.
- **Widows at 390.** There are none. The only hits came from inline `<code>`, and I checked each against a
  screenshot.
- **Scope.** The only files changed are `index.html`, `home.css` and `main.js`, plus the new
  `compare-switch.js` and `docs/`. Everything in `index.html` outside the section is byte-identical to HEAD.
- **Code rules.** The added HTML, CSS and JS has no comments. Every compare rule lists its properties in
  alphabetical order. `main.js` imports are alphabetical and the init call is wired. `node --check` passes.

## Defects

### 1. Minor: "trapping" loses its "by hand" hedge in two panels

- **Where:** `index.html`, pxml "Press colour" cell in the LaTeX panel ("…overprint and trapping, from one set of
  elements.") and in the HTML panel ("…overprint and trapping, at no cost."). The same lines are in copy.md §3 and §4.
- **Problem:** The Typst, react-pdf and InDesign panels say "trapping by hand", and copy.md §9.1 maps the fact
  as "Trapping by hand" (`pxml.md:126`, `:257`). REFERENCE.md says "pxml does not work out for itself where
  traps belong." In the HTML panel the cell sits beside "Not found in Prince, WeasyPrint or AH docs: trapping",
  so a reader would take it as automatic trapping. copy.md says hedges are part of the fact.
- **Fix:** In both copy.md and index.html, use "CMYK, spot colours with tints, overprint and trapping by hand,
  from one set of elements." (LaTeX, 14 words) and "CMYK, spot colours with tints, overprint and trapping by
  hand, at no cost." (HTML, 13 words).

### 2. Minor: single-word last line at 1440px

- **Where:** HTML panel, competitor "Press colour" cell. It ends "WeasyPrint: CMYK; spot needs / post-processing."
  with the last word alone on its line (screenshot at 1440).
- **Problem:** The project rule is no widows. The round 1 sweep missed this one.
- **Fix:** `spot&nbsp;needs&nbsp;post-processing.` Then re-run the widow sweep at 1440 and 390.

### 3. Minor: four phone panels are over the 3,200px budget, and the build log measures the wrong thing

- **Where:** At 390px, below `@media (max-width: 760px)` in `home.css`. Measured option heights are:
  Templates 3,444, HTML 3,430, LaTeX 3,311, Typst 3,255, InDesign 3,243 and react-pdf 3,200.
- **Problem:** ux.md §9 sets the budget for "the tallest option". The build log compares the whole section
  (2,294 to 2,406px, which includes the shared head, the tabs, the footnote and the band padding) and leaves the
  item open "for the next UX round", so it never gets fixed. Measured per option, 1440 already passes (1,562 to
  1,674px against 1,700). Only the phone width is over, by up to 244px.
- **Fix:** In the existing 760px block, set `.compare__option { gap: 24px; }` (from 32px),
  `.compare__table tbody tr { padding-block: 12px; }` (from 18px) and `.compare__table td { margin-top: 8px; }`
  (from 12px), and add `.compare__list { gap: 12px; }`. I injected these rules in the browser and measured
  2,980 to 3,220px across the six options, which is within "about 3,200". Correct the height table in
  build-log.md to give per-option figures.

### 4. Minor: arrow keys with a modifier are swallowed

- **Where:** `public/js/compare-switch.js`, the `keydown` listener on the tab list.
- **Problem:** `preventDefault()` runs for ArrowLeft and ArrowRight whatever modifier is held. With focus on a
  tab, the browser's Back and Forward shortcuts (Alt+Left and Alt+Right in Chrome on Windows and Linux,
  Cmd+Left and Cmd+Right on macOS) instead switch the tab.
- **Fix:** Reuse the existing helper: `if (!target || index < 0 || opensElsewhere(event)) return;`

## Not verified

- Screen-reader announcements (VoiceOver and NVDA), as in rounds 1 and the build.
- At 320px, which is outside this round's widths, a few list items end in a single word. There is no overflow.
