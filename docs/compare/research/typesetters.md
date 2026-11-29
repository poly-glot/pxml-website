# Code-first typesetters compared with pxml

Research for the landing page's compare section. Compiled 2026-11-29.

Rules used in this file:

- Every outside claim carries a source URL and "(checked 2026-11-29)".
- **UNVERIFIED** marks a claim no source confirmed. "Not found in the docs" means the official page was read and
  the feature is not mentioned. That is weaker than a source saying the feature is missing, so copy must not turn it
  into "X lacks Y".
- pxml claims come from the pxml repository itself: `pxml/docs/REFERENCE.md` (cited as REF §n), `pxml/README.md`
  and `pxml/src/tex.zig`, at commit `c9e4f6d` (release v0.1.1).

---

## 0. pxml baseline (what the other tools are measured against)

Everything here is from the pxml repo, not the web.

| Topic | What pxml does | Source |
|---|---|---|
| What it is | Compiles PML, an HTML/JSX-flavoured markup, to a Tectonic (XeTeX + TikZ) project for the PDF and to `preview.html` (one SVG per page). Both come from one layout pass. | README.md; REF intro |
| Authoring | XML/HTML-like elements (`<page>`, `<box>`, `<table>`, `<text>`), components (`<define>`), loops (`<for>`), JSON data (`<data>`), an expression language and `<script>` functions | REF §1, §3 |
| Layout model | Designed fixed pages: origin at the top-left of the trim box, absolute and flow placement. Also runs text across columns and pages, with floats and footnotes. | REF §1 "Coordinates", §2 "Running text across columns and pages", "Floats and footnotes" |
| Preview | SVG in any browser, from the same layout pass as the TeX. The browser draws it, not TeX, and **the preview cannot show overprint**: it only tags the element. | README.md; REF §1 Colours ("The preview cannot show overprint") |
| CMYK | `cmyk()` written to the PDF as CMYK; `convert="cmyk"` turns every RGB vector colour to CMYK at build time. Photos are not converted; you convert them yourself with an ICC pair. | REF §1 Colours, lines 207, 296-306 |
| Spot colours | `<spot>` writes `/Separation` colour spaces with a CMYK fallback; tints become `scn` values | REF §1 Colours, line 232 |
| Overprint and trapping | `overprint="true"` sets `/OP /op /OPM 1`; trap strokes that overprint | REF lines 287-294 |
| Boxes and marks | TrimBox, BleedBox, ArtBox on every page; `bleed=`, `marks="crop cross"`; marks print in `/Separation /All`; `media-margin` to match an imposition | REF §6, line 234, 335, 536 |
| PDF/X and ICC | `<output intent= icc= standard="PDF/X-4">` embeds the ICC as OutputIntent and DefaultCMYK and sets `GTS_PDFXVersion`; X-1a and X-3 warn on live transparency and flatten layers. pxml writes the metadata and warns. It does not certify conformance: the reference says to use Acrobat Preflight or callas pdfToolbox for strict PDF/X-4 sign-off. | REF line 296, §6; src/tex.zig `warn_pdfx` |
| Imposition | `sequence`, `repeat` (step and repeat), `booklet` (saddle stitch), `signature` (8 and 16 pages), work and tumble. No creep allowance. | REF §2 imposition paragraph |
| Layers | Up to 64 optional content groups (dieline, varnish, language) | REF §2 layers paragraph |
| Data | JSON via `<data>`, `--data` and `--set` on the command line, loops, `sum`/`map`/`sortBy` and other functions | REF §3 |
| Untrusted documents | File reads confined to `--root`; symlink escapes refused; DOCTYPE external entities never read; preview has no `<script>` and drops `javascript:` links; TeX strings escaped; Tectonic run with `--untrusted` under a 240 s deadline; count-based budgets (4096 MiB memory, 2^31 work units, 10,000 pages, 262,144 elements and more). **pxml says it is not a sandbox for Tectonic.** | REF §7 |
| Scripting | Its own small interpreter: no file, network, process, clock or random built-ins; 10,000,000 steps and 64 MiB per call | REF §7 Scripts, Budgets |
| Deployment | Zig, `std` only. Needs Tectonic for the PDF. macOS and Linux, **Windows not supported**. Docker image `ghcr.io/poly-glot/pxml`. Hosted playground. | README.md; pxml-website/public/index.html (closing command) |
| Licence and price | MIT, free | README.md |
| Maturity | v0.1.1 (tags v0.1.0 and v0.1.1). New, small ecosystem, no package registry. | `git tag` |

Honest weak spots to keep in mind for every comparison: pxml is at 0.1, has no Windows build, no package
ecosystem, no hosted collaboration, depends on Tectonic for its PDF, and does not certify PDF/X.

---

## 1. Typst

**What it is and who uses it.** "a new markup-based typesetting system that is designed to be as powerful as LaTeX
while being much easier to learn and use", with "Built-in markup for the most common formatting tasks", "A tightly
integrated scripting system" and "Fast compile times thanks to incremental compilation".
https://github.com/typst/typst/blob/main/README.md (checked 2026-11-29). Who uses it: academic and technical writing
is the evident core audience (journal templates, theses). The repository has 57.5k stars and 1.8k forks.
https://github.com/typst/typst (checked 2026-11-29). Named institutional users: UNVERIFIED.

**Latest release.** v0.15.1, 17 July 2026, marked Latest on GitHub; nothing newer listed. v0.15.0 came out
15 June 2026. https://github.com/typst/typst/releases (checked 2026-11-29). 0.15.1 updates New Computer Modern
fonts to 8.1.1. https://typst.app/docs/changelog/0.15.1/ (checked 2026-11-29). The 0.15 blog post calls it "our
latest and largest release to date". https://typst.app/blog/2026/typst-0.15 (checked 2026-11-29)

**Input language.** Typst markup plus `#`-prefixed code (functions, set rules, show rules).
https://github.com/typst/typst/blob/main/README.md (checked 2026-11-29)

**Layout model.** Flowing text first: pages are produced by flowing content through `page` settings, with absolute
placement available. The repo describes itself as markup for documents, as powerful as LaTeX.
https://github.com/typst/typst/blob/main/README.md (checked 2026-11-29). "Flow-first" is our reading of the design,
not a quote: treat it as editorial.

**Preview fidelity.** `typst watch` recompiles incrementally on change, and the project aims to be "fast enough to
realize instant preview". https://github.com/typst/typst/blob/main/README.md (checked 2026-11-29). The preview comes
from the same compiler as the PDF. Whether the on-screen rasteriser matches the PDF in every colour edge case (CMYK
on screen) is not documented; the colour docs warn "The conversion to RGB for display preview might differ from how
your printer reproduces the color." https://typst.app/docs/reference/visualize/color/ (checked 2026-11-29)

**Print production.**

| Feature | Status | Source |
|---|---|---|
| CMYK | Yes: "Device CMYK through the `cmyk` function". "CMYK colors are not currently supported when PDF/A output is enabled." | https://typst.app/docs/reference/visualize/color/ (checked 2026-11-29) |
| CMYK images | "CMYK images now work properly in PDF export" (0.14) | https://typst.app/docs/changelog/0.14.0/ (checked 2026-11-29) |
| Spot / separation colours | Yes since 0.15: "Added support for spot colors (also called separation colors)"; `color.spot` with a fallback and an `"all"` colorant | https://typst.app/docs/changelog/0.15.0/ ; https://typst.app/docs/reference/visualize/color/ (checked 2026-11-29) |
| Overprint | Not found in the colour docs; no Typst issue titled "overprint" either (GitHub issue search, 2026-11-29) | https://typst.app/docs/reference/visualize/color/ (checked 2026-11-29) |
| Bleed | Yes since 0.15: "Added bleed parameter to page element to set up bleed margins" | https://typst.app/docs/changelog/0.15.0/ (checked 2026-11-29) |
| Trim / bleed boxes | "In PDF export, if the bleed is non-zero, a `TrimBox` is defined for the page." BleedBox and ArtBox not mentioned. | https://typst.app/docs/reference/layout/page/ (checked 2026-11-29) |
| Crop / registration marks | Not native (not on the page docs). The community package **markly 0.4.0** (MIT, Chad Skeeters) adds "bleed, cut and registration marks"; its author writes "some future version of Typst will obsolete this package". Known limits: "`inside`/`outside` margins don't work on pages". | https://typst.app/docs/reference/layout/page/ ; https://typst.app/universe/package/markly (checked 2026-11-29) |
| Imposition | Not native. Community package `sheetwise` 0.1.0 (MIT), "Arrange print items on press sheets": gangs items in row and column grids, saddle-stitch booklets, per-item and shared grid crop marks. | https://typst.app/universe/package/sheetwise (checked 2026-11-29, package page opened in verification) |
| PDF/X | Not supported: the PDF reference lists PDF 1.4-2.0, PDF/A (1b to 4e) and PDF/UA-1 only, and does not mention PDF/X, output intents or ICC. The feature request "Support for PDF/X standards" (issue #6012, opened 6 March 2025) is still open. 0.15 can target several PDF standards at once (e.g. PDF/UA-1 and PDF/A-2a). | https://typst.app/docs/reference/pdf/ ; https://github.com/typst/typst/issues/6012 ; https://typst.app/docs/changelog/0.15.0/ (checked 2026-11-29) |
| ICC output intent | No user-supplied press (CMYK) output intent in the PDF or colour docs (the 0.14 and 0.15 changelogs do not mention ICC either). Caveat: Typst does handle the output intent PDF/A requires (issue #3002 "PDF/A: 6.2.3 Output Intent", closed 1 October 2024), so do not write "Typst writes no output intent". | https://typst.app/docs/reference/pdf/ ; https://github.com/typst/typst/issues/3002 (checked 2026-11-29) |

History note for copy: the bleed request (issue #3131, opened 4 January 2024) was "Resolved by #6357" and closed on
26 May 2026. https://github.com/typst/typst/issues/3131 (checked 2026-11-29). The forum thread asking for bleed,
trim, slug and crop marks ran from 2024 to 23 January 2025.
https://forum.typst.app/t/bleed-trim-slug-crop-marks-for-printing/123 (checked 2026-11-29). **Typst is moving
towards print fast; any "Typst can't do bleed or spot colours" line is now false.**

**Data and variable-data printing.** Typst's Data Loading category has `json`, `csv`, `yaml`, `toml`, `xml`, `cbor`
and `read`. https://typst.app/docs/reference/data-loading/ (checked 2026-11-29, opened in verification). Scripts loop
over the loaded data. No mail-merge or PDF/VT feature found.

**Scripting.** Built-in scripting language. Plugins are WebAssembly modules that "run in isolation from your
system"; "printing, reading files, or similar things are not supported" in plugins; purity is expected, not enforced.
https://typst.app/docs/reference/foundations/plugin/ (checked 2026-11-29)

**Untrusted documents.** File access is confined to the project root: "For security and reproducibility reasons"
a project "can only access paths within its project root", changed with `--root`; this has been so since 0.6.0.
https://typst.app/docs/reference/foundations/path/ ; https://typst.app/docs/changelog/0.6.0 (checked 2026-11-29,
both pages opened in verification; 0.6.0, 30 June 2023: "Now denies file access outside of the project root"). WASM plugins are isolated (above). Documented memory, time or page budgets:
not found, UNVERIFIED.

**Deployment.** Rust; pre-built binaries, Homebrew, winget, Snap, cargo, Nix and the Docker image
`ghcr.io/typst/typst:latest`; Linux, macOS and Windows. https://github.com/typst/typst (checked 2026-11-29). Also a
hosted web app and an on-premises edition (below).

**Licence and price.** Compiler: Apache-2.0. https://github.com/typst/typst (checked 2026-11-29). typst.app:
Free $0 (200 MB, 100 files a project); Pro $7.99 a month, 14% off yearly (2 GB, 1,000 files, comments, private
packages, Git sync, Zotero/Mendeley); On-Premises custom price, from 5 organisation members (own data centre, LDAP,
priority support). https://typst.app/pricing (checked 2026-11-29). The web app's own licence is not stated on the
repo page: UNVERIFIED whether it is proprietary.

**Maturity and ecosystem.** Repo created 24 September 2019 (GitHub API `created_at`), 57.5k stars, 5,003 commits,
pre-1.0 (0.15). https://github.com/typst/typst (checked 2026-11-29). A package registry, Typst Universe, hosts
community packages such as markly. https://typst.app/universe/package/markly (checked 2026-11-29). Package count:
UNVERIFIED.

**Where Typst clearly beats pxml.**
- Ecosystem and community: 57.5k stars, a package registry, journal templates. pxml is at 0.1.1 with no registry.
- Long-form writing, maths, bibliographies and accessible PDF: PDF/A (all parts) and PDF/UA-1 output; MathML in HTML
  export (0.15). pxml offers no PDF/A or PDF/UA mode (not in REF).
- Collaboration: a hosted, real-time web editor with comments and an on-premises edition. pxml has a playground, not
  a collaborative editor.
- Platforms: Windows is supported; pxml has no Windows build.
- One self-contained binary for PDF; pxml needs Tectonic beside it.

**Where pxml clearly beats Typst.**
- PDF/X: pxml writes ICC OutputIntent, DefaultCMYK and `GTS_PDFXVersion` (X-1a, X-3, X-4) with transparency
  warnings. Typst's PDF docs list no PDF/X and no press output intent, and its PDF/X request (#6012) is open. pxml
  does not certify PDF/X either, so say "writes PDF/X metadata", not "PDF/X compliant".
- Overprint and trapping: pxml has `overprint="true"` and trap strokes; neither is in Typst's colour docs.
- Full page boxes and marks built in: pxml sets TrimBox, BleedBox and ArtBox and draws crop and registration marks
  in `/Separation /All`. Typst sets a TrimBox and needs a community package for marks.
- Imposition built in (booklet, signatures, step and repeat, work and tumble); Typst needs packages.
- `convert="cmyk"` removes DeviceRGB from vector content at build time.
- Documented, count-based budgets for untrusted documents (memory, work units, pages, elements). Typst documents
  root confinement but no budgets that we found.
- Authoring model: HTML/JSX/SVG-shaped markup for designed fixed pages.

Keep the existing tone: Typst is excellent for documents; pxml is built for press output.

---

## 2. LaTeX (with pdfx, crop, colorspace) and Tectonic

**What it is and who uses it.** The long-standing TeX macro package for academic, scientific and book publishing,
distributed mainly through TeX Live. TeX Live 2026 "was released on 1 March 2026". https://tug.org/texlive/
(checked 2026-11-29). Audience claims beyond this are general knowledge: UNVERIFIED as a sourced statement.

**Input language.** TeX macro markup (`\documentclass`, environments, packages). General knowledge, not separately
sourced.

**Layout model.** Flowing text first (paragraph and page builder); absolute placement through packages. Editorial
reading, not a quote.

**Preview fidelity.** Editors show the compiled PDF itself, so preview and output are the same file. There is no
separate fast preview engine in core LaTeX. Editorial; no single source.

**Print production.**

| Feature | Status | Source |
|---|---|---|
| PDF/X | `pdfx` 1.6.5f (2024-07-01; manual footer "1.6.5f/2024/07/01", re-read in verification) generates PDF/X-1a (2001, 2003), X-3 (2002, 2003), X-4 and X-4p (2008, 2010), X-5g and X-5pg; X-5n "Experimental, not fully implemented". Works with pdfTeX, and with LuaLaTeX and XeLaTeX "with some limitations". Also PDF/A, PDF/E, PDF/VT (experimental). Maintainer Ross Moore; LPPL 1.3. | https://ctan.org/pkg/pdfx ; https://mirrors.ctan.org/macros/latex/contrib/pdfx/pdfx.pdf (checked 2026-11-29) |
| ICC output intent | pdfx handles "Metadata and Color" profiles as part of the standard (manual §1-2) | https://mirrors.ctan.org/macros/latex/contrib/pdfx/pdfx.pdf (checked 2026-11-29) |
| Crop marks | `crop` 1.10.2 (2020-06-05): "corner marks for camera alignment as well as for trimming paper stacks"; LPPL 1.1. `zwpagelayout` 1.4e also prints crop marks (TeX via dvips/dvipdfmx and pdfTeX). | https://ctan.org/pkg/crop ; https://ctan.org/pkg/zwpagelayout (checked 2026-11-29) |
| Spot colours and overprint | `colorspace` 1.3: "Currently, only spot colors and overprinting are supported"; needs xcolor; pdfTeX and LuaTeX (XeTeX not listed); MIT; last CTAN update 2019-03-26 | https://ctan.org/pkg/colorspace (checked 2026-11-29) |
| CMYK | Through `xcolor` cmyk model. Not separately sourced: UNVERIFIED as a citation, though widely known. |  |
| Bleed, TrimBox/BleedBox | Package-dependent (geometry, crop, zwpagelayout, pdfx). Which package writes BleedBox: UNVERIFIED. |  |
| Imposition | Packages exist (e.g. `pdfpages`); not checked in this pass: UNVERIFIED. |  |

Note: print support is spread across separate packages of different ages and engine coverage. `colorspace` does not
list XeTeX, which is the engine Tectonic (and so pxml) uses; pxml writes its own `/Separation` and overprint code
instead.

**Data and variable-data printing.** Possible through packages (datatool and others) and external generators.
Not checked: UNVERIFIED.

**Scripting.** TeX macros; Lua with LuaLaTeX. General knowledge.

**Untrusted documents.** TeX Live ships `openout_any = p` (paranoid), `openin_any = a` (reads anywhere) and
`shell_escape = p` (restricted list) by default: confirmed in the kpathsea `texmf.cnf` (lines 643, 700, 716) of the
TeX Live source mirror. https://github.com/TeX-Live/texlive-source/blob/trunk/texk/kpathsea/texmf.cnf (checked
2026-11-29, in verification; replaces the earlier mailing-list snippets). Note `openin_any = a`: a TeX run may read
any file the user can, which is the opposite of pxml's root confinement. Tectonic's
`--untrusted` "disable[s] all known-insecure features", and shell escape cannot then be enabled; the environment
variable form "can trivially" be defeated by untrusted scripts.
https://tectonic-typesetting.github.io/book/latest/v2cli/compile.html (checked 2026-11-29). Documented time or work
budgets for a TeX run: not found.

**Deployment.** TeX Live full install "By default, everything is installed (7+GB)".
https://tug.org/texlive/quickinstall.html (checked 2026-11-29). Tectonic 0.17.0 is "a modernized, complete,
self-contained TeX/LaTeX engine, powered by XeTeX and TeXLive" (REFUTED as quoted: the earlier quote dropped
"complete"; corrected from https://tectonic-typesetting.github.io/en-US/), that downloads support files on demand; MIT.
https://tectonic-typesetting.github.io/en-US/ (checked 2026-11-29). Hosted: Overleaf (GBP, monthly / yearly):
Free £0; Student £10 / £76; Standard £18 / £159; Pro £36 / £319; paid plans get "24x Basic" compile time.
https://www.overleaf.com/user/subscription/plans (checked 2026-11-29)

**Licence and price.** Free; packages under LPPL or other free licences (see each row above).

**Maturity and ecosystem.** Decades old, annual TeX Live releases, thousands of CTAN packages. Package count:
UNVERIFIED.

**Where LaTeX clearly beats pxml.**
- The widest PDF/X range through pdfx (including X-5 variants) and PDF/A, PDF/E, PDF/VT.
- Ecosystem depth: CTAN, journal classes, decades of answers.
- Maths and long-form typesetting maturity.
- Hosted collaboration through Overleaf.
- Windows support.

**Where pxml clearly beats LaTeX.**
- One element set covers CMYK, spot, overprint, trapping, boxes, marks, ICC output intent and imposition; LaTeX
  spreads these over packages whose engine coverage differs (`colorspace` lists no XeTeX).
- A browser preview from the same layout pass, in milliseconds, instead of a full TeX run per change. (pxml
  preview speed is a claim the site already makes; a measured number is UNVERIFIED in this file.)
- HTML/JSX/SVG-shaped markup and JSON data instead of TeX macros.
- Untrusted input: root confinement, escaped TeX, `--untrusted`, a deadline and count budgets, written down in one
  section (REF §7). Stock TeX Live reads any file (`openin_any = a`) but restricts writes and shell escape.
- Note for copy: pxml uses XeTeX through Tectonic for its PDF, so "pxml replaces TeX" is false. "pxml writes the TeX
  for you" is accurate.

---

## 3. ConTeXt

**What it is and who uses it.** "A full featured, parameter driven macro package, which fully supports advanced
interactive documents"; maintainer Hans Hagen; CTAN version 2026-09-10; licence listed as "Free license not otherwise
listed"; home https://www.pragma-ade.nl/. https://ctan.org/pkg/context (checked 2026-11-29). The source mirror's
`cont-new.mkiv` carries `\newcontextversion{2026.10.31 00:48}` (last push 31 October 2026).
https://github.com/contextgarden/context/blob/main/tex/context/base/mkiv/cont-new.mkiv (checked 2026-11-29).
Users: UNVERIFIED.

**Engine.** ConTeXt LMTX runs on LuaMetaTeX, the successor of the LuaTeX engine (the quote "the lean and mean
successor of the LuaTeX engine" is UNVERIFIED: a re-search did not surface the wording); since TeX Live 2023 the
default ConTeXt is LMTX (re-search in verification found Hagen's TUGboat article tb136 saying so). https://ctan.math.washington.edu/tex-archive/macros/context/base/doc/leaflet-luametatex.pdf ;
https://tug.org/texlive/files/tb136hagen-texlive.pdf (checked 2026-11-29, from search snippets).

**Input language.** TeX-style macros with key-value setups (`\setuplayout[...]`), Lua and MetaPost.

**Layout model.** Flowing text with strong layout control (layers, grids). Editorial.

**Preview fidelity.** Output is the PDF; no separate preview engine. Editorial.

**Print production.**

| Feature | Status | Source |
|---|---|---|
| PDF/X | Backend formats PDF/X-1a:2001, X-1a:2003, X-3:2002, X-3:2003, X-4, X-4p, X-5g, X-5pg, X-5n, each setting `GTS_PDFXVersion`; plus PDF/A 1a, 1b, 2a, 2b, 2u, 3a, 3b, 3u. **Corrected in verification:** the MkIV file the researcher read also lists PDF/UA-1, and LMTX (the TeX Live default, `mkxl/`) has format files for all of the above plus **PDF/A-4, A-4e, A-4f, PDF/UA-1 and PDF/UA-2** (`lpdf-fmt-imp-*.lmt`). | https://github.com/contextgarden/context/blob/main/tex/context/base/mkiv/lpdf-fmt.lua ; https://github.com/contextgarden/context/tree/main/tex/context/base/mkxl (directory listing via GitHub API) (checked 2026-11-29) |
| CMYK, spot and multitone colours | CMYK colour space supported ("When typesetting for paper, we prefer using the CMYK color space"); `\definespotcolor`, `\definemultitonecolor` | https://github.com/contextgarden/context/blob/main/tex/context/base/mkiv/colo-ini.mkiv (checked 2026-11-29) |
| Overprint / knockout | `\startoverprint`, `\startknockout` colour intents | https://github.com/contextgarden/context/blob/main/tex/context/base/mkiv/colo-ext.mkiv (checked 2026-11-29) |
| Transparency under PDF/X-3 | Henning Hraban Ramm (list post, 19 May 2022): "ConTeXt just switches off transparencies and doesn't try to emulate". He is a long-time user and list regular; "a developer" was too strong. | https://mailman.ntg.nl/archives/list/ntg-context@ntg.nl/thread/WK4NILIHIJBEXMOHUIZGU2KO2RRLGQI6 (checked 2026-11-29, thread opened in verification) |
| Crop marks | `\setuplayout[marking=on]` (default `off` in page-lay.mkiv and page-lay.mkxl). A user wrote on 19 December 2019 that the marks "are in grayscale black" and asked how to make them CMYK black. **UNVERIFIED:** that changing the colour needs an edit to `mp-crop.mpiv` (the nine replies are not visible on the archive page), and whether current ConTeXt marks are still grey. | https://github.com/contextgarden/context/blob/main/tex/context/base/mkiv/page-lay.mkiv ; https://mailman.ntg.nl/archives/list/ntg-context@ntg.nl/thread/OEKICYQMT5LP4WNW5HETTBPNDYGUINR3 (checked 2026-11-29) |
| Imposition | `\installpagearrangement` defines 2*2, 2*4, 2*8, 2*16, 2SIDE, 2TOP, 2UP, 2DOWN, 3SIDE, TRYPTICHON, ZFLYER-8/10/12, MAPFLYER-12, DOUBLEWINDOW, FLASHCARD and more | https://github.com/contextgarden/context/blob/main/tex/context/base/mkxl/page-imp.mkxl (checked 2026-11-29) |
| Bleed boxes | Yes (found in verification): the backend always writes CropBox and TrimBox ("mandate for pdf/x") and writes BleedBox when a bleed offset is set; the ArtBox line is commented out ("unclear what this is meant to do"). | https://github.com/contextgarden/context/blob/main/tex/context/base/mkxl/lpdf-mis.lmt lines 444-447 (checked 2026-11-29) |

Gap: the ConTeXt wiki (contextgarden.net, wiki.contextgarden.net) returned an Anubis "Access Denied" page to the
fetch tool, so its PDF/X, Imposition and Spot Colors pages could not be read. Source files were used instead.

**Data.** XML processing and Lua are built in (general knowledge; not sourced here: UNVERIFIED).

**Scripting.** Lua and MetaPost inside the engine.

**Untrusted documents.** REFUTED ("no sandbox documentation found" is wrong, source below): `context --sandbox`
is a documented flag, "process file in a limited environment" (`mtx-context.xml` line 303), backed by a Lua sandbox
layer (`l-sandbox.lua`, `util-sbx.lmt`, `cont-run.lua`, which counts and logs rejected calls).
https://github.com/contextgarden/context/blob/main/scripts/context/lua/mtx-context.xml ;
https://github.com/contextgarden/context/blob/main/tex/context/base/mkiv/cont-run.lua (checked 2026-11-29). What the
sandbox allows, and any memory, time or page budgets: UNVERIFIED. Without the flag a ConTeXt document runs Lua.

**Deployment.** Standalone LMTX install or TeX Live; Windows, macOS, Linux (UNVERIFIED as a sourced list).

**Licence and price.** Free (CTAN listing above).

**Maturity and ecosystem.** Long-lived, single principal maintainer, very active (a new version every few weeks in
2026 per the mirror). Smaller community than LaTeX: UNVERIFIED as a measured claim.

**Where ConTeXt clearly beats pxml.**
- Wider PDF/X coverage (X-4p, X-5 variants), PDF/A up to A-4e/A-4f, and PDF/UA-1 and UA-2 in LMTX.
- Multitone colours and many more imposition schemes (flyers, triptychs, map folds).
- Decades of typographic depth, MetaPost graphics, XML processing.
- Windows support.

**Where pxml clearly beats ConTeXt.**
- ~~Crop and registration marks print on every plate (`/Separation /All`) by default; ConTeXt's default marks are
  grey black and recolouring them needs a MetaPost edit (2019 thread).~~ REFUTED as a "clearly beats" point (rests on
  one 2019 user question whose answers are not visible; current behaviour not established). pxml's marks in
  `/Separation /All` are a fact (REF line 234); the ConTeXt side is UNVERIFIED, so do not contrast them in copy.
- A browser preview from the same layout pass.
- HTML/JSX/SVG-shaped markup and JSON instead of TeX macros.
- Documented count-based budgets (memory, work units, pages, elements) and root confinement. ConTeXt has a
  `--sandbox` mode, so do not say ConTeXt has no untrusted-input protection; its budgets were not found.

---

## 4. SILE

**What it is.** "SILE is a typesetting system; its job is to produce beautiful printed documents." "Rather than being
a derivative of the TeX family SILE is a new typesetting and layout engine written from the ground up", borrowing
ideas "from graphical systems such as InDesign". Features: "Produce complex document layouts using frames", "Easily
extend the typesetting system in a high-level programming language (Lua)", "Directly process XML to PDF without the
use of XSL stylesheets". https://github.com/sile-typesetter/sile/blob/master/README.md (checked 2026-11-29). Users:
UNVERIFIED.

**Input language.** SIL (its own markup) and XML; Lua for programming.
https://github.com/sile-typesetter/sile/blob/master/README.md ; https://sile-typesetter.org/ (checked 2026-11-29)

**Layout model.** Frames, InDesign-inspired, plus flowing text (README above).

**Preview fidelity.** Output is PDF; no separate preview engine found.

**Print production.**

| Feature | Status | Source |
|---|---|---|
| Crop marks and bleed | `cropmarks` package (bundled in SILE's own `packages/`, not a third-party add-on): "Actual paper size, true page content area and bleed/trim area can all be set via class options"; marks "guaranteed to stay outside the bleed/trim area" | https://github.com/sile-typesetter/sile/blob/master/packages/cropmarks/init.lua (checked 2026-11-29) |
| PDF page boxes | MediaBox only (found in verification). The PDF outputter says: "Ideally we could want to set the PDF CropBox, BleedBox, TrimBox... Our wrapper only manages the MediaBox at this point." This is a source stating the absence, not just silence. | https://github.com/sile-typesetter/sile/blob/master/outputters/libtexpdf.lua lines 53-54 (checked 2026-11-29) |
| CMYK | `color` package accepts "A CMYK color as a series of four numeric values" | https://github.com/sile-typesetter/sile/blob/master/packages/color/init.lua (checked 2026-11-29) |
| Spot colours, overprint, PDF/X, ICC, imposition | Not found in the colour package or release notes; GitHub code search of the repo for "overprint", "separation", "PDF/X", "spotcolor", "OutputIntent" and "imposition" found no such feature (2026-11-29). Still absence of evidence: write "not in SILE's docs or source", never "SILE can't". | same files; https://github.com/sile-typesetter/sile/releases (checked 2026-11-29) |

**Data.** XML input directly (README). Variable-data features: UNVERIFIED.

**Scripting.** "SILE is completely programmable using the Lua programming language." Since v0.15.0 the CLI "is a
Rust binary with a Lua VM built in". https://github.com/sile-typesetter/sile/blob/master/README.md (checked
2026-11-29)

**Untrusted documents.** No sandbox documentation found: UNVERIFIED. Since documents are programmable in Lua, treat
untrusted input with care (editorial).

**Deployment.** Rust CLI with embedded Lua, external libraries for fonts and PDF; Homebrew, Nix, Docker, distro
packages. "Nobody is currently maintaining Windows compatibility in SILE and we expect the state to be a bit
broken"; Windows users are pointed to WSL or a source build.
https://github.com/sile-typesetter/sile/blob/master/README.md (checked 2026-11-29)

**Licence and price.** MIT, free. https://github.com/sile-typesetter/sile/blob/master/LICENSE.md (checked 2026-11-29)

**Maturity and ecosystem.** Repo created 2 December 2013, 1,793 stars, last push 14 November 2026 (GitHub API).
Last tagged release v0.15.13 on 31 May 2025; latest commit on the default branch 1 October 2026 (GitHub API,
re-checked in verification).
https://github.com/sile-typesetter/sile/releases ; https://api.github.com/repos/sile-typesetter/sile (checked
2026-11-29)

**Where SILE clearly beats pxml.**
- Mature non-TeX engine with its own PDF output (no Tectonic dependency).
- Lua extensibility and direct XML input.
- Thirteen years of development (repo created 2 December 2013). REFUTED: "Eleven years" was wrong arithmetic
  (2013 to 2026, GitHub API `created_at`).

**Where pxml clearly beats SILE.**
- Spot colours, overprint, trapping, ICC output intents, PDF/X metadata and imposition: none found in SILE.
- TrimBox, BleedBox and ArtBox on every page; SILE's own outputter says it writes only the MediaBox.
- A browser preview from the same layout pass.
- Documented untrusted-document budgets.
- Active tagged releases (pxml v0.1.1 recently; SILE's last tag is May 2025). Use carefully: SILE is still committed
  to.

---

## 5. speedata Publisher

**What it is and who uses it.** "speedata Publisher - a professional database Publishing system" (repo description).
"Database in. PDF out. Layout-as-code for high-volume, high-precision PDFs — catalogs, reports, manuals"; "in
production since 2011"; "Think of it as *XSL-FO on steroids* or *server-side InDesign*."
https://github.com/speedata/publisher (checked 2026-11-29). Showcase users include febi (automotive parts
catalogue), Kreios (personalised travel guides), Baumer (data sheets from a PIM), Zimmermann (brake disc catalogue),
Spittler (lighting catalogue demo) and Barbe (multilingual product information). https://www.speedata.de/en/
(checked 2026-11-29)

**Input language.** XML layout language with XPath, fed by XML data: `sp --data produkte.xml --layout katalog.xml`.
The manual also covers "both XML parsers, HTML/CSS mode, REST server mode".
https://github.com/speedata/publisher (checked 2026-11-29)

**Layout model.** Designed pages driven by data: grids, placement areas, page types; "rules, loops and data queries
are evaluated directly in the PDF layout". https://www.speedata.de/en/ ; https://doc.speedata.de/publisher/en/
(checked 2026-11-29)

**Preview fidelity.** Output is the PDF; the manual has a "Quality assurance and PDF comparison" chapter. No separate
preview engine found. https://doc.speedata.de/publisher/en/ (checked 2026-11-29)

**Print production.**

| Feature | Status | Source |
|---|---|---|
| CMYK, RGB | `<DefineColor model="cmyk" c= m= y= k=>` and rgb | https://doc.speedata.de/publisher/en/manual/colors/ (checked 2026-11-29) |
| Spot colours | `model="spotcolor"`; Pantone and HKS values "already stored in the Publisher"; CMYK replacement definable | same page |
| Bleed, boxes, crop marks | `<Options cutmarks="yes" bleed="3mm">`; "The created PDF file always contains" MediaBox, BleedBox and TrimBox | https://doc.speedata.de/publisher/en/manual/pagelayout/cutmarks/ (checked 2026-11-29) |
| PDF/X and ICC | `<PDFOptions format=>` accepts PDF/X-3, PDF/X-4, PDF/A-3 and PDF/UA; `<DefineColorprofile>` with an ICC file and condition, e.g. `format="PDF/X-3" colorprofile="fogra51"` | https://doc.speedata.de/publisher/en/reference/commands/pdfoptions/ ; https://doc.speedata.de/publisher/en/reference/commands/definecolorprofile/ (checked 2026-11-29) |
| Overprint | **REFUTED** ("not found" was wrong): `<DefineColor overprint="yes">` "Enable overprint for this color." (default `no`); the source reads it in `commands.lua` and defines overprint graphic states in `publisher.lua`. Overprint is per colour, not per element. | https://doc.speedata.de/publisher/en/reference/commands/definecolor/ ; https://github.com/speedata/publisher (code search, checked 2026-11-29) |
| Registration marks, imposition, trapping | Not found on the pages read or by GitHub code search for "registration" and "imposition": UNVERIFIED |  |
| Pro gating | The prepress page flags "Crop marks" as PRO; the colours page flags "Spot colors" as PRO. The Pro plan lists REST server mode, hotfolder, QR codes and barcodes, ZUGFeRD, HTTP resources and bleed. The pricing page says "The complete feature set is included in the source code" (AGPL); Pro sells "approved vendor binaries", support and "the license for commercial use". | https://doc.speedata.de/publisher/en/manual/pagelayout/cutmarks/ ; https://doc.speedata.de/publisher/en/manual/speedatapro/ ; https://www.speedata.de/en/prices/ (checked 2026-11-29) |

**Data and variable-data printing.** The core use case: XML data, XPath, loops, sorting and grouping, tables of
contents, personalised documents (Kreios travel guides). https://www.speedata.de/en/ ;
https://doc.speedata.de/publisher/en/ (checked 2026-11-29). Claimed: "1828 pages rendered in 2m 56s" on an M4
MacBook Air; "Same data → bit-identical PDF". https://github.com/speedata/publisher (checked 2026-11-29)

**Scripting.** XPath functions in the layout; Lua filters for pre-processing and Lua callbacks.
https://doc.speedata.de/publisher/en/ (checked 2026-11-29)

**Untrusted documents.** No sandbox or budget documentation found: UNVERIFIED. Layouts can call Lua filters
(editorial: assume layouts are trusted code).

**Deployment.** Ready-to-run packages, "no TeX install ... everything bundled including LuaTeX"; macOS, Linux,
Windows; CLI, REST server mode, hotfolder, Docker, and a hosted web service with Pro.
https://github.com/speedata/publisher ; https://www.speedata.de/en/ ;
https://doc.speedata.de/publisher/en/manual/speedatapro/ (checked 2026-11-29). Written in Lua and Go (GitHub
languages API).

**Licence and price.** AGPLv3. Pro company licence €1,800 a year or €180 a month, excl. VAT, "No limits on users,
CPUs or document volume", installed versions stay usable. https://www.speedata.de/en/prices/ (checked 2026-11-29)

**Maturity and release activity.** Repo created 10 July 2011, 332 stars, last push 27 November 2026 (GitHub API).
Very active: 5.9.37 on 2026-11-27, 5.9.36 and 5.9.35 on 2026-11-26, and about twenty 5.9.x releases in November
2026 alone. https://doc.speedata.de/publisher/en/manual/changelog/version-5/ (checked 2026-11-29)

**Where speedata clearly beats pxml.**
- Proven at catalogue scale (1,800-page runs, named industrial customers) since 2011.
- Built for database publishing: XML/XPath, server mode, hotfolder, PIM integration.
- PDF/A-3 with ZUGFeRD invoices and PDF/UA.
- Windows support, commercial support contract.
- Bundled engine: no separate TeX install (pxml needs Tectonic).

**Where pxml clearly beats speedata.**
- Licence: MIT and free for every use; speedata is AGPL with a €1,800 a year licence for commercial use and vendor
  binaries.
- A browser preview from the same layout pass, plus a playground; speedata's output is the PDF.
- ~~Overprint and trapping, imposition and layers are documented in pxml; not found in the speedata pages read.~~
  REFUTED for overprint (speedata `DefineColor overprint="yes"`, see table). Corrected: trapping, imposition and
  layers are documented in pxml and were not found in speedata's docs or source search; pxml also sets overprint per
  element, speedata per colour.
- Licence nuance for copy: AGPL itself allows commercial use under its terms; speedata sells Pro as "the license for
  commercial use" with vendor binaries. Say "MIT, no strings" for pxml, not "speedata cannot be used commercially".
- HTML/JSX/SVG-shaped markup and JSON data instead of an XML layout dialect with XPath.
- Documented untrusted-document rules and budgets.

---

## 6. Side-by-side summary (for UX tables)

"Yes" means a source in this file shows it. "Pkg" means through a separate package. "?" means not found or
UNVERIFIED. "–" means the official docs read do not mention it (absence not proven).

| | pxml 0.1.1 | Typst 0.15.1 | LaTeX (TL 2026) | ConTeXt LMTX | SILE 0.15.13 | speedata 5.9.37 |
|---|---|---|---|---|---|---|
| Authoring | HTML/JSX-style XML + JSON | Typst markup + scripting | TeX macros | TeX macros + Lua | SIL / XML + Lua | XML layout + XPath |
| Layout | designed pages + flow | flow first | flow first | flow + layers | frames + flow | data-driven pages |
| Live preview | SVG, same layout pass | yes, same compiler | the PDF | the PDF | the PDF | the PDF |
| CMYK | Yes | Yes | Pkg (xcolor) ? | Yes | Yes | Yes |
| Spot colours | Yes | Yes (0.15) | Pkg (colorspace) | Yes + multitone | – | Yes (Pro binaries) |
| Overprint | Yes (per element) + trapping | – | Pkg (colorspace) | Yes | – | Yes (per colour) |
| Bleed + boxes | Trim, Bleed, Art | Bleed + TrimBox (0.15) | Pkg ? | Trim + Bleed | bleed via bundled cropmarks; MediaBox only | Media, Bleed, Trim |
| Crop marks | Yes, all plates | Pkg (markly) | Pkg (crop) | Yes | Yes (bundled cropmarks) | Yes (Pro binaries) |
| PDF/X | X-1a, X-3, X-4 metadata + ICC (not certified) | – (request #6012 open) | Pkg (pdfx: X-1a to X-5) | X-1a to X-5 | – | X-3, X-4 |
| PDF/A, PDF/UA | – | PDF/A all, UA-1 | Pkg (pdfx) | PDF/A to A-4f, UA-1, UA-2 (LMTX) | – | PDF/A-3, UA |
| Imposition | booklet, signature, step-repeat | Pkg (sheetwise) | ? | many schemes | – | ? |
| Untrusted input | root jail + budgets documented | root jail + WASM isolation | restricted shell escape and writes (reads anywhere), Tectonic `--untrusted` | `--sandbox` flag | ? | ? |
| Platforms | macOS, Linux | macOS, Linux, Windows | all | all ? | macOS, Linux (Windows unmaintained) | macOS, Linux, Windows |
| Licence | MIT | Apache-2.0 (+ paid app) | LPPL etc. | free | MIT | AGPL + €1,800/yr Pro |
| Since | 2026 (v0.1.0 tagged 2026-11-28) | 2019 repo | decades | decades | 2013 | 2011 |

---

## 7. Gaps and notes for the next stages

- contextgarden.net (both hosts) blocked the fetch tool with Anubis; ConTeXt facts come from the source mirror and
  mailing-list snippets.
- speedata has overprint (per colour, found in verification). Registration marks and imposition were not found;
  check before claiming either way.
- Typst overprint and ICC output intent were not found in the docs; say "not in Typst's PDF docs", never "Typst
  can't".
- Typst moved fast in 2026 (bleed and spot colours in 0.15). The existing landing copy ("Your printer asks for bleed,
  CMYK and imposition" as a pxml-only point) should stress PDF/X, overprint, marks and imposition, not bleed or CMYK
  alone, since Typst now has both.
- pxml must not be sold as "certified PDF/X": its own reference sends strict sign-off to Acrobat Preflight or
  pdfToolbox.
- No measured speed numbers for any tool were verified except speedata's own README claim.

---

## Verification

Adversarial fact-check, 2026-11-29. Every competitor claim was re-opened at its cited source (WebFetch, curl, GitHub
API or GitHub code search); every pxml claim was re-read in `pxml/docs/REFERENCE.md`, `README.md`, `src/tex.zig` and
`git tag` at `c9e4f6d`.

**Refuted and corrected**

1. speedata overprint: "not found" → speedata has `<DefineColor overprint="yes">` (reference page and source). The
   "pxml beats speedata on overprint" bullet is struck; side table now "Yes (per colour)".
2. ConTeXt untrusted input: "no sandbox documentation found" → `context --sandbox`, "process file in a limited
   environment" (`mtx-context.xml`), with a Lua sandbox layer. Side table and "beats" bullet corrected.
3. ConTeXt PDF/A and PDF/UA: the MkIV list was incomplete. MkIV also has PDF/UA-1; LMTX (`mkxl/`, the TeX Live
   default) adds PDF/A-4, A-4e, A-4f, PDF/UA-1 and PDF/UA-2.
4. ConTeXt bleed boxes: UNVERIFIED → Yes. `lpdf-mis.lmt` writes TrimBox always and BleedBox when a bleed is set;
   ArtBox is commented out.
5. ConTeXt crop marks as a pxml win: struck. It rested on a 2019 user question; the `mp-crop.mpiv` edit claim is not
   visible in the archive and is now UNVERIFIED.
6. ConTeXt transparency source: "a developer" → Henning Hraban Ramm, list post of 19 May 2022 (quote added).
7. SILE "Eleven years of development" → thirteen (repo created 2 December 2013).
8. Tectonic tagline misquoted (dropped "complete"); exact quote restored.

**Strengthened with a better source**

- Typst PDF/X: open feature request #6012 (opened 6 March 2025) added. Typst output intent nuance added: it handles
  the PDF/A output intent (#3002), so copy must say "no press output intent", not "no output intent".
- Typst data loading (`json`, `csv`, `yaml`, `toml`, `xml`, `cbor`, `read`) and `sheetwise` (now with booklets) were
  opened, no longer snippet-only. Typst root confinement pages opened directly.
- TeX Live security defaults now cited from `texmf.cnf` in the source mirror instead of mailing-list snippets; added
  `openin_any = a` (reads anywhere).
- SILE: source shows it writes only the MediaBox ("Our wrapper only manages the MediaBox at this point"); added to the
  table and as a pxml win. `cropmarks` is bundled with SILE, so the side table no longer calls it a separate package.
  Code search for spot, overprint, PDF/X, output intent and imposition found nothing.
- speedata: spot colours flagged PRO on the colours page (was only implied); AGPL licence nuance added for copy.

**Newly UNVERIFIED**

- ConTeXt: the "lean and mean successor" quote; the `mp-crop.mpiv` recolouring claim; current colour of ConTeXt marks.

**Confirmed as written** (sample of the load-bearing ones)

- Typst 0.15.1 (17 July 2026) latest, 0.15.0 (15 June 2026); spot colours and bleed in 0.15.0 (exact changelog
  wording checked); TrimBox only when bleed is non-zero; no PDF/X, output intent, ICC or overprint in the PDF and colour
  docs; CMYK not with PDF/A; markly 0.4.0 quotes; issue #3131 closed 26 May 2026 "Resolved by #6357"; forum thread
  14 September 2024 to 23 January 2025; plugin isolation quotes; pricing; 57.5k stars, 1.8k forks, 5,003 commits.
- pdfx 1.6.5f variant list and "Experimental, not fully implemented" for X-5n; colorspace (pdfTeX and LuaTeX only,
  MIT, 2019-03-26); crop 1.10.2; zwpagelayout 1.4e; TeX Live 2026 released 1 March 2026; 7+GB; Overleaf prices;
  Tectonic `--untrusted` and the environment-variable caveat.
- ConTeXt X-1a to X-5n list, `\definespotcolor`, `\definemultitonecolor`, overprint/knockout intents, `marking=off`
  default, imposition scheme names, `\newcontextversion{2026.10.31 00:48}`, CTAN listing.
- SILE quotes, MIT, v0.15.13 on 31 May 2025, 1,793 stars, Windows quote.
- speedata cutmarks/bleed and boxes, PDFOptions formats (PDF/X-3, PDF/X-4, PDF/A-3, PDF/UA), Pro list, €1,800/€180,
  README quotes and the M4 MacBook Air benchmark, 21 releases 5.9.x dated November 2026, showcase customers, 332 stars.
- pxml: every baseline row matched REFERENCE.md (colours lines 205-234, impose 259-275, layers 277-283, trap 285-290,
  overprint 292-294, output 296-306, §6 lines 814-826, §7 budgets and Tectonic 240 s), `warn_pdfx` in `src/tex.zig`
  line 490 (warns on X-1/X-3 transparency, missing ICC, links), README (Windows not supported, MIT), tags v0.1.0 and
  v0.1.1 both on 2026-11-28; no PDF/A or PDF/UA code in `src/`. First commit 2026-11-07, so "Since 2026" holds.
