# Compare section: build log

Stage: build, 2026-11-29. Built from `copy.md` (strings verbatim) and `ux.md`. Nothing committed, pushed or deployed.

## What changed

| File | Change |
|---|---|
| `public/index.html` | Only `section#compare` was replaced. It now has the shared head (kicker "Compare", the h2, the lede), the "Compare pxml with" switcher (six in-page links), six `article.compare__option` panels and the shared footnote. Each panel holds a visible name (hidden once JS runs), the h3 and lede, the two "pick it when" lists, the eight-row table with explicit ARIA table roles and `data-column` on every cell, the note, a closed `Sources` disclosure and a "Compare with another tool" link. The nav link "Compare" is unchanged. |
| `public/css/home.css` | The `.compare*` block was replaced in place, with nothing outside it touched. Changes: tab styles (selected tab filled `--black`), the panel grid, the two lists (they now stack at 760px, not 1080px), the table (label column 230px, or 170px at 1080px and below), the sources list, the footnote, and the `@media (scripting: enabled)` pre-hide guard with its `:target` reveal. At 760px and below: tabs form a 2 by 3 grid, the head is left-aligned, and the table stacks with `td::before { content: attr(data-column) / "" }`. Uses existing tokens only, properties alphabetical, no comments. |
| `public/js/compare-switch.js` (new) | `initCompareSwitch(section)`, in the same shape as `pipeline-steps.js`. It adds ARIA tabs with automatic activation and a roving tabindex. Left and Right wrap, Home and End jump, Space is blocked from scrolling, Enter is handled by the click handler. There is no hover switching. A click replaces the hash with `history.replaceState`. Clicks with a modifier key go to the browser. A `hashchange` to `#compare-<key>` selects that option and scrolls to it. Load picks the option the hash names, or Typst, and writes no hash. `data-ready` is set last. |
| `public/js/main.js` | One import and one `initCompareSwitch(document.querySelector('[data-compare]'))` call. |

`git diff --stat` lists only `index.html`, `home.css` and `main.js`, plus the untracked `compare-switch.js`. A Python check confirmed that everything in `index.html` before and after the section is byte-identical to the previous version.

## Choices made without asking (also in decisions.md)

- The module is named `compare-switch.js`, as the task says, not ux.md's `compare-options.js`.
- Where copy.md and ux.md disagree on words, copy.md wins: the kicker and h2, "Sources", and "Canva & templates".
- The tab list is labelled by "Compare pxml with". Each panel and its table are labelled by copy.md's accessible-name string, so no table caption had to be made up.
- The back link uses ux.md's wording, because copy.md has none.
- Row hints show under each row label.
- Switching has no fade.
- The section is over ux.md's height budget, because the cells are verbatim copy (details below).

## How it was checked

Python `http.server` on port 8123, driven in Chrome through claude-in-chrome. The window reported a 2056px viewport, so layouts were measured inside an iframe set to exactly 1440, 390 and 320px wide. Deep links were checked at top level.

- **Copy:** a script pulled every table cell, list item, heading, lede, note and the footnote from copy.md sections 1 to 8, and all 224 page strings appear verbatim in the section's text. The 21 lines it skipped are deck notes, not page copy.
- **1440px:** one row of tabs, headline on one or two lines, lists side by side, a three-column table, no horizontal scroll. Screenshots looked right.
- **390px and 320px:** the tabs form a 2 by 3 grid, every tab is 44px tall, and all six are visible. The table stacks with a column name before each cell. `scrollWidth` equals the viewport width at both sizes.
- **Keyboard, with real key presses:** Right, Right, End, Right (wraps to Typst), Left (wraps to Canva), Home, Left, Space and Enter all select correctly, and the hash follows each one. With the tab row on screen, the scroll position stayed the same through the switches. Tab moves focus into the `tabpanel`.
- **Clicks:** six clicks in a row left `history.length` unchanged (replaceState). A Cmd-click does not switch the tab.
- **Deep links:** loading `/#compare-indesign` selects InDesign, puts the panel 140px from the top and keeps the tab row in view. Setting the hash to `#compare-latex` selects that option and scrolls to it. Setting it to `#compare` keeps the current option. A load with no hash writes none.
- **Module not loaded:** with the script tag removed, only Typst shows. With `data-ready` removed, `:target` reveals the panel the hash names.
- **Accessibility tree:** a `tablist` named "Compare pxml with", each `li` set to `presentation`, tabs with `aria-controls`, `aria-selected` and a roving tabindex, a `tabpanel` named "pxml compared with Typst" with `tabindex=0`, five hidden panels, and headings in order h2, h3, h4, h4.
- **Other checks:** `node --check` passes on the module. The console showed no errors.

## Not checked, and gaps

- I did not run VoiceOver or NVDA. The tree is correct, but I have not heard the announcements.
- I could not switch scripting off in Chrome through the tools. With no JavaScript, all six panels should show, because the pre-hide rule only applies under `(scripting: enabled)`. I confirmed that from the CSS, not in a browser.
- **Height:** the tallest option is about 2,420px at 1440px and 4,620px at 390px. ux.md's budget is 1,700 and 3,200. I tightened padding but did not cut any copy. If the section must be shorter, copy needs to trim the cells.
- Copy.md asks for every price to be checked again on the vendor's own page before the page ships. That is still to do.

## Fix round 1 (from review-round-1.md), 2026-11-29

All seven defects fixed. Files touched: `public/index.html` (inside `section#compare` only, checked byte-identical outside it against HEAD), `public/css/home.css` (three `.compare` rules), `public/js/compare-switch.js`, plus `copy.md`, `brief.md:288` and `research/code-and-templates.md` (lines 268, 459, 486). `main.js` unchanged this round. Nothing committed, pushed or deployed.

| # | Severity | Fix |
|---|---|---|
| 1 | Major | Canva & templates "Press colour", pxml cell now reads "CMYK, spot colours with tints, overprint on any element in a CMYK or spot colour." Same line in copy.md §7 and brief.md R3. Research summary table now says "Per element, CMYK or spot". The two prose lines in code-and-templates.md that said "any colour" were also corrected and cite `pxml/src/svg.zig:2008`. |
| 2 | Major | `.compare__note` and `.compare__name span` now use `color: var(--body)`. Computed colour in the browser is rgb(58, 61, 74) for both. |
| 3 | Major | All 15 cells at 17 to 22 words were cut, keeping every fact and hedge (copy.md updated to match): Typst preview (17 to 14), LaTeX preview (17 to 15), LaTeX colour (19 to 16), LaTeX price (17 to 15), LaTeX track record (17 to 14), HTML "What you write" (17 to 12), HTML preview (17 to 17, reworded only), HTML colour (20 to 16), HTML marks (22 to 17), HTML PDF standards (17 to 15), HTML untrusted (17 to 15), DTP preview (19 to 17, see #7), DTP price (17 to 15), template colour (19 to 16), template price (18 to 13). At 760px and below `.compare__hint` is visually hidden with the same clip pattern as `.compare__option-name` and stays in the accessibility tree (measured width 1px at 390). |
| 4 | Minor | No-break spaces: `has&nbsp;<code>--sandbox</code>.`, `enforces&nbsp;(PDFreactor).`, `lines&nbsp;first-fit.`, `weekly&nbsp;downloads.` |
| 5 | Minor | `1&nbsp;March 2026`, `28&nbsp;November 2026` (six cells), `29&nbsp;November 2026` (footnote), `7&nbsp;GB`, `0.125&nbsp;in`. A script then found two more number breaks, now joined too: `14&nbsp;languages` and `250&nbsp;renders`. |
| 6 | Minor | `initCompareSwitch` listens for clicks on `.compare__back` in the section. With no modifier key it calls `preventDefault()`, scrolls the tab list to the middle of the viewport and focuses the selected tab (`preventScroll`). The `href="#compare-options"` stays for readers without JavaScript. |
| 7 | Minor | DTP "Preview" cell now reads "InDesign and Affinity draw screen and PDF in one app. InDesign previews separations and overprint; Scribus, separations." This drops the claim about Scribus's renderer, which was UNVERIFIED. It is the review's wording, shortened. copy.md §6 matches. |

### How it was checked

Python `http.server` on 8123, Chrome through claude-in-chrome, new tab, top-level window 1440px wide; 390px measured in same-origin iframes and viewed in a 390px overlay iframe. Server stopped and tab closed afterwards.

- **Back link (real click, LaTeX selected):** the hash stays `#compare-latex`, `history.length` stays the same, focus lands on the "LaTeX & ConTeXt" tab, and the tab row sits at 384 to 428px in an 813px viewport.
- **Keyboard (real key presses):** from there, Right and Right select react-pdf, the hash follows, and the focus ring shows on the selected tab (screenshot at 1440).
- **Widows and number breaks:** a script checked the last line and any number-then-break of every cell, list item, note, heading, lede and the footnote in all six panels at 1440 and 390. It found no single-word last lines. The only number breaks were the two fixed under #5.
- **Overflow:** `scrollWidth` equals the viewport at 1440 and 390 for all six options. Console: no errors. `node --check` passes.
- **Screenshots:** 1440 (tab row, Canva & templates table) and 390 (HTML panel, stacked table without hints) look right.

### Height, re-measured after both changes

Round 1 measured 2,294 to 2,421px at 1440 and 4,290 to 4,619px at 390, as ranges across the six options.

| Option | 1440px now | 390px now |
|---|---|---|
| Typst | 2,294 | 4,153 |
| LaTeX | 2,398 | 4,210 |
| HTML | 2,406 | 4,328 |
| react-pdf | 2,373 | 4,098 |
| InDesign | 2,355 | 4,141 |
| Templates | 2,380 | 4,342 |

At 390px the range is now 4,098 to 4,342px, about 200 to 280px shorter at each end. It is still over the 3,200 budget: the table alone is about 1,970px. At 1440px it barely moved, because every table row is 94px. That height comes from the label column (a 206px label and a hint of two or three lines), not from the cells, which are now mostly two lines. The section is still over the 1,700 budget. Getting under it needs a layout decision, not more word cuts. Options: hide the hints at desktop too, behind the row label's accessible name; or widen the label column so hints fit on one line. This is left for the next UX round and logged in decisions.md.

### Still not checked

- VoiceOver and NVDA announcements, as in round 1.
- Prices still need a final check on each vendor's own page before shipping (copy.md).

## Round 3: fixes from review-round-2.md

| # | Severity | Fix |
|---|---|---|
| 1 | Minor | The pxml "Press colour" cells in the LaTeX and HTML panels now say "trapping by hand", matching the other panels and pxml.md. LaTeX: "CMYK, spot colours with tints, overprint and trapping by hand, from one set of elements." HTML: "CMYK, spot colours with tints, overprint and trapping by hand, at no cost." Changed in index.html and copy.md §3 and §4. |
| 2 | Minor | The HTML competitor "Press colour" cell now ends `spot&nbsp;needs&nbsp;post-processing.`, so "post-processing." no longer sits alone on the last line. At 1440 the last line now reads "spot needs post-processing." (screenshot). |
| 3 | Minor | In the 760px block: `.compare__option { gap: 24px; }` (was 32), `.compare__table tbody tr { padding-block: 12px; }` (was 18), `.compare__table td { margin-top: 8px; }` (was 12), and a new `.compare__list { gap: 12px; }` (16 above 760). Desktop rules are unchanged. |
| 4 | Minor | compare-switch.js keydown guard is now `if (!target \|\| index < 0 \|\| opensElsewhere(event)) return;`. Arrow keys held with Alt, Cmd, Ctrl or Shift now reach the browser, so Back and Forward work while a tab has focus. |

### How it was checked

I served the site with Python `http.server` on 8123 and opened it in Chrome through claude-in-chrome, in a new tab with the window 1440px wide. The 390px figures come from same-origin iframes, and I looked at 390px in an overlay iframe. Afterwards I stopped the server and closed the tab.

- **Heights:** each option's own height, measured as the `.compare__option` box of the selected panel (the section as a whole is no longer what's measured).
- **Widow sweep:** a script checked the last line of every `td`, `th`, `li`, `p`, `h2` and `h3` in all six panels at 1440 and 390. No last line is a single word. No horizontal overflow at either width.
- **Keyboard:** with focus on the "HTML to PDF" tab, real presses of Right and then Left selected react-pdf and then HTML again, and the hash followed. Synthetic `keydown` ArrowRight events with `altKey`, `metaKey`, `ctrlKey` and `shiftKey` each left `defaultPrevented` false, the selection on "HTML to PDF" and the hash on `#compare-html`. I didn't press real Cmd+Left, because it would have navigated the tab away.
- **Console:** no errors. `node --check public/js/compare-switch.js` passes.
- **Diff scope:** `git diff --stat` still lists only `public/css/home.css`, `public/index.html` and `public/js/main.js`. `public/js/compare-switch.js` and `docs/` are untracked.

### Height per option (replaces the round 2 section-height table)

| Option | 1440px | 390px |
|---|---|---|
| Typst | 1,562 | 3,027 |
| LaTeX | 1,666 | 3,087 |
| HTML | 1,674 | 3,210 |
| react-pdf | 1,641 | 2,980 |
| InDesign | 1,623 | 3,019 |
| Templates | 1,648 | 3,220 |

All six options are under the 1,700px budget at 1440. At 390, four are under 3,200. HTML (3,210) and Templates (3,220) are 10 and 20px over. ux.md sets the budget as "about 3,200px", so I've accepted them as is and logged that in decisions.md.

### Still not checked

- VoiceOver and NVDA announcements.
- Prices still need a final check on each vendor's own page before shipping.
