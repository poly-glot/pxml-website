# Compare section: UX spec

Stage: ux. Written 2026-11-29 from `brief.md`, and from the page as it is today: `public/index.html`
(`section#compare`, line 524), `public/css/home.css` (`.compare*`, lines 987 to 1073), `public/css/base.css`
(`:focus-visible`, `[hidden]`, reduced motion) and `public/js/pipeline-steps.js`.

Audience: UI (visual design and CSS) and whoever builds the HTML and the module. Copy owns the words; this
spec owns structure, behaviour and the limits that keep the section one section.

---

## 1. The contract in one paragraph

`section#compare` stays the only compare section on the landing page. Its top-nav link (`#compare`) is
unchanged. Inside it, six options sit in a row of tabs. Choosing one refills one panel: headline, lede, the two
"pick it when" lists, the eight-row table, a note and that option's sources. Nothing else on the page changes,
the tabs never move, and the page never scrolls on its own when a visitor clicks a tab. Without JavaScript,
all six panels are in the HTML and readable, one after another.

---

## 2. The switch control: ARIA tabs, automatic activation

**Pattern:** WAI-ARIA Authoring Practices "Tabs with automatic activation", with a roving tabindex.

Why tabs and not the alternatives:

| Pattern | Verdict |
|---|---|
| Tabs | **Chosen.** Six mutually exclusive views of the same shape, one visible at a time. This is exactly what a tab list announces ("tab, 3 of 6, selected"). |
| Buttons with `aria-expanded` (as `pipeline-steps.js` does) | Rejected. That is a disclosure: it tells a screen reader "this opens something", not "this is one of six views". Fine for the four steps, wrong for a switcher. |
| Radio group | Rejected. Radios are form input; a visitor is not submitting a choice. |
| `<select>` on phone | Rejected. Hides five of six options behind a tap, which is the opposite of what the section is for: showing a visitor that we compare with the tool they have in mind. |

Activation is **automatic** (selection follows focus) because every panel is already in the DOM: there is no
fetch and no latency, which is the APG's condition for automatic activation.

**Do not copy `pointerenter` from `pipeline-steps.js`.** Hover must never switch the panel. Moving the
pointer across the tab row on the way to something else would swap a whole table and shift everything below it.
Click, tap or keyboard only.

### 2.1 Markup before and after JavaScript

The tabs ship as a plain list of in-page links, and the module upgrades them. The links are kept as the tabs
(`role="tab"` on `<a href>` is valid ARIA in HTML), so "Copy link" and middle-click on a tab still give a
shareable deep link.

Shipped HTML (what a visitor without JavaScript gets):

```html
<section id="compare" class="band band--white band--ruled compare" aria-labelledby="compare-title" data-compare>
  <h2 id="compare-title" class="kicker">How pxml compares</h2>

  <ul id="compare-options" class="compare__options" aria-labelledby="compare-title">
    <li><a href="#compare-typst" data-option>Typst</a></li>
    <li><a href="#compare-latex" data-option>LaTeX &amp; ConTeXt</a></li>
    <li><a href="#compare-html" data-option>HTML to PDF</a></li>
    <li><a href="#compare-react-pdf" data-option>react-pdf</a></li>
    <li><a href="#compare-indesign" data-option>InDesign &amp; DTP</a></li>
    <li><a href="#compare-templates" data-option>Template APIs</a></li>
  </ul>

  <article id="compare-typst" class="compare__option"> ... </article>
  <!-- five more <article class="compare__option"> in the same order -->

  <p class="compare__footnote">Checked 29 November 2026 against ...</p>
</section>
```

After `initCompareOptions(section)` runs:

| Element | Attributes the module sets |
|---|---|
| `ul.compare__options` | `role="tablist"` (keeps `aria-labelledby="compare-title"`; orientation is horizontal by default) |
| each `li` | `role="presentation"` |
| each `a[data-option]` | `role="tab"`, `id="compare-tab-<key>"`, `aria-controls="compare-<key>"`, `aria-selected="true\|false"`, `tabindex="0"` on the selected tab and `"-1"` on the rest |
| each `article.compare__option` | `role="tabpanel"`, `aria-labelledby="compare-tab-<key>"`, `tabindex="0"`, `hidden` on every panel but the selected one |
| `section` | `data-ready` once the above is in place (the CSS keys off it, section 4.2) |

Option keys and ids are fixed: `typst`, `latex`, `html`, `react-pdf`, `indesign`, `templates`. The panel id
is `compare-<key>`; the tab id is `compare-tab-<key>`.

The module is `public/js/compare-options.js`, exported as `initCompareOptions(section)` and wired in
`js/main.js` beside the others: `initCompareOptions(document.querySelector('[data-compare]'))`. It returns
early when the section is missing, like `initPipelineSteps`.

### 2.2 Keyboard

| Key | Focus on a tab |
|---|---|
| Tab | Enters the tab list on the selected tab only (roving tabindex). The next Tab moves into the selected panel. |
| Right arrow | Next tab, wrapping from the last to the first. Selects it. |
| Left arrow | Previous tab, wrapping from the first to the last. Selects it. |
| Home / End | First / last tab. Selects it. |
| Enter, Space | Selects the focused tab (already selected under automatic activation). Call `preventDefault` so Enter does not follow the link and Space does not scroll the page. |
| Up / Down | Not handled. On a phone the tabs wrap into a 2 by 3 grid (section 5.3), but the list is still one horizontal sequence; capturing Up and Down would stop keyboard users scrolling the page while a tab has focus. |
| Shift+Tab from the panel | Back to the selected tab. |

### 2.3 Pointer

- Click or tap selects. Call `preventDefault` on the link's click so the browser does not jump to the panel.
- The tab keeps focus after a click; no scroll, no focus move into the panel.

---

## 3. Deep linking through the URL hash

It helps sharing ("here is how pxml compares with InDesign"), so yes, with three limits.

| Moment | Behaviour |
|---|---|
| Page load, hash is `#compare-<key>` | Select that option. The browser's own fragment scroll lands on the panel (CSS reveals it before the module runs, section 4.2). No JavaScript scroll. |
| Page load, any other hash or none | Select Typst. Do not write a hash: the landing page URL stays clean until a visitor acts. |
| Visitor selects a tab | `history.replaceState(null, '', '#compare-<key>')`. Replace, never push: Back must leave the page or go to the previous section, not step back through six tabs. |
| `hashchange` to `#compare-<key>` (a link from elsewhere on the page or site) | Select it, then `panel.scrollIntoView()` with no options, so the browser's `scroll-behavior` applies (smooth, or instant under reduced motion; `base.css` already sets both). |
| `hashchange` to `#compare` (top nav) | Keep the current option. The browser scrolls to the section as it does today. |

Every panel gets a `scroll-margin-top` large enough that a deep link shows the tab row above the panel, not
just the panel: about 140px at desktop and 200px at phone width, where the tabs take three rows. UI tunes the
exact values against the final tab height. The site header is not sticky, so nothing else needs offsetting.

Skipped: a "copy link" button. The address bar and the tab's own context menu already give the link. Add one if
analytics later show people share this section.

---

## 4. Without JavaScript, and while it loads

### 4.1 No JavaScript at all

- All six panels render in source order, Typst first. Every word, table and list is readable and crawlable.
- The tab row is a list of in-page links that jumps to each panel.
- Each panel starts with a small visible label, "pxml and Typst", "pxml and Template APIs" and so on
  (`.compare__option-name`). Without it, the panels whose headline does not name the tool ("They give
  non-designers a template editor ...") would be anonymous. Once the module runs (`data-ready`), the label is
  visually hidden but stays in the accessibility tree; the selected tab already names the option.
- Each panel ends with a "Compare with another tool" link to `#compare-options`, so a no-JS reader can get
  back to the list. It stays useful with JavaScript on a phone, where a panel is long (section 5.3).

This is longer than one panel, and that is accepted: it is the fallback, and everything is still inside
`section#compare`.

### 4.2 JavaScript on, before the module runs

Module scripts are deferred, so without a guard a visitor would see all six panels paint and then collapse.
The section is low on the page so this is rarely seen, but a deep link would land on the wrong place. Guard it
in CSS with the `scripting` media feature (supported by the last two versions of every browser the site
targets):

```css
@media (scripting: enabled) {
    .compare:not([data-ready]) .compare__option:not(:first-of-type):not(:target),
    .compare:not([data-ready]):has(.compare__option:target) .compare__option:first-of-type:not(:target) {
        display: none;
    }
}
```

Two results: first paint already shows only the selected panel (Typst, or the one the hash names), and if
the module fails to load the tab links still work, because following a link makes its panel `:target` and the
same rule reveals it. After `data-ready` the rule stops applying and the `hidden` attribute takes over
(`base.css` already has `[hidden] { display: none !important; }`).

Order inside the module: set every `hidden`, `role` and `aria-*` first, then add `data-ready` last.

---

## 5. Layout at three widths

The section keeps today's frame: `.wrap` (max 1360px, `--gutter` side padding, 16px floor) and `.inner` (max
1180px). Panel order, top to bottom:

1. `h2.kicker` "How pxml compares" (shared)
2. Tab list (shared)
3. Option label (visible only without JS)
4. Headline (`h3`, the option's positioning line)
5. Lede
6. "Pick pxml when" and "Pick them when" lists
7. The eight-row table
8. Note
9. Sources for this option (`<details>`, closed)
10. "Compare with another tool" link
11. Shared footnote with the checked date (outside the panels)

The lists come before the table, which is a change from the brief's slot order. The lists are the answer; the
table is the evidence. A visitor who reads only the top of the panel still leaves with the right takeaway, and
on a phone the table is long. It also keeps today's look: the current section is exactly the two-column
list panel, so the table reads as an addition under it.

### 5.1 1440px

- Kicker, centred. Tabs centred below it, one row, about 840px wide. Gap of 32px from tabs to the headline.
- Headline centred, at today's `h2` size (`clamp(2rem, 3.6vw, 3rem)`), `text-wrap: balance`. Lede centred,
  `max-width: 72ch`, as now.
- Lists: today's `.compare__panel` two-column frame (pxml left, them right on `--page`), full 1180px.
- Table: full 1180px, three columns: row label (about 180px), pxml, them (both `1fr`). Column headers "pxml"
  and the option's name. Rows divided by `--rule` hairlines. No zebra stripes, no sticky header.
- Note centred under the table, then the sources disclosure and the back link, then the footnote.

### 5.2 1024px

- `.inner` is about 973px. The six tabs still fit one row; if a font fallback makes them wider they wrap,
  centred, onto a second row (`flex-wrap: wrap`). They never scroll sideways.
- Lists stay side by side. Today they stack at 1080px (`@media (max-width: 1080px)`); move that breakpoint to
  760px for `.compare__panel`. Each column is about 480px, enough for items of one short line, and stacking
  here would double the height for no gain.
- Table: row label about 140px, two equal value columns.

### 5.3 390px (phone)

- Content width 358px (16px gutters). No horizontal page scroll at any width down to 320px.
- **Tabs become a 2 by 3 grid**: two equal columns, three rows, 8px gap, every tab at least 44px tall. All six
  options are visible at once. Reading order and arrow-key order are the same: Typst, LaTeX & ConTeXt / HTML
  to PDF, react-pdf / InDesign & DTP, Template APIs. At 320px a label may wrap to two lines inside its tab;
  the tab grows, it does not truncate.
  - Rejected: a sideways-scrolling strip (hides two or three options off screen, and the one a visitor wants
    is often the hidden one) and a `<select>` (section 2).
- Headline left-aligned at phone width (centred multi-line headings are hard to scan at 358px); lede the same.
- Lists stack, pxml first.
- **The table stacks.** Each of the eight rows becomes a block:

  ```
  YOU WRITE                         <- row label (th, scope=row)
  pxml                              <- column name, small, muted-but-AA
  HTML/JSX-shaped elements and JSON; designed pages ...
  Typst
  Typst markup with # code, set and show rules ...
  -------------------------------------------- hairline
  ```

  The column name before each cell comes from CSS, `td::before { content: attr(data-column) / ""; }`, with
  `data-column="pxml"` or `data-column="Typst"` on each `td`. The empty alternative text (`/ ""`) keeps
  screen readers from reading the name twice, since the cell is already associated with its column header.
  The `thead` is visually hidden at this width, not removed.
- Changing `display` on table elements makes some browsers (Safari in particular) drop table semantics. Put
  explicit roles in the markup so the stacked table is still a table to assistive tech: `role="table"`,
  `role="rowgroup"`, `role="row"`, `role="columnheader"`, `role="rowheader"`, `role="cell"`. They are
  redundant on desktop and harmless there.
- The tabs are not sticky. A sticky row that swaps a 3,000px panel under the reader moves the row they were
  reading. The "Compare with another tool" link at the panel's end does the job instead.

---

## 6. Focus, selection and states

- Focus ring: the site's global `:focus-visible` (2px `--magenta` outline, 3px offset) on tabs, the panel,
  the `<summary>` and links. Do not put `overflow: hidden` on the tab list or a tab's container, or the
  offset ring is clipped.
- The panel is focusable (`tabindex="0"`, per APG, because its first content is text). Its ring may sit at a
  larger offset (8px) and follow the panel's radius; it must stay visible.
- Selected tab: not shown by colour alone. Filled `--black` with `--white` text (about 19:1) and
  `aria-selected="true"`. The focus ring on a selected tab sits outside the fill against white, so it reads.
- Unselected tab text uses `--body` (#3a3d4a), not `--muted`: `--muted` (#7a7d8c) on white is about 4.1:1,
  under the 4.5:1 that small text needs. The same goes for the phone column-name labels in the table.
- Hover on an unselected tab: border or background change only. Never selects.
- Hit area: at least 44 by 44px at phone width; at least 24px tall everywhere (WCAG 2.5.8), 40px+ preferred.

---

## 7. Motion

- Switching is instant by default: the old panel gets `hidden`, the new one loses it. No slide, no height
  animation, no auto-scroll on click.
- If UI wants a soft change, the most allowed is an opacity fade of the incoming panel, 150ms or less, with
  `prefers-reduced-motion: no-preference` around it. `base.css` already removes transitions under reduced
  motion, but not `@keyframes` animations: if the fade uses an animation, add `animation: none` in the
  reduced-motion block too.
- No moving underline that slides between tabs. Six tabs that wrap at narrow widths make a sliding indicator
  jump between rows.
- Deep-link scrolling uses the page's existing `scroll-behavior` (smooth, instant under reduced motion).

---

## 8. Screen readers

Headings, so the page outline stays sane:

- `h2` "How pxml compares" (the section heading; `aria-labelledby` on the section points at it). It replaces
  today's `h2` "Typst writes documents. pxml makes print.", which becomes the Typst panel's `h3`.
- `h3` per panel: the option's headline.
- `h4` per list: "Pick pxml when", "Pick Typst when" (copy decides the exact words).
- The table has a `<caption>`, visually hidden: "pxml and Typst compared on eight points".

Expected announcements (VoiceOver and NVDA phrase these slightly differently):

| Action | Heard |
|---|---|
| Tab into the switcher | "Typst, selected, tab, 1 of 6, How pxml compares, tab list" |
| Right arrow | "LaTeX and ConTeXt, selected, tab, 2 of 6" |
| Tab | "LaTeX and ConTeXt, tab panel", then reading continues from the headline |
| Reach the table | "pxml and LaTeX and ConTeXt compared on eight points, table, 3 columns, 9 rows" |
| Move across a row | "You write, row header ... pxml, column header, HTML/JSX-shaped elements ..." |

No `aria-live` region. The tab announcement already says what changed, and a live region would either read
the whole panel aloud on every arrow press or duplicate the tab's own announcement. Hidden panels use the
`hidden` attribute, so they are out of the accessibility tree and out of find-in-page.

Skipped: `hidden="until-found"` (lets Ctrl+F reveal a hidden panel). `base.css` forces `[hidden]` to
`display: none !important`, which defeats it, and browser support is still uneven. Add it with a `beforematch`
listener if people report searching the page for a term that sits in another tab.

---

## 9. Keeping it one section

The section grows from two lists to a switchable panel with a table. These limits stop it turning into a page:

- One `section#compare`, one `h2`, one tab list. No second compare section, no "see full comparison" page, no
  per-option sub-tabs, no expand-all.
- Six options at most and eight rows at most (brief §1, §3). New tools join a group or wait for a separate page.
- Copy limits: headline 90 characters or fewer, which is two lines at 1440px (about 45 characters a line at
  3rem) and about five on a phone; the brief's lines are 41 (Typst), 79 (InDesign), 87 to 89 (LaTeX,
  react-pdf, Template APIs) and 99 (HTML to PDF, over: the brief's own short form, "They paginate web pages;
  pxml lays out printed pages.", is 59). Shorter is better: headline height is what makes the content below
  jump when a visitor switches. Lede two sentences;
  table cells about 12 words (brief §6); three to five items per list, "them" never fewer than two.
- Sources sit in a closed `<details>` per panel, "Sources for this comparison"; the one-paragraph checked-date
  footnote is shared and always visible.
- Height budget for the tallest option: about 1,700px at 1440 by 900 (today's section is about 900px) and
  about 3,200px at 390px. If a panel goes over, cut cell copy before adding any control.
- Nothing outside the section changes: the top nav, the closing call to action and the other sections stay
  as they are.

---

## 10. Wireframes

### 10.1 Desktop, 1440px (Typst selected)

```
+------------------------------------------------------------------------------------------+
|                                    How pxml compares                         (h2.kicker) |
|                                                                                          |
|        [#Typst#] [LaTeX & ConTeXt] [HTML to PDF] [react-pdf] [InDesign & DTP] [Template APIs]
|                                                                                          |
|                     Typst writes documents. **pxml makes print.**            (h3)        |
|           Typst is an excellent typesetter for papers, theses and reports, and since     |
|           0.15 it has bleed and spot colours. pxml does a different job: ...  (lede)     |
|                                                                                          |
|  +----------------------------------------+-----------------------------------------+    |
|  | pxml  pick it when                     | Typst  pick it when                     |    |
|  |  v You lay out posters, menus, labels  |  - You write a thesis, a paper or a ... |    |
|  |  v Your printer asks for overprint ... |  - You need PDF/A or PDF/UA ...         |    |
|  |  v Your team already writes HTML ...   |  - You want its packages, or to co-edit |    |
|  |  v You render uploads and need ...     |  - You work on Windows.                 |    |
|  +----------------------------------------+-----------------------------------------+    |
|                                                                                          |
|  +----------------+-------------------------------------+------------------------------+ |
|  |                | pxml                                | Typst                        | |
|  +----------------+-------------------------------------+------------------------------+ |
|  | You write      | HTML/JSX-shaped elements and JSON   | Typst markup with # code ... | |
|  | Preview        | SVG in the browser, same layout ... | typst watch recompiles ...   | |
|  | Press colour   | CMYK, spot with tints, overprint    | CMYK and spot (since 0.15)...| |
|  | Trim and marks | Trim, bleed and art boxes; marks... | Bleed writes a TrimBox ...   | |
|  | PDF standards  | PDF/X metadata, not validated ...   | PDF/A and PDF/UA-1; no PDF/X | |
|  | Strangers'     | Root folder and counted budgets     | Reads confined to project... | |
|  |   files        |                                     |                              | |
|  | Runs on, costs | macOS and Linux; MIT, free          | macOS, Linux, Windows; ...   | |
|  | Track record   | v0.1, November 2026                 | Since 2019; 57.5k stars ...  | |
|  +----------------+-------------------------------------+------------------------------+ |
|                                                                                          |
|            Both preview as you type. Typst is moving towards print fast; ... (note)      |
|  > Sources for this comparison                                     (details, closed)     |
|  Compare with another tool ^                                                             |
|                                                                                          |
|  Checked 29 November 2026 against each tool's own documentation ...  (shared footnote)   |
+------------------------------------------------------------------------------------------+
  [#...#] = selected tab (filled black). Tabs never move; only the panel below them changes.
```

### 10.2 Phone, 390px (react-pdf selected)

```
+------------------------------+
| How pxml compares            |
|                              |
| +-------------+------------+ |
| | Typst       | LaTeX &    | |
| |             | ConTeXt    | |
| +-------------+------------+ |
| | HTML to PDF |#react-pdf#| |
| +-------------+------------+ |
| | InDesign &  | Template   | |
| | DTP         | APIs       | |
| +-------------+------------+ |
|                              |
| Both read like JSX;          |
| react-pdf builds PDFs inside |
| your app, pxml builds files  |
| for a press.            (h3) |
|                              |
| @react-pdf/renderer is the   |
| popular way to make ... lede |
|                              |
| +--------------------------+ |
| | pxml  pick it when       | |
| |  v The PDF goes to a ... | |
| |  v Users upload ...      | |
| +--------------------------+ |
| | react-pdf  pick it when  | |
| |  - Made inside a React...| |
| |  - RGB is fine ...       | |
| +--------------------------+ |
|                              |
| YOU WRITE                    |
| pxml                         |
| HTML/JSX-shaped markup and   |
| JSON; a document is data ... |
| react-pdf                    |
| JSX components with a        |
| CSS-like StyleSheet ...      |
| ---------------------------- |
| PREVIEW                      |
| pxml                         |
| ...                          |
| react-pdf                    |
| ...                          |
| ---------------------------- |
|  ... six more rows ...       |
|                              |
| If your team writes React,   |
| pxml's syntax ...     (note) |
| > Sources for this comparison|
| Compare with another tool ^  |
|                              |
| Checked 29 November 2026 ... |
+------------------------------+
  16px gutters. Tabs: 2 columns x 3 rows, each >= 44px tall.
```

---

## 11. Acceptance checks

Before the build stage calls this done:

1. Keyboard only: Tab reaches the selected tab once; Left, Right, Home and End move and select; Tab moves into
   the panel; Shift+Tab returns. No keyboard trap.
2. VoiceOver with Safari and NVDA with Firefox: the announcements in section 8; the stacked phone table still
   reads as a table.
3. JavaScript disabled: all six panels visible in order, the links jump to each, each panel has its visible
   option label and back link.
4. JavaScript on, module blocked (DevTools request blocking): only Typst shows; clicking a tab link shows that
   panel through `:target`.
5. Load `/#compare-indesign`: the InDesign panel is selected on first paint and the tab row is in view above it.
6. Clicking tabs replaces the hash without adding history entries: one Back press leaves the section's state.
7. Widths 1440, 1024, 390 and 320: no horizontal page scroll; tabs never scroll sideways; at 390 all six tabs
   are visible without scrolling the tab row.
8. Reduced motion on: no animation on switch; deep-link scroll is instant.
9. Tallest option within the height budget in section 9.
10. Contrast: tab text, column-name labels and footnote all at least 4.5:1.
