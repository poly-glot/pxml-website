# pxml: ground-truth capability inventory

Compiled 2026-11-29 for the compare section. Every capability carries a citation as `path:line`.
Paths are relative to these roots:

- `pxml/` = `/Users/junaidahmed/Desktop/projects/pxml` (the compiler repo, at `c9e4f6d`)
- `site/` = `/Users/junaidahmed/Desktop/projects/pxml-website/public`

Facts that come from outside the repo carry a URL and "(checked 2026-11-29)". Where `README.md` and
`docs/REFERENCE.md` disagree, the code or a direct count decides, and the disagreement is listed under
"Doc drift" at the end.

---

## 1. What it is and who uses it

- PML is "an HTML/JSX-flavoured markup for print documents"; `pxml` compiles a `.pml` file to a
  Tectonic (XeTeX + TikZ) project for a print-ready PDF and to `preview.html`, one SVG per page.
  `pxml/README.md:3-5`, `pxml/docs/REFERENCE.md:7-12`
- Both outputs "come from the same layout pass, so what the browser shows is what the press gets."
  `pxml/README.md:4-5`, `pxml/docs/REFERENCE.md:14`
- Intended jobs, judged by the shipped examples: invoices and business paperwork, posters, menus,
  stationery, leaflets with folds, labels, book covers, roll-up banners, certificates, cards and tickets,
  wedding sets, calendars, presentation folders, packaging, signage, office forms, variable-data mail
  merge, adverts, press proofs, a magazine spread, an annual report, a textbook, a USENIX-style paper,
  public-domain books. `pxml/docs/REFERENCE.md:1265-1298`; folder names under `pxml/examples/`
  (advertising, banner, blue-sky, book-cover, calendar, campaign, cards, catalogue, certificate, essay,
  feature-tour, flow, flyer, folder, fonts, invoice + 5 invoice variants, labels, leaflet, magazine, math,
  menu, misc, newsletter, office, packaging, permit-form, placed-pdf, proofs, reference, regions, report,
  roll-up, scripts, signage, stationery, steakhouse, svg, textbook, tour, usenix, variable-data, wedding,
  wind-in-willows).
  REFUTED ("invoice + 6 invoice variants": there are 5 `invoice-*` folders, colorful, duotone, itemised,
  ledger, plain; the six sibling business documents, quotation to statement, sit inside `examples/invoice/`,
  `ls pxml/examples`, `pxml/docs/REFERENCE.md:1280-1281`). Corrected above.
- Users: no public user base yet. The source repo `poly-glot/pxml` shows 0 stars, 0 forks and
  visibility PRIVATE; it was created on GitHub on 2026-11-28. https://github.com/poly-glot/pxml
  (checked 2026-11-29, via `gh repo view`). One author across all 557 commits (`git shortlog -sne`).

## 2. Input language and authoring model

- XML/JSX-style elements and attributes; any attribute or text can hold `{expression}`, and an attribute
  can be a bare expression `w={cols[1] + 4mm}`. `pxml/docs/REFERENCE.md:545`
- Document shape: a head (fonts, colours, spots, styles, data, components, masters) then `<page>`
  elements. `pxml/docs/REFERENCE.md:170-189`
- Styling is by attributes and named styles (`<style name="h1" …/>`, `class="h1 big"`), not CSS.
  `pxml/docs/REFERENCE.md:322-327`
- Components: `<define name="Dish" props="…">` with `<slot/>`, used as `<Dish …>`; capitalised names.
  `pxml/docs/REFERENCE.md:576-596`
- Reuse: `<region>` definitions referenced with `<region ref>` and patched with CSS-like
  `<set select="#id">` overrides. `pxml/docs/REFERENCE.md:374-407`
- SVG 1.1 inline (`<svg>` islands) or placed from a file, rendered natively. `pxml/docs/REFERENCE.md:669-684`
- Maths is MathML (`<math>`, `<mi>`, `<mfrac>` …), laid out by pxml itself; there is no LaTeX-style or
  shorthand maths syntax in the docs. `pxml/docs/REFERENCE.md:729-810`
- Units: pt, mm, cm, in, pc, px, %, em; a bare number is pt. Origin is the trim box's top-left corner,
  y grows down. `pxml/docs/REFERENCE.md:191-199`
- Learning path: a playground with 71 lessons in `examples/tour/` (counted: 71 `.pml` files), in three
  levels. `pxml/README.md:7-8`, `pxml/docs/REFERENCE.md:141-145`

## 3. Layout model (designed fixed pages vs flowing text)

pxml does both, with designed pages as the default model.

- Fixed-page model: `<page size=…>` with absolutely positioned `<box>` children, plus `<stack>`/`<row>`
  flow containers, tables, shapes. `pxml/docs/REFERENCE.md:333-359`
- Text lines are broken by pxml with real font metrics and emitted one line at a time, "so TeX and the
  browser agree". `pxml/docs/REFERENCE.md:341`
- Flowing text: named `<flow>` poured into `<frame>`s, multi-column, continuing onto auto-repeated
  pages; orphans/widows, keep-with-next, baseline grid, column and spread balancing, forced breaks,
  recto/verso. `pxml/docs/REFERENCE.md:411-465`
- Floats (top, bottom, page-wide, wrap left/right, inline, margin), footnotes with numbering schemes,
  sidenotes. `pxml/docs/REFERENCE.md:467-513`
- Hyphenation: Liang patterns for 14 languages, exceptions, limits. `pxml/docs/REFERENCE.md:453-463`,
  `pxml/docs/REFERENCE.md:1247`
- Long-document furniture: running heads via `string-set`, contents `<entry>` lines with leaders,
  `pageof()` cross references (up to three passes), page labels and `/PageLabels`, PDF bookmarks,
  internal and external links. `pxml/docs/REFERENCE.md:442`, `pxml/docs/REFERENCE.md:515-534`
- Tables that split across columns and pages with repeated header rows. `pxml/docs/REFERENCE.md:344`
- Page limit 10 000 pages. `pxml/docs/REFERENCE.md:914`
- Note: "one layout pass" means both outputs share one layout result. Layout itself runs two passes when
  flows are used and up to three when page references move. `pxml/docs/REFERENCE.md:441`,
  `pxml/docs/REFERENCE.md:533`

## 4. Preview fidelity (is the preview the same engine as the PDF?)

- Yes, by construction: one layout produces an intermediate representation that two backends write
  (`doc.zig` shared by `tex.zig` and `html.zig`). `pxml/docs/REFERENCE.md:1254-1256`,
  `pxml/docs/REFERENCE.md:14`
- The final PDF is rasterised by a different program (XeTeX via Tectonic) from the preview (the browser
  drawing SVG), so the positions match but some rendering does not. Documented exceptions:
  - Overprint cannot be shown in the preview; it is only tagged. `pxml/docs/REFERENCE.md:292-294`
  - A TIFF of several JPEG strips/tiles or CMYK JPEG shows as a grey box in the preview.
    `pxml/docs/REFERENCE.md:247`
  - A path past TeX's cost limit painted with a gradient, pattern or spot colour is left out of the PDF
    but kept in the preview. `pxml/docs/REFERENCE.md:918-919`
  - A non-ASCII "word" over 512 UTF-16 code units is left out of the PDF, kept in the preview.
    `pxml/docs/REFERENCE.md:920`
  - Form fields are outlined in blue in the preview. `pxml/docs/REFERENCE.md:347`
- Font measurement reads `cmap`, `hmtx`, legacy `kern` and OS/2; "GPOS kerning is not read".
  `pxml/docs/REFERENCE.md:1235`, `pxml/src/font.zig:1070`. GSUB is only probed for `smcp`.
  `pxml/src/font.zig:1129`. The docs mention no right-to-left or complex-script shaping (UNVERIFIED that
  such scripts fail; nothing in the docs claims support).
- Fonts that are not embedded with `src` are found on the host, so two machines can break lines
  differently; `--no-system-files` removes that. `pxml/docs/REFERENCE.md:114-127`, `pxml/docs/REFERENCE.md:71`
  (citation corrected from `:72`, which is `--pdf`)
- The playground redraws the preview as you type. `pxml/docs/REFERENCE.md:136-137`

## 5. Print production

| Feature | pxml | Citation |
|---|---|---|
| CMYK process colour, written as CMYK | yes | `pxml/docs/REFERENCE.md:207` |
| Spot / separation colours (`/Separation`, CMYK fallback, tints as `scn`) | yes | `pxml/docs/REFERENCE.md:232-237` |
| Overprint (`/OP /op /OPM 1`) on any element | yes | `pxml/docs/REFERENCE.md:292-294` |
| Bleed | yes, per page | `pxml/docs/REFERENCE.md:335` |
| TrimBox, BleedBox, ArtBox on every page | yes | `pxml/docs/REFERENCE.md:814` |
| Crop and registration marks (in `/Separation /All`) | yes; tunable length/offset/width | `pxml/docs/REFERENCE.md:234`, `pxml/docs/REFERENCE.md:335` |
| Fold marks | yes, up to 16 per axis | `pxml/docs/REFERENCE.md:335` |
| Media margin to match an imposition | yes | `pxml/docs/REFERENCE.md:536-539` |
| ICC output intent, DefaultCMYK/RGB/Gray | yes | `pxml/docs/REFERENCE.md:296-298`, `pxml/docs/REFERENCE.md:817-820` |
| PDF/X metadata (`GTS_PDFXVersion`, XMP) for X-1a, X-3, X-4 | yes, metadata and flattening rules | `pxml/docs/REFERENCE.md:282`, `pxml/docs/REFERENCE.md:296`, `pxml/docs/REFERENCE.md:815-820` |
| Formal PDF/X conformance | not claimed: verified with qpdf, pdfcpu, Ghostscript, veraPDF (PDF/A profile); docs say use Acrobat Preflight or callas pdfToolbox for strict PDF/X-4 sign-off | `pxml/docs/REFERENCE.md:821-826` |
| Convert all vector RGB to CMYK at build time | yes (`convert="cmyk"`) | `pxml/docs/REFERENCE.md:297-299` |
| Convert photos with ICC profiles | no; convert before placing | `pxml/docs/REFERENCE.md:299-305` |
| CMYK JPEG, CMYK TIFF/PSD kept as four inks | yes | `pxml/docs/REFERENCE.md:239-257`, `pxml/docs/REFERENCE.md:306` |
| Imposition: sequence, step and repeat, saddle-stitch booklet, 8/16-page signatures, work and tumble | yes; half turns only, no creep | `pxml/docs/REFERENCE.md:259-275` |
| Manual trapping (`trap="0.25pt"`) | yes, by hand only | `pxml/docs/REFERENCE.md:285-290` |
| PDF layers (OCGs) for dielines, varnish, foil, languages | yes, up to 64 | `pxml/docs/REFERENCE.md:277-283` |
| Image resolution check at printed size (`min-dpi`) | yes | `pxml/docs/REFERENCE.md:343`, `pxml/docs/REFERENCE.md:827` |
| Missing-glyph, overflow, unknown-colour warnings; `pxml check` | yes | `pxml/docs/REFERENCE.md:827-830` |
| Barcodes: QR, EAN-13, Code 128 as vectors | yes | `pxml/docs/REFERENCE.md:346` |
| PDF form fields (text, checkbox, choice, radio, signature) | yes; no calculated/validated fields; dropped under PDF/X | `pxml/docs/REFERENCE.md:347` |
| Place vector PDF pages, SVG, PNG, JPEG, TIFF, PSD | yes; no EPS | `pxml/docs/REFERENCE.md:343`, `pxml/examples/GAPS.md:20` |
| Text to outlines, gradient/pattern-filled text | yes (TrueType only) | `pxml/docs/REFERENCE.md:708-718` |
| Reproducible output (`SOURCE_DATE_EPOCH`) | yes, byte-for-byte | `pxml/docs/REFERENCE.md:76-77`; re-checked 2026-11-29: two `--pdf` builds of `tour/01-hello-page.pml` with Tectonic 0.17 gave an identical `main.pdf` and project (one document, one machine) |

## 6. Data and variable-data printing

- `<data name src>` loads JSON (or inline JSON); `--data name=file` swaps it per build; `--set name=value`
  passes parameters as `params.*`. `pxml/docs/REFERENCE.md:65-66`, `pxml/docs/REFERENCE.md:570`,
  `pxml/docs/REFERENCE.md:588-593`. The docs name JSON only; no CSV or database input is documented.
- `<for>`, `<if>`/`<else/>`, `<let>`, components, and list functions (`sum`, `sortBy`, `filter`,
  `groupBy`, `chunk`, `money`, …). `pxml/docs/REFERENCE.md:551-585`
- A page per record, sizes from numbers, barcodes and tables over pages are lessons in the tour.
  `pxml/docs/REFERENCE.md:143-145`
- Shipped examples: a mail-merge letter with wording that changes by record, numbered raffle tickets
  (`pxml/docs/REFERENCE.md:1294`), a certificate per person (`pxml/docs/REFERENCE.md:1279`), a campaign in
  three markets chosen with `--set market=` (`pxml/docs/REFERENCE.md:1275-1276`,
  `pxml/examples/campaign/markets.json`), a spine width from the page count
  (`pxml/docs/REFERENCE.md:1278`).
- Output is one document per build (one PDF with many pages); batch splitting into one PDF per record is
  not documented (UNVERIFIED either way; not in the docs).

## 7. Scripting

- `<script>` functions in pxml's own language (the expression language plus `fn`, `let`, `if`, `for`,
  `while`, `return`); "there is no JavaScript". `pxml/docs/REFERENCE.md:598-641`
- Left out on purpose: closures, functions as values, classes, a clock, random numbers and files; every
  function depends on its arguments only. `pxml/docs/REFERENCE.md:643-644`, `pxml/docs/REFERENCE.md:937-941`
- Limits: 10 000 000 instructions per call, 64 nested calls, 64 MiB per call, 4 MiB per script, a shared
  work budget. `pxml/docs/REFERENCE.md:646-652`
- Names are checked at load, so a typo stops the build at its line before layout.
  `pxml/docs/REFERENCE.md:654-660`

## 8. Handling untrusted documents

This is pxml's most distinctive area. §7 of the reference exists for it.

- File confinement: every file a document names is read through one reader kept inside `--root`; `..`
  and symlinks out of the root are refused, including links swapped in mid-build; each name is answered
  once. `pxml/docs/REFERENCE.md:842-861`
- XML: no external or parameter entities are read; internal entities are capped (64, 256 bytes) and not
  nested. `pxml/docs/REFERENCE.md:864-870`
- Writes only into the output directory, atomically, without following links; refuses a build whose
  outputs would overwrite an input. `pxml/docs/REFERENCE.md:880-893`
- Budgets, counted rather than timed so a document stops at the same point on every machine: memory
  (default 4096 MiB), work units (default 2^31), elements (262 144), nodes, text length, XML depth (1024),
  nesting (512), pages (10 000), SVG nodes, drawing ops, input bytes (1024 MiB), per-file size caps,
  warnings (200), Tectonic 240 s. `pxml/docs/REFERENCE.md:895-935`
- Outputs: `preview.html` carries no `<script>`, escapes text, keeps only `#`, http(s) and mailto links;
  TeX strings are escaped; Tectonic runs with `--untrusted`. `pxml/docs/REFERENCE.md:943-953`
- Release builds keep every assertion; ReleaseFast and ReleaseSmall are refused by the build.
  `pxml/README.md:30-31`, `pxml/docs/REFERENCE.md:34-42`
- A fuzzing harness (`zig build fuzz`, run by hand) and a crash corpus replayed in `zig build test`.
  `pxml/docs/REFERENCE.md:1137-1162`; `pxml/tests/crash/` holds 22 groups.
  REFUTED ("continuous fuzzing": CI runs only `zig build test`, which runs the fuzzer's own tests and the
  corpus replays, not fuzz campaigns, `pxml/.github/workflows/ci.yml:16`, `release.yml:90`. "23 groups": 22
  directories plus `outcomes.txt`, `ls -d pxml/tests/crash/*/`). Corrected above.
- Stated limits of the promise: pxml is not a sandbox for Tectonic; placed PDFs and images are passed
  through unvalidated; `--root /` lifts confinement; `--memory-max` does not cover Tectonic.
  `pxml/docs/REFERENCE.md:955-966`
- Self-hostable playground server with connection, request, compile and disk limits, Host/Origin checks,
  a sandboxing CSP on outputs, but no authentication and no per-client limit.
  `pxml/docs/REFERENCE.md:973-1050`

## 9. Deployment

- Two binaries, `pxml` and `pxml-playground`. `pxml/README.md:30`
- Prebuilt for x86-64 and arm64 on Linux (musl) and macOS. `pxml/.github/workflows/release.yml:16`;
  release assets `pxml-v0.1.0-{aarch64,x86_64}-{linux-musl,macos}.tar.gz` plus `SHA256SUMS`.
  https://github.com/poly-glot/pxml-website/releases/tag/v0.1.0 (checked 2026-11-29)
- Docker image `ghcr.io/poly-glot/pxml`, tags `0.1.0` and `latest`, linux/amd64 and linux/arm64, with
  Tectonic 0.17.0 inside. https://ghcr.io/v2/poly-glot/pxml/tags/list (checked 2026-11-29);
  `pxml/.github/workflows/release.yml:51-55`; `pxml/Dockerfile:4`, `pxml/Dockerfile:35-51`
- Zero third-party dependencies in the compiler (`.dependencies = .{}`); Zig std only.
  `pxml/build.zig.zon:6`, `pxml/README.md:19`
- External runtime dependency: Tectonic, for PDF only; it downloads TeX files the first time it runs.
  `pxml/README.md:20`, `pxml/docs/REFERENCE.md:21`. The Docker image runs three PDF builds while it is built,
  so Tectonic's files are already cached inside it. `pxml/Dockerfile:57-61`
- Platforms: macOS and Linux; Windows is not supported. `pxml/README.md:21`, `pxml/docs/REFERENCE.md:22-25`
- Building from source needs Zig 0.16.0. `pxml/build.zig.zon:5`
- No embeddable library, C API or WebAssembly build is documented or present in `build.zig` (grep for
  wasm/library targets finds none). It runs as a CLI child process, as the playground does.
  `pxml/docs/REFERENCE.md:162-163`
- Hosted playground for learning at `https://pxml.junaid.guru/playground/` (linked from
  `site/index.html:59`). It is a single-user editor: edits stay in the browser, Share copies a link.
  `pxml/docs/REFERENCE.md:136-139`

## 10. Licence and price

- MIT. `pxml/README.md:51-53`, `pxml/docs/REFERENCE.md:1300-1305`. Free; no paid tier exists.
- Third-party: 14 embedded hyphenation pattern files; example fonts with their own licences.
  `pxml/docs/REFERENCE.md:1302-1305`
- Caution for the compare copy: the source repository is PRIVATE on GitHub as of today
  (https://github.com/poly-glot/pxml, checked 2026-11-29). Binaries and the image are public. Do not
  write "open source" or "read the source on GitHub" until the repo is public.

## 11. Maturity and ecosystem

- Latest published release: v0.1.0, 2026-11-28, one day old.
  https://github.com/poly-glot/pxml-website/releases (checked 2026-11-29). Local tags: `v0.1.0`,
  `v0.1.1` (`git tag`); `v0.1.1` exists only locally, origin has `v0.1.0` only (`git ls-remote --tags`);
  `build.zig.zon` says 0.1.1. `pxml/build.zig.zon:3`
- History: first commit 2026-11-07, 557 commits, one author.
- Size: about 85 500 lines of Zig in `src/` and `playground/`.
- Ecosystem: no package registry or package manager; reuse is `<include src>` of local files inside the
  root. `pxml/docs/REFERENCE.md:574`, `pxml/docs/REFERENCE.md:844-849`
- Content: 71 lessons; 92 gallery documents (`pxml/examples/gallery.json`, 92 entries with
  `role: gallery`, plus 12 reference and 2 part entries); CI on Linux and macOS runs `zig build test`, which
  builds every shipped example under the playground's budgets and fails unless exactly
  `examples_built_count` (175) build; the rest are included heads and libraries.
  `pxml/docs/REFERENCE.md:1139-1143`, `pxml/build.zig:54`, `pxml/.github/workflows/ci.yml:16`, `release.yml:90`
- Community: 0 stars, 0 forks, no issues tracker visible to the public (private repo). (checked 2026-11-29)

## 12. Honest weaknesses

1. Very young: v0.1.0 published 2026-11-28, three weeks of history, one maintainer, no users on record.
2. PDF needs Tectonic, a separate program that fetches TeX files on first run; the preview needs nothing.
   `pxml/README.md:20`, `pxml/docs/REFERENCE.md:21`, `pxml/docs/REFERENCE.md:103-105`
3. No Windows. `pxml/README.md:21`
4. No package ecosystem, templates registry or third-party plugins.
5. No hosted collaborative editor; the playground has no accounts, no sharing beyond a link, no
   co-editing. `pxml/docs/REFERENCE.md:136-139`, `pxml/docs/REFERENCE.md:975`
6. Source repo private today, so "MIT" cannot yet be checked by a visitor.
7. Not formally PDF/X-validated; strict sign-off is sent to Acrobat Preflight or pdfToolbox.
   `pxml/docs/REFERENCE.md:821-826`
8. No photo colour management: RGB photos are not converted. `pxml/docs/REFERENCE.md:299-305`
9. Trapping by hand; imposition half-turns only, no creep, 8/16-page signatures.
   `pxml/examples/GAPS.md:31-32`
10. Text engine limits: no GPOS kerning (`pxml/src/font.zig:1070`), no documented RTL or complex-script
    shaping, CFF fonts cannot be outlined (`pxml/docs/REFERENCE.md:713`).
11. Maths only as verbose MathML. `pxml/docs/REFERENCE.md:729-790`
12. No EPS; SVG `filter` ignored; PSD layers not read; some TIFF variants refused.
    `pxml/examples/GAPS.md:20-24`, `pxml/docs/REFERENCE.md:724`
13. Only boxes cast shadows; no mirroring outside SVG. `pxml/examples/GAPS.md:13-14`
14. Form fields cannot calculate or validate. `pxml/examples/GAPS.md:30`
15. A class does not carry `indent`, `hang`, `keep-with-next`, `keep-together`. `pxml/examples/GAPS.md:9`
16. Data input is JSON only, per the docs. `pxml/docs/REFERENCE.md:570`
17. Not a library: no API, no WebAssembly, so it cannot run in a browser tab or inside another process.
18. Preview and PDF differ in a few documented cases (overprint, some TIFFs, over-long paths and words).
    See §4.
19. Unfamiliar authoring model for designers: no WYSIWYG canvas; it is code.

## 13. Where pxml is distinctive (for the "pxml wins" columns)

Use these only against a competitor whose research file shows the gap.

- Preview and PDF from one layout result, with a browser preview that needs no PDF viewer. §4
- Press features in the markup itself: spot colours, overprint, boxes, marks, folds, output intents,
  layers, imposition, trapping, barcodes. §5
- Built to compile documents from strangers: root confinement, counted budgets, escaped outputs,
  assertion-on release builds, fuzzing. §8
- Zero dependencies; one self-contained binary per platform; MIT. §9, §10
  REFUTED ("single static binary": the Linux builds are musl and static, but the macOS binary links
  `/usr/lib/libSystem.B.dylib`, as every macOS program must, `otool -L zig-out/bin/pxml`, 2026-11-29). Say
  "one binary, no runtime to install", not "static". Also a pair: `pxml` and `pxml-playground`.
- HTML/JSX/SVG-shaped syntax with components and a sandboxed pure script language. §2, §7

---

## 14. Claims on the current landing page and whether the code backs them

| # | Claim | Where | Verdict | Evidence |
|---|---|---|---|---|
| 1 | "pxml 0.1 is out for macOS and Linux" | `site/index.html:37` | Backed | v0.1.0 assets for both (checked 2026-11-29) |
| 2 | "a press-ready PDF and a browser preview that match to the millimetre" | `site/index.html:68` | Backed for geometry, with exceptions | `pxml/docs/REFERENCE.md:14`, `:341`; exceptions in §4 |
| 3 | "Lesson 1 of 71", "71 lessons" | `site/index.html:84`, `:94`, `:279`, `:345` | Backed | 71 files in `pxml/examples/tour/` |
| 4 | "Examples \| 92 documents", "All 92 examples", "Load 92 templates" | `site/index.html:106`, `:283`, `:362`, `:449` | Backed | 92 `role: gallery` entries in `pxml/examples/gallery.json` |
| 5 | Terminal mock: `laid out 1 page, A4 + 3 mm bleed` / `wrote invoice-build/main.tex` … | `site/index.html:113-117` | Illustrative, not the real output | Real: `1 page: 210x297mm (bleed 3.0mm, crop marks); 2 fonts …` then `wrote …/main.tex, …/preview.html` (`pxml/src/main.zig:724`, `:1660-1685`, ran 2026-11-29) |
| 6 | "Download \| macOS & Linux" | `site/index.html:120` | Backed | release assets |
| 7 | "Elements, attributes and {expressions}, the way JSX does it" | `site/index.html:154` | Backed | `pxml/docs/REFERENCE.md:545` |
| 8 | "Positions are in millimetres and y is the baseline" | `site/index.html:154` | Partly | Any unit, bare numbers are pt (`pxml/docs/REFERENCE.md:195`); y is the baseline only for `<text>` (`:340`), a box's top elsewhere (`:198`) |
| 9 | "measures every line, table and image in one pass" | `site/index.html:161` | Partly | Shared layout result is real; flows take 2 passes, page refs up to 3 (`pxml/docs/REFERENCE.md:441`, `:533`) |
| 10 | "with hard limits on size, depth and time" | `site/index.html:161` | Partly | Size and depth yes; build limits are counts, "a build has no clock of its own" (`pxml/docs/REFERENCE.md:897-898`, `:933-935`); time limits exist only for Tectonic (240 s) and the playground |
| 11 | "preview.html draws each page as SVG from the same layout" | `site/index.html:168` | Backed | `pxml/docs/REFERENCE.md:12-14` |
| 12 | "TeX project that Tectonic turns into a PDF, with bleed and crop marks" | `site/index.html:175` | Backed | `pxml/docs/REFERENCE.md:9-11`, `:100` |
| 13 | "1 layout pass behind the PDF and the preview" | `site/index.html:286-287` | Backed in the sense of one shared layout | see #9 |
| 14 | "0 third-party dependencies in the compiler" | `site/index.html:290-291` | Backed | `pxml/build.zig.zon:6` (Tectonic is a runtime program for PDF, not a compiler dependency) |
| 15 | "one button builds the PDF" in the playground | `site/index.html:304` | Backed | `pxml/docs/REFERENCE.md:137` |
| 16 | "Campaign poster · A1 · photo, gradient, three markets" | `site/index.html:371` | Backed | `pxml/examples/campaign/poster.pml:11` (594x841 mm), gallery note in `gallery.json` |
| 17 | "Itemised invoice · A4 · 61 lines over three pages" | `site/index.html:381` | Backed (61 items in `invoice.json`; built 2026-11-29: `3 pages: 210x297mm, 210x297mm, 210x297mm`) | `pxml/examples/invoice-itemised/invoice.json` |
| 18 | "Event tickets · Five tickets to a sheet" | `site/index.html:441` | Backed | `pxml/examples/cards/tickets.pml:1`, `:10` |
| 19 | "Bleed and crop marks: bleed="3mm" marks="crop"" | `site/index.html:466-467` | Backed | `pxml/docs/REFERENCE.md:335` |
| 20 | "Process colour … CMYK or RGB" | `site/index.html:471-472` | Backed (and undersells spot colours) | `pxml/docs/REFERENCE.md:173`, `:207`, `:232` |
| 21 | "Business cards ten to a sheet, tickets five, and booklets imposed so they fold in the right order" | `site/index.html:476-477` | Backed | `pxml/examples/stationery/business-card-sheet.pml:1`, `pxml/docs/REFERENCE.md:264` |
| 22 | "Columns, page breaks, a contents page and hyphenation, enough for a whole novel in three formats" | `site/index.html:481-482` | Overstated | Machinery exists (§3, 10 000-page limit), but `examples/wind-in-willows` is one chapter, 8 pages per edition, 7 paragraphs; of the 8 pages, the chapter itself is an opening page and one body page, the rest is cover, title, copyright and contents (`pxml/examples/wind-in-willows/NOTES.md:5-9`, citation widened from `:5-8`). Suggest "one chapter in three book formats" |
| 23 | "Load JSON, loop over rows, define your own components and work out totals" | `site/index.html:495` | Backed | `pxml/docs/REFERENCE.md:570-585` |
| 24 | "The campaign poster changes its copy and currency with one parameter"; markets uk/ie/nl | `site/index.html:495-499` | Backed | `pxml/examples/campaign/markets.json`; gallery note "Try `nl`" |
| 25 | Compare kicker "pxml and Typst"; "Typst writes documents. pxml makes print." | `site/index.html:528-530` | Positioning; Typst side needs `typst.md` | n/a |
| 26 | "You lay out posters, menus, labels and packaging" | `site/index.html:537` | Backed | examples, §1 |
| 27 | "Your printer asks for bleed, CMYK and imposition" | `site/index.html:538` | Backed | §5 |
| 28 | "Your team already writes HTML, JSX and SVG" | `site/index.html:539` | Backed for syntax; PML is not HTML+CSS | `pxml/docs/REFERENCE.md:322-327`, `:669` |
| 29 | "Sign-off needs a preview that matches the PDF" | `site/index.html:540` | Backed, with §4 exceptions | |
| 30 | "You render uploads and need hard limits on cost" | `site/index.html:541` | Backed | `pxml/docs/REFERENCE.md:837-966`; caveat: not a sandbox for Tectonic (`:957-960`) |
| 31 | "Both compile fast and both preview as you type" | `site/index.html:555` | pxml: preview-as-you-type backed (`pxml/docs/REFERENCE.md:136`); "fast" has no benchmark in the repo (UNVERIFIED) | |
| 32 | `docker run … ghcr.io/poly-glot/pxml pxml build invoice.pml --pdf` | `site/index.html:570` | Backed | image tags `0.1.0`, `latest`, Tectonic inside (checked 2026-11-29) |
| 33 | "MIT licensed. Written in Zig" | `site/index.html:581` | Backed by `LICENSE`/README; source not public yet | `pxml/README.md:53`; repo PRIVATE (checked 2026-11-29) |

## 15. Doc drift found while reading (not landing-page claims)

- `pxml/docs/REFERENCE.md:60` says `--version` prints `pxml 0.1.0`; the binary prints `pxml 0.1.1`
  (`build.zig.zon:3`).
- `pxml/docs/REFERENCE.md:1125` ("All 56 tour lessons") and `:1265` ("56 playground lessons") disagree
  with `:141` and `pxml/README.md:7`, which say 71; there are 71 files.
- `pxml/SECURITY.md` points to an "Untrusted documents" section of `README.md`; that section is in
  `docs/REFERENCE.md` §7.
- Download links on the site point to `poly-glot/pxml-website/releases` (`site/index.html:35`, `:58`,
  `:110`), because the compiler repo is private and has no releases.

---

## Verification

Adversarial pass on 2026-11-29. Every `path:line` in §1–§15 was opened in `pxml/` at `c9e4f6d` or in
`site/index.html`; outside facts were re-fetched (`gh repo view`, `gh release view`, `git ls-remote`, the
anonymous GHCR tag list and image index, `https://pxml.junaid.guru/playground/` answering 200).

Refuted and corrected:

1. §1: "invoice + 6 invoice variants" is 5 `invoice-*` folders; the six other business documents are inside
   `examples/invoice/`.
2. §8: "continuous fuzzing" is wrong. The fuzzer runs by hand (`zig build fuzz`); CI runs `zig build test` only.
3. §8: `tests/crash/` holds 22 groups, not 23 (the 23rd entry is `outcomes.txt`).
4. §13: "single static binary per platform" is wrong for macOS, where the binary links `libSystem`. Static
   holds on Linux (musl).

Citations fixed, the claims themselves stand:

5. §4: `--no-system-files` is `REFERENCE.md:71`, not `:72`.
6. §14 #22: the wind-in-willows facts span `NOTES.md:5-9`. Added that the chapter itself fills 2 of the 8
   pages.
7. §11: "every example builds in CI" now cites `build.zig:54` (`examples_built_count` = 175) and the two CI
   jobs that run `zig build test`.

Gaps closed:

8. §14 #17: "61 lines over three pages" is backed. A build prints `3 pages`.
9. §5: byte-for-byte reproducibility re-checked with two `--pdf` builds: identical PDF and project.
10. §9: added that the Docker image warms Tectonic's cache at build time (`Dockerfile:57-61`), so "fetches TeX
    files on first run" applies to a local Tectonic, not to the image.

Re-checked and confirmed: repo PRIVATE, 0 stars, 0 forks, created 2026-11-28; v0.1.0 published
2026-11-28T12:25:47Z with four tarballs and `SHA256SUMS`; origin has tag `v0.1.0` only; GHCR tags `0.1.0` and
`latest` for linux/amd64 and linux/arm64; Tectonic 0.17.0 in `Dockerfile:4`; 71 tour files; 92/12/2 gallery
roles; 557 commits by one author since 2026-11-07; 85 539 lines of Zig; `.dependencies = .{}`; `pxml
--version` prints `pxml 0.1.1`; GPOS not read (`font.zig:1070`) and GSUB probed only for `smcp`
(`font.zig:1129`); `<data>` is parsed only as JSON (`src/eval.zig:1353-1357`); no wasm or library target in
`build.zig`; the real summary line matches §14 #5.

Negative statements, held to the strictest test: "no RTL or complex-script shaping documented" (no match for
rtl, bidi, arabic, hebrew, harfbuzz or shaping in the docs, `GAPS.md` or `src/*.zig`); "no LaTeX-style maths
syntax" (no match for latex in `REFERENCE.md`); "JSON only" (docs and code); "no EPS", "no creep", "no
calculated fields", "no photo colour conversion", "no authentication or per-client limit" (each is the docs'
own wording, quoted at its citation). Each is stated as "not documented / not present", never as "fails",
and stays that way in the copy. "Batch splitting into one PDF per record" stays UNVERIFIED.
