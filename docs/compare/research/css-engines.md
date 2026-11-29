# pxml against the HTML/CSS-to-PDF print engines

Research for the compare section of the pxml landing page. Scope: engines that turn HTML and CSS
(or XML) into paged PDF: PrinceXML, DocRaptor (Prince as a service), WeasyPrint, Antenna House
Formatter (AH Formatter), PDFreactor, Paged.js and Vivliostyle.

Every factual claim carries its source and the date it was checked. "UNVERIFIED" marks what no
source showed. "Not documented" means the cited official pages were read and say nothing; it is
never a claim that the feature is missing. "(package source)" means the claim was read from the
published npm tarball of the version named. pxml claims cite the pxml repository at commit
`c9e4f6d`, version 0.1.1, and the fuller pxml dossier in [`pxml.md`](pxml.md).

## The one-paragraph version

These engines take **web markup** (HTML, CSS Paged Media, or XSL-FO for AH Formatter) and paginate
**flowing text**: a book, a report, an invoice whose length is unknown until layout. pxml takes its
own markup (PML) and is built around **designed pages** placed in millimetres, with flowing text
inside frames when needed, and writes press features (spot plates, overprint, trap, folds,
imposition) as attributes in the source. The commercial engines (Prince, AH Formatter,
PDFreactor) are 20+ years old, implement far more CSS, emit **PDF/A, PDF/UA and PDF/X profile
output** and have large user bases; pxml does none of PDF/A or PDF/UA and labels PDF/X without
checking it. (REFUTED wording "certified" (no source shows third-party certification of any
engine's output; Prince lists profiles, PDFreactor enforces PDF/X "as far as possible"),
https://www.princexml.com/doc/prince-output/ and
https://www.pdfreactor.com/product/doc_html/manual-ws.html, re-checked 2026-11-29.) "Large user
bases" is UNVERIFIED: no source gives user numbers. WeasyPrint is the free, open-source workhorse and gained CMYK and PDF/X in v67
(December 2025). Paged.js and Vivliostyle run inside a browser, so their preview **is** the
final renderer, a fidelity pxml does not match (its SVG preview and its XeTeX PDF are two
renderers fed by one layout). pxml's honest edges: press features as first-class markup, an
untrusted-document model with counted budgets and file confinement, a deterministic build
(byte-identical with `SOURCE_DATE_EPOCH` and declared fonts; installed fonts can differ between
machines unless `--no-system-files` is used, `REFERENCE.md:76-77, 962-965`), a
browser preview that needs no PDF viewer, and a price of zero (MIT `LICENSE`, but the repository
is private today, see `pxml.md` §10).

## pxml baseline (for the "where pxml wins" lines)

All from `pxml/docs/REFERENCE.md` and `pxml/README.md` at `c9e4f6d`; see `pxml.md` for line-level detail.

- **Input:** PML, an HTML/JSX-flavoured markup; not HTML/CSS. `README.md:3`
- **Output:** a Tectonic (XeTeX + TikZ) TeX project for the PDF plus `preview.html`, one SVG per
  page, "from the same layout pass". `README.md:3-5`
- **Print:** TrimBox/BleedBox/ArtBox on every page; crop and registration marks in
  `/Separation /All`; CMYK; spot colours as `/Separation` with tints; `overprint="true"` on any
  element; trap; ICC output intent as `OutputIntent` and `DefaultCMYK`; `GTS_PDFXVersion` for
  PDF/X-1a, X-3, X-4; fold marks; imposition (`sequence`, `repeat`, `booklet`, `signature`).
  `REFERENCE.md:10-12, 232-236, 255-272, 281-298, 335, 812-820`
- **Honest limits:** "The preview cannot show overprint" (`REFERENCE.md:293`); strict PDF/X-4
  sign-off is left to Acrobat Preflight or callas pdfToolbox (`REFERENCE.md:825-826`). No PDF/A,
  PDF/UA or tagged-PDF output is documented anywhere in `REFERENCE.md` (searched 2026-11-29).
- **Data:** JSON `<data>`, `--data`, loops, components, one page per record, barcodes (QR, EAN-13,
  Code 128). `REFERENCE.md:51, 144, 346, 543-595`
- **Scripting:** a built-in expression and script language, "there is no JavaScript"; no closures,
  clock, random numbers or files. `REFERENCE.md:600-643`
- **Untrusted documents:** every file read confined to `--root`; links out of the root refused;
  external DOCTYPE entities never fetched; counted budgets (memory 4096 MiB, work units) that stop
  "at the same point on every machine". `REFERENCE.md:837-902`
- **Deployment:** Zig, standard library only; Tectonic needed for PDF only; macOS and Linux,
  "Windows is not supported". `README.md:17-22`
- **Maturity:** tags v0.1.0 and v0.1.1, both on commits dated 2026-11-28 (`git log`); 71
  playground lessons (`README.md:7`).

---

## 1. PrinceXML (Prince)

### What it is, who uses it
- A commercial HTML/XML-to-PDF formatter by YesLogic Pty Ltd, Melbourne, Australia; first release
  Prince 1.0 in April 2003; written mainly in Mercury, with Rust.
  Source: https://en.wikipedia.org/wiki/Prince_(software) (checked 2026-11-29)
- Current version: Prince 17, September 2026 (Prince 16 February 2025, 15 November 2022).
  Source: https://www.princexml.com/releases/ (checked 2026-11-29)
- Named customers: UNVERIFIED (Wikipedia names none; vendor customer list not fetched).

### Authoring model
- HTML or XML styled with CSS; Prince 17 also accepts Markdown documents as input.
  Source: https://www.princexml.com/releases/17/ (checked 2026-11-29)
- Prince 17 adds fragmented CSS grid, cascade layers, nested CSS, `display: contents`, and
  `lab()`/`lch()`/`oklab()`/`oklch()` colours.
  Source: https://www.princexml.com/releases/17/ (checked 2026-11-29)

### Layout model
- Flowing text paginated with CSS Paged Media: `@page` `size`, margin boxes, bleed and marks.
  Source: https://www.princexml.com/doc/paged/ (checked 2026-11-29)
- Fixed, designed pages are built with ordinary CSS layout (positioning, grid, flex); no
  millimetre page-canvas model is documented. UNVERIFIED as a vendor statement: the earlier
  wording "possible only through CSS positioning" was an unsourced negative and is withdrawn
  (Prince 17 also documents fragmented CSS grid, https://www.princexml.com/releases/17/).

### Preview fidelity
- Prince is its own layout engine (Mercury/Rust), not a browser engine, so a browser view of the
  same HTML is a different renderer; the PDF is the only faithful proof.
  Source: https://en.wikipedia.org/wiki/Prince_(software) (checked 2026-11-29)
- A first-party live preview tool: UNVERIFIED (none found on the download page).
  Source: https://www.princexml.com/download/ (checked 2026-11-29)

### Print production
- CMYK: `device-cmyk()` (alias `cmyk()`), kept as CMYK where possible.
  Source: https://www.princexml.com/doc/graphics/ (checked 2026-11-29)
- Spot colours: `@prince-color` with an `alternate-color` fallback, used via `prince-color(name,
  tint)`. Source: https://www.princexml.com/doc/graphics/ (checked 2026-11-29)
- Overprint: `prince-color(MyColor, overprint)` and `prince-overprint(<colour>)`.
  Source: https://www.princexml.com/doc/graphics/ (checked 2026-11-29)
- Marks and bleed: `marks: crop cross`, `bleed`, `-prince-trim`, `-prince-mark-length/width/offset`,
  and (Prince 17) `-prince-mark-color`.
  Source: https://www.princexml.com/doc/paged/ and https://www.princexml.com/releases/17/ (checked 2026-11-29)
- TrimBox/BleedBox written to the PDF: not documented on the Paged Media page (it describes bleed
  and trim areas only). Source: https://www.princexml.com/doc/paged/ (checked 2026-11-29)
- PDF profiles: PDF/X-1a:2001, X-1a:2003, X-3:2002, X-3:2003, X-4, X-4p; PDF/A-1a/1b/2a/2b/3a/3b;
  PDF/UA-1; combined A+UA. Source: https://www.princexml.com/doc/prince-output/ (checked 2026-11-29)
- Output intent via `--pdf-output-intent` (required for PDF/X); colour conversion to the output
  intent with `--convert-colors`; fallback CMYK profile; rendering intents; true/rich black options.
  Source: https://www.princexml.com/doc/graphics/ (checked 2026-11-29)

### Data and variable-data printing
- No data-binding or template language is documented; data enters through the HTML (generated
  upstream) or through JavaScript. UNVERIFIED as a vendor statement (inferred from the docs read).

### Scripting
- JavaScript is off by default and enabled with `-j`/`--javascript`; ES5 plus, in Prince 17, ES6
  classes, Proxy/Reflect, optional chaining and nullish coalescing.
  Source: https://www.princexml.com/doc/javascript/ and https://www.princexml.com/releases/17/ (checked 2026-11-29)
- Scripts run before layout and again after it; `Prince.registerPostLayoutFunc` can re-run layout,
  with passes "unlimited by default" unless `--max-passes` is set.
  Source: https://www.princexml.com/doc/javascript/ (checked 2026-11-29)

### Untrusted documents
- Options: `--no-network`, `--no-local-files`, `--no-redirects`; XInclude/XXE and JavaScript off
  unless enabled; `--max-passes`; `--http-timeout`; `--fail-safe`.
  Source: https://www.princexml.com/doc/command-line/ (checked 2026-11-29)
- A memory or CPU budget option: not documented on the command-line page.
  Source: https://www.princexml.com/doc/command-line/ (checked 2026-11-29)

### Deployment
- Homebrew cask, `pip install prince-pdf`, `npm install prince-pdf`, wrappers for Java, .NET and
  PHP, Docker image `yeslogic/prince`, and as a service via DocRaptor and EuroPDF.
  Source: https://www.princexml.com/download/ (checked 2026-11-29)
- Prince 17 adds openSUSE 16.0 and Alpine 3.24 packages and drops Windows 32-bit, Linux i686 and
  FreeBSD 13.0. Source: https://www.princexml.com/releases/17/ (checked 2026-11-29)

### Licence and price
- Desktop US$495; one server US$3,800 (down to US$2,660 each for 5+); academic server US$1,900;
  commercial site licence "start around USD $2000 per year for startups"; server support US$950.
  Source: https://www.princexml.com/purchase/ (checked 2026-11-29)
- Free for non-commercial use with a logo on the first page, which may not be removed ("You are
  not allowed to remove the logo"; "all non-free licenses remove the watermark").
  Source: https://www.princexml.com/purchase/license_faq/ (re-opened 2026-11-29)

### Maturity and ecosystem
- 23 years since 1.0; major releases roughly every 2 years (13 in 2019 to 17 in 2026).
  Source: https://www.princexml.com/releases/ (checked 2026-11-29)

### Where Prince clearly beats pxml
- Reads standard HTML/CSS, so existing web templates and skills carry over; pxml needs PML.
- Certified-profile output: PDF/A, PDF/UA and six PDF/X variants; pxml has no PDF/A or PDF/UA and
  does not claim PDF/X conformance.
- Colour conversion to the output intent built in (`--convert-colors`); pxml converts vector
  colours with `convert="cmyk"` but leaves photos to the user (`REFERENCE.md:297-300`).
- pip and npm packages that bundle the engine, wrappers for Java, C#/.NET and PHP, a Docker image,
  and 23 years of fixes. (REFUTED in part: the download page lists wrappers only for Java, .NET
  and PHP; the Python and Node.js packages include the engine itself,
  https://www.princexml.com/download/, re-checked 2026-11-29.)

### Where pxml clearly beats Prince
- Price: zero versus US$3,800 a server or a first-page logo.
- Preview: pxml writes a browser-viewable SVG preview from the same layout; Prince offers the PDF.
- Bounded builds: pxml has counted memory and work budgets; Prince documents `--max-passes`
  (unlimited by default) but no memory or CPU budget (re-checked: the command-line page has no
  memory, CPU or time option besides `--http-timeout`). Caveat: pxml's budgets cover pxml only;
  "Tectonic runs as a separate process and is not counted" and "`--memory-max` does not limit
  Tectonic" (`pxml/docs/REFERENCE.md:933, 966`).
- Designed pages, trap, fold marks and imposition written in the source; for Prince these are not
  in the docs read (trap, folds, imposition: not documented).

---

## 2. DocRaptor (Prince as a service)

### What it is, who uses it
- A hosted HTML-to-PDF (and Excel) API built on Prince; Prince lists it as "Prince as a Service".
  Source: https://www.princexml.com/purchase/ and https://docraptor.com/documentation/api (checked 2026-11-29)
- Owner: the API documentation footer reads "© Copyright 2016-2026 Artifex Software Inc."
  Source: https://docraptor.com/documentation/api (checked 2026-11-29). Founding year: UNVERIFIED.

### Authoring model
- HTML/CSS sent to a REST API; client libraries per language. Default pipeline 10.1 runs
  **Prince 15.1** (pipelines 6 to 10.1 map to Prince 11.4 to 15.1), so DocRaptor's documented
  engine lags the current Prince 17.
  Source: https://docraptor.com/documentation/api (checked 2026-11-29)

### Layout model
- As Prince: flowing text with CSS Paged Media.
  Source: https://docraptor.com/documentation/tutorial/printers-marks (checked 2026-11-29, search snippet)

### Preview fidelity
- The PDF is the preview; `test: true` documents are unlimited but watermarked.
  Source: https://docraptor.com/documentation/api (checked 2026-11-29)

### Print production
- Crop and cross marks via `marks`, default 6pt bleed when `marks` is used, default trim
  `57pt 48pt` via `-prince-trim`, `-prince-mark-*` properties.
  Source: https://docraptor.com/documentation/tutorial/printers-marks (re-opened 2026-11-29)
- "DocRaptor supports CSS CMYK colors and CMYK images by default"; conversion to CMYK under
  `prince_options[profile]` PDF/X-1a with an output intent.
  Source: https://docraptor.com/documentation/article/2038025-cmyk-colors (re-opened 2026-11-29)
- `prince_options[profile]` takes PDF/A-1a, PDF/A-3b, PDF/UA-1, PDF/X-4 and others, depending on
  pipeline. Source: https://docraptor.com/documentation/api (checked 2026-11-29)
- Spot colours and overprint: not documented on the DocRaptor pages read; they would follow from
  Prince 15.1's features. UNVERIFIED on DocRaptor itself.

### Data and variable-data printing
- None built in; HTML is generated by the caller. UNVERIFIED as a vendor statement.

### Scripting
- Two engines: `javascript: true` runs DocRaptor's own engine before conversion (recommended);
  `prince_options[javascript]` runs Prince's; "both are disabled by default".
  Source: https://docraptor.com/documentation/api (checked 2026-11-29)

### Untrusted documents
- Runs on DocRaptor's servers, so the caller's machine is not exposed; `prince_options[no_network]`
  disables downloads; synchronous calls time out at 60 s, async at 600 s.
  Source: https://docraptor.com/documentation/api (checked 2026-11-29)

### Deployment
- SaaS only (HTTP API); hosted documents are a paid add-on.
  Source: https://docraptor.com/documentation/api (checked 2026-11-29)

### Licence and price
- Free 5 documents/month; Basic US$15/125; Professional US$29/325; Premium US$75/1,250; Max
  US$149/5,000; Bronze US$399/15,000; Silver US$1,000/40,000; Enterprise custom.
  Source: https://docraptor.com/signup (checked 2026-11-29)

### Maturity and ecosystem
- Seven pipeline generations (Prince 11.4 to 15.1) kept selectable.
  Source: https://docraptor.com/documentation/api (checked 2026-11-29)
- Age: UNVERIFIED.

### Where DocRaptor clearly beats pxml
- Nothing to install or operate; Windows, any language with HTTP.
- Prince's CSS coverage and PDF/A, PDF/UA, PDF/X-4 profiles.

### Where pxml clearly beats DocRaptor
- Runs offline and on your own machine: documents and data never leave it.
- No per-document fees (US$1,000 a month buys 40,000 documents on DocRaptor's Silver plan).
- No 60 s/600 s request ceiling; pxml's limits are counted work and are set by the user
  (`--work-max`, `--memory-max`, `REFERENCE.md:68-70, 902`).

---

## 3. WeasyPrint

### What it is, who uses it
- An open-source Python library and CLI that renders HTML/CSS to PDF; maintained by CourtBouillon
  (Kozea); GitHub repo created 2011-08-09, 9,815 stars.
  Source: https://github.com/Kozea/WeasyPrint (GitHub API, checked 2026-11-29)
- Current version **70.0, released 2026-09-08** (a security release, CVE-2026-55073: stops
  rendering EPS images). Source: https://pypi.org/project/weasyprint/ and
  https://doc.courtbouillon.org/weasyprint/stable/changelog.html (checked 2026-11-29)
- Named users: UNVERIFIED.

### Authoring model
- HTML and CSS; CSS Color 4 "fully implemented" bar system colours; Color 5 `device-cmyk()`,
  `@color-profile`, `light-dark()`; grid partly supported (no subgrid, no row fragmentation).
  Source: https://doc.courtbouillon.org/weasyprint/stable/api_reference.html#supported-features (checked 2026-11-29)

### Layout model
- Flowing text with CSS Paged Media; "all" Paged Media Level 3 features including `size`, `bleed`
  and `marks`. Source: https://doc.courtbouillon.org/weasyprint/stable/api_reference.html (checked 2026-11-29)

### Preview fidelity
- WeasyPrint is its own Python layout engine, so a browser view of the HTML is a different
  renderer; the PDF is the proof. (Analysis; no first-party preview tool is documented in the
  pages read.)

### Print production
- **v67.0 (2025-12-02)** added "CMYK colors, PDF/X, color profiles"; v69.0 (2026-06-02) added
  `--output-intent` (`srgb`, `device-cmyk`, or a `@color-profile` identifier).
  Source: https://doc.courtbouillon.org/weasyprint/stable/changelog.html and
  https://github.com/Kozea/WeasyPrint/releases/tag/v67.0 (checked 2026-11-29)
- `--pdf-variant` choices in 70.0: pdf/a-1b, 2b, 3b, 2u, 3u, 4u, 1a, 2a, 3a, 4e, 4f; pdf/ua-1,
  ua-2; **pdf/x-1a, pdf/x-3, pdf/x-4, pdf/x-5g**; debug.
  Source: https://dyn.manpages.debian.org/unstable/weasyprint/weasyprint.1.en.html (checked 2026-11-29)
- The docs warn "the generated documents are not guaranteed to be valid". REFUTED as cited (the
  quoted sentence on the API reference page is about "PDF/A and PDF/UA documents" only,
  https://doc.courtbouillon.org/weasyprint/stable/api_reference.html). The warning does cover
  every variant, PDF/X included, on another page: "Even if WeasyPrint tries to generate valid
  documents, the result is not guaranteed".
  Source: https://doc.courtbouillon.org/weasyprint/stable/common_use_cases.html (checked 2026-11-29)
- Crop/cross mark behaviour beyond the property names: not documented.
- Spot (Separation) colours: **no native support**, per the lead maintainer (liZe) on 2026-09-07:
  "There's no way to set a separate plate in WeasyPrint, because there's currently nothing about
  that in the CSS specification." The same reply says a Python `finisher` function can rewrite the
  PDF afterwards to swap a one-component `@color-profile` for a `/Separation` array, and the
  reporter confirmed that worked. (Corrects the earlier "a search found no issue".)
  Source: https://github.com/Kozea/WeasyPrint/issues/2912 and
  https://github.com/Kozea/WeasyPrint/issues/2911 (GitHub API, checked 2026-11-29)
- Overprint: not documented (no changelog entry 63.0 to 70.0, no docs mention). UNVERIFIED, not
  claimed absent.

### Data and variable-data printing
- None built in; HTML is produced upstream (e.g. by a Python template engine). UNVERIFIED as a
  vendor statement.

### Scripting
- No JavaScript execution. REFUTED attribution: the Stirling-PDF comment ("WeasyPrint doesn't
  support JS") is by `sbplat`, a Stirling-PDF collaborator who is not among WeasyPrint's
  contributors, not by a WeasyPrint maintainer (GitHub API, checked 2026-11-29). The claim itself
  rests on secondary sources only: that comment and DocRaptor's comparison page (a competitor). No
  first-party WeasyPrint page found says it; its docs mention JavaScript only as something PDF/A
  forbids. Copy may say "does not run JavaScript" only with this caveat in mind.
  Source: https://github.com/Stirling-Tools/Stirling-PDF/issues/1135,
  https://docraptor.com/compare/weasyprint and
  https://doc.courtbouillon.org/weasyprint/stable/common_use_cases.html (checked 2026-11-29)

### Untrusted documents
- The docs say: "When used with untrusted HTML or untrusted CSS, WeasyPrint can meet security
  problems"; "Specially crafted HTML and CSS files can quite easily lead to infinite loops";
  "WeasyPrint doesn't restrict integer and float values used in CSS"; it can read `file://` URIs;
  and they advise OS-level time and memory limits and sandboxing.
  Source: https://doc.courtbouillon.org/weasyprint/stable/first_steps.html (checked 2026-11-29)
- 10 s default HTTP timeout ("no effect" on `file://`); custom URL fetchers can filter.
  Source: https://doc.courtbouillon.org/weasyprint/stable/first_steps.html (checked 2026-11-29)
- Three releases in 2026 carried CVE fixes (68.0, 69.0, 70.0).
  Source: https://doc.courtbouillon.org/weasyprint/stable/changelog.html (checked 2026-11-29)

### Deployment
- Python ≥ 3.10 and Pango ≥ 1.44; pip, distro packages, Homebrew; a Windows executable, which
  antivirus tools "regularly" flag. Source: https://doc.courtbouillon.org/weasyprint/stable/first_steps.html (checked 2026-11-29)

### Licence and price
- BSD licence, free. Source: https://pypi.org/project/weasyprint/ (checked 2026-11-29)

### Maturity and ecosystem
- 15 years old; frequent majors (63.0 in October 2024 to 70.0 in September 2026).
  Source: https://doc.courtbouillon.org/weasyprint/stable/changelog.html (checked 2026-11-29)

### Where WeasyPrint clearly beats pxml
- Standard HTML/CSS input; free and genuinely open source with a public repo and ~9.8k stars.
- PDF/A (11 variants), PDF/UA-1/2 and PDF/X-5g options; pxml has no PDF/A or PDF/UA.
- Windows executable; a large Python ecosystem around it.

### Where pxml clearly beats WeasyPrint
- Untrusted input: pxml confines reads to a root and stops at counted budgets
  (`REFERENCE.md:837-902`); WeasyPrint's own docs say crafted input can loop forever and tell you
  to sandbox it yourself.
- Spot colours with tints, overprint, trap, fold marks and imposition are documented pxml
  features. WeasyPrint's maintainer says it cannot set a separate plate without a post-processing
  `finisher` (issue #2912); overprint, trap, folds and imposition are not documented for it.
- A browser preview of every page from the same layout.

---

## 4. Antenna House Formatter (AH Formatter)

### What it is, who uses it
- A commercial XSL-FO and CSS formatter by Antenna House Co., Ltd (Tokyo), first English release
  announced 22 November 2000. Source: https://en.wikipedia.org/wiki/Antenna_House_Formatter (checked 2026-11-29)
- Industries cited: automotive, aerospace and defence, healthcare, government, manufacturing,
  telecom, financial, publishing, transportation; no named customers.
  Source: https://www.antennahouse.com/formatter (checked 2026-11-29)
- Current line V7.5: R1 on 2025-12-04, latest MR7 on 2026-10-29.
  Source: https://www.antennahouse.com/releases/tag/formatter-release (checked 2026-11-29)

### Authoring model
- XSL-FO 1.1 or HTML/XML with CSS (CSS 2.1, CSS3 Paged Media); also XML, DITA, SVG, MathML, CGM,
  barcodes. Source: https://www.antennahouse.com/formatter (checked 2026-11-29)
- Data in XML is transformed to XSL-FO by XSLT, the classic XSL-FO pipeline. UNVERIFIED as a
  vendor statement on the page read.

### Layout model
- Flowing text with extensive pagination controls; V7.5 R1 added two-pass CSS formatting,
  tab stops, logical properties, float and column-balancing controls.
  Source: https://www.antennahouse.com/releases/formatter-v7.5-r1 (checked 2026-11-29)

### Preview fidelity
- Its own engine; a client-side Web Interface exists for remote publishing.
  Source: https://www.antennahouse.com/formatter (checked 2026-11-29)
- The Windows versions have a GUI whose WYSIWYG window shows "the formatted results ... prior to
  outputting to PDF or printing", from the same formatter. (Resolves the earlier UNVERIFIED.)
  Windows only per that page. Source: https://www.antenna.co.jp/AHF/help/en/ahf-gui.html (checked 2026-11-29)

### Print production
- PDF/X-1a:2001, X-3:2002, X-1a:2003, X-2:2003, X-3:2003, X-4:2010, X-4p:2010, each listed as
  supporting "CMYK, Spot color"; PDF/A-1a/1b, 2a/2b/2u, 3a/3b/3u; PDF/UA-1.
  Source: https://www.antenna.co.jp/AHF/help/en/ahf-pdf.html (checked 2026-11-29)
- Output intent from an ICC profile or a condition identifier; ICC must be embedded for PDF/X-4.
  Source: https://www.antenna.co.jp/AHF/help/en/ahf-pdf.html (checked 2026-11-29)
- Crop marks at trim and bleed (`crop`, `crop-trim`), `axf:bleed` per side,
  `axf:crop-area-visibility`, `axf:overprint` (PDF only).
  Source: https://www.antenna.co.jp/AHF/help/en/ahf-ext.html (checked 2026-11-29, search snippet)
- `color-conversion="all-cmyk"` with a K100 black option (V7.4 R1).
  Source: https://www.componentsource.com/product/ah-formatter/releases/2811556 (checked 2026-11-29, search snippet)

### Data and variable-data printing
- Via XSLT upstream (see Authoring model); built-in mail-merge: UNVERIFIED.

### Scripting
- JavaScript is documented only as PDF viewer actions written into the output (`#JavaScript=...`
  link actions and `axf:action-type="javascript"` form actions), ignored when the option setting
  `allow-javascript="false"` is set and refused under PDF/A. JavaScript run by the formatter
  during layout: not documented in the extensions reference (not claimed absent).
  Source: https://www.antenna.co.jp/AHF/help/en/ahf-ext.html (checked 2026-11-29)

### Untrusted documents
- V7.5 R1: "The command line can set an upper limit on memory usage".
  Source: https://www.antennahouse.com/releases/formatter-v7.5-r1 (checked 2026-11-29)
- File and network confinement: UNVERIFIED.

### Deployment
- Windows x64, Linux 64-bit, Amazon Linux 2023 on Graviton2, macOS 14 (Apple silicon and Intel);
  CLI, .NET and COM (Windows only), Java, C/C++; Docker image.
  Source: https://www.antennahouse.com/formatter (checked 2026-11-29)

### Licence and price
- Reseller listings: Standard (XSL+CSS) perpetual 1 server licence (one processor) US$6,860 with
  90-day maintenance (re-confirmed by a second search, 2026-11-29; the reseller page itself returns
  403 to direct fetches); Lite (under 300 pages) XSL server US$1,960: UNVERIFIED (not re-found).
  Official price list not public (vendor pricing URL returned 404). Reseller prices may include a
  per-customer discount. Source: https://www.componentsource.com/product/ah-formatter/prices (checked 2026-11-29, search snippet)
- Lite edition: documents under 300 pages, "less than a third" the price, no MathML.
  Source: https://www.antennahouse.com/formatter (checked 2026-11-29)

### Maturity and ecosystem
- 26 years; maintenance releases about every six weeks in 2026 (MR1 January to MR7 October).
  Source: https://www.antennahouse.com/releases/tag/formatter-release (checked 2026-11-29)

### Where AH Formatter clearly beats pxml
- Seven PDF/X variants with spot colour plus PDF/A and PDF/UA; XSL-FO and CSS; DITA and MathML.
- 26 years of long-document typesetting; Windows with .NET and COM interfaces.

### Where pxml clearly beats AH Formatter
- Price (zero versus thousands per server).
- Designed pages, trap, fold marks and imposition in the source; not found in the AH pages read
  (the extensions reference has no match for "imposition", "trapping" or "fold", searched
  2026-11-29; not claimed absent).
- A browser preview from the same layout on any OS (AH's WYSIWYG preview is in its Windows GUI);
  documented file confinement and counted work budgets (AH documents a memory cap only).

---

## 5. PDFreactor

### What it is, who uses it
- A commercial HTML-to-PDF converter by RealObjects (Saarbrücken, founded 2000); announced May 2006.
  Source: https://pdfa.org/member/realobjects and https://gilbane.com/2006/05/realobjects-announces-pdfreactor/ (checked 2026-11-29, search snippets)
- Current version 12; hotfix 12.7.3 dated 2026-10-30.
  Source: https://www.pdfreactor.com/ (checked 2026-11-29)

### Authoring model
- HTML/CSS with JavaScript; CSS regions, running elements, grid, flexbox, baseline grids.
  Source: https://www.pdfreactor.com/ (checked 2026-11-29)

### Layout model
- Flowing text with CSS Paged Media and page boxes (TrimBox, MediaBox, BleedBox, CropBox, ArtBox).
  Source: https://www.pdfreactor.com/product/doc_html/manual-ws.html (checked 2026-11-29)

### Preview fidelity
- "PDFreactor Preview" desktop app (Windows/macOS installers) converts and previews with the same
  engine, but is "not recommended for use production".
  Source: https://www.pdfreactor.com/product/doc_html/manual-ws.html (checked 2026-11-29)

### Print production
- PDF/X-1a:2001, X-3:2002, X-1a:2003, X-3:2003, X-4, X-4p, with restrictions "enforced as far as
  possible" and conversions that fail on non-compliant content.
  Source: https://www.pdfreactor.com/product/doc_html/manual-ws.html (checked 2026-11-29)
- `outputIntent` (identifier plus ICC); colour conversion of CSS colours and images to CMYK.
  Source: https://www.pdfreactor.com/product/doc_html/manual-ws.html (checked 2026-11-29)
- Spot colours: `-ro-spot()` / `-ro-separation()` with tint and fallback, also in SVG.
  Source: https://www.pdfreactor.com/product/doc_html/manual-ws.html (checked 2026-11-29)
- Overprint via CSS after `addOverprint` is enabled.
  Source: https://www.pdfreactor.com/product/doc_html/manual-ws.html (checked 2026-11-29)
- Marks: `marks: crop -ro-bleed cross`, `-ro-marks-width/color`, registration mark size, colour
  bars (`-ro-colorbar-*: gradient-tint | progressive-color`).
  Source: https://www.pdfreactor.com/product/doc_html/manual-ws.html (checked 2026-11-29)
- The "Professional Printing package" (CMYK **and spot colours**, bleed and crop areas, printer and
  colour marks, **overprint**, PDF/X) is **not in the Pro tier**. (Corrected: the earlier list
  left out spot colours and overprint.)
  Source: https://www.pdfreactor.com/pricing/ (re-opened 2026-11-29)

### Data and variable-data printing
- No template language; JavaScript in the document (GraalJS) can build content. UNVERIFIED as a
  vendor data-merge feature.

### Scripting
- JavaScript in input documents is processed **automatically** (GraalJS, ECMAScript 2023; Rhino
  deprecated) and can be disabled with `javaScriptSettings.disabled`; Canvas, HighCharts, MathJax
  "work out of the box".
  Source: https://www.pdfreactor.com/product/doc_html/manual-ws.html and https://www.pdfreactor.com/ (checked 2026-11-29)

### Untrusted documents
- `securitySettings` layer against SSRF; requests to local addresses blocked by default;
  `conversionTimeout`, JavaScript and resource timeouts; the manual recommends firewalls on top.
  Source: https://www.pdfreactor.com/product/doc_html/manual-ws.html (checked 2026-11-29)

### Deployment
- Java library or Web Service; a Java VM required on Unix/Linux; `fontconfig` required; Docker
  image for the Web Service; clients for Java, .NET, PHP, Python, JavaScript and more.
  Source: https://www.pdfreactor.com/product/doc_html/manual-ws.html and https://www.pdfreactor.com/ (checked 2026-11-29)

### Licence and price
- Subscriptions: Pro US$199/month (4 concurrent conversions, 1 node, no print package, internal
  use only); Premium US$399/month (16, 1 node, print package); Cluster US$1,599/month (unlimited).
  OEM/Enterprise quoted; 30% education discount.
  Source: https://www.pdfreactor.com/pricing/ (checked 2026-11-29)
- Without a key: watermarks and extra evaluation pages; keyless use deprecated.
  Source: https://www.pdfreactor.com/product/doc_html/manual-ws.html (checked 2026-11-29)

### Maturity and ecosystem
- About 20 years (announced 2006); now at 12.7.x.
  Source: https://gilbane.com/2006/05/realobjects-announces-pdfreactor/ and https://www.pdfreactor.com/ (checked 2026-11-29)

### Where PDFreactor clearly beats pxml
- Modern JavaScript and charting libraries inside the document; full HTML/CSS.
- Enforced PDF/X with errors on non-compliance, plus PDF/A and PDF/UA; colour bars.
- Windows, Java and .NET integration.

### Where pxml clearly beats PDFreactor
- Print features at zero cost; PDFreactor charts US$399 a month minimum for CMYK, spot colours,
  overprint, bleed and PDF/X.
- No JVM; no JavaScript engine in the document path (pxml's script language has no closures,
  clock, random numbers or files, `REFERENCE.md:643`; no network built-in, `REFERENCE.md:939-940`).
- pxml's own stage stops on counted budgets, the same on every machine; PDFreactor uses wall-clock
  timeouts (`conversionTimeout`) and the JVM heap. Caveat: Tectonic, pxml's PDF stage, "is not
  counted" (`REFERENCE.md:933`).

---

## 6. Paged.js

### What it is, who uses it
- An open-source JavaScript library that paginates HTML in the browser for print; founded by Adam
  Hyde, maintained by Julien Taquet, Fred Chasen and Gijs de Heij.
  Source: https://pagedjs.org/ (checked 2026-11-29)
- npm `pagedjs` latest **0.4.3 (2023-07-06)**; `0.5.0-beta.2` (2024-10-04) on the beta tag;
  `pagedjs-cli` 0.4.3 (2023-07-20); MIT; first published 2018-04-09.
  Source: https://registry.npmjs.org/pagedjs and https://registry.npmjs.org/pagedjs-cli (checked 2026-11-29)
- GitHub mirror: 1,576 stars, last push 2026-11-14.
  Source: https://github.com/pagedjs/pagedjs (GitHub API, checked 2026-11-29)

### Authoring model
- HTML and CSS Paged Media as a polyfill; hooks via `--additional-script` "custom pagedjs handlers".
  Source: https://pagedjs.org/en/documentation/5-web-design-for-print/ and pagedjs-cli 0.4.3 `src/cli.js` (package source, checked 2026-11-29)

### Layout model
- Flowing text paginated in the browser; `@page` size support relies on the browser (Chromium).
  Source: https://pagedjs.org/en/documentation/3-w3c-specifications-for-printing/ (checked 2026-11-29, search snippet)
  UNVERIFIED: the second half rests on a search snippet and was not re-opened in verification.

### Preview fidelity
- The preview is the browser page that will be printed; PDFs come from the browser's print dialog
  or `pagedjs-cli` (Puppeteer driving Chromium).
  Source: https://pagedjs.org/en/documentation/5-web-design-for-print/ and pagedjs-cli 0.4.3 `package.json` (`puppeteer ^20.9.0`) (checked 2026-11-29)
- So preview and PDF share Chromium; a preview in another browser is a different renderer.
  (Analysis.)

### Print production
- `marks: crop cross` and `bleed` are supported.
  Source: https://pagedjs.org/en/documentation/5-web-design-for-print/ (checked 2026-11-29)
- CMYK, spot colours, overprint, PDF/X, output intents: not documented by Paged.js. Chromium
  writes colours to PDF as RGB (Vivliostyle's guide: `device-cmyk()` becomes `color(srgb …)` in the
  browser and needs post-processing).
  Source: https://docs.vivliostyle.org/en/cookbook/cmyk/ (checked 2026-11-29)

### Data and variable-data printing
- Any JavaScript in the page can build content before pagination (it is a browser page).
  UNVERIFIED as a documented Paged.js feature.

### Scripting
- Full browser JavaScript.

### Untrusted documents
- `pagedjs-cli` offers `--blockLocal`, `--blockRemote`, `--allowedPath`, `--allowedDomain` and
  `--timeout`; it launches Chromium with `--allow-file-access-from-files` when reading local files.
  Source: pagedjs-cli 0.4.3 `src/cli.js`, `src/printer.js` (package source, checked 2026-11-29)

### Deployment
- npm package plus a headless Chromium (Puppeteer); or a script tag in any page.
  Source: https://registry.npmjs.org/pagedjs-cli (checked 2026-11-29)

### Licence and price
- MIT, free. Source: https://registry.npmjs.org/pagedjs (checked 2026-11-29)

### Maturity and ecosystem
- No stable npm release since July 2023; still 0.x. Not abandoned: `pagedjs-cli` 0.5.0-beta.2 was
  published 2025-09-06 and the GitHub repo has commits in October 2026 (latest tag still v0.4.3).
  Source: https://registry.npmjs.org/pagedjs, https://registry.npmjs.org/pagedjs-cli and
  https://api.github.com/repos/pagedjs/pagedjs/commits (checked 2026-11-29)

### Where Paged.js clearly beats pxml
- Preview fidelity: what Chromium shows is what Chromium prints.
- Plain HTML/CSS/JS, runs in any modern browser, MIT and public.

### Where pxml clearly beats Paged.js
- Real CMYK, spot plates, overprint, output intents and PDF/X labelling; none is documented for
  Paged.js, and Chromium writes RGB.
- No browser in the build path; counted budgets instead of a Chromium process.
- Actively released (v0.1.1 in November 2026) versus no stable release since 2023 (Paged.js is
  still developed: betas in 2024-2025, commits in October 2026; do not call it abandoned).

---

## 7. Vivliostyle

### What it is, who uses it
- "An open source project for a new typesetting system" using CSS to typeset HTML; products:
  Viewer, CLI, Pub (alpha), Core and Print libraries; funded by backers and sponsors.
  Source: https://vivliostyle.org/ (checked 2026-11-29)
- `@vivliostyle/cli` **11.6.0 (2026-11-25)**, `@vivliostyle/core` 2.47.0 (2026-11-24); AGPL-3.0.
  Source: https://registry.npmjs.org/@vivliostyle/cli and https://registry.npmjs.org/@vivliostyle/core (checked 2026-11-29)
- Named users: UNVERIFIED.

### Authoring model
- HTML/CSS or Markdown (VFM), with themes; `vivliostyle.config.js`.
  Source: https://cdn.jsdelivr.net/npm/@vivliostyle/cli@11.6.0/README.md (checked 2026-11-29)

### Layout model
- Flowing text with CSS Paged Media; EPUB and web publication outputs as well as PDF.
  Source: https://cdn.jsdelivr.net/npm/@vivliostyle/cli@11.6.0/README.md (checked 2026-11-29)

### Preview fidelity
- `vivliostyle preview` and `build` both drive the Vivliostyle Viewer in a browser (Chrome by
  default, `--browser firefox` possible), so the preview is the renderer that prints.
  Source: https://cdn.jsdelivr.net/npm/@vivliostyle/cli@11.6.0/README.md (checked 2026-11-29)

### Print production
- `--crop-marks`, `--bleed` (default 3mm), `--crop-offset`.
  Source: https://cdn.jsdelivr.net/npm/@vivliostyle/cli@11.6.0/README.md (checked 2026-11-29)
- `--cmyk` converts `device-cmyk()` colours: MuPDF rewrites RGB operators to CMYK after Chromium
  writes the PDF; raster images, gradients, filters/blend modes and alpha are not converted, SVG
  colours need a `reserveMap`. Source: https://docs.vivliostyle.org/en/cookbook/cmyk/ (checked 2026-11-29)
- `pdfPostprocess.pdfx` (merged 2026-10-19) writes PDF/X-4 or PDF/X-1a:2003 identification and an
  ICC output intent; its own schema says "This is a label only: the content is neither converted
  nor checked". Source: https://github.com/vivliostyle/vivliostyle-cli/pull/939 and
  `@vivliostyle/cli` 11.6.0 dist (package source, checked 2026-11-29)
- The older Ghostscript `press-ready` PDF/X-1a path is deprecated and hidden from `--help`; an RFC
  (opened 2026-11-06) proposes removing it.
  Source: https://github.com/vivliostyle/vivliostyle-cli/issues/949 (checked 2026-11-29)
- Spot colours and overprint: not found in the CMYK guide or the 11.6.0 package source.

### Data and variable-data printing
- Templates and themes through the config; no data-merge feature found. UNVERIFIED.

### Scripting
- Browser JavaScript; the viewer takes `allowScripts=false` as a parameter.
  Source: https://cdn.jsdelivr.net/npm/@vivliostyle/cli@11.6.0/README.md (checked 2026-11-29)

### Untrusted documents
- `--timeout` (default 300 s); `--image` renders inside a Docker image. Other confinement:
  UNVERIFIED. Source: https://cdn.jsdelivr.net/npm/@vivliostyle/cli@11.6.0/README.md (checked 2026-11-29)

### Deployment
- Node.js CLI that downloads or uses a browser (`@puppeteer/browsers`, `puppeteer-core`), MuPDF via
  WebAssembly, Vite. Source: `@vivliostyle/cli` 11.6.0 `package.json` (checked 2026-11-29)

### Licence and price
- AGPL-3.0, free. Source: https://registry.npmjs.org/@vivliostyle/cli (checked 2026-11-29)

### Maturity and ecosystem
- CLI on npm since 2019-12-20; vivliostyle-cli repo 247 stars, pushed 2026-11-25.
  Source: https://registry.npmjs.org/@vivliostyle/cli and https://github.com/vivliostyle/vivliostyle-cli (GitHub API, checked 2026-11-29)

### Where Vivliostyle clearly beats pxml
- Browser-exact preview, Markdown input, EPUB output, active releases (CLI 11.6.0 on 2026-11-25),
  public repo.

### Where pxml clearly beats Vivliostyle
- CMYK for every vector colour including gradient stops (`REFERENCE.md:297-299`) and spot plates
  with overprint; Vivliostyle's CMYK skips gradients and images, and its PDF/X is a label it says is
  unchecked (pxml's is also a label, but its colour model is native, not a post-process).
  REFUTED earlier wording "across the whole document": pxml does not convert photos either
  ("Photos are not converted by pxml", `REFERENCE.md:299`), so on images the two are level.
- No browser, Node or WebAssembly runtime; MIT rather than AGPL-3.0.

---

## Side-by-side (for the UX table)

| | Input | Preview = PDF engine? | CMYK | Spot | Overprint | PDF/X | PDF/A, UA | JS | Untrusted guards | Price |
|---|---|---|---|---|---|---|---|---|---|---|
| **pxml 0.1.1** | PML | One layout, two renderers (SVG / XeTeX) | yes | yes, tints | yes, plus trap | label X-1a/3/4, not certified | no | no (own script) | root confinement, counted budgets | free (MIT `LICENSE`, repo private) |
| **Prince 17** | HTML/XML/MD + CSS | PDF only | yes | yes | yes | X-1a, X-3, X-4, X-4p | yes | opt-in ES5+ | no-network, no-local-files | $495 desktop, $3,800 server |
| **DocRaptor** | HTML + CSS (API) | PDF only | yes | UNVERIFIED | UNVERIFIED | X-4 (by pipeline) | yes | two engines | runs remote, 60/600 s | free 5/mo, $15–$1,000/mo |
| **WeasyPrint 70** | HTML + CSS | PDF only | yes (v67+) | no native plate (maintainer); post-process `finisher` | not documented | X-1a, X-3, X-4, X-5g, not guaranteed valid | yes | no (secondary sources only) | DIY sandbox advised | free (BSD) |
| **AH Formatter 7.5** | XSL-FO or HTML + CSS | WYSIWYG in Windows GUI (same formatter) | yes | yes | yes | X-1a…X-4p (7) | yes | PDF viewer actions only documented | memory cap | ~$6,860 server (reseller) |
| **PDFreactor 12** | HTML + CSS + JS | Preview app (dev only) | yes (Premium+) | yes (Premium+) | yes (Premium+) | X-1a, X-3, X-4, X-4p, enforced (Premium+) | yes | on by default | SSRF layer, timeouts | $199–$1,599/mo |
| **Paged.js 0.4.3** | HTML + CSS + JS | yes (Chromium) | not documented | not documented | not documented | not documented | not documented | yes | CLI block/allow lists | free (MIT) |
| **Vivliostyle CLI 11.6** | HTML/Markdown + CSS | yes (browser) | post-process, partial | not found | not found | label X-4/X-1a, unchecked | not found | yes | timeout, Docker | free (AGPL-3.0) |

## Gaps and UNVERIFIED items

- Prince: named customers; whether PDF TrimBox/BleedBox are written (Paged Media page silent).
- DocRaptor: age (owner now sourced: Artifex Software Inc. per the docs footer); spot and overprint
  on the current pipeline.
- WeasyPrint: overprint; crop-mark detail; named users; a first-party statement on JavaScript.
- AH Formatter: official price list (vendor URL 404, reseller prices used; Lite price not
  re-found); formatting-time JavaScript; file/network confinement.
- Paged.js: whether `@page` size depends on Chromium (search snippet only).
- PDFreactor: first-release year beyond the 2006 announcement.
- Paged.js and Vivliostyle: any data-merge feature; Vivliostyle file confinement.

## Copy guardrails drawn from this research

- Do not say any of these engines "can't do CMYK" or "can't do PDF/X": Prince, WeasyPrint (v67+),
  AH Formatter, PDFreactor and Vivliostyle all document some PDF/X path.
- Concede PDF/A, PDF/UA and PDF/X profile output to Prince, AH Formatter, PDFreactor and
  WeasyPrint. Do not write "certified": no source shows certification (PDFreactor enforces PDF/X
  restrictions; WeasyPrint says its variants are not guaranteed valid).
- Do not say WeasyPrint "can't do spot colours" flat: its maintainer says there is no native way
  to set a separate plate, but a `finisher` post-process can. "No spot plates without
  post-processing" is the accurate line.
- Do not call Paged.js abandoned; say "no stable release since July 2023".
- pxml's counted budgets stop pxml, not Tectonic; say "the compiler stops at counted budgets",
  not "the whole PDF build is bounded".
- Concede preview fidelity to Paged.js and Vivliostyle (browser is the renderer).
- pxml's defensible lines: press features (spot tints, overprint, trap, folds, imposition) in the
  markup at no cost; untrusted-input confinement and counted budgets; one layout feeding a
  no-viewer browser preview and the PDF; designed fixed pages rather than flowing HTML.
- Do not call pxml "open source" while its repository is private (`pxml.md` §10).

## Verification

Adversarial fact-check, 2026-11-29. Every pxml claim was re-read at `pxml` commit `c9e4f6d`
(`README.md`, `docs/REFERENCE.md`, `src/doc.zig`, `examples/tour/58-folds-and-panels.pml`, `git tag`,
`LICENSE`). Competitor claims were re-opened at the cited URL, or in the npm tarball and GitHub API,
or searched again. Negative ("cannot", "not documented") claims got the closest look.

**Confirmed unchanged (sample of the load-bearing ones):** Prince 17 dated September 2026; its
PDF/X, PDF/A and PDF/UA profile list; `@prince-color`, `prince-overprint()`,
`--pdf-output-intent`, `--convert-colors`; JavaScript off by default, passes "not limited" without
`--max-passes`; no memory, CPU or page-box option on the command-line page; prices ($495, $3,800,
$2,660 at 5+, $1,900 academic, ~$2,000/yr site, $950 support). DocRaptor pipelines 6 to 10.1
mapping Prince 11.4 to 15.1 (10.1 default), profile list, 60 s and 600 s limits, all eight plan
prices. WeasyPrint 70.0 on 2026-09-08 with CVE-2026-55073; 67.0 on 2025-12-02 adding CMYK and
PDF/X; 69.0 `--output-intent`; CVE fixes in 68.0, 69.0, 70.0; the `--pdf-variant` list; the
untrusted-input quotes; BSD-3-Clause; repo created 2011-08-09, 9,815 stars. AH Formatter V7.5 R1
2025-12-04 to MR7 2026-10-29; seven PDF/X variants with "CMYK, Spot color"; `axf:overprint`,
`crop-trim`, `axf:bleed`, `all-cmyk`; memory cap in R1; platforms, APIs, Docker, Lite edition terms;
$6,860 reseller price. PDFreactor 12.7.3 on 2026-10-30; GraalJS ES2023, Rhino deprecated; JS
processed automatically and can be disabled; PDF/X list "enforced as far as possible"; `-ro-spot`,
`addOverprint`, colour bars, page boxes; Preview app "not recommended for use production"; local
addresses blocked; JVM needed on Unix/Linux; tier prices. Paged.js 0.4.3 dates, beta tag, MIT,
1,576 stars; pagedjs-cli flags and `--allow-file-access-from-files` in the 0.4.3 source; `puppeteer
^20.9.0`. Vivliostyle CLI 11.6.0 on 2026-11-25, core 2.47.0, AGPL-3.0; CMYK guide limits;
`pdfPostprocess.pdfx` merged 2026-10-19 with the "label only" schema text; press-ready deprecated
and `hideHelp()` in the 11.6.0 source; RFC #949 opened 2026-11-06. pxml baseline lines, the fold
marks (`fold-x`/`fold-y`, `REFERENCE.md:335`), tags v0.1.0 and v0.1.1 on 2026-11-28, 71 lessons,
MIT `LICENSE`.

**REFUTED and corrected (5):**
1. One-paragraph version: "certified PDF/A, PDF/UA and PDF/X". No source shows certification;
   reworded to "profile output". Guardrail updated to match.
2. Prince "where it beats pxml": "wrappers for Python, Node.js, Java, .NET and PHP". The download
   page lists wrappers for Java, .NET and PHP only; pip and npm packages bundle the engine.
3. WeasyPrint "not guaranteed to be valid": the quoted API-reference sentence covers PDF/A and
   PDF/UA only. Re-sourced to `common_use_cases.html`, which says it for every variant.
4. WeasyPrint JavaScript: attributed to "a WeasyPrint maintainer"; the commenter (`sbplat`) is a
   Stirling-PDF collaborator and not a WeasyPrint contributor. The claim now rests on secondary
   sources and says so.
5. pxml vs Vivliostyle: "CMYK across the whole document". pxml does not convert photos
   (`REFERENCE.md:299`); narrowed to vector colours and gradient stops.

**Strengthened or resolved with new sources:**
- WeasyPrint spot colours: from "UNVERIFIED, no issue found" to "no native separate plate", quoting
  the maintainer in issue #2912 (2026-09-07), with the `finisher` workaround. Table updated.
- AH Formatter preview: from UNVERIFIED to a documented Windows GUI with a WYSIWYG window. Table
  and "where pxml wins" line updated.
- AH Formatter JavaScript: from UNVERIFIED to "PDF viewer actions only documented"
  (`allow-javascript` option); formatting-time JavaScript stays not documented.
- DocRaptor owner: Artifex Software Inc., per the docs footer copyright.
- DocRaptor JavaScript: both engines "disabled by default" added.
- PDFreactor print package: spot colours and overprint are also Premium-only; added to the text,
  the "where pxml wins" line and the table.
- Prince non-commercial licence and DocRaptor marks/CMYK pages: re-opened directly rather than
  relying on search snippets.

**Qualified (true but over-broad for copy):**
- Prince "designed pages only through CSS positioning": the unsourced "only" is withdrawn and the
  line is now marked UNVERIFIED.
- pxml counted budgets: they stop pxml, not Tectonic (`REFERENCE.md:933, 966`). Caveat added to
  the Prince and PDFreactor lines and to the guardrails.
- pxml "deterministic build": byte-identical given `SOURCE_DATE_EPOCH` and declared fonts;
  installed fonts can differ without `--no-system-files` (`REFERENCE.md:962-965`).
- Paged.js maturity: no stable release since 2023 is right, but there was a CLI beta on 2025-09-06
  and repo commits in October 2026. A note added so the copy does not call it abandoned.

**Still UNVERIFIED after this pass:** named customers or users for every engine; Prince
first-party preview tool and data binding; DocRaptor age; WeasyPrint overprint; AH Lite price,
XSLT data path, mail-merge, file/network confinement, formatting-time JavaScript; PDFreactor
founding detail beyond the 2006 announcement; Paged.js `@page` size reliance on Chromium; any
data-merge feature in Paged.js or Vivliostyle; Vivliostyle file confinement; "large user bases".
