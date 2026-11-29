# Compare section: copy deck

> **Superseded on 2026-11-29 by the copy pass in `decisions.md` ("copy pass").** The "HTML to PDF"
> option was split into Prince and WeasyPrint, and every string was rewritten as full sentences.
> `public/index.html` is now the source of the compare copy; this deck keeps the fact mapping in
> section 9, which still holds for every fact on the page.


Stage: copy. Written 2026-11-29 from `brief.md` and the five files in `research/`. Every string below is final
copy for `section#compare` unless it is marked as a note. British English, plain voice (`junaid-copy`, then a
`stop-slop` pass). The mapping from each fact to its research line is in section 9.

How to read the deck:

- Strings in `code` or in quotes are exact. Copy them as written, including capitals and full stops.
- `<strong>` marks the part of a heading the current page sets in bold, as the live headings do.
- Character counts are given for headings and ledes so UI can check line breaks. A centred lede is 72ch wide in
  `components.css`, so up to about 140 characters fits on two lines on a desktop.
- Cells are short on purpose. Hedges such as "not documented", "not validated" and "not found in the docs" are
  part of the fact. Do not cut them to save space.

---

## 1. Shared strings (do not change between options)

| Slot | String | Chars |
|---|---|---|
| Kicker | `Compare` | 7 |
| Heading (h2) | `How pxml compares with <strong>what you use now</strong>` | 39 |
| Lede | `Choose the tool you use now. Each comparison answers the same eight questions and says where the other tool is the better choice.` | 129 |
| Switcher label | `Compare pxml with` | 17 |
| pxml column header | `pxml` | 4 |
| List heading, pxml side | `pxml` + `<span>pick it when</span>` (the live pattern) | |
| Sources disclosure | `Sources` | 7 |

The kicker matches the nav item "Compare". It replaces the live kicker "pxml and Typst", which only fits one option.

### Switcher option labels

| # | Label | Column header | List heading, their side | Accessible name of the panel |
|---|---|---|---|---|
| 1 | `Typst` | `Typst` | `Typst` + `<span>pick it when</span>` | `pxml compared with Typst` |
| 2 | `LaTeX & ConTeXt` | `LaTeX & ConTeXt` | `LaTeX or ConTeXt` + `<span>pick one when</span>` | `pxml compared with LaTeX and ConTeXt` |
| 3 | `HTML to PDF` | `HTML engines` | `An HTML engine` + `<span>pick one when</span>` | `pxml compared with HTML-to-PDF engines` |
| 4 | `react-pdf` | `react-pdf` | `react-pdf` + `<span>pick it when</span>` | `pxml compared with react-pdf` |
| 5 | `InDesign & DTP` | `InDesign, Affinity, Scribus` | `A desktop editor` + `<span>pick one when</span>` | `pxml compared with InDesign, Affinity and Scribus` |
| 6 | `Canva & templates` | `Template tools` | `A template tool` + `<span>pick one when</span>` | `pxml compared with Canva and template tools` |

Typst is selected on load, and it is what a visitor without JavaScript sees.

### Row labels (fixed for every option)

Each row has a label and a one-line hint. UI decides whether the hint shows under the label or as help text.

| Row | Label | Hint |
|---|---|---|
| R1 | `What you write` | `The source format and how pages are built` |
| R2 | `Preview` | `Whether what you see is what prints` |
| R3 | `Press colour` | `CMYK, spot colours and overprint` |
| R4 | `Trim and marks` | `Bleed, page boxes, printer's marks and imposition` |
| R5 | `PDF standards` | `PDF/X for print, PDF/A for archives, PDF/UA for accessibility` |
| R6 | `Untrusted files` | `Building documents someone else wrote, such as uploads` |
| R7 | `Platforms and price` | `Where it runs, the licence and what it costs` |
| R8 | `Track record` | `How long it has been around and how widely it is used` |

---

## 2. Option 1: Typst (default)

**Positioning line (h3):** `Typst writes documents. <strong>pxml makes print.</strong>` (41 chars, the live heading)

**Lede:** `Typst is excellent for papers and reports, and now has bleed and spot colours. pxml is for designed pages that go to a press.` (125 chars)

| Row | pxml | Typst |
|---|---|---|
| What you write | HTML/JSX-style elements and JSON data. Designed pages; text can flow through frames. | Typst markup with code, set rules and show rules. Text flows; absolute placement is available. |
| Preview | An SVG preview from the same layout as the PDF. Overprint is not shown. | `typst watch` recompiles as you type. Its docs warn screen colour may differ from print. |
| Press colour | CMYK, spot colours with tints, overprint on any element, trapping by hand. | CMYK and spot colours (spot since 0.15). Overprint is not in its colour docs. |
| Trim and marks | Trim, bleed and art boxes; crop and registration marks; fold marks; imposition. | Bleed writes a TrimBox (since 0.15). Crop marks and imposition come from community packages. |
| PDF standards | Writes PDF/X-1a, X-3 or X-4 metadata and an output intent. Not validated. No PDF/A or PDF/UA. | PDF/A and PDF/UA-1. No PDF/X in its docs; the request for it is still open. |
| Untrusted files | Reads stay inside one folder. The compiler stops at counted limits on memory and work. | Reads stay inside the project root. Plugins run isolated. No limits found in its docs. |
| Platforms and price | macOS and Linux, plus Tectonic for the PDF. No Windows. MIT, free. | macOS, Linux and Windows. Apache-2.0, free. Web app free; Pro US$7.99 a month. |
| Track record | Version 0.1, first released 28 November 2026. One maintainer, no public users yet. | Since 2019. 57.5k GitHub stars, version 0.15.1 and a package registry. |

**pxml, pick it when**
- `You lay out posters, menus, labels and packaging.`
- `Your printer asks for overprint, printer's marks, imposition or a PDF/X output intent.`
- `Your team already writes HTML, JSX and SVG.`
- `You build documents from uploads and need counted limits on memory and work.`

**Typst, pick it when**
- `You write a thesis, a paper or a long report.`
- `You need PDF/A or PDF/UA, for archiving or accessibility.`
- `You want its packages and journal templates.`
- `You want to co-edit in a hosted web app with comments.`
- `You work on Windows.`

**Note:** `Both preview as you type. Typst added bleed and spot colours this year, and pxml still covers more of what a press asks for.`

### What changes from the live Typst copy

| Live string | Change | Why |
|---|---|---|
| `Your printer asks for bleed, CMYK and imposition.` | `Your printer asks for overprint, printer's marks, imposition or a PDF/X output intent.` | Typst 0.15 has bleed, CMYK and spot colours, so the old line implied a gap that is gone. |
| `Both compile fast and both preview as you type. Typst is built around flowing text. pxml is built around the printed page.` | The new note above. | No benchmark backs "fast". |
| `You render uploads and need hard limits on cost.` | `You build documents from uploads and need counted limits on memory and work.` | pxml counts memory and work. It has no clock of its own, and Tectonic is outside the limits. |
| `Sign-off needs a preview that matches the PDF.` | Removed. | Typst previews from the same compiler too, so the line is no longer a reason to pick pxml. |
| `You like Markdown-style markup with scripting.` | Removed. | Not in the research. The "What you write" row now says what Typst markup is. |
| `You need its packages and journal templates.` | `You want its packages and journal templates.` | Same fact, matched to the other "you want" lines. |
| `You want to co-edit in a hosted web app.` | `...with comments.` added | Comments are part of the hosted plan and help a reader see what co-editing means. |

---

## 3. Option 2: LaTeX & ConTeXt

**Positioning line (h3):** `pxml writes the TeX for you, <strong>with the press settings already in.</strong>` (64 chars)

**Lede:** `LaTeX and ConTeXt have set type for decades and cover more PDF standards. pxml lays out each page and hands the TeX to Tectonic.` (128 chars)

| Row | pxml | LaTeX & ConTeXt |
|---|---|---|
| What you write | HTML/JSX-style elements and JSON data. Designed pages; text can flow through frames. | TeX macros: LaTeX classes or ConTeXt setups, with Lua. Built around flowing text. |
| Preview | A browser preview from the same layout. No TeX run for each change. | The preview is the compiled PDF, so it matches print. Each change is a TeX run. |
| Press colour | CMYK, spot colours with tints, overprint and trapping by hand, from one set of elements. | LaTeX: spot and overprint through `colorspace` (XeTeX not listed). ConTeXt: spot, multitone and overprint built in. |
| Trim and marks | Trim, bleed and art boxes; crop and registration marks; fold marks; imposition. | LaTeX: crop marks from packages. ConTeXt: crop marks, trim and bleed boxes, many imposition schemes. |
| PDF standards | PDF/X-1a, X-3 or X-4 metadata and an output intent, not validated. No PDF/A or PDF/UA. | LaTeX (`pdfx`): PDF/X up to X-5, PDF/A and PDF/E. ConTeXt: PDF/X, PDF/A and PDF/UA. |
| Untrusted files | Reads stay inside one folder. The compiler stops at counted limits on memory and work. | TeX Live reads any file you can, and restricts writes and shell escape. ConTeXt has `--sandbox`. |
| Platforms and price | macOS and Linux, plus Tectonic for the PDF. No Windows. MIT, free. | Windows too. Free. A full TeX Live is 7 GB or more; Overleaf from £0. |
| Track record | Version 0.1, first released 28 November 2026. One maintainer, no public users yet. | Decades of use. Yearly TeX Live releases (latest 1 March 2026) and the CTAN archive. |

**pxml, pick it when**
- `You want spot colours, overprint, marks and imposition from one set of elements, instead of a mix of packages.`
- `You would rather write HTML-style markup and JSON than TeX macros.`
- `You want a browser preview that redraws without a TeX run.`
- `You build documents other people send you and want counted limits on memory and work.`

**LaTeX or ConTeXt, pick one when**
- `You need PDF/X-5, PDF/A, PDF/E or PDF/UA.`
- `You set maths, long books or journal papers and want decades of answers.`
- `You need multitone colour or ConTeXt's imposition schemes.`
- `You want to co-edit on Overleaf, or you work on Windows.`

**Note:** `pxml uses XeTeX through Tectonic for its PDF. If you already work in TeX, treat pxml as a front end for print jobs.`

---

## 4. Option 3: HTML to PDF

Tools in the group: Prince (and DocRaptor, which runs Prince as a service), WeasyPrint, PDFreactor, AH Formatter,
Paged.js and Vivliostyle. A cell names the tool when the tools differ.

**Positioning line (h3):** `HTML engines turn web pages into PDFs. <strong>pxml lays out pages for a press.</strong>` (71 chars)

**Lede:** `Prince, WeasyPrint, PDFreactor and the rest turn HTML and CSS into PDFs, and suit reports and books. pxml has its own markup, made for print.` (141 chars)

| Row | pxml | HTML engines |
|---|---|---|
| What you write | HTML-shaped markup, styled without CSS. Designed pages; text can flow through frames. | HTML and CSS paged media (AH Formatter also XSL-FO). Built around flowing text. |
| Preview | An SVG preview from the same layout; XeTeX draws the PDF. Overprint is not shown. | Paged.js and Vivliostyle print what the browser shows. For Prince and WeasyPrint, the PDF is the proof. |
| Press colour | CMYK, spot colours with tints, overprint and trapping by hand, at no cost. | Prince, AH, PDFreactor: CMYK, spot, overprint (PDFreactor from US$399 a month). WeasyPrint: CMYK; spot needs post-processing. |
| Trim and marks | Trim, bleed and art boxes; crop and registration marks; fold marks; imposition. | Crop marks and bleed in all. Not found in Prince, WeasyPrint or AH docs: trapping, fold marks, imposition. |
| PDF standards | PDF/X-1a, X-3 or X-4 metadata and an output intent, not validated. No PDF/A or PDF/UA. | Prince, AH, PDFreactor: PDF/X, PDF/A, PDF/UA; PDFreactor enforces PDF/X. WeasyPrint's are not guaranteed valid. |
| Untrusted files | Reads stay inside one folder. Counted limits stop at the same point on every machine. | WeasyPrint warns crafted files can loop forever. Prince has no memory limit option. PDFreactor uses timeouts. |
| Platforms and price | macOS and Linux, plus Tectonic for the PDF. No Windows. MIT, free. | Windows too. Prince US$3,800 a server; PDFreactor from US$199 a month; WeasyPrint and Paged.js free. |
| Track record | Version 0.1, first released 28 November 2026. One maintainer, no public users yet. | Prince since 2003, PDFreactor 2006, WeasyPrint 2011. Paged.js: no stable release since July 2023. |

**pxml, pick it when**
- `You lay out designed pages: labels, packaging, posters and cards.`
- `Your printer wants spot tints, overprint, trapping, fold marks or imposition, without a licence per server.`
- `You build documents other people wrote and want limits that stop at the same point on every machine.`

**An HTML engine, pick one when**
- `You already have HTML and CSS templates, and the web skills to match.`
- `You need PDF/A or PDF/UA, or PDF/X that the engine enforces (PDFreactor).`
- `You want the preview and the PDF from one renderer (Paged.js, Vivliostyle).`
- `You need Windows, a support contract, or JavaScript charts inside the document.`

**Note:** `For a report whose length nobody knows until layout, an HTML engine is the natural fit.`

---

## 5. Option 4: react-pdf

**Positioning line (h3):** `Both read like JSX, <strong>and pxml adds what a print shop asks for.</strong>` (61 chars)

**Lede:** `@react-pdf/renderer is the popular way to build PDFs from React components, in the browser or on Node. It suits screen and office PDFs.` (135 chars)

| Row | pxml | react-pdf |
|---|---|---|
| What you write | HTML/JSX-style markup and JSON data, with no JavaScript. | JSX components, a CSS-like `StyleSheet` and flexbox layout, with all of JavaScript. |
| Preview | An SVG preview from the same layout as the PDF. Overprint is not shown. | `PDFViewer` shows the real PDF in the page, so the preview is the output. |
| Press colour | CMYK, spot colours with tints, overprint on any element, trapping by hand. | Styles are RGB. CMYK only when drawing on a `Canvas`; no spot colours in its API. |
| Trim and marks | Trim, bleed and art boxes; crop and registration marks; fold marks; imposition. | No bleed or printer's marks in its styling docs, and no TrimBox in its PDF writer. |
| PDF standards | PDF/X-1a, X-3 or X-4 metadata and an output intent, not validated. | No PDF/X. The request for CMYK and PDF/X has been open since July 2021. |
| Untrusted files | Reads stay inside one folder. Counted limits on memory and work. No JavaScript to run. | A document is a JavaScript program, so building it runs its code. No sandbox documented. |
| Platforms and price | One binary for macOS and Linux, plus Tectonic for the PDF. MIT, free. | An npm package for the browser and Node, Windows included. MIT, free. |
| Track record | Version 0.1, first released 28 November 2026. One maintainer, no public users yet. | Since 2018. About 9.1 million npm downloads a week and 16.9k GitHub stars. |

**pxml, pick it when**
- `The PDF goes to a printer who wants CMYK, spot colours, bleed, marks or a PDF/X output intent.`
- `Users upload documents and you can't run their code.`
- `You want control over hyphenation: patterns for 14 languages, exceptions and limits.`

**react-pdf, pick it when**
- `You build the PDF inside a React app, in the browser, with no other program.`
- `RGB is fine: screen, email and office printing.`
- `You want Knuth-Plass paragraph breaking. pxml breaks lines first-fit.`
- `You need Windows, or a library with millions of weekly downloads.`

**Note:** `If your team writes React, pxml will look familiar. react-pdf makes PDFs for screens and offices; pxml makes them for a press.`

---

## 6. Option 5: InDesign & DTP

Tools in the group: Adobe InDesign, InDesign Server and Adobe's hosted InDesign APIs; Affinity (free, by Canva);
Scribus.

**Positioning line (h3):** `Designers draw pages in InDesign. <strong>pxml is for pages a program builds.</strong>` (69 chars)

**Lede:** `InDesign, Affinity and Scribus are visual editors with proven print tools. pxml is for layouts a program fills from data on your servers.` (137 chars)

| Row | pxml | InDesign, Affinity, Scribus |
|---|---|---|
| What you write | Text markup you can diff, review and generate from code. | Pages drawn by eye. InDesign saves binary INDD (IDML for XML), Affinity `.af`, Scribus XML. |
| Preview | An SVG preview from the same layout as the PDF. Overprint is not shown. | InDesign and Affinity draw screen and PDF in one app. InDesign previews separations and overprint; Scribus, separations. |
| Press colour | CMYK, spot colours with tints, overprint on any element, trapping by hand. | CMYK, spot colours and overprint in all three. Affinity has PANTONE; Scribus has 400+ spot palettes. |
| Trim and marks | Trim, bleed and art boxes; crop and registration marks; fold marks; imposition. | Bleed and printer's marks in all three. Scribus adds registration marks to each separation. |
| PDF standards | PDF/X-1a, X-3 or X-4 metadata and an output intent. Final sign-off goes to a preflight tool. | PDF/X export in all three. Affinity and Scribus offer X-1a, X-3 and X-4. |
| Untrusted files | Reads stay inside one folder; counted limits; a script language with no files, network or clock. | No published model for untrusted files that we found. Scribus scripts are full Python. |
| Platforms and price | One binary on your own Linux servers or in containers. MIT, free. | InDesign US$22.99 a month; InDesign Server US$2,100 to 13,500 a year per server. Affinity, Scribus free. |
| Track record | Version 0.1, first released 28 November 2026. One maintainer, no public users yet. | InDesign since 1999, Scribus since 2001. Affinity became one free app in October 2025. |

**pxml, pick it when**
- `Pages are built from data in CI, on your own Linux servers or in containers.`
- `You want the layout in git, where changes are diffs and reviews.`
- `You build documents other people send you.`
- `You would rather not pay for a licence on each server.`

**A desktop editor, pick one when**
- `A designer lays out the page by eye.`
- `You need separations and overprint previewed on screen.`
- `You want the tools print shops know, with templates, plug-ins and trained staff.`
- `You work on Windows or an iPad.`

**Note:** `pxml leaves strict PDF/X sign-off to Acrobat Preflight or pdfToolbox. InDesign's PDF/X export is the industry default.`

---

## 7. Option 6: Canva & templates

Tools in the group: Canva (Bulk Create and the Connect API), CHILI GraFx, Polotno SDK, IMG.LY CE.SDK, Templated
and Bannerbear.

**Positioning line (h3):** `Template tools give your team an editor. <strong>pxml gives developers a print file they own.</strong>` (85 chars)

**Lede:** `Canva, CHILI GraFx, Polotno and others fill branded templates from data, and some write PDF/X. pxml is a text file and a program you run.` (137 chars)

| Row | pxml | Template tools |
|---|---|---|
| What you write | A text file you diff and review. Text flows and tables split across pages. | Templates made in a visual editor, filled from variables or JSON. Fixed, designed pages. |
| Preview | An SVG preview from the same layout as the PDF. Overprint is not shown. | The editor canvas. Polotno's vector PDF "may differ slightly"; Canva converts RGB to CMYK at print. |
| Press colour | CMYK, spot colours with tints, overprint on any element in a CMYK or spot colour. | Polotno, CE.SDK, CHILI: CMYK, spot, overprint (CE.SDK overprints spot only). Canva, Templated, Bannerbear: CMYK; spot not documented. |
| Trim and marks | Trim, bleed and art boxes; crop and registration marks; fold marks; imposition. | Polotno, CE.SDK, CHILI: bleed and crop marks. Canva: bleed fixed at 0.125 in. Templated: not documented. |
| PDF standards | PDF/X metadata and an output intent. Warns about transparency; does not flatten it. | Polotno: PDF/X-1a and X-4. CE.SDK: X-1a, X-3 and X-4. Canva's editor, Templated, Bannerbear: not documented. |
| Untrusted files | Runs on your own machine. Reads stay inside one folder; counted limits. | Mostly hosted: templates and data go to the vendor's servers. No work or memory limits documented. |
| Platforms and price | Your own machine or container. MIT, free, no render quota. | Monthly: Canva Pro US$18; CHILI from US$1,050 for 250 renders; Bannerbear from US$49. |
| Track record | Version 0.1, first released 28 November 2026. One maintainer, no public users yet. | CHILI since 2010, Polotno since 2020, CE.SDK since 2021. |

**pxml, pick it when**
- `You want no per-render fees or quotas, and nothing leaving your machine.`
- `Your printer's spec goes past a CMYK switch: spot plates, overprint, registration marks, an output intent.`
- `Documents run to many pages, with flowing text and tables that split.`
- `The template should live in git, next to your code.`

**A template tool, pick one when**
- `People who don't write code edit templates in a browser.`
- `You also need images or video from the same template.`
- `You want brand controls, approvals and ready-made integrations (CHILI).`
- `You want PDF/X-1a flattening done for you (Polotno, CE.SDK). pxml only warns.`

**Note:** `Template tools suit people who never want to see markup. pxml suits developers who want the print file as code.`

---

## 8. Footnote and sources (shared, under the panel)

**Footnote:** `Checked on 29 November 2026 against each tool's own documentation, changelogs, package registries and source code. Prices are list prices before tax and change often. "Not documented" means we read the official pages and found nothing; it does not mean the feature is missing. pxml facts come from its reference manual and source code.`

**Sources disclosure** (label `Sources`). Show the list for the selected option, or all six. Link text is the
domain and path as written; each link goes to the `https://` address.

- **Typst:** typst.app/docs/changelog/0.15.0 · typst.app/docs/reference/pdf · typst.app/docs/reference/visualize/color · typst.app/docs/reference/layout/page · typst.app/docs/reference/foundations/path · github.com/typst/typst/issues/6012 · typst.app/pricing · github.com/typst/typst
- **LaTeX & ConTeXt:** ctan.org/pkg/pdfx · ctan.org/pkg/colorspace · ctan.org/pkg/crop · github.com/contextgarden/context · github.com/TeX-Live/texlive-source (kpathsea texmf.cnf) · tug.org/texlive · tectonic-typesetting.github.io · overleaf.com/user/subscription/plans
- **HTML to PDF:** princexml.com/doc · princexml.com/purchase · doc.courtbouillon.org/weasyprint · github.com/Kozea/WeasyPrint/issues/2912 · pdfreactor.com/product/doc_html/manual-ws.html · pdfreactor.com/pricing · antenna.co.jp/AHF/help/en/ahf-pdf.html · pagedjs.org · registry.npmjs.org/pagedjs · docs.vivliostyle.org/en/cookbook/cmyk
- **react-pdf:** react-pdf.org/styling · github.com/diegomura/react-pdf · github.com/diegomura/react-pdf/issues/1399 · registry.npmjs.org/@react-pdf/renderer · api.npmjs.org/downloads/point/last-week/@react-pdf/renderer
- **InDesign & DTP:** adobe.com/products/indesign/plans.html · adobe.com/products/indesignserver/buying-guide.html · adobe.com/products/indesignserver/faq.html · developer.adobe.com/firefly-services/docs/indesign-apis · affinity.help/publisher2 (key features, publishing PDF files) · affinity.studio · github.com/scribusproject/scribus (doc/en/specs.html, scripterapi-PDFfile.html)
- **Canva & templates:** canva.com/help/cmyk-for-print · canva.com/help (bulk create, margins, bleed and crop marks) · canva.dev/docs/connect · docs.chiligrafx.com · chili-publish.com/grafx/pricing · polotno.com/docs/pdf-export · img.ly/docs/cesdk · templated.io/docs/renders/create · api.bannerbear.com/v5/openapi.json

Before the page ships, re-check every price on the vendor's own page. Prices are the facts most likely to drift.

---

## 9. Fact mapping

Every factual statement in sections 1 to 8, mapped to the research line that verifies it. Paths are relative to
`docs/compare/research/`. "pxml column" facts repeat across options and are mapped once.

### 9.1 pxml column (all options)

| Statement | Source |
|---|---|
| HTML/JSX-style elements, `{expressions}`, components | `pxml.md:41-48` |
| Styled by attributes and named styles, not CSS | `pxml.md:45-46` |
| JSON data | `pxml.md:138-140` |
| Designed pages; text can flow through frames | `pxml.md:61-69` |
| Tables split across pages | `pxml.md:77` |
| SVG preview from the same layout as the PDF | `pxml.md:85-87`, `pxml.md:17-21` |
| XeTeX draws the PDF; overprint is not shown in the preview | `pxml.md:88-90` |
| Preview needs no TeX run (the preview needs nothing; the PDF needs Tectonic) | `pxml.md:247-248` |
| Preview redraws as you type (playground) | `pxml.md:105` |
| CMYK, spot colours with tints, overprint on any element | `pxml.md:111-113` |
| Trapping by hand | `pxml.md:126`, `pxml.md:257` |
| Trim, bleed and art boxes on every page | `pxml.md:114-115` |
| Crop and registration marks, fold marks | `pxml.md:116-117` |
| Imposition (booklet, signatures, step and repeat, work and tumble; no creep) | `pxml.md:125` |
| PDF/X-1a, X-3, X-4 metadata and ICC output intent | `pxml.md:119-120` |
| Not validated; strict sign-off to Acrobat Preflight or pdfToolbox | `pxml.md:121`, `pxml.md:254-255` |
| Warns about transparency, does not flatten it | `code-and-templates.md:22` |
| No PDF/A or PDF/UA | `typesetters.md:125-126`, `css-engines.md:680` |
| Reads stay inside one folder (`--root`) | `pxml.md:168-170` |
| Counted limits on memory and work; same stop point on every machine | `pxml.md:175-178` |
| Tectonic is outside the limits | `pxml.md:188-190` |
| Script language: no JavaScript, no files or clock | `pxml.md:155-158` |
| Script language: no network | `css-engines.md:519-520` |
| One binary for macOS and Linux; no Windows | `pxml.md:197-198`, `pxml.md:209`, `pxml.md:282-285` |
| Plus Tectonic for the PDF | `pxml.md:206-208` |
| Containers (Docker image with Tectonic inside) | `pxml.md:201-203` |
| MIT, free | `pxml.md:220` |
| No render quota (a binary you run yourself, no paid tier) | `pxml.md:220`, `pxml.md:197-198` |
| Version 0.1, first released 28 November 2026 | `pxml.md:229` |
| One maintainer, no public users yet | `pxml.md:35-37`, `pxml.md:246` |
| Hyphenation patterns for 14 languages, exceptions, limits | `pxml.md:72-73` |
| Breaks lines first-fit | `code-and-templates.md:106-110` |
| Posters, menus, labels, packaging (Typst "pick pxml") | `pxml.md:22-26` |

### 9.2 Typst

| Statement | Source |
|---|---|
| For papers and reports (academic and technical writing) | `typesetters.md:47-51` |
| Bleed since 0.15; TrimBox when bleed is set | `typesetters.md:81-82` |
| Spot colours since 0.15; CMYK | `typesetters.md:77`, `typesetters.md:79` |
| Overprint not in its colour docs | `typesetters.md:80` |
| Markup with `#` code, set and show rules | `typesetters.md:59-60` |
| Text flows; absolute placement available (our reading) | `typesetters.md:62-65` |
| `typst watch` recompiles; screen colour may differ from print | `typesetters.md:67-71` |
| Crop marks and imposition from community packages (markly, sheetwise) | `typesetters.md:83-84` |
| PDF/A and PDF/UA-1; no PDF/X in its docs; request #6012 open | `typesetters.md:85` |
| Reads confined to the project root | `typesetters.md:102-105` |
| Plugins run isolated | `typesetters.md:98-100` |
| No limits found in its docs | `typesetters.md:105-106` |
| macOS, Linux and Windows | `typesetters.md:108-109` |
| Apache-2.0; web app free; Pro US$7.99 a month; comments in Pro | `typesetters.md:112-115` |
| Since 2019; 57.5k stars; 0.15.1; package registry | `typesetters.md:54`, `typesetters.md:118-120` |
| Packages and journal templates | `typesetters.md:124` |
| Hosted web app for co-editing | `typesetters.md:127-128` |
| "This year" for bleed and spot colours (0.15.0, 15 June 2026) | `typesetters.md:54-55` |
| pxml covers more of what a press asks for (overprint, boxes, marks, imposition, output intent) | `typesetters.md:132-142` |

### 9.3 LaTeX & ConTeXt

| Statement | Source |
|---|---|
| Decades of use | `typesetters.md:151-152`, `typesetters.md:205` |
| More PDF standards than pxml | `typesetters.md:168`, `typesetters.md:252` |
| pxml hands the TeX to Tectonic; "writes the TeX for you" | `typesetters.md:223-224`, `pxml.md:17-18` |
| TeX macros, Lua; flowing text (editorial) | `typesetters.md:155-159`, `typesetters.md:183`, `typesetters.md:242-244` |
| Editor shows the compiled PDF; each change is a TeX run (editorial) | `typesetters.md:161-162`, `typesetters.md:246` |
| `colorspace`: spot and overprint; XeTeX not listed | `typesetters.md:171` |
| ConTeXt: CMYK, spot, multitone, overprint | `typesetters.md:253-254` |
| LaTeX crop marks from packages | `typesetters.md:170` |
| ConTeXt crop marks, TrimBox and BleedBox, imposition schemes | `typesetters.md:256-258` |
| `pdfx`: PDF/X up to X-5, PDF/A, PDF/E | `typesetters.md:168` |
| ConTeXt: PDF/X, PDF/A, PDF/UA | `typesetters.md:252` |
| TeX Live reads any file, restricts writes and shell escape | `typesetters.md:185-189` |
| ConTeXt `--sandbox` | `typesetters.md:267-272` |
| Windows; Overleaf from £0 | `typesetters.md:199-200`, `typesetters.md:212-213` |
| Free | `typesetters.md:203`, `typesetters.md:276` |
| Full TeX Live 7 GB or more | `typesetters.md:195` |
| TeX Live 2026 on 1 March 2026; yearly releases; CTAN | `typesetters.md:152`, `typesetters.md:205` |
| Maths, long books, journal papers; decades of answers | `typesetters.md:210-211` |
| Multitone and imposition schemes | `typesetters.md:283` |
| pxml uses XeTeX through Tectonic | `typesetters.md:223-224` |

### 9.4 HTML to PDF

| Statement | Source |
|---|---|
| Suit reports and books (flowing text of unknown length) | `css-engines.md:15-17` |
| HTML and CSS paged media; AH Formatter also XSL-FO | `css-engines.md:15`, `css-engines.md:365` |
| Paged.js and Vivliostyle: browser is the renderer | `css-engines.md:549-554`, `css-engines.md:620-622` |
| Prince and WeasyPrint: PDF is the proof | `css-engines.md:271-273`, `css-engines.md:681` |
| Prince, AH Formatter, PDFreactor: CMYK, spot, overprint | `css-engines.md:681`, `css-engines.md:684-685` |
| PDFreactor print features from US$399 a month | `css-engines.md:502`, `css-engines.md:518-519` |
| WeasyPrint: CMYK; no spot plate without post-processing | `css-engines.md:276`, `css-engines.md:289-293`, `css-engines.md:708-710` |
| Crop marks and bleed in all of them | `css-engines.md:104`, `css-engines.md:200`, `css-engines.md:268`, `css-engines.md:388`, `css-engines.md:472`, `css-engines.md:557`, `css-engines.md:626` |
| Trapping, fold marks, imposition not found (Prince, WeasyPrint, AH) | `css-engines.md:172-173`, `css-engines.md:346-348`, `css-engines.md:433-434` |
| PDF/X, PDF/A, PDF/UA (Prince, AH, PDFreactor); PDFreactor enforces | `css-engines.md:109`, `css-engines.md:383`, `css-engines.md:463`, `css-engines.md:705-707` |
| WeasyPrint: not guaranteed valid | `css-engines.md:283-288` |
| WeasyPrint: crafted files can loop forever | `css-engines.md:315-319` |
| Prince: no memory limit option | `css-engines.md:169` |
| PDFreactor: timeouts | `css-engines.md:492`, `css-engines.md:522-523` |
| Windows | `css-engines.md:239`, `css-engines.md:327`, `css-engines.md:410`, `css-engines.md:515` |
| Prince US$3,800 a server; support contract (server support US$950) | `css-engines.md:142-143` |
| PDFreactor from US$199 a month | `css-engines.md:685` |
| WeasyPrint and Paged.js free | `css-engines.md:331`, `css-engines.md:581` |
| Prince 2003, PDFreactor 2006, WeasyPrint 2011 | `css-engines.md:69`, `css-engines.md:509`, `css-engines.md:254` |
| Paged.js no stable release since July 2023 | `css-engines.md:584`, `css-engines.md:711` |
| JavaScript charts in the document (PDFreactor runs JS by default) | `css-engines.md:685` |
| PDF/X the engine enforces (PDFreactor) | `css-engines.md:463`, `css-engines.md:514` |

### 9.5 react-pdf

| Statement | Source |
|---|---|
| Popular; about 9.1 million npm downloads a week | `code-and-templates.md:38-39` |
| React components, browser or Node | `code-and-templates.md:37`, `code-and-templates.md:89` |
| JSX, CSS-like `StyleSheet`, flexbox (Yoga) | `code-and-templates.md:43-48` |
| All of JavaScript | `code-and-templates.md:83` |
| `PDFViewer` shows the real PDF | `code-and-templates.md:50-52` |
| Styles are RGB; CMYK only on a `Canvas`; spot not reachable | `code-and-templates.md:66-71` |
| No bleed or marks in styling docs; no TrimBox in pdfkit | `code-and-templates.md:77-78`, `code-and-templates.md:59-61` |
| No PDF/X; issue #1399 open since July 2021 | `code-and-templates.md:59-61`, `code-and-templates.md:74-76` |
| A document is a JavaScript program; no sandbox documented | `code-and-templates.md:85-87` |
| npm, Windows wherever Node runs, MIT, free | `code-and-templates.md:89-91`, `code-and-templates.md:96-97` |
| Since 2018; 16.9k stars | `code-and-templates.md:93-94` |
| Knuth-Plass in react-pdf; pxml first-fit | `code-and-templates.md:106-110` |
| Suits screen and office PDFs (RGB styles) | `code-and-templates.md:66-69` |

### 9.6 InDesign & DTP

| Statement | Source |
|---|---|
| Visual editors; automation added afterwards | `dtp.md:16-17` |
| Proven print tools | `dtp.md:196-198` |
| INDD binary, IDML XML | `dtp.md:86` |
| Affinity `.af` | `dtp.md:234` |
| Scribus SLA is XML | `dtp.md:341` |
| Same app draws screen and PDF | `dtp.md:100-101`, `dtp.md:532` |
| InDesign separations and overprint on screen | `dtp.md:117-118`, `dtp.md:200` |
| Scribus separation preview | `dtp.md:351` |
| CMYK, spot, overprint in all three | `dtp.md:108-116`, `dtp.md:248-251`, `dtp.md:356-357` |
| Affinity PANTONE | `dtp.md:248-249` |
| Scribus 400+ spot palettes | `dtp.md:357` |
| Bleed and printer's marks in all three | `dtp.md:119-121`, `dtp.md:250-251`, `dtp.md:359` |
| Scribus registration marks on each separation | `dtp.md:359-361` |
| PDF/X export in all three; Affinity and Scribus X-1a, X-3, X-4 | `dtp.md:109-111`, `dtp.md:250`, `dtp.md:357` |
| No published untrusted-file model found | `dtp.md:151`, `dtp.md:286`, `dtp.md:390-392` |
| Scribus scripts are full Python | `dtp.md:376-377` |
| InDesign US$22.99 a month | `dtp.md:177` |
| InDesign Server US$2,100 to US$13,500 a year per server | `dtp.md:180-182` |
| Affinity free; Scribus free | `dtp.md:221`, `dtp.md:295`, `dtp.md:399-400` |
| InDesign 1999, Scribus 2001, Affinity one free app October 2025 | `dtp.md:66`, `dtp.md:331`, `dtp.md:221` |
| Templates, plug-ins, trained staff | `dtp.md:199` |
| Windows or iPad | `dtp.md:228`, `dtp.md:289`, `dtp.md:316` |
| Self-hosted Linux (InDesign Server is Windows Server and macOS) | `dtp.md:166`, `dtp.md:538` |
| InDesign's PDF/X export is the industry default | `dtp.md:191-192` |

### 9.7 Canva & templates

| Statement | Source |
|---|---|
| Fill branded templates from data | `code-and-templates.md:454`, `code-and-templates.md:463`, `dtp.md:469` |
| Some write PDF/X (Polotno, CE.SDK) | `code-and-templates.md:139`, `code-and-templates.md:223-224` |
| Visual editor, variables or JSON, fixed pages | `code-and-templates.md:454-455` |
| Flowing multi-page text not described | `code-and-templates.md:127-128`, `code-and-templates.md:198` |
| Polotno vector PDF "may differ slightly" | `code-and-templates.md:130-132` |
| Canva converts RGB to CMYK at print | `dtp.md:441` |
| Polotno: CMYK, spot, overprint | `code-and-templates.md:142-145` |
| CE.SDK: CMYK, spot; overprints spot colours only | `code-and-templates.md:208-210`, `code-and-templates.md:214-222` |
| CHILI: CMYK, spot kept, overprint per element | `code-and-templates.md:295-305` |
| Canva, Templated, Bannerbear CMYK; spot not documented | `dtp.md:461-463`, `dtp.md:500`, `code-and-templates.md:364-365`, `code-and-templates.md:414`, `code-and-templates.md:458` |
| Polotno, CE.SDK, CHILI bleed and crop marks | `code-and-templates.md:146`, `code-and-templates.md:209-213`, `code-and-templates.md:290`, `code-and-templates.md:295` |
| Canva bleed fixed at 0.125 in | `dtp.md:448` |
| Templated marks not documented | `code-and-templates.md:364-365`, `code-and-templates.md:468-469` |
| Polotno PDF/X-1a and X-4; CE.SDK X-1a, X-3, X-4 | `code-and-templates.md:139`, `code-and-templates.md:223-224` |
| Canva editor, Templated, Bannerbear PDF/X not documented | `dtp.md:461-463`, `code-and-templates.md:462`, `code-and-templates.md:418` |
| Mostly hosted; no work or memory limits documented | `code-and-templates.md:464`, `code-and-templates.md:160-161`, `code-and-templates.md:323` |
| Canva Pro US$18 a month | `dtp.md:429` |
| CHILI from US$1,050 a month, 250 renders | `code-and-templates.md:329-330` |
| Bannerbear from US$49 a month | `code-and-templates.md:433` |
| CHILI 2010, Polotno 2020, CE.SDK 2021 | `code-and-templates.md:276`, `code-and-templates.md:172`, `code-and-templates.md:252` |
| Images or video from the same template | `code-and-templates.md:117`, `code-and-templates.md:337`, `code-and-templates.md:385`, `code-and-templates.md:439` |
| Brand controls, approvals, integrations (CHILI) | `code-and-templates.md:336-337` |
| PDF/X-1a flattening done for you (Polotno, CE.SDK) | `code-and-templates.md:177`, `code-and-templates.md:258` |
| Registration marks (pxml has them; CE.SDK also does) | `pxml.md:116`, `code-and-templates.md:226` |

### 9.8 Footnote

| Statement | Source |
|---|---|
| pxml facts from its reference manual and source code | `pxml.md:3-11` |
| Checked 29 November 2026 | every research file's "(checked 2026-11-29)" lines |
| "Not documented" means read and found nothing | `css-engines.md:7-9`, `brief.md:365-367` |
