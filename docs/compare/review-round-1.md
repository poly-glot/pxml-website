# Compare section: adversarial review, round 1

Reviewed 2026-11-29. Checked against `copy.md`, `ux.md` and `research/*.md`. Browser checks ran in Chrome
(claude-in-chrome) on `python3 -m http.server 8124`, which was stopped afterwards. Layout was measured in
iframes at 1440, 390 and 320px, and at a top-level 1440px window.

## What passed

- **Copy is verbatim.** A script pulled all 422 text blocks in `section#compare` and found each one in `copy.md`.
  The only exceptions were compound blocks (label plus hint, h4 plus span) whose parts are in the deck, and
  "Compare with another tool", which comes from ux.md. All 47 source links match copy.md §8.
- **Facts trace.** I spot-checked the copy.md §9 mappings against the research lines for all six options
  (Typst, LaTeX/ConTeXt, HTML engines, react-pdf, DTP, template tools), the pxml column (pxml.md, REFERENCE.md,
  `src/layout.zig:2619` first-fit, 14 `hyph-*` languages) and every price. They line up, with the two
  exceptions listed below.
- **Keyboard (real key presses).** Right, Right, End, Right (wraps), Left (wraps), Home and Left all select
  correctly. The roving tabindex is right (`-1,-1,-1,-1,-1,0`). Tab moves into the `tabpanel` and Shift+Tab
  returns to the selected tab. `history.length` did not change.
- **Hash.** A load of `/#compare-indesign` selects InDesign, the panel sits at 140px and the tab row stays in
  view. `hashchange` to `#compare-latex` selects LaTeX and scrolls to it. `#compare` and `#compare-options` keep
  the current option.
- **No JS.** In a sandboxed iframe, `(scripting: none)` matches and all six panels show, each with its visible
  name.
- **Module blocked.** Only Typst shows. Following a tab link shows only that panel through `:target`.
- **Reduced motion.** The only motion is a 160ms tab transition, which `base.css` removes. There are no
  keyframes.
- **Scope.** Only `index.html`, `home.css` and `main.js` changed, plus the new `compare-switch.js`. Everything
  in `index.html` outside the section is byte-identical to HEAD.
- **Code rules.** No comments in the HTML, CSS or JS. Every new CSS block has its properties in alphabetical
  order. Imports in `main.js` are alphabetical, the init call is wired and `node --check` passes.
- **Overflow.** `scrollWidth` equals the viewport width at 1440, 390 and 320 for all six options.

## Defects

### 1. Major: pxml overclaims overprint ("any element and colour")

- **Where:** `index.html`, Canva & templates panel, row "Press colour", pxml cell. The same words are in
  `copy.md` §7 and in `research/code-and-templates.md` (summary table, "Per element, any colour").
- **Problem:** pxml's own build warning says otherwise, at `pxml/src/svg.zig:2008-2009`: "an RGB colour does not
  overprint on press" (and REFERENCE.md near line 288). The cell sets pxml against "CE.SDK overprints spot
  colours only", so the claim does real work in the comparison, and it is false for RGB.
- **Fix:** Change the cell, and the copy.md line, to "CMYK, spot colours with tints, overprint on any element in
  a CMYK or spot colour." Correct the research table cell to "Per element, CMYK or spot".

### 2. Major: small text fails AA contrast

- **Where:** `home.css` `.compare__note` (`color: var(--muted)`, 0.92rem, weight 300) and `.compare__name span`
  ("pick it when", `var(--muted)`, 0.9rem).
- **Problem:** `--muted` #7a7d8c is 4.09:1 on white and about 3.6:1 on `--page` (the "them" column). ux.md §6
  says small text must use `--body`, and the note is now in every panel.
- **Fix:** Set `color: var(--body);` on both rules. Both are small text, so the 4.5:1 floor applies.

### 3. Major: the section is far over ux.md's height budget

- **Where:** Every panel.
- **Problem:** Measured heights are 2,294 to 2,421px at 1440px, against a budget of 1,700. At 390px they are
  4,290 to 4,619px, against 3,200. ux.md §9 says to cut cell copy before shipping. 15 of the 96 cells run to 17
  to 22 words, against the brief's 12. The build log records the overrun but does not fix it.
- **Fix:** Send it back to the copy stage to trim the 15 longest cells to 12 to 14 words. Start with the HTML
  rows "Press colour" (20 words) and "Trim and marks" (22), and the DTP, template and LaTeX colour and price rows.
  In UI, show `.compare__hint` only above 760px. At 760px and below, visually hide it (the same clip pattern as
  `.compare__option-name`) so assistive tech still reads it. That saves about 8 x 36px per panel on a phone.
  Re-measure after both changes.

### 4. Minor: single-word last lines at 390px

- **Where (390px):**
  - LaTeX "Untrusted files" cell: "… ConTeXt has `--sandbox`."
  - HTML "pick one" item: "… enforces (PDFreactor)."
  - react-pdf "pick it" items: "… pxml breaks lines first-fit." and "… millions of weekly downloads."
- **Problem:** `text-wrap: pretty` is already on (computed) and still leaves these four widows. The project
  rule is no widows.
- **Fix:** Join the last two words with `&nbsp;`: `has&nbsp;<code>--sandbox</code>.`,
  `enforces&nbsp;(PDFreactor).`, `lines&nbsp;first-fit.`, `weekly&nbsp;downloads.` The visible copy does not
  change.

### 5. Minor: a date splits across lines at 1440px

- **Where:** LaTeX "Track record" cell, which renders "the latest on 1 / March 2026" with "1" ending a line
  (screenshot at 1440px).
- **Problem:** A number is cut off from its unit or month.
- **Fix:** Use `1&nbsp;March 2026`. Do the same for `28&nbsp;November 2026` (six cells), `29&nbsp;November 2026`
  (footnote), `7&nbsp;GB` and `0.125&nbsp;in`.

### 6. Minor: the back link drops the selected option from the URL

- **Where:** `.compare__back` with `href="#compare-options"`, when JS is on.
- **Problem:** With JS on, clicking it changes the hash to `#compare-options` and pushes a history entry. The URL
  no longer names the selected option, so copying or reloading it gives Typst. That breaks the deep link
  ux.md §3 promises.
- **Fix:** In `initCompareSwitch`, add a click listener on `section` for `.compare__back`. When the click has no
  modifier key, call `preventDefault()`, then `list.scrollIntoView()`, then focus the selected tab. The `href`
  stays for no-JS readers.

### 7. Minor: Scribus preview claim rests on an UNVERIFIED line

- **Where:** InDesign & DTP panel, "Preview" cell: "The same app draws the screen and the PDF."
- **Problem:** The cell covers all three tools, but `research/dtp.md:352` and the summary table at line 532
  mark Scribus as UNVERIFIED ("Whether the on-screen canvas and the PDF exporter share one renderer").
- **Fix:** Change it to "InDesign and Affinity draw the screen and the PDF in one app. InDesign shows separations
  and overprint on screen; Scribus previews separations." Update copy.md §6 to match.

## Not verified

- The 390px deep-link scroll offset: in an iframe the fragment scroll did not settle, so it is unconfirmed. At
  1440px it was confirmed at top level.
- Screen-reader announcements (VoiceOver and NVDA) were not run.
