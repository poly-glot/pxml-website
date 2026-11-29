# Code-to-PDF libraries and template platforms, compared with pxml

Research for the landing-page compare switcher. Six tools: @react-pdf/renderer, Polotno SDK, IMG.LY CE.SDK,
CHILI GraFx, Templated.io and Bannerbear. All checks were made on 2026-11-29. Every claim has a source. Anything
without a source is marked **UNVERIFIED**. Vendor marketing pages are labelled as such. Official docs, API schemas,
package registries and package source come first.

## The pxml baseline (for the "beats / loses" lines)

Sourced from the pxml repo itself (`/Users/junaidahmed/Desktop/projects/pxml/README.md` and
`/Users/junaidahmed/Desktop/projects/pxml/docs/REFERENCE.md`, read 2026-11-29):

- PML is HTML/JSX-flavoured markup. One layout pass writes a Tectonic (XeTeX + TikZ) project for the PDF and a
  `preview.html` (one SVG per page). The preview is built from the same layout pass, but the PDF is drawn by XeTeX and
  not by the browser. The preview cannot show overprint; it only tags the element (REFERENCE.md §1, Colours, line 292).
  REFUTED (section number: "Colours", overprint, trapping, `<output>` and `<impose>` sit in §1 "Document shape", not §2;
  REFERENCE.md lines 168, 201, 259-298) and corrected.
- Print: TrimBox/BleedBox/ArtBox on every page, crop and registration marks (registration in `/Separation /All`), fold
  marks, CMYK and `<spot>` separations with tints, `overprint="true"` (`/OP /op /OPM 1`), trapping, `<output>` with an ICC
  OutputIntent and `GTS_PDFXVersion`, `convert="cmyk"` to remove DeviceRGB from vector content, step-and-repeat
  imposition (REFERENCE.md §1, §2, §6).
- PDF/X-1a and X-3 **warn** on live transparency; pxml does not flatten it for you (REFERENCE.md §6). pxml does not
  convert photos to CMYK either; you convert them yourself with a profile pair (REFERENCE.md, `<output>`).
- Data: `<data>` JSON, `--data name=file`, `<for each>`, `<if>`, components, and `<script>` in pxml's own small
  language with no file, network, process, clock or random built-ins (REFERENCE.md §3, §7).
- Untrusted documents: one reader confines every file to `--root`, symlink escapes refused, size limits per file
  kind, entity limits, no external entities, a `--work-max` work budget, `--no-system-files` (REFERENCE.md §7).
- Deployment: one Zig binary built from `std` only, plus Tectonic for the PDF step. macOS and Linux; Windows is not
  supported (README.md). MIT licence.
- No visual drag-and-drop editor. There is a browser playground with source beside a live preview (README.md).
- Maturity: young. Release 0.1.1 is in the git log; the tools below have years of releases and large user bases.

---

## 1. @react-pdf/renderer

**What it is, who uses it.** A React renderer that builds PDFs from JSX, in the browser and on Node. MIT, by Diego
Muracciole. https://github.com/diegomura/react-pdf (checked 2026-11-29). 9,107,881 npm downloads in the week
2026-11-22 to 2026-11-28 (https://api.npmjs.org/downloads/point/last-week/@react-pdf/renderer, checked 2026-11-29).
Typical users are app developers making invoices, reports and tickets. The use-case list is **UNVERIFIED** (no
official user list).

**Input language.** JSX components (`Document`, `Page`, `View`, `Text`, `Image`, SVG primitives) styled with a
CSS-like `StyleSheet`. https://react-pdf.org/styling (checked 2026-11-29).

**Layout model.** Flowing, flexbox-based layout. `@react-pdf/layout` depends on `yoga-layout` ^3.2.1 (package.json of
`@react-pdf/layout`, from https://registry.npmjs.org/@react-pdf/layout/latest, checked 2026-11-29). Units: pt
(default), in, mm, cm, %, vw, vh; there is page wrapping. https://react-pdf.org/styling (checked 2026-11-29).

**Preview fidelity.** The `PDFViewer` component shows the generated PDF itself in the DOM, so what you see is the
real output. That makes it a PDF viewer, not a separate preview engine. https://github.com/diegomura/react-pdf README
(checked 2026-11-29).

**Print production.**
- Writes PDFs through `pdfkit` 0.21.0 (dependency of `@react-pdf/renderer` 4.9.2,
  https://registry.npmjs.org/@react-pdf/renderer/latest, checked 2026-11-29).
- PDFKit itself can do DeviceCMYK colours (four-number arrays) and named Separation spot colours through
  `addSpotColor(name, C, M, Y, K)` (pdfkit 0.21.0 source, `js/pdfkit.js`, `class SpotColor` and `addSpotColor`, tarball
  from https://registry.npmjs.org/pdfkit/0.21.0, read 2026-11-29). Its only OutputIntent is the sRGB `GTS_PDFA1`
  intent for PDF/A; the source has no PDF/X, TrimBox, BleedBox or overprint code (same file, grep for `PDF/X`,
  `TrimBox`, `BleedBox`, `OP`; read 2026-11-29).
- ~~react-pdf does **not** pass CMYK through.~~ REFUTED (too broad: the documented `<Canvas paint>` painter passes
  `fillColor`/`strokeColor` straight to pdfkit, and pdfkit writes a four-number array as DeviceCMYK; `painter` in
  `@react-pdf/render` 4.7.2 `lib/index.js` lines 1795-1824, pdfkit 0.21.0 `_normalizeColor`/`_getColorSpace`, read
  2026-11-29; painter methods listed at https://react-pdf.org/docs/v4/components/canvas, checked 2026-11-29).
  Corrected: react-pdf's **styles** do not carry CMYK. The stylesheet turns `rgb()`/`hsl()` into hex and leaves other
  strings as they are (`transformColor` in `@react-pdf/stylesheet` 6.3.4, `lib/index.js` line 99), so `View`, `Text`
  and SVG `fill` take RGB only (an array `fill` reaches `transformColor`, which calls `.trim()` on it). CMYK is
  reachable only by drawing on a `<Canvas>` with `painter.fillColor([c, m, y, k])`. Spot colours are not reachable:
  the painter has no `addSpotColor`, and the `render`, `layout`, `renderer` and `stylesheet` packages contain no
  `cmyk`, `spotColor` or `addSpot` string (grep of the published tarballs, 2026-11-29).
- The v2 announcement listed "Rgb, rgba and cmyk color" under new styles
  (https://react-pdf.org/blog/announcing-react-pdf-v2, checked 2026-11-29). The current source does not show it (above).
- Issue #1399 "Color profile management" (CMYK output, PDF/X-1a requested) has been open since 7 July 2021 with no
  maintainer reply. One commenter converts the output with Ghostscript as a workaround.
  https://github.com/diegomura/react-pdf/issues/1399 (checked 2026-11-29).
- No bleed, crop marks or registration marks in react-pdf's styling docs (https://react-pdf.org/styling, checked
  2026-11-29). No documented feature found; treat as absent until shown otherwise.

**Data and VDP.** Data is whatever your JavaScript passes in as props. There is no template or merge layer of its own
(follows from the authoring model; no VDP feature documented at https://react-pdf.org, **UNVERIFIED** as a negative).

**Scripting.** Full JavaScript and React.

**Untrusted documents.** A react-pdf document is a JavaScript program, so running someone else's document means
running their code. No sandbox or resource limit is documented (**UNVERIFIED** negative; none found in the README or
styling docs).

**Deployment.** npm library for browsers and Node. https://github.com/diegomura/react-pdf (checked 2026-11-29).

**Licence and price.** MIT, free. https://registry.npmjs.org/@react-pdf/renderer/latest (checked 2026-11-29).

**Maturity.** First published 2018-08-04; 172 versions; latest 4.9.2 on 2026-11-26; 16.9k GitHub stars.
https://registry.npmjs.org/@react-pdf/renderer and https://github.com/diegomura/react-pdf (checked 2026-11-29).

**Where it clearly beats pxml.** Huge adoption and ecosystem; you write React, which most web teams already know; it
runs in the browser with no external program; Windows works wherever Node does; MIT and mature.

**Where pxml clearly beats it.** Press output: CMYK on every element, spot separations, overprint, bleed,
Trim/Bleed/Art boxes, crop and registration marks, ICC output intents and PDF/X metadata are in pxml (REFERENCE.md §1,
§2, §6). react-pdf exposes none of these except CMYK, and that only on a `<Canvas>` (source above). pxml's documents
are data, not programs, and run under file-root confinement and a work budget (REFERENCE.md §7). pxml has more
built-in hyphenation control: 15 pattern languages, per-element `lang`, exception lists and `hyphenate-limit-chars`
(REFERENCE.md §2, lines 453-460).

~~pxml has TeX-grade line breaking~~ REFUTED (pxml breaks lines first-fit: "First-fit line breaking. Each line takes
as many tokens as fit", `/Users/junaidahmed/Desktop/projects/pxml/src/layout.zig:2619`; react-pdf's
`@react-pdf/textkit` 7.1.0 ships "Knuth and Plass line breaking algorithm in JavaScript", `lib/index.js` line 2384,
read 2026-11-29). Corrected: on paragraph line breaking react-pdf is the closer of the two to TeX. Only pxml's
hyphenation patterns are TeX's (Liang patterns, REFERENCE.md line 454). Do not use "TeX-grade line breaking" in copy.

---

## 2. Polotno SDK

**What it is, who uses it.** A commercial JavaScript SDK that embeds a Canva-like design editor and renders designs
from templates and data to PNG, PDF and video in the browser or on a server.
https://registry.npmjs.org/polotno/latest (checked 2026-11-29). The vendor claims 100,000+ creators and 300+
businesses, with Expedia, Unbounce, LovePop, PostGrid and Predis.ai shown (vendor marketing,
https://polotno.com/sdk/product/pdf, checked 2026-11-29).

**Input language.** A design JSON produced by the visual editor (or by code), with `{{name}}` template variables.
https://polotno.com/docs/dynamic-template-variables (checked 2026-11-29).

**Layout model.** Designed fixed pages: elements are placed on a canvas (Konva; `konva` and `react-konva` are
dependencies of `polotno` 4.24.0, https://registry.npmjs.org/polotno/latest, checked 2026-11-29). Text boxes take
`textOverflow` `'resize'`, `'ellipsis'` or `'fit'`. https://polotno.com/docs/pdf-export (checked 2026-11-29). Long
flowing text across pages is not described in these docs (**UNVERIFIED**).

**Preview fidelity.** Two export paths. The raster path (`store.saveAsPDF()`, or `polotno-node`) renders each page as
an image and matches the canvas ("Identical to canvas"). The vector path (`@polotno/pdf-export`) is a separate writer;
its "Visual fidelity" cell reads "May differ slightly (font shaping, effects)". https://polotno.com/docs/pdf-export
(checked 2026-11-29). (Quote corrected to the page's exact table wording; the meaning is unchanged.) The product page advises checking "font,
layout, and effect fidelity" on representative documents. https://polotno.com/sdk/product/pdf (checked 2026-11-29).
`polotno-node` 3.21.0 depends on Puppeteer and `@sparticuz/chromium`, i.e. headless Chromium
(https://registry.npmjs.org/polotno-node/latest, checked 2026-11-29).

**Print production** (all from https://polotno.com/docs/pdf-export, checked 2026-11-29):
- PDF/X-4 (`pdfx: 'x-4'`, transparency kept) and PDF/X-1a (`pdfx: 'x-1a'`, transparent pages become CMYK raster images
  at `pdfxRasterDpi`, default 300).
- `outputIntent: { profile, identifier }` with ICC bytes is required for both PDF/X modes.
- `colorMode: 'cmyk'` (X-4) converts fills, strokes and gradients through the output profile; `device-cmyk(...)` colours
  are written as DeviceCMYK. `cmykInkLimit` (default 300%) and an `onCmykReport` callback.
- `spotColors` maps a colour to a named separation with a CMYK fallback; `overprint: true` for foil and varnish; cut
  lines as their own spot ink such as `CutContour`.
- `bleed` per page, `includeBleed: true`, `cropMarkSize`; output has TrimBox inside BleedBox inside MediaBox.
- Limits: on X-1a a page combining transparency with a spot colour is refused; PDF/X output has no links. Registration
  marks are not mentioned (**UNVERIFIED** either way).

**Data and VDP.** Variables bind text, image `src`, `fill` and `visible`; `resolveVariables(template, record)` fills
one copy; strict mode throws `VARIABLES_INVALID` on missing required values. Number and date formatting, repeating
rows, barcodes and conditions beyond `visible` are left to your code.
https://polotno.com/docs/dynamic-template-variables (checked 2026-11-29).

**Scripting.** Your own JavaScript around the SDK; the template has no expression language of its own ("Your code
handles ... any conditions beyond `visible`", same page).

**Untrusted documents.** On Node the PDF exporter takes `blockPrivateNetwork` and `fetchGuard` to restrict which hosts
assets are fetched from. https://polotno.com/docs/pdf-export (checked 2026-11-29). Variable values are "inserted as
text, never as markup". https://polotno.com/docs/dynamic-template-variables (checked 2026-11-29). No work or memory
budget is documented (**UNVERIFIED** negative).

**Deployment.** npm packages for browser and Node (Node 22.13+ for the exporter); optional Cloud Render API at "$4 per
10,000 images, counted per page"; Cloud Render deletes designs and outputs after 7 days.
https://polotno.com/docs/pdf-export, https://polotno.com/sdk/product/pdf, https://polotno.com/sdk/pricing (checked
2026-11-29).

**Licence and price.** Proprietary ("SEE LICENSE IN LICENSE.md", https://registry.npmjs.org/polotno/latest). Quoted
per customer, "from low hundreds to 20-30k+ for enterprise rollouts", monthly or annual; self-hosted rendering is
unlimited under fair use; source code is an add-on. https://polotno.com/sdk/pricing (checked 2026-11-29).

**Maturity.** `polotno` first published 2020-04-07, 720 versions, latest 4.24.0 on 2026-11-27, 39,931 downloads in the
week to 2026-11-28. `@polotno/pdf-export` (the vector/PDF-X writer) first published 2025-09-30, 72 versions, latest
0.19.1. https://registry.npmjs.org/polotno, https://registry.npmjs.org/@polotno/pdf-export,
https://api.npmjs.org/downloads/point/last-week/polotno (checked 2026-11-29).

**Where it clearly beats pxml.** A ready visual editor your customers can use; automatic X-1a flattening (pxml only
warns); ink-limit reports; cloud rendering on tap; runs in the browser; far more users.

**Where pxml clearly beats it.** pxml's preview and PDF come from one layout pass, while Polotno's vector PDF is a
separate writer that "may differ slightly". pxml has flowing multi-page text (frames, columns, footnotes, table splits,
hyphenation; REFERENCE.md §2) and an expression and script language for data logic (§3), where Polotno leaves
conditions and repeats to your code. pxml has registration and fold marks and imposition (§1, §2). pxml is MIT and free;
Polotno is a quoted commercial licence.

---

## 3. IMG.LY CE.SDK (Creative Editor SDK)

**What it is, who uses it.** A commercial creative-editor SDK and engine for web, iOS, Android, desktop and Node
server rendering. https://img.ly/pricing (checked 2026-11-29). Customer list **UNVERIFIED** (not checked).

**Input language.** Scenes built in the editor or through the Engine API, with `{{ firstName }}`-style text variables.
https://img.ly/docs/cesdk/engine/api/variables/ (checked 2026-11-29).

**Layout model.** Designed fixed pages with blocks; bleed is set as page margins.
https://img.ly/docs/cesdk/js/export-save-publish/for-printing-bca896/ (checked 2026-11-29). Long flowing multi-page
text is not described (**UNVERIFIED**).

**Preview fidelity.** One engine. REFUTED (the quote "the same Engine API compiled for Node.js" is not on the cited
page; it says "The API is identical to `@cesdk/engine` in the browser", https://img.ly/docs/cesdk/node/engine-interface-6fb7cf/,
checked 2026-11-29). Corrected: the vendor's glossary says "A scene designed on web will render identically when
exported from a Node.js server, an iOS app, or a desktop Electron application" (https://img.ly/glossary/platform-notes/,
checked 2026-11-29). `@cesdk/node` runs "the native engine, and the WASM engine where the native engine cannot run"
(npm description). Vendor claims only; no independent check found. The PDF/X step is a separate package (below).

**Print production.**
- Built-in export is RGB by default; `outputColorSpace: 'CMYK'` writes DeviceCMYK; spot colours "stay named
  Separations"; underlayer generation in a spot colour; die-cut exclusion areas; printer's marks through the Print Setup
  panel. "The engine file makes no PDF/X claim."
  https://img.ly/docs/cesdk/js/export-save-publish/for-printing-bca896/ (checked 2026-11-29). In this engine export,
  bleed and printer's marks go together: "The bleed also anchors the printer's marks: printMarkOffset is measured from
  the same trim edge" (same page).
- ~~Overprint is not covered.~~ REFUTED (the print guide is silent, but the engine has
  `engine.block.setFillOverprint()` and `setStrokeOverprint()`: "For PDF output, use setStrokeOverprint() or
  setFillOverprint() when stacked spot-color strokes or fills should print over underlying artwork. The PDF writer only
  honors these flags when the stroke or fill uses a spot color. For process colors the flag is a silent no-op",
  https://img.ly/docs/cesdk/android/colors/for-print/spot-c3a150/ and
  https://img.ly/docs/cesdk/android/api-reference/engine/ly.img[58]engine/ly.img.engine/-block-api/set-fill-overprint.html,
  checked 2026-11-29). Corrected: CE.SDK overprints spot-colour fills and strokes only. The method is documented in
  the Android reference; the JS and Node spot-colour pages do not mention it (fetched 2026-11-29), so its presence in
  the web and Node engines is **UNVERIFIED**, though all platforms share one engine (vendor).
- PDF/X through `@imgly/pdfx-exporter`: PDF/X-4 (live transparency, the default), PDF/X-3 (flattened by default),
  PDF/X-1a (CMYK and spot, always flattened); flattening at 300 DPI by default; `outputProfile` required (bundled FOGRA39
  and GRACoL 2013, or a custom `prtr` profile; sRGB "never produces compliant PDF/X output"); MediaBox, BleedBox and
  TrimBox written from the margins; crop and registration marks need CE.SDK 1.83+ and, in the PDF/X exporter only,
  "Combining marks and bleed throws an error because the marks enlarge the MediaBox"; a `checkPDFX` checker. https://img.ly/docs/cesdk/node/plugins/print-ready-pdf-iroalu/ and
  https://img.ly/docs/cesdk/js/plugins/print-ready-pdf-iroalu/ (checked 2026-11-29).
- The older web plugin `@imgly/plugin-print-ready-pdfs-web` says it "Contains AGPL-3.0 licensed Ghostscript WASM"
  (https://registry.npmjs.org/@imgly/plugin-print-ready-pdfs-web, checked 2026-11-29). ~~The newer
  `@imgly/pdfx-exporter` says nothing about Ghostscript in its description or docs.~~ REFUTED (its npm README says "The
  converter no longer uses Ghostscript, so passing a non-empty `ghostscriptArgs` throws",
  https://registry.npmjs.org/@imgly/pdfx-exporter, checked 2026-11-29). Corrected: the new exporter states that it
  dropped Ghostscript.

**Data and VDP.** Text variables plus a Data Merge guide for batch runs on Node (`engine.variable.findAll()`,
`engine.block.referencesAnyVariables()`). https://img.ly/docs/cesdk/node/automation/data-merge-ae087c/ (checked
2026-11-29).

**Scripting.** Engine API from your JavaScript/Swift/Kotlin; no in-template language found (**UNVERIFIED**).

**Untrusted documents.** No sandbox, resource-limit or network-restriction docs found (**UNVERIFIED**).
`convertToPDFX` caps input at 100 MiB by default, up to 1 GiB with `maxInputSize`.
https://img.ly/docs/cesdk/node/plugins/print-ready-pdf-iroalu/ (checked 2026-11-29).

**Deployment.** Web, iOS, Android, Electron/macOS, Node (native engine, with WASM where native cannot run); an
air-gapped enterprise option. https://img.ly/pricing and https://registry.npmjs.org/@cesdk/node (checked 2026-11-29).

**Licence and price.** Proprietary; contact sales; each platform licensed separately; evaluation exports are
watermarked. https://img.ly/pricing (checked 2026-11-29).

**Maturity.** `@cesdk/cesdk-js` first published 2021-08-11 (984 versions), `@cesdk/node` 2022-10-07 (929 versions),
both at 1.87.0 on 2026-11-24; `@cesdk/node` had 90,444 downloads in the week to 2026-11-28. `@imgly/pdfx-exporter` first
published 2026-10-08, 8 versions, latest 0.3.2. https://registry.npmjs.org/@cesdk/node,
https://registry.npmjs.org/@imgly/pdfx-exporter, https://api.npmjs.org/downloads/point/last-week/@cesdk/node (checked
2026-11-29).

**Where it clearly beats pxml.** Polished editor on every platform including mobile; X-1a/X-3 flattening done for you;
bundled printer profiles; a built-in PDF/X checker; die-cut and underlayer tooling for packaging; Windows-capable desktop
through Electron (an IMG.LY Electron starter kit names "Windows, macOS, and Linux", vendor marketing,
https://img.ly/docs/cesdk/electron/starterkits/qr-code-editor-qrcde1/, checked 2026-11-29).

**Where pxml clearly beats it.** ~~Crop marks and bleed together (IMG.LY throws on that combination).~~ REFUTED (only
the PDF/X exporter throws; CE.SDK's own PDF export takes bleed and printer's marks together, for-printing guide above).
Corrected: crop marks and bleed together **in a PDF/X file** (IMG.LY's `exportPDFX` throws on that combination; pxml
takes `bleed="3mm" marks="crop"` with `<output standard=…>` on one page, REFERENCE.md §1). ~~Overprint per element,
which IMG.LY's print guide does not cover.~~ REFUTED (CE.SDK has spot-colour overprint, above). Corrected: overprint on
any element in a CMYK or spot colour, process black text included (an RGB colour does not overprint on press, pxml/src/svg.zig:2008) (REFERENCE.md §1, line 292), where CE.SDK's flag is a no-op
for process colours. Flowing text, data logic in the document, and documented untrusted-document limits (§2, §3, §7).
MIT and free versus a sales-quoted licence.

---

## 4. CHILI GraFx

**What it is, who uses it.** A SaaS creative-automation platform from CHILI publish (founded 2010, Aalst, Belgium per
CB Insights, https://www.cbinsights.com/company/chili-publish, checked 2026-11-29; CHILI's own press release also says
"founded in 2010" under an Aalst dateline, https://chili-publish.com/press-major-chili-grafx-product-release, checked
2026-11-29). Brands named: Airbus, JYSK,
Coca-Cola, Tesco, McDonald's, Carrefour, adidas, Colruyt Group (vendor marketing,
https://www.chili-publish.com/variable-data-printing-software, checked 2026-11-29). Describes itself as "a true SaaS
platform" (https://chili-publish.com/how-chili-grafx-differs-from-other-creative-automation-tools, checked 2026-11-29).

**Input language.** Smart Templates built in GraFx Studio, or converted from InDesign/Illustrator with plugins
(https://docs.chiligrafx.com/GraFx-Studio/convert/Adobe-InDesign/, checked 2026-11-29). Designers lock brand elements
and expose editable content.

**Layout model.** Designed pages with Smart Layouts (tier limits count them, https://chili-publish.com/grafx/pricing/,
checked 2026-11-29). Bleed is set in Layout properties with Print Intent
(https://docs.chiligrafx.com/GraFx-Studio/concepts/bleed/, checked 2026-11-29).

**Preview fidelity.** Not documented in the pages read (**UNVERIFIED**).

**Print production.**
- GraFx Studio output settings: PDF version 1.4 to 1.7, crop marks with offset and weight, CMYK conversion with intended
  and target CMYK profiles, RGB-to-CMYK conversion, "Spot colors are not converted — they stay separate inks", outlined
  text, barcode bar-width reduction. PDF/X, bleed in output, registration marks and overprint are not on that page.
  https://docs.chiligrafx.com/GraFx-Studio/guides/output/settings/ (checked 2026-11-29).
- Overprint statements inside placed PDFs are preserved.
  https://docs.chiligrafx.com/GraFx-Studio/guides/output/pdf/ (checked 2026-11-29).
- Overprint is also set per element. REFUTED (the earlier reading that GraFx Studio only preserves overprint from
  placed PDFs): "Overprint is set per element, in the frame properties panel", with fill and stroke toggles for text
  and shapes and fill and background for barcodes, applied to selected text rather than the whole frame; "GraFx Studio
  writes the overprint setting into the graphics state of the exported file."
  https://docs.chiligrafx.com/GraFx-Studio/concepts/overprint/ (checked 2026-11-29).
- The older GraFx Publisher export settings list PDF/X-4 and PDF/VT-1 with an ICC output intent, bleed and crop marks.
  https://chilipublishdocs.atlassian.net/wiki/spaces/CPDOC/pages/1404600325 (checked 2026-11-29). That is the Publisher
  product; PDF/X in GraFx Studio output is **UNVERIFIED**.

**Data and VDP.** Template variables mapped to a data source through connectors (e.g. Google Sheets); the Output API
"takes up to 10,000 records per request"; batches as one PDF or several; failed records can be skipped with a report
(vendor page, https://www.chili-publish.com/variable-data-printing-software, checked 2026-11-29). GraFx Experience 1.23
(2026-10-26) makes VDP projects "generate a batch — one file per record", delivered as one ZIP
(https://docs.chiligrafx.com/release-notes/2026/10/26/grafx-experience-123-output-settings-for-production-variable-data-output-and-branding-without-assets,
checked 2026-11-29).

**Scripting.** "Actions" written in JavaScript, triggered by template events; an AI assistant (GraFx Genie) can write
them (vendor blog,
https://www.chili-publish.com/blog-leveraging-the-power-of-actions-in-grafx-studio-a-journey-into-interactive-smart/,
checked 2026-11-29; the URL without `www.` and the trailing slash returns 404, so it is corrected here; the content was
confirmed through a search snippet of that page).

**Untrusted documents.** Not applicable in the same way: templates run on CHILI's SaaS. Sandboxing of Actions is
**UNVERIFIED**.

**Deployment.** SaaS; Managed Private Cloud as an add-on on the Custom tier. https://chili-publish.com/grafx/pricing/
(checked 2026-11-29).

**Licence and price.** Essential $1,050/month, Advanced $2,700/month, Premium $7,300/month, all billed annually, with 250
/ 1,000 / 4,000 renders a month and 1 / 3 / 8 template designers; Custom on request.
https://chili-publish.com/grafx/pricing/ (checked 2026-11-29).

**Maturity.** Company since 2010 (above); GraFx had a major release announced 25 October 2023
(https://chili-publish.com/press-major-chili-grafx-product-release, checked 2026-11-29).

**Where it clearly beats pxml.** Enterprise brand-template governance, InDesign/Illustrator conversion, data connectors
to DAM/PIM/CRM, an editor for non-technical users, approvals and production hand-off, video and image outputs, an SLA.

**Where pxml clearly beats it.** Price ($0 against at least $12,600 a year); runs on your own machine with nothing sent
to a SaaS; the template is a text file you can diff and review in git; registration marks and PDF/X metadata are
documented for pxml (REFERENCE.md §1, §6) and not in the GraFx Studio pages read; no render quota.
~~per-element overprint ... where GraFx Studio's output page does not show them~~ REFUTED (GraFx Studio sets overprint
per element, https://docs.chiligrafx.com/GraFx-Studio/concepts/overprint/, checked 2026-11-29): overprint is not a pxml
win against CHILI and is removed from this line.

---

## 5. Templated.io

**What it is, who uses it.** A SaaS image, video and PDF automation API with a drag-and-drop template editor
(https://templated.io/pdf-generator-api/, checked 2026-11-29). Founded 2023 per a directory (**UNVERIFIED**,
https://www.saasworthy.com/product/templated-io). REFUTED ("2M+ renders a month" misquotes the home page). Corrected:
the vendor claims "Images per month 2M+" and "Videos & PDFs per month 1M+" (vendor marketing, https://templated.io,
checked 2026-11-29). The page's schema names Pedro Campos as founder (same page).

**Input language.** Templates made in the visual editor; renders requested with JSON `layers` overrides (`text`,
`image_url`, `color`, `font_family`), per-page `pages`. https://templated.io/docs/renders/create/ (checked 2026-11-29).

**Layout model.** Designed fixed pages; multi-page templates merged into one PDF with `merge: true`.
https://templated.io/docs/renders/create/ (checked 2026-11-29).

**Preview fidelity.** Not documented (**UNVERIFIED**).

**Print production.** `format: "pdf"` with `cmyk: true` ("Use CMYK color mode") and `flatten: true`, both recommended for
print. No bleed, crop marks, spot colours, overprint, PDF/X or ICC parameters in the render reference.
https://templated.io/docs/renders/create/ (checked 2026-11-29). The PDF page itself advises checking a sample against
the printer's specification (https://templated.io/pdf-generator-api/, checked 2026-11-29).

**Data and VDP.** CSV or Excel upload mapped to fields, batch generation, webhooks, Zapier/Make/n8n/Airtable.
https://templated.io/pdf-generator-api/ and https://templated.io/pricing.md (checked 2026-11-29).

**Scripting.** None in the template; logic lives in the calling code or no-code tool (inferred from the render
reference; **UNVERIFIED** negative).

**Untrusted documents.** Not applicable: SaaS, templates live with the vendor.

**Deployment.** SaaS REST API; embeddable editor on Scale and above. https://templated.io/pricing.md (checked
2026-11-29).

**Licence and price.** Starter $39/month ($29 annual) 1,000 credits; Scale $99 ($79) 5,000; Enterprise $229 ($179)
25,000; Custom $500+. PDFs cost 1 credit per page. https://templated.io/pricing.md (checked 2026-11-29).

**Maturity.** Young and small; 2 Product Hunt reviews noted in search (**UNVERIFIED**).

**Where it clearly beats pxml.** Non-developers design templates in a browser editor; Canva import; video and image
output from the same template; no-code integrations; nothing to install.

**Where pxml clearly beats it.** Real prepress: bleed, crop and registration marks, spot separations, overprint, ICC
output intents and PDF/X metadata (REFERENCE.md §1, §2, §6), none of which appear in Templated's render reference.
Flowing text, tables that split across pages, data logic in the document. No per-page credits; runs offline. (Note for
copy: Templated's catalog feature does fill a product grid and category sections from a CSV or Excel file,
https://templated.io/pdf-generator-api/, checked 2026-11-29, so do not say it cannot repeat data.)

---

## 6. Bannerbear

**What it is, who uses it.** A SaaS API for generating images, video and PDFs from templates; bootstrapped by solo
founder Jon Yongfook (https://www.bannerbear.com/blog/7-reasons-i-chose-to-bootstrap-bannerbear/, checked 2026-11-29).
Founding year 2019 or 2020 depending on source (**UNVERIFIED**; https://startups.fm/startups/bannerbear and
https://getlatka.com/companies/bannerbear).

**Input language.** Image templates built in Bannerbear's editor (Figma import available); `modifications` per request.
https://www.bannerbear.com/v5/products/pdf-api/ (checked 2026-11-29).

**Layout model.** Designed fixed pages. A PDF is an image template rendered as `pdf`; multi-page documents are stitched
from up to fifty JPG/PNG/PDF files. https://www.bannerbear.com/v5/products/pdf-api/ (checked 2026-11-29).

**Preview fidelity.** Not documented (**UNVERIFIED**).

**Print production** (all from the v5 OpenAPI schema https://api.bannerbear.com/v5/openapi.json, checked 2026-11-29):
- `POST /v5/images` with `formats` including `pdf`; `dpi` 72–600 is "DPI metadata embedded in the output image for print
  sizing".
- `POST /v5/tools/flatten_pdf`: flattens transparency and form fields, embeds fonts; `color: cmyk` ("Convert to CMYK if
  your printer asks for it"); `text: outline`.
- `POST /v5/tools/lay_out_print_sheet`: places up to 500 cards on A4 or Letter with `lines: crop_marks` or perforation,
  and a tent fold.
- The schema has no `bleed`, `spot`, `overprint`, `icc`, `PDF/X` or `registration` term (text search of the schema,
  2026-11-29).
- An older V3 help article says "PDFs are generated at 96 dpi" and cost 3x image quota
  (https://www.bannerbear.com/help/articles/174-render-a-pdf-via-api/, checked 2026-11-29).

**Data and VDP.** `/batches` endpoint, spreadsheet rendering tool, workflows, 50+ app integrations.
https://api.bannerbear.com/v5/openapi.json and https://www.bannerbear.com/pricing/ (checked 2026-11-29).

**Scripting.** None in templates; workflows and integrations instead (same sources; **UNVERIFIED** negative).

**Untrusted documents.** Not applicable: SaaS. Zero Data Retention is listed on Enterprise.
https://www.bannerbear.com/pricing/ (checked 2026-11-29).

**Deployment.** SaaS REST API, MCP, integrations. https://www.bannerbear.com/pricing/ (checked 2026-11-29).

**Licence and price.** Automate $49/month (1,000 API credits), Scale $149 (10,000, up to 40,000), Enterprise $299
(50,000, up to 2,000,000). https://www.bannerbear.com/pricing/ (checked 2026-11-29).

**Maturity.** Several years of operation; revenue reported at $630K (2023) to $991.4K (2024) by Latka (third party,
https://getlatka.com/companies/bannerbear, checked 2026-11-29).

**Where it clearly beats pxml.** Image, video, AI and PDF from one template; a print-sheet layout tool with crop marks
in one API call; integrations; nothing to install.

**Where pxml clearly beats it.** Bleed, spot colours, overprint, ICC output intents and PDF/X metadata (absent from
Bannerbear's schema); flowing multi-page documents; no credits; runs offline on your own machine.
~~vector type and layout rather than image templates turned into PDF~~ REFUTED (Bannerbear's PDF render is offered as
"PDF Version (Vector)", https://www.bannerbear.com/help/articles/174-render-a-pdf-via-api/, checked 2026-11-29): do
not imply Bannerbear PDFs are raster images.

---

## Cross-tool summary (for UX and copy)

| | pxml | react-pdf | Polotno | CE.SDK | CHILI GraFx | Templated | Bannerbear |
|---|---|---|---|---|---|---|---|
| Authoring | PML text | JSX code | Visual editor + JSON | Visual editor + API | Smart Templates (editor, InDesign) | Visual editor | Visual editor |
| Layout | Flowing + fixed | Flowing (Yoga) | Fixed | Fixed | Fixed (Smart Layouts) | Fixed | Fixed |
| Preview = output | Same layout pass, SVG vs XeTeX PDF | Viewer of real PDF | Raster yes; vector "may differ" | Same engine (vendor) | UNVERIFIED | UNVERIFIED | UNVERIFIED |
| CMYK | Yes | `<Canvas>` painter only; not in styles (REFUTED "No") | Yes | Yes | Yes (conversion) | `cmyk: true` | `flatten_pdf color: cmyk` |
| Spot / separation | Yes | No | Yes | Yes | Yes | Not documented | Not documented |
| Overprint | Per element, CMYK or spot | No | Spot overprint | Spot fills/strokes only (REFUTED "Not documented") | Per element + placed PDFs (REFUTED "Preserved from placed PDFs") | Not documented | Not documented |
| Bleed + boxes | Yes, Trim/Bleed/Art | No | Yes, Trim/Bleed | Yes, Trim/Bleed | Bleed yes | Not documented | Not documented |
| Crop / registration marks | Both | No | Crop | Both (PDF/X exporter: not with bleed) | Crop | Not documented | Crop (print sheet tool) |
| PDF/X | X-1a/X-3/X-4 metadata; warns, no flattening | No | X-1a (flattens), X-4 | X-1a, X-3, X-4 + checker | X-4 (Publisher docs); Studio UNVERIFIED | Not documented | Not documented |
| VDP | `<data>`, `<for>`, `<if>`, scripts | Your JS | Variables + your code | Variables + Data Merge | Data sources, 10k records/request | CSV/Excel batch | Batches |
| Untrusted docs | Root confinement, work budget | Runs code | Host allow-list on Node | UNVERIFIED | SaaS | SaaS | SaaS |
| Deploy | One binary + Tectonic; macOS/Linux | npm | npm + Cloud | npm, mobile, desktop | SaaS | SaaS | SaaS |
| Price | MIT, free | MIT, free | Quote | Quote | from $1,050/mo | from $29/mo | from $49/mo |

Sources for every cell are in the tool sections above. Cells changed by verification are marked; "No" for Templated and
Bannerbear became "Not documented" because only the absence of a parameter was shown, not a vendor statement.

## Verification

Adversarial fact-check, 2026-11-29. Every competitor claim was re-opened at its cited source (curl of the page or
registry, WebFetch, or the published npm tarball) or searched again; every pxml claim was checked against
`/Users/junaidahmed/Desktop/projects/pxml/README.md`, `docs/REFERENCE.md` and, where the docs were silent, `src/`.

Refuted and corrected (8):

1. **pxml "TeX-grade line breaking"** (react-pdf section). pxml is first-fit (`src/layout.zig:2619`); react-pdf's
   textkit is Knuth-Plass. Removed as a pxml win; kept the hyphenation-control win, which REFERENCE.md lines 453-460
   support.
2. **react-pdf "does not pass CMYK through" / "never exposes CMYK".** The documented `<Canvas paint>` painter forwards
   `fillColor` to pdfkit, which writes four-number arrays as DeviceCMYK. Corrected to "styles are RGB only; CMYK only on
   a Canvas; no spot colours". Table cell changed.
3. **CE.SDK "Overprint is not covered".** `setFillOverprint`/`setStrokeOverprint` exist for spot colours (Android docs
   and API reference). Corrected; the pxml win narrowed to overprint in any CMYK or spot colour, process black included.
4. **CE.SDK "throws on crop marks plus bleed"** as a general pxml win. Only the PDF/X exporter throws; the engine
   export anchors marks to the bleed. Win narrowed to "in a PDF/X file".
5. **CHILI GraFx overprint "preserved from placed PDFs" only**, and the pxml win "per-element overprint". GraFx Studio
   sets overprint per element. Win removed; table cell changed.
6. **Bannerbear "image templates turned into PDF" vs pxml's vector output.** Bannerbear documents a vector PDF version.
   Phrase removed from the pxml win.
7. **`@imgly/pdfx-exporter` "says nothing about Ghostscript".** Its README says it no longer uses Ghostscript.
8. **pxml baseline section number** "REFERENCE.md §2, Colours". Colours, overprint, trapping, `<output>` and `<impose>`
   are in §1. Section references fixed in the baseline and the beats lines.

Quotes corrected without changing the claim (3): Polotno's vector fidelity wording ("May differ slightly (font
shaping, effects)"); CE.SDK Node quote (the cited page says "The API is identical to `@cesdk/engine` in the browser";
the identical-render statement comes from the glossary); Templated's volume claim (2M+ images and 1M+ videos and PDFs a
month, not "2M+ renders").

Source fixes (2): the CHILI Actions blog URL needs `www.` and a trailing slash (the cited URL 404s); CHILI's founding
year and city are now also backed by its own press release.

Newly marked **UNVERIFIED** (2): whether CE.SDK's overprint methods are available in the web and Node engines (only
the Android reference documents them); "Not documented" replaces "No" for Templated's marks and PDF/X and Bannerbear's
PDF/X, because only a missing parameter was shown.

Confirmed as written (spot-checked at source): react-pdf downloads (9,107,881), versions (172), first publish
(2018-08-04), 16,866 stars, MIT, pdfkit 0.21.0 dependency; pdfkit's only OutputIntent is `GTS_PDFA1` and it has no
TrimBox/BleedBox/PDF-X/overprint code; issue #1399 open since 2021-07-07 with six comments and no maintainer reply;
v2 blog "Rgb, rgba and cmyk color". Polotno: PDF/X-4 and X-1a, `pdfxRasterDpi` 300, `outputIntent` required,
`colorMode: 'cmyk'`, `cmykInkLimit` 300, spot colours with overprint and `CutContour`, bleed and crop marks with
TrimBox ⊆ BleedBox ⊆ MediaBox, X-1a spot-plus-transparency refused, no links in PDF/X, no registration marks
mentioned, `blockPrivateNetwork`/`fetchGuard`, Node 22.13+, variables page quotes, pricing quotes, 7-day Cloud Render
retention, "$4 per 10,000 images, counted per page", all npm figures. CE.SDK: X-1a/X-3/X-4 flattening defaults, 300 DPI,
bundled FOGRA39 and GRACoL 2013 (JS page), sRGB never compliant, CE.SDK 1.83+ for marks, `checkPDFX`, 100 MiB / 1 GiB
input cap, DeviceCMYK with `outputColorSpace`, named Separations, "makes no PDF/X claim", AGPL Ghostscript in the old
plugin, platforms, per-platform licensing, watermark, air-gapped option, all npm figures. CHILI: pricing tiers,
renders, designers, Managed Private Cloud on Custom only, output settings (PDF 1.4-1.7, crop marks, CMYK profiles,
spot colours stay separate, outline text, bar width reduction), no PDF/X, bleed or registration marks on the Studio
output page or the bleed concept page, Publisher PDF/X-4 and PDF/VT-1, 10,000 records per request, batch ZIP in
GraFx Experience 1.23, "true SaaS". Templated: `cmyk`, `flatten`, `merge`, no bleed/spot/overprint/PDF/X/ICC in the
render reference, pricing and credits, CSV/Excel batches. Bannerbear: no `bleed`, `spot`, `overprint`, `icc`,
`PDF/X`, `registration` or `separation` in the v5 OpenAPI schema; `dpi` 72-600, `flatten_pdf color: cmyk`,
`lay_out_print_sheet` (500 files, A4/Letter, crop marks or perforation, tent fold), `/batches` and
`/tools/render_spreadsheet`; pricing; 96 dpi and 3x quota in the V3 article; solo bootstrapped founder Jon Yongfook;
Latka revenue figures. pxml baseline: every print, data, untrusted-document, platform and licence claim matches
README.md and REFERENCE.md (lines 10-11, 24, 228-298, 335, 438-460, 565-601, 812-836, 837-940).
