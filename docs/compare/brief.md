# Compare section: strategy brief

Stage: brief. Written 2026-11-29 from the verified files in `research/` (`pxml.md`, `typesetters.md`,
`css-engines.md`, `code-and-templates.md`, `dtp.md`). Every cell below traces to one of those files. Where a
research file marks a point UNVERIFIED or "not documented", this brief keeps that wording. Copy may shorten a
cell, but it must not make a claim stronger.

Audience for this brief: copywriting, UX and UI. It sets content and structure. It does not set the visual design.

---

## 0. Shape of the section (one section, one switcher)

The landing page keeps exactly one compare section, `section#compare`. A visitor picks one option from a
switcher and the same slots refill. Nothing else on the page changes.

Slots, in reading order. Each option fills every slot:

1. **Kicker**: "How pxml compares" (shared, does not change).
2. **Switcher**: six short labels (section 1). The default option is selected on load and is what a visitor
   without JavaScript sees.
3. **Headline**: the option's one-line positioning statement.
4. **Lede**: one or two sentences saying who the option is for and what job it does well.
5. **Table**: the eight shared rows (section 3), two columns: pxml, then the option.
6. **Pick pxml when / Pick them when**: two short lists, three to five items each. The "them" list is never
   shorter than two items.
7. **Note**: one sentence of honest framing (where they win).
8. **Sources footnote**: shared, with the checked date (section 5).

The current Typst content (headline, the two "pick it when" lists, the note) becomes the default option. Its
copy changes where the research says it is now wrong (section 2.1).

---

## 1. The options a visitor can switch between

Six options. Close tools are grouped where a visitor would think of them together. Inside a group, a cell
names the individual tool when the tools differ.

| # | Switcher label | Tools in the group | Who it is for |
|---|---|---|---|
| 1 | **Typst** (default) | Typst 0.15.1, typst.app | Developers and academics who picked a modern code-first typesetter for papers, theses and reports and now wonder if it covers print jobs. |
| 2 | **LaTeX & ConTeXt** | LaTeX with pdfx, crop, colorspace (TeX Live 2026, Overleaf); ConTeXt LMTX | People who already know TeX, publish books or papers, and have assembled press output from packages. |
| 3 | **HTML to PDF** | Prince 17 (and DocRaptor, Prince as a service), WeasyPrint 70, PDFreactor 12, AH Formatter 7.5, Paged.js, Vivliostyle | Web teams who turn HTML and CSS templates into invoices, reports and books. |
| 4 | **react-pdf** | @react-pdf/renderer 4.9 | React developers who build PDFs inside their app. pxml's JSX-shaped syntax makes this the comparison they will make first. |
| 5 | **InDesign & DTP** | Adobe InDesign, InDesign Server and the hosted InDesign APIs; Affinity (free, by Canva); Scribus | Designers and studios, and teams that automate catalogues or mail merges from a designed template. |
| 6 | **Template APIs** | Canva Bulk Create and Connect API, CHILI GraFx, Polotno SDK, IMG.LY CE.SDK, Templated.io, Bannerbear | Marketing and product teams who fill branded templates from data through an editor or a REST API. |

Researched but left out of the switcher (decisions.md has the reasons): SILE (small audience, no press
features to compare against) and speedata Publisher (database publishing; a niche audience, and its print
features sit partly behind its Pro licence). The research stays in `research/typesetters.md` for a later page.

## 2. The default option and why

**Typst is the default.**

- It is the comparison a code-first visitor makes first: a new, compiled, markup-based typesetter with live
  preview (57.5k GitHub stars, `typesetters.md` §1).
- The section already compares pxml with Typst, so the default keeps the page's current story and anchor.
- The honest difference is easy to see in one glance: Typst is built for documents and now has bleed and spot
  colours; pxml adds overprint, full page boxes, marks, imposition and a PDF/X output intent.

### 2.1 What must change in the current Typst copy

- "Your printer asks for bleed, CMYK and imposition." Typst 0.15 has bleed, CMYK and spot colours. Rewrite to
  stress what Typst's docs do not show: overprint, crop and registration marks on every plate, imposition and a
  PDF/X output intent.
- "Both compile fast" has no benchmark behind it (`pxml.md` §14 #31). Drop "fast", or say only "both preview as
  you type".
- "You render uploads and need hard limits on cost" holds, but write "counted limits on memory and work", not
  limits on time (`pxml.md` §14 #10).

---

## 3. The shared dimensions (eight rows, shown for every option)

The evidence holds across all six options for these rows. Rows considered and dropped: variable data (the
TeX and HTML-engine cells would be UNVERIFIED) and imposition on its own (not researched for InDesign; folded
into row 4 where it is sourced).

| Row | Label (suggested) | What it answers |
|---|---|---|
| R1 | **You write** | Source format and page model |
| R2 | **Preview** | Is what you see what prints? |
| R3 | **Press colour** | CMYK, spot plates, overprint |
| R4 | **Trim and marks** | Bleed, page boxes, crop and registration marks, imposition |
| R5 | **PDF standards** | PDF/X and output intent; PDF/A and PDF/UA |
| R6 | **Strangers' files** | Rendering documents you did not write |
| R7 | **Runs on, costs** | Platforms, licence, price |
| R8 | **Track record** | Age, adoption, releases |

### 3.0 The pxml column (the same facts in every option)

Copy may shorten these per option to bring out the contrast, but may not add to them.

| Row | pxml value | Source |
|---|---|---|
| R1 | HTML/JSX-shaped elements, components and `{expressions}`, with JSON data. Designed pages placed in any unit, with text flowing through frames and columns when needed. | `pxml.md` §2, §3 |
| R2 | An SVG preview in any browser, drawn from the same layout as the PDF. XeTeX draws the PDF, so a few things differ: the preview cannot show overprint. | `pxml.md` §4 |
| R3 | CMYK, spot colours with tints, overprint on any element, trapping by hand, `convert="cmyk"` for vector colour. Photos are not converted. | `pxml.md` §5 |
| R4 | Trim, bleed and art boxes on every page; crop and registration marks on every plate; fold marks; imposition (booklet, 8 and 16-page signatures, step and repeat, work and tumble; no creep). | `pxml.md` §5 |
| R5 | Writes PDF/X-1a, X-3 or X-4 metadata and an ICC output intent, with warnings. It does not validate them: strict sign-off goes to Acrobat Preflight or pdfToolbox. No PDF/A or PDF/UA. | `pxml.md` §5, §12 #7 |
| R6 | Reads stay inside one root folder; counted budgets for memory, work, pages and elements stop a document at the same point on every machine; the script language has no files, network or clock. The budgets do not cover Tectonic. | `pxml.md` §7, §8 |
| R7 | One binary for macOS and Linux, plus Tectonic for the PDF (Docker image ships both). No Windows. MIT, free. | `pxml.md` §9, §10 |
| R8 | v0.1, first released 28 November 2026. One maintainer, no public users yet. 71 lessons, 92 examples. | `pxml.md` §11 |

---

### 3.1 Typst (default)

**Positioning:** Typst writes documents. pxml makes print.

**Lede:** Typst is an excellent typesetter for papers, theses and reports, and since 0.15 it has bleed and spot
colours. pxml does a different job: designed pages that go to a press.

| Row | pxml | Typst |
|---|---|---|
| R1 You write | HTML/JSX-shaped elements and JSON; designed pages, text flowing through frames | Typst markup with `#` code, set and show rules; built around flowing text, absolute placement available (our reading of the design) |
| R2 Preview | SVG in the browser from the same layout as the PDF; overprint not shown | `typst watch` recompiles as you type, from the same compiler; its docs warn the RGB screen view may differ from print |
| R3 Press colour | CMYK, spot with tints, overprint on any element, trapping | CMYK and spot colours (spot since 0.15); overprint is not in Typst's colour docs; CMYK is not allowed with PDF/A |
| R4 Trim and marks | Trim, bleed and art boxes; crop and registration marks; fold marks; imposition built in | Bleed writes a TrimBox (since 0.15); crop marks and imposition come from community packages (markly, sheetwise) |
| R5 PDF standards | PDF/X-1a, X-3, X-4 metadata and ICC output intent, not validated; no PDF/A or UA | PDF/A (every part) and PDF/UA-1; no PDF/X in its docs (request #6012 is open) |
| R6 Strangers' files | Root folder confinement and counted budgets | Reads confined to the project root since 0.6; plugins run isolated as WebAssembly; budgets not found in the docs |
| R7 Runs on, costs | macOS and Linux, plus Tectonic; MIT, free | One binary for macOS, Linux and Windows; Apache-2.0; typst.app free, Pro US$7.99 a month, on-premises edition |
| R8 Track record | v0.1, November 2026 | Since 2019; 57.5k stars; v0.15.1; package registry (Typst Universe) |

**Pick pxml when**
- You lay out posters, menus, labels and packaging.
- Your printer asks for overprint, crop marks on every plate, imposition or a PDF/X output intent.
- Your team already writes HTML, JSX and SVG.
- You render uploads and need counted limits on memory and work.

**Pick Typst when**
- You write a thesis, a paper or a long report.
- You need PDF/A or PDF/UA, for archiving or accessibility.
- You want its packages, or to co-edit in a hosted web app with comments.
- You work on Windows.

**Note:** Both preview as you type. Typst is moving towards print fast; today pxml covers more of what a press
asks for.

### 3.2 LaTeX & ConTeXt

**Positioning:** pxml does not replace TeX. It writes the TeX for you, with the press settings already in.

**Lede:** LaTeX and ConTeXt have set type for decades and cover more PDF standards than pxml does. pxml hands
Tectonic, a XeTeX engine, a finished layout, so you get press output without assembling packages.

| Row | pxml | LaTeX & ConTeXt |
|---|---|---|
| R1 You write | HTML/JSX-shaped elements and JSON; designed pages | TeX macros (LaTeX classes, ConTeXt key-value setups), Lua in LuaLaTeX and ConTeXt; built around flowing text |
| R2 Preview | SVG in the browser from the same layout; no TeX run per change | The editor shows the compiled PDF, so preview and print are one file; each change is a TeX run (editorial, no single source) |
| R3 Press colour | CMYK, spot with tints, overprint, trapping, in one element set | LaTeX: spot and overprint through the `colorspace` package (pdfTeX and LuaTeX; XeTeX not listed; last updated 2019). ConTeXt: CMYK, spot, multitone and overprint built in |
| R4 Trim and marks | Trim, bleed, art boxes; marks on every plate; folds; imposition | LaTeX: crop marks through packages (`crop`, `zwpagelayout`). ConTeXt: crop marks, TrimBox always and BleedBox with bleed, many imposition schemes (flyers, triptychs, map folds) |
| R5 PDF standards | PDF/X-1a, X-3, X-4 metadata, not validated; no PDF/A or UA | LaTeX `pdfx`: PDF/X-1a to X-5, plus PDF/A, PDF/E, PDF/VT. ConTeXt: PDF/X-1a to X-5, PDF/A to A-4f, PDF/UA-1 and UA-2 |
| R6 Strangers' files | Root confinement and counted budgets in one documented section | TeX Live by default reads any file the user can and restricts writes and shell escape; Tectonic has `--untrusted`; ConTeXt has `--sandbox`; budgets not found |
| R7 Runs on, costs | macOS and Linux, plus Tectonic; MIT, free | Every major platform including Windows; free (LPPL and others); full TeX Live is 7 GB+; Overleaf hosted from £0 |
| R8 Track record | v0.1, November 2026 | Decades; TeX Live 2026 released 1 March 2026; CTAN |

**Pick pxml when**
- You want spot colours, overprint, marks, boxes and imposition from one element set, not a mix of packages
  with different engine support.
- You would rather write HTML-shaped markup and JSON than TeX macros.
- You want a browser preview that redraws without a TeX run.
- You compile documents that other people send you.

**Pick LaTeX or ConTeXt when**
- You need PDF/X-5, PDF/A, PDF/E or PDF/UA.
- You set maths, long books or journal papers and want decades of answers.
- You need multitone colour or ConTeXt's imposition schemes.
- You want to co-edit on Overleaf, or you work on Windows.

**Note:** pxml uses XeTeX through Tectonic for its PDF. If TeX is your home, pxml is a front end for print
jobs, not a rival.

### 3.3 HTML to PDF

**Positioning:** They paginate web pages. pxml lays out printed pages and writes the press settings into the
source.

**Lede:** Prince, WeasyPrint, PDFreactor and the browser-based Paged.js and Vivliostyle turn HTML and CSS
into paged PDFs, and the commercial engines have 20 years of CSS and PDF standards behind them. pxml is not
HTML and CSS; it trades your web templates for press control.

| Row | pxml | HTML-to-PDF engines |
|---|---|---|
| R1 You write | PML, HTML-shaped but not HTML and CSS; designed pages | HTML and CSS Paged Media (AH Formatter also XSL-FO; Prince 17 and Vivliostyle also Markdown); built around flowing text |
| R2 Preview | SVG in the browser from the same layout; two renderers, one layout | Paged.js and Vivliostyle: the browser is the renderer, so the preview is what prints. Prince and WeasyPrint: their own engines, so a browser view is a different renderer and the PDF is the proof |
| R3 Press colour | CMYK, spot with tints, overprint, trapping, at no cost | Prince, AH Formatter and PDFreactor: CMYK, spot and overprint (PDFreactor only on the Premium tier, US$399 a month and up). WeasyPrint: CMYK since v67, no spot plate without post-processing. Paged.js: not documented, Chromium writes RGB. Vivliostyle: CMYK by post-processing, gradients and images skipped |
| R4 Trim and marks | Boxes, marks, folds, imposition built in | Crop marks and bleed in all of them (`marks: crop cross`); PDFreactor writes page boxes and colour bars. Trapping, fold marks and imposition were not found in the docs we read for any of them |
| R5 PDF standards | PDF/X-1a, X-3, X-4 metadata, not validated; no PDF/A or UA | Prince, AH Formatter, PDFreactor: several PDF/X profiles plus PDF/A and PDF/UA; PDFreactor enforces PDF/X rules. WeasyPrint: PDF/X, PDF/A and PDF/UA variants, "not guaranteed" valid. Vivliostyle: a PDF/X label it says is unchecked |
| R6 Strangers' files | Counted budgets, same stop point on every machine; reads confined to a root | WeasyPrint's docs say crafted input can loop forever and advise your own sandbox. Prince: `--no-network`, `--no-local-files`, layout passes unlimited by default, no memory option. PDFreactor: SSRF guards and wall-clock timeouts; JavaScript runs by default |
| R7 Runs on, costs | macOS and Linux, plus Tectonic; MIT, free | Windows and more. Prince US$495 desktop, US$3,800 a server (free non-commercial with a logo); DocRaptor from US$15 a month; PDFreactor US$199 to US$1,599 a month; AH Formatter about US$6,860 a server (reseller); WeasyPrint BSD, Paged.js MIT, Vivliostyle AGPL, all free |
| R8 Track record | v0.1, November 2026 | Prince since 2003, AH Formatter 2000, PDFreactor 2006, WeasyPrint 2011; Paged.js has had no stable release since July 2023 |

**Pick pxml when**
- Your pages are designed, not flowed: labels, packaging, posters, cards.
- Your printer wants spot tints, overprint, trapping, fold marks or imposition, and you would rather not pay
  per server or per month for them.
- You render documents from strangers and need limits that do not depend on the clock.

**Pick them when**
- You already have HTML and CSS templates and web skills.
- You need PDF/A or PDF/UA, or PDF/X that the engine enforces.
- You want the preview and the PDF from one renderer (Paged.js, Vivliostyle).
- You need Windows, a support contract, or JavaScript charts inside the document (PDFreactor).

**Note:** For a report whose length nobody knows until layout, these engines are the natural fit. pxml is
for pages a press will print.

### 3.4 react-pdf

**Positioning:** Both read like JSX. react-pdf builds PDFs inside your app; pxml builds files for a press.

**Lede:** @react-pdf/renderer is the popular way to make PDFs from React components, in the browser or on
Node. It is excellent for screen and office PDFs. Print shops ask for things its styles cannot express.

| Row | pxml | react-pdf |
|---|---|---|
| R1 You write | HTML/JSX-shaped markup and JSON; a document is data, not a program | JSX components with a CSS-like `StyleSheet` and flexbox (Yoga) layout; the full power of JavaScript and React |
| R2 Preview | SVG in the browser from the same layout; overprint not shown | `PDFViewer` shows the real PDF in the page, so the preview is the output |
| R3 Press colour | CMYK, spot with tints, overprint, trapping | Styles are RGB; CMYK only when drawing on a `<Canvas>`; spot colours not reachable from its API |
| R4 Trim and marks | Boxes, marks, folds, imposition | No bleed, crop or registration marks in its styling docs; its PDF writer has no TrimBox or BleedBox code |
| R5 PDF standards | PDF/X-1a, X-3, X-4 metadata, not validated | No PDF/X; the request for CMYK and PDF/X (#1399) has been open since July 2021 |
| R6 Strangers' files | Root confinement and counted budgets; no JavaScript | A document is a JavaScript program, so running someone's document runs their code; no sandbox documented |
| R7 Runs on, costs | macOS and Linux, plus Tectonic; MIT, free | npm, in the browser and on Node, Windows included; no external program; MIT, free |
| R8 Track record | v0.1, November 2026 | Since 2018; about 9.1 million npm downloads a week; 16.9k stars |

**Pick pxml when**
- The PDF goes to a printer that wants CMYK, spot colours, bleed, marks or a PDF/X output intent.
- Users upload documents and you cannot run their code.
- You want fine hyphenation control: patterns for 14 languages, exceptions and limits.

**Pick react-pdf when**
- The PDF is made inside a React app, in the browser, with no external program.
- RGB is fine: screen, email and office printing.
- You want Knuth-Plass paragraph breaking (pxml breaks lines first-fit).
- You need Windows, or the reach of a library with millions of weekly downloads.

**Note:** If your team writes React, pxml's syntax will feel close. The difference is the output: react-pdf
writes screen PDFs, pxml writes press files.

### 3.5 InDesign & DTP

**Positioning:** Designers draw pages in InDesign. pxml is for the pages a program should build.

**Lede:** InDesign, Affinity and Scribus are visual editors with proven prepress tools. When the same layout
has to be filled from data thousands of times, on your own servers, pxml's text source does that job.

| Row | pxml | InDesign, Affinity, Scribus |
|---|---|---|
| R1 You write | Text markup you can diff, review and generate | Visual editing; files are binary INDD (IDML as XML interchange), Affinity `.af`, Scribus SLA (XML) |
| R2 Preview | SVG in the browser from the same layout; overprint not shown | The same app draws the screen and the PDF; InDesign and Scribus preview separations, and InDesign shows overprint on screen. InDesign Server has no screen: you render a proof |
| R3 Press colour | CMYK, spot with tints, overprint, trapping | CMYK, spot and overprint in all three; Affinity has PANTONE support, Scribus 400+ spot palettes |
| R4 Trim and marks | Boxes, marks, folds, imposition | Bleed and printer's marks in all three; Scribus adds registration marks to each separation. InDesign's exact mark list not checked |
| R5 PDF standards | PDF/X-1a, X-3, X-4 metadata; strict sign-off goes to preflight tools | PDF/X export in all three (Affinity and Scribus: X-1a, X-3, X-4), trusted by print shops |
| R6 Strangers' files | Root confinement, counted budgets, script language without I/O | No published model for untrusted files that we found. Scribus scripts are full Python; Affinity scripts carry the permissions their author chose |
| R7 Runs on, costs | One binary on your own Linux servers or in containers; MIT, free | InDesign US$22.99 a month; InDesign Server US$2,100 to US$13,500 a year per server, Windows Server and macOS (hosted InDesign APIs run on Adobe's cloud); Affinity free with a Canva account, desktop only; Scribus free (GPL), batch runs through `-g -py` |
| R8 Track record | v0.1, November 2026 | InDesign since 1999, Server since 2005, Scribus since 2001; Affinity became one free app in October 2025 |

**Pick pxml when**
- Pages are built from data in CI, on your own Linux servers or in containers.
- You want the layout in git, where changes are diffs and reviews.
- You render documents other people send you.
- You would rather not license each server.

**Pick them when**
- A designer lays out the page by eye.
- You need separations and overprint previewed on screen.
- You want the prepress workflow every print shop knows, with its templates, plug-ins and trained staff.
- You work on Windows or iPad.

**Note:** pxml leaves strict PDF/X sign-off to Acrobat Preflight or pdfToolbox; InDesign's export is the
industry default.

### 3.6 Template APIs

**Positioning:** They give non-designers a template editor. pxml gives developers a print file they own.

**Lede:** Canva, CHILI GraFx, Polotno, CE.SDK, Templated and Bannerbear fill branded templates from data
through an editor or an API, and some of them now write PDF/X. pxml is a text source and a binary you run
yourself, with no render quota.

| Row | pxml | Template platforms |
|---|---|---|
| R1 You write | A text file you diff and review; flowing text, tables across pages, data logic in the document | Templates made in a visual editor, filled through variables or JSON; fixed designed pages. Flowing multi-page text is not described in their docs |
| R2 Preview | SVG in the browser from the same layout; overprint not shown | The editor canvas. Polotno's raster export matches it, its vector PDF "may differ slightly"; CE.SDK says one engine renders everywhere (vendor claim); Canva edits in RGB and converts to "the closest possible CMYK match" at print |
| R3 Press colour | CMYK, spot with tints, overprint on any element in a CMYK or spot colour | Polotno and CE.SDK: CMYK, spot separations and overprint (CE.SDK: spot colours only). CHILI: CMYK, spot inks kept, overprint per element. Templated and Bannerbear: a CMYK switch; spot and overprint not documented. Canva: CMYK PDF on paid plans; spot and overprint not documented |
| R4 Trim and marks | Boxes, marks, folds, imposition | Polotno and CE.SDK: bleed, page boxes, crop marks (CE.SDK also registration). CHILI: bleed and crop marks. Canva: bleed fixed at 0.125 in, fixed crop marks. Bannerbear: crop marks on its print-sheet tool. Templated: not documented |
| R5 PDF standards | PDF/X metadata and ICC output intent; warns on transparency, does not flatten | Polotno: PDF/X-1a (flattened for you) and X-4. CE.SDK: X-1a, X-3, X-4 and a checker. CHILI: X-4 in its older Publisher docs, not confirmed for GraFx Studio. Canva: print-partner API only. Templated and Bannerbear: not documented |
| R6 Strangers' files | Runs on your machine; root confinement, counted budgets | Mostly SaaS: templates and data go to the vendor's servers. Polotno on Node can restrict which hosts it fetches from. No work or memory budgets documented |
| R7 Runs on, costs | Your own machine, offline; MIT, free, no quota | Canva Pro US$18 a month (Bulk Create needs a paid plan); CHILI from US$1,050 a month, 250 renders; Templated from US$29 a month, credits per page; Bannerbear from US$49 a month; Polotno and CE.SDK quoted per customer |
| R8 Track record | v0.1, November 2026 | CHILI since 2010 with named brand customers; Polotno since 2020; CE.SDK since 2021; Canva's user base is large (not measured here) |

**Pick pxml when**
- You want to own the pipeline: no per-render fees, no quota, nothing leaves your machine.
- The printer's spec goes past a CMYK switch: spot plates, overprint, registration marks, an output intent.
- Documents run to many pages, with flowing text and tables that split.
- The template should live in git, next to your code.

**Pick them when**
- Non-technical people edit templates in a browser.
- You also need images, video or social formats from the same template.
- You want brand governance, approvals and integrations (CHILI, Zapier-style connectors).
- You want PDF/X-1a flattening done for you (Polotno, CE.SDK); pxml only warns.

**Note:** Template platforms are built for people who should never see markup. pxml is built for developers
who want the print file as code.

---

## 4. Claims we must not make

Each line names the wrong claim, then the line to use instead. Source in brackets.

**About pxml**
1. "Open source" or "read the source on GitHub". The repository is private today. Say "MIT licensed".
   (`pxml.md` §10)
2. "Certified", "compliant" or "validated" PDF/X. Say "writes PDF/X metadata and an ICC output intent".
   (`pxml.md` §5)
3. "Static binary". Say "one binary, no runtime to install". (`pxml.md` §13)
4. "TeX-grade line breaking". pxml is first-fit. (`code-and-templates.md` §1)
5. "Pixel-identical preview" or "the preview is the PDF" without the exception. Say the positions match and
   overprint is not shown. (`pxml.md` §4)
6. "The whole build is bounded", "hard limits on time", "a sandbox". Say "the compiler stops at counted budgets";
   Tectonic is not counted. (`pxml.md` §8, §14 #10)
7. "Fast", or any speed number. No benchmark exists. (`pxml.md` §14 #31)
8. "pxml replaces TeX". Say "pxml writes the TeX for you". (`typesetters.md` §2)
9. CSV, database or Windows support, photo colour conversion, imposition with creep, PDF/A or PDF/UA. None
   exist. (`pxml.md` §5, §6, §9)
10. Any user count, customer or "trusted by". There are no public users yet. (`pxml.md` §1)
11. "Enough for a whole novel in three formats". The example is one chapter. (`pxml.md` §14 #22)

**About competitors**
12. "Typst can't do bleed, CMYK or spot colours". All three are in 0.15. (`typesetters.md` §1)
13. "Typst has no overprint" or "no output intent". Say "not in Typst's colour docs" and "no PDF/X in its docs";
    Typst writes the output intent PDF/A needs. (`typesetters.md` §1)
14. "ConTeXt has no sandbox", or any contrast on crop-mark colour. (`typesetters.md` §3)
15. Any HTML engine "can't do CMYK or PDF/X". Prince, WeasyPrint, AH Formatter, PDFreactor and Vivliostyle all
    have a PDF/X path. (`css-engines.md` guardrails)
16. "WeasyPrint can't do spot colours". Say "no spot plate without post-processing". Avoid "WeasyPrint has no
    JavaScript": only secondary sources say it. (`css-engines.md` §3)
17. "Paged.js is abandoned". Say "no stable release since July 2023". (`css-engines.md` §6)
18. "Certified" for any competitor's output. (`css-engines.md` verification)
19. "react-pdf has no CMYK". Say "styles are RGB; CMYK only on a Canvas". (`code-and-templates.md` §1)
20. "CE.SDK can't combine crop marks and bleed". Only its PDF/X exporter refuses. CE.SDK overprints spot colours.
    (`code-and-templates.md` §3)
21. Per-element overprint as a pxml win over CHILI. CHILI has it. Bannerbear PDFs are vector, not images.
    (`code-and-templates.md` §4, §6)
22. "Canva can't do spot, overprint, PDF/X, CMYK swatches or PANTONE". Say "not documented"; Brand Kit takes CMYK
    values. (`dtp.md` §4)
23. "Only pxml runs headless on Linux". InDesign APIs and Canva Connect are hosted APIs a Linux job can call.
    Say "self-hosted on Linux". (`dtp.md`)
24. "InDesign cannot export PDF/X-6", any InDesign Server version number, or "Scribus needs an X server". Say
    "batch recipes wrap Scribus in xvfb-run". Also not "Scribus has no data merge": say "relies on a third-party
    script". (`dtp.md` §1, §3)
25. Security bulletins as a headline. The InDesign and Scribus fixes are facts, but they belong in the sources,
    not in a punchline. (`dtp.md` §1, §3)
26. "Large user bases" or named customers for the HTML engines. Not sourced. (`css-engines.md`)

## 5. Sources footnote (shared, under the switcher)

Suggested text:

> Checked 29 November 2026 against each tool's own documentation, changelogs, package registries and source
> code. Prices are list prices before tax and change often. "Not documented" means we read the official pages
> and found nothing; it is not a claim that the feature is missing. pxml facts come from its reference manual
> at v0.1.1.

Per-option source links (shown under the footnote, or behind a "Sources" disclosure):

- **Typst:** typst.app/docs/changelog/0.15.0, typst.app/docs/reference/pdf, typst.app/docs/reference/visualize/color,
  github.com/typst/typst/issues/6012, typst.app/pricing
- **LaTeX & ConTeXt:** ctan.org/pkg/pdfx, ctan.org/pkg/colorspace, ctan.org/pkg/crop, github.com/contextgarden/context
  (lpdf-fmt, colo-ini, page-imp), TeX Live `texmf.cnf`, tectonic-typesetting.github.io
- **HTML to PDF:** princexml.com/doc (graphics, paged, prince-output, command-line), princexml.com/purchase,
  doc.courtbouillon.org/weasyprint (changelog, first_steps), github.com/Kozea/WeasyPrint/issues/2912,
  pdfreactor.com/product/doc_html/manual-ws.html, pdfreactor.com/pricing, antenna.co.jp/AHF/help/en/ahf-pdf.html,
  docraptor.com/documentation/api, pagedjs.org, registry.npmjs.org/pagedjs, docs.vivliostyle.org/en/cookbook/cmyk
- **react-pdf:** react-pdf.org/styling, github.com/diegomura/react-pdf/issues/1399, registry.npmjs.org/@react-pdf/renderer
- **InDesign & DTP:** adobe.com/products/indesignserver (faq, buying-guide), adobe.com/products/indesign/plans.html,
  developer.adobe.com/firefly-services/docs/indesign-apis, affinity.help/publisher2 (keyFeatures, publishPDFFiles),
  affinity.studio, Scribus doc/en/specs.html, scripterapi-PDFfile.html
- **Template APIs:** canva.com/help (bulk-create, cmyk-for-print, margins-bleed-crop-marks), canva.dev/docs/connect,
  docs.chiligrafx.com (output settings, overprint), chili-publish.com/grafx/pricing, polotno.com/docs/pdf-export,
  img.ly/docs/cesdk (for-printing, print-ready-pdf), templated.io/docs/renders/create, api.bannerbear.com/v5/openapi.json

Copy should re-check any price on the day the page ships; prices are the facts most likely to drift.

## 6. Hand-off notes

- **Copy:** cells above are factual and long on purpose. Trim each to fit a table cell (about 12 words), keep
  hedges such as "not documented" and "not validated", and keep the "pick them" lists generous. House style:
  plain British English, no hype (see the `junaid-copy` skill).
- **UX:** the switcher is one control inside `section#compare`; the section never becomes several sections. The
  default option (Typst) must be complete in the HTML without JavaScript. Row labels stay fixed while the values
  change, so a visitor can compare across options by switching.
- **UI:** six labels must fit at phone width (16px gutters, no horizontal page scroll); the table needs a narrow
  layout where each row stacks pxml over the competitor.
