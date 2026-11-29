# pxml against the desktop-publishing incumbents

Research for the compare section of the pxml landing page. Scope: the tools pxml would replace for
**automated** print: Adobe InDesign and InDesign Server (plus Adobe's hosted InDesign APIs),
Affinity (formerly Affinity Publisher, now Canva's free all-in-one app), Scribus, and Canva's
print and Bulk Create features.

Every factual claim carries its source and the date it was checked. "(search)" means the claim
comes from a search-result snippet of the cited page because the page itself refused an automated
fetch (Adobe helpx and scribus.net return 403 or a bot wall). "UNVERIFIED" marks what no source
showed. pxml claims cite the pxml repository (`README.md`, `docs/REFERENCE.md`, `SECURITY.md`) at
commit `c9e4f6d`, version 0.1.1.

## The one-paragraph version

These four are **visual editors**. A designer draws pages; automation is bolted on afterwards
(InDesign Server, Data Merge, Bulk Create, ScribusGenerator, Affinity's beta scripting). pxml is the
reverse: the document **is** text (an HTML/JSX-flavoured markup), so it diffs, reviews, templates
and runs in CI like code, from one MIT-licensed binary plus Tectonic for the PDF. The incumbents
win on interactive design, typographic polish built up over decades, ecosystem and certified
prepress tooling. pxml wins on reproducible, scriptable, sandbox-minded batch output with full
print production (CMYK, spot separations, overprint, bleed and marks, PDF/X output intents) at no
licence cost, and on running headless on your own Linux machine, which InDesign Server (Windows
Server and macOS only) and Affinity (desktop app) do not document. REFUTED (as first written,
"where InDesign Server, Affinity and Canva cannot" was too broad: Canva's Connect API and Adobe's
hosted InDesign APIs are REST services a headless Linux job can call; what they lack is a
self-hosted Linux engine. Sources: https://www.canva.dev/docs/connect/autofill-guide/ and
https://developer.adobe.com/firefly-services/docs/indesign-apis/, checked 2026-11-29).

---

## pxml baseline (for the "where pxml wins" lines)

Sourced from the pxml repository, checked 2026-11-29.

- **What it is:** compiles PML to a Tectonic (XeTeX + TikZ) project for a print PDF, and to
  `preview.html` (one SVG per page); "Both come from the same layout pass" (`README.md`).
- **Print production:** "trim, bleed and art boxes, crop and registration marks, CMYK and spot
  (separation) colours, overprint, ICC output intents and PDF/X metadata" (`docs/REFERENCE.md`
  line 10). Spots are written as `/Separation` colour spaces with a CMYK fallback; marks print in
  `/Separation /All` (line 232–234). `<output intent="FOGRA39" … standard="PDF/X-4" icc=…>`
  embeds the profile as `DefaultCMYK` and `OutputIntent` and sets `GTS_PDFXVersion`; PDF/X-1a and
  X-3 flatten layers and warn on live transparency (lines 281, 296, 819). Trapping, imposition
  (`<impose>`: sequence, step-and-repeat, booklet, signature) and fold marks exist (lines 259–289, 335).
- **Honest limits on print:** "The preview cannot show overprint" (line 293). pxml does not claim
  strict PDF/X conformance: "For a strict PDF/X-4 sign-off use Acrobat Preflight or callas
  pdfToolbox" (line 825). No PDF/X file may hold a form field (line 347).
- **Data:** `--data name=file` (JSON) and `--set name=value`, `<for each=…>` loops, one page per
  record (lines 51, 65–66, 144, 572).
- **Scripting:** a small built-in language with "no built-in that reads a file, opens a network
  connection or starts a process, no clock and no random numbers" (`docs/REFERENCE.md` line 940,
  §7 Untrusted documents; the first draft cited a non-existent "§7 Scripts").
- **Untrusted documents:** file reads confined to `--root`; counted budgets (memory 4096 MiB,
  work units, 10 000 pages, 262 144 elements, etc.); escaped TeX; Tectonic run with `--untrusted`
  under a 240 s deadline. Not promised: "It is not a sandbox for Tectonic" (§7).
- **Deployment:** Zig 0.16, standard library only; Tectonic needed for PDF only; macOS or Linux,
  "Windows is not supported" (`README.md`). Builds ship as ReleaseSafe with assertions on.
- **Licence and maturity:** MIT (`README.md`). First commit 2026-11-07; tags v0.1.0, v0.1.1
  (`git log`, `git tag`). A playground with 71 lessons (`README.md`).

---

## 1. Adobe InDesign and InDesign Server

### What it is, who uses it
- InDesign: Adobe's page-layout application, first released 31 August 1999; latest version 22.0
  (November 2026); Windows and macOS.
  Source: https://en.wikipedia.org/wiki/Adobe_InDesign (checked 2026-11-29)
- InDesign Server: "a layout and composition engine that powers automated publishing solutions",
  no UI, embedded in larger systems; Adobe cites "DAM, PIM and Publishing workflow systems
  vendors" as partners. Source: https://www.adobe.com/products/indesignserver/faq.html (checked 2026-11-29)
- InDesign Server first shipped as CS2 in October 2005.
  Source: https://en.wikipedia.org/wiki/Adobe_InDesign (checked 2026-11-29)
- Latest InDesign Server version 21.3, April 2026 (search). UNVERIFIED as "latest": desktop
  InDesign reached 22.0 in November 2026 and search snippets of Adobe's release notes mention
  InDesign Server fixes alongside it; the Server release-notes page returned 403, so the current
  Server version is not confirmed. Do not quote a Server version number on the page.
  Source: https://helpx.adobe.com/indesign/desktop/whats-new/indesign-server-overview.html (checked 2026-11-29, search);
  https://helpx.adobe.com/indesign/release-note/indesign-server-release-notes.html (403, search only)
- InDesign APIs (Firefly Services): hosted REST APIs "for enterprises" covering Data Merge,
  Advanced Data Merge (rules, copyfitting), Rendition (PNG/JPG/PDF), Custom Scripts, Remap Links,
  Document Info, PDF to InDesign, INDD to IDML (plus a Status API). Re-checked on the page.
  Source: https://developer.adobe.com/firefly-services/docs/indesign-apis/ (checked 2026-11-29)

### Authoring model
- Visual WYSIWYG editing on the desktop; documents are binary `.indd`, with IDML as the XML
  interchange format (replaced INX from CS4).
  Source: https://en.wikipedia.org/wiki/Adobe_InDesign (checked 2026-11-29)
- Automation needs a template authored in desktop InDesign; Data Merge API takes "CSV data and an
  InDesign file".
  Source: https://developer.adobe.com/firefly-services/docs/indesign-apis/ (checked 2026-11-29)

### Layout model
- Designed fixed pages with threaded text frames; both flowing text and fixed layout. Data Merge
  supports single or multiple records per page, with restrictions (no multiple records when fields
  sit on more than one parent page or on several document pages) (search).
  Source: https://helpx.adobe.com/indesign/desktop/automation-and-scripting/merge-data/merge-records.html (checked 2026-11-29, search)

### Preview fidelity
- The same application composes the screen view and the PDF export, and InDesign has a
  Separations Preview panel (Window > Output > Separations Preview) (search).
  Source: https://helpx.adobe.com/indesign/desktop/print/ink-and-color-management/manage-inks-for-separation.html (checked 2026-11-29, search)
- InDesign Server "provides the same export capabilities as InDesign".
  Source: https://www.adobe.com/products/indesignserver/faq.html (checked 2026-11-29)
- Server is headless, so a preview means rendering a proof (Rendition API returns PNG/JPG/PDF).
  Source: https://developer.adobe.com/firefly-services/docs/indesign-apis/ (checked 2026-11-29)

### Print production
- PDF export has a Standard category ("Specifies a PDF/X format") and an Output category that
  "Manages color conversion and PDF/X output intent profiles"; Ink Manager controls spot
  conversion at export (search).
  Source: https://helpx.adobe.com/indesign/using/pdf-options.html (checked 2026-11-29, search)
- Overprint of strokes and fills; REFUTED in part ("default is knockout" omits the exception:
  colours knock out by default, but the [Black] swatch overprints by default, for strokes, fills
  and text; a preference turns that off) (search).
  Source: https://helpx.adobe.com/indesign/desktop/print/color-output-and-separations/overprint-strokes-and-fills.html (checked 2026-11-29, search)
- Separations and ink coverage are previewed on screen (Window > Output > Separations Preview) (search).
  Source: https://helpx.adobe.com/indesign/desktop/print/color-output-and-separations/preview-color-separations-and-ink-coverage.html (checked 2026-11-29, search)
- Printer's marks and bleeds (crop, bleed, registration, colour bars, page information): topic
  exists at https://helpx.adobe.com/indesign/using/printers-marks-bleeds.html (search). Exact list
  of mark types UNVERIFIED (page returned 403).
- PDF/X-6 (and X-5) is not offered as an export preset according to a Community Expert (not Adobe
  staff) in the thread; the workaround given is X-4 then Acrobat Preflight, or custom joboptions.
  Community source, not official; do not put "InDesign cannot export PDF/X-6" on the page.
  Source: https://community.adobe.com/t5/indesign-discussions/pdf-x-5-and-pdf-x-6/m-p/15481465 (checked 2026-11-29)
- Exact PDF/X variants in the Standard menu (X-1a, X-3, X-4 widely documented): official list UNVERIFIED.

### Data and variable-data printing
- Desktop Data Merge: CSV/text data sources, single or multiple records per page (search).
  Source: https://helpx.adobe.com/indesign/desktop/automation-and-scripting/merge-data/merge-records.html (checked 2026-11-29, search)
- Data Merge API outputs INDD, PDF, PNG or JPEG (`outputMediaType`) (search; the changelog
  first cited does not list them, the API reference and guide pages returned 404 to a fetch).
  Source: https://developer.adobe.com/firefly-services/docs/indesign-apis/api/datamerge (checked 2026-11-29, search)
- Advanced Data Merge adds a JSON `rulesFile` that "can show or hide layers, frames, and
  placeholders" (changelog, 6 November 2026); per-record restyling and copyfitting per the
  Advanced Data Merge guide (search). UTF-8 CSV and multiline records: changelog, 6 February 2026
  (re-checked on the page).
  Sources: https://developer.adobe.com/firefly-services/docs/indesign-apis/getting-started/changelog/ and
  https://developer.adobe.com/firefly-services/docs/indesign-apis/guides/working-with-advanced-data-merge-api/ (checked 2026-11-29, search)

### Scripting
- "Like InDesign, InDesign Server can be driven through scripting and C++ plug-ins … can also be
  driven through a SOAP interface or Java APIs."
  Source: https://www.adobe.com/products/indesignserver/faq.html (checked 2026-11-29)
- "Since InDesign v18.0, InDesign Server supports UXP Scripts as well."
  Source: https://developer.adobe.com/indesign/uxp/scripts/tutorials/ids-object-model (checked 2026-11-29)
- ExtendScript is the reference API for server objects (search).
  Source: https://developer.adobe.com/firefly-services/docs/indesign-apis/guides/writing-scripts-for-custom-scripts-api (checked 2026-11-29, search)

### Untrusted documents
- No documented sandbox or resource-limit model for opening untrusted INDD/IDML on InDesign Server:
  UNVERIFIED (no source found either way).
- REFUTED ("four security bulletins in 2026": search shows five InDesign bulletins in 2026,
  APSB26-02, -17, -32, -58 and -145; source below). Desktop InDesign shipped five security bulletins
  in 2026 (search). APSB26-32 (14 April 2026) fixed seven critical arbitrary-code-execution bugs
  (use-after-free, out-of-bounds read, out-of-bounds write, heap overflows, all CVSS 7.8) in
  ID21.2 and earlier and ID20.5.2 and earlier; Adobe was "not aware of any exploits in the wild".
  The bulletin lists InDesign, not InDesign Server.
  Sources: https://www.adobe.com/trust/security/products/indesign/apsb26-32.html (checked 2026-11-29);
  bulletin count from search of https://www.adobe.com/trust/security/products/indesign/ (apsb26-02, apsb26-17, apsb26-58, apsb26-145) (checked 2026-11-29, search)

### Deployment
- Server platforms: "designed and tested to work on the server versions of the Windows and Mac OS
  operating systems"; the FAQ does not mention Linux or Docker.
  Source: https://www.adobe.com/products/indesignserver/faq.html (checked 2026-11-29)
- System requirements list Windows Server 2022/2025 and macOS 13–15 for version 21.0+ (search).
  Source: https://helpx.adobe.com/indesign/kb/system-requirements-indesign-server.html (checked 2026-11-29, search)
- Cloud and virtual servers allowed; REFUTED as a quote (the page does not say "Each virtual
  partition requires its own license"; its words are "Installation on Cloud Servers requires a
  license for every virtual server the software is installed on" and "each virtual partition is
  considered a unique server requiring a new license").
  Source: https://www.adobe.com/products/indesignserver/buying-guide.html (checked 2026-11-29)
- InDesign APIs: OAuth server-to-server via Adobe Developer Console (search).
  Source: https://developer.adobe.com/firefly-services/docs/indesign-apis/guides/working-with-datamerge-api (checked 2026-11-29, search)

### Licence and price
- Desktop InDesign: US$22.99/mo "Annual, billed monthly"; Creative Cloud Pro US$69.99/mo
  regular (US$29.99/mo first-year offer ending 6 December).
  Source: https://www.adobe.com/products/indesign/plans.html (checked 2026-11-29)
- InDesign Server, annual term per server ("Licensing is per server and there is no limit to the
  number of users"): Premium US$13,500/yr (public-facing),
  Limited US$5,000/yr (internal network only), Development US$2,100/yr (test/staging). "Premium
  license cannot be deployed in a hosted or SaaS based offerings"; hosted/SaaS goes to InDesign
  APIs. Source: https://www.adobe.com/products/indesignserver/buying-guide.html (checked 2026-11-29)
- A 2026 Adobe community thread says there is no published flat price and quotes are volume-based;
  treat list prices as indicative (search).
  Source: https://community.adobe.com/questions-624/rendition-api-license-query-1645050 (checked 2026-11-29, search)
- InDesign APIs pricing: not published on the docs page. UNVERIFIED.

### Maturity and ecosystem
- 27 years old (1999); Server 21 years (2005); the industry default with partner ecosystems in
  DAM/PIM/web-to-print. Sources: https://en.wikipedia.org/wiki/Adobe_InDesign and
  https://www.adobe.com/products/indesignserver/faq.html (checked 2026-11-29)

### Where InDesign clearly beats pxml
- Interactive visual design, by designers, with decades of typographic and layout features.
- Proven prepress pipeline: Separations Preview, Ink Manager, PDF/X export trusted by every print
  shop; pxml itself defers strict PDF/X sign-off to Acrobat or pdfToolbox.
- Ecosystem: templates, plug-ins, trained staff, DAM/PIM integrations, a hosted API.
- Overprint is visible on screen in InDesign; pxml's preview "cannot show overprint".
- Windows support; pxml has none.

### Where pxml clearly beats InDesign
- Cost: MIT and free versus US$5,000–13,500 a year per server (or an unpublished API price).
- Runs on your own Linux machines and in containers; InDesign Server is documented for Windows
  Server and macOS only (Adobe's hosted InDesign APIs can be called from anywhere, but run on
  Adobe's cloud, not yours).
- Source is plain text: diffable, reviewable, generated by any program; INDD is binary.
- Built for untrusted input: root-confined reads, counted budgets, script language without I/O.
  No Adobe page found describes an equivalent model (absence UNVERIFIED, so say "Adobe does not
  publish one we could find", not "has none"), and desktop InDesign fixed critical code-execution
  memory-safety bugs in 2026 (the bulletin does not say which parser).
- Deterministic counted limits: "the same document stops at the same point on every machine".
- No per-instance licence management; scale out by running more processes.

---

## 2. Affinity (formerly Affinity Publisher), now owned by Canva

### What it is, who uses it
- Since 30 October 2025, Photo, Designer and Publisher are one app, "Affinity", free; Publisher is
  no longer sold separately. Its Layout studio does the page layout.
  Sources: https://www.techradar.com/pro/software-services/affinity-takes-on-adobe-in-the-best-way-possible-by-making-all-its-software-free-for-everyone
  and https://tidbits.com/2025/10/31/canvas-affinity-combines-photo-designer-and-publisher-into-one-free-app/ (checked 2026-11-29, search)
- Canva's announcement: "Affinity is now completely free, forever"; Mac and Windows, iPad later.
  Source: https://canva.com/newsroom/news/all-new-affinity (checked 2026-11-29)
- Official site: "Affinity is free for individuals (seriously)"; organisations needing SSO go to
  Canva Enterprise or Education; Mac (Apple silicon and Intel), Windows, iPad (new).
  Source: https://affinity.studio/ (checked 2026-11-29)
- Releases in 2026: September (build 4850, 3.3), October (4940), November (5004); iPad launched
  2 November 2026. Source: https://www.affinity.studio/help/release-notes/ (checked 2026-11-29)

### Authoring model
- Visual desktop editor; proprietary `.af` documents (search).
  Source: https://www.macrumors.com/2025/10/31/canva-relaunches-affinity-free-app/ (checked 2026-11-29, search)

### Layout model
- Designed fixed pages with text flows, master pages and data-merge layouts (Publisher 2 features).
  Source: https://affinity.help/publisher2/en-US.lproj/pages/Introduction/keyFeatures.html (checked 2026-11-29)

### Preview fidelity
- One app composes screen and PDF; "Bleed (with preview) and printers marks", "Soft Proof
  Adjustment", "Live Preflight checking".
  Source: https://affinity.help/publisher2/en-US.lproj/pages/Introduction/keyFeatures.html (checked 2026-11-29)
- Separations preview: not listed on that page. UNVERIFIED.

### Print production
- Publisher 2 features: "Pro PDF/X printing (CMYK)", "Overprint", "Spot colors", "PANTONE color
  support", "ICC color profiling", CMYK/Lab/Grey/RGB modes.
  Source: https://affinity.help/publisher2/en-US.lproj/pages/Introduction/keyFeatures.html (checked 2026-11-29)
- PDF export presets PDF/X-1a:2003, PDF/X-3:2003, PDF/X-4; "Include bleed"; "Include printers
  marks"; "Honor spot colors"; "Overprint black"; PDF/X presets embed the document profile.
  Source: https://affinity.help/publisher2/en-US.lproj/pages/Publishing/publishPDFFiles.html (checked 2026-11-29)
- These pages document Publisher 2. That Affinity 3 keeps every option unchanged is UNVERIFIED;
  the 3.x release notes list PDF export fixes but no removal.
  Source: https://www.affinity.studio/help/release-notes/ (checked 2026-11-29)
- Which mark types (crop, registration, colour bars) "printers marks" includes: UNVERIFIED.

### Data and variable-data printing
- Data merge from plain text/CSV/TSV, JSON and XLSX (search); QR codes from merge fields (V2.6).
  Sources: https://affinity.help/publisher2/en-US.lproj/pages/Advanced/dataMerge.html (search) and
  https://affinity.help/publisher2/en-US.lproj/pages/Introduction/keyFeatures.html (checked 2026-11-29)
- September 2026: "Refresh merged data from a live Canva Sheet with one click".
  Source: https://www.affinity.studio/help/release-notes/ (checked 2026-11-29)

### Scripting
- Scripting Studio (September 2026, build 4850): JavaScript; "Scripting is currently in beta";
  "Some parts of Affinity are not yet scriptable". The version number "3.3" is not on the help or
  release-notes pages: UNVERIFIED there (the affinity-axi README requires "Affinity by Canva 3.3
  or later", third-party).
  Sources: https://www.affinity.studio/help/workspace-scripting-studio/ and
  https://www.affinity.studio/help/release-notes/ (checked 2026-11-29)
- "Affinity's scripting feature is disabled by default"; scripts run from in-app panels; no
  command-line route documented.
  Source: https://www.affinity.studio/help/running-scripts/ (checked 2026-11-29)
- Third-party CLIs drive Affinity through its built-in MCP server (Settings > Model Context
  Protocol > Enable MCP server) but need the app open; the README says "there is no headless
  mode" (macOS or Windows 11). Third-party source, re-checked on the page.
  Source: https://github.com/jeffrymahbuubi/affinity-axi (checked 2026-11-29)

### Untrusted documents
- For scripts, Affinity advises the "malicious script advisor" and keeping Dynamic Code
  Generation off; imported scripts carry "whatever the script author chose" as permissions, and
  those permissions cover file system, network and Canva AI access.
  Source: https://www.affinity.studio/help/running-scripts/ (checked 2026-11-29)
- Resource limits or sandboxing for opening untrusted documents: UNVERIFIED.

### Deployment
- Desktop app for macOS, Windows, iPad; no Linux build. Online activation with a Canva account,
  then works offline (search).
  Sources: https://affinity.studio/ (checked 2026-11-29) and
  https://www.techradar.com/pro/software-services/affinity-takes-on-adobe-in-the-best-way-possible-by-making-all-its-software-free-for-everyone (checked 2026-11-29, search)
- No server or headless product. UNVERIFIED as a negative; no source shows one.

### Licence and price
- Free; "Your right to use Affinity is linked to your Canva account"; licence "limited,
  non-transferable and non-exclusive". REFUTED as quotes (the terms say a private individual may
  install "on each Device that you personally own or control", not "devices you use or control";
  and Canva "may suspend, remove, modify or disable (or impose limits on) access to" the
  software, "without notice and without liability to you"). Terms last updated 12 March 2026.
  Source: https://www.canva.com/policies/affinity-additional-terms/ (checked 2026-11-29)
- AI features (Generative Fill, Expand & Edit, Remove Background) need a Canva premium plan.
  Source: https://canva.com/newsroom/news/all-new-affinity (checked 2026-11-29)
- Explicit commercial-use wording in the terms: not found; press says commercial use is allowed.
  Treat as UNVERIFIED in the terms (search: https://pocketmags.com/pc-pro-magazine/february-2026/articles/affinity).

### Maturity and ecosystem
- Publisher line since 2019 (Publisher 1, 2, then merged into Affinity 3, 2025); frequent 2026
  updates. Publisher 1/2 dates: UNVERIFIED (not fetched).
  Source for 2026 cadence: https://www.affinity.studio/help/release-notes/ (checked 2026-11-29)

### Where Affinity clearly beats pxml
- Free *and* visual: a designer gets full page layout, photo and vector editing in one app.
- Mature interactive print features: live preflight, soft proofing, PANTONE libraries, visible
  bleed and overprint on screen.
- Windows and iPad support.
- Data merge without writing code, including from a live Canva Sheet.

### Where pxml clearly beats Affinity
- Headless batch runs on Linux servers and in CI; Affinity is a desktop app with beta in-app
  scripting and no documented command line.
- Open licence (MIT) with no account, no activation and no vendor right to "disable" the software.
- Text source under version control and code review.
- Untrusted-document model with confined reads and counted budgets.

---

## 3. Scribus

### What it is, who uses it
- Open-source desktop publishing, first released 16 June 2001; C++ with Qt; latest stable 1.6.7
  and development 1.7.4, both 27 October 2026.
  Source: https://en.wikipedia.org/wiki/Scribus (checked 2026-11-29)
- 1.6.7 and 1.7.4 fixed seven memory-safety bugs in PSD, PICT, TIFF, DRW and SVM loaders.
  REFUTED as a quote (the article's words are "could lead to crashes or arbitrary code execution
  when loading specific image file types"); the table overhaul is in 1.7.4 only. Secondary news
  source, not the Scribus project.
  Source: https://www.warp2search.net/story/scribus-167-and-174-ship-security-fixes-and-longawaited-tables-overhaul/ (checked 2026-11-29)

### Authoring model
- Visual editor; documents saved as SLA, an XML format.
  Source: https://en.wikipedia.org/wiki/Scribus (checked 2026-11-29)

### Layout model
- Designed frame-based pages ("Editable Frame Shapes", "Frame Type Conversion" on the specs
  page). "Linked text frames" is not on that page: UNVERIFIED from this source. Note the page's
  body is headed "Scribus 1.5.8 Data Sheet" although its title says 1.6.x.
  Source: https://raw.githubusercontent.com/scribusproject/scribus/master/doc/en/specs.html (checked 2026-11-29)

### Preview fidelity
- Print/separation preview, ink coverage display, out-of-gamut warning, printer emulation.
  Source: https://raw.githubusercontent.com/scribusproject/scribus/master/doc/en/specs.html (checked 2026-11-29)
- Whether the on-screen canvas and the PDF exporter share one renderer: UNVERIFIED.

### Print production
- Colour: RGB/CMYK/Lab/spot/spectral; colour management; separations; knockout/overprinting;
  printing marks; under-colour removal; 400+ spot palettes. PDF export: 1.3–1.6, X-1a, X-3, X-4,
  3D-PDF. Source: https://raw.githubusercontent.com/scribusproject/scribus/master/doc/en/specs.html (checked 2026-11-29)
- Scripter `PDFfile` attributes: `cropMarks`, `bleedMarks`, `registrationMarks` ("Add
  registration marks to each separation"), `colorMarks`, `markOffset`, `markLength`, per-edge
  bleeds, ICC profiles (`solidpr`, `imagepr`) and rendering intents.
  Source: https://raw.githubusercontent.com/scribusproject/scribus/master/doc/en/scripterapi-PDFfile.html (checked 2026-11-29)
- PDF/X-3 output intent embeds the press condition's ICC profile from the Pre-Press tab.
  Source: https://raw.githubusercontent.com/scribusproject/scribus/master/doc/en/pdfx3.html (checked 2026-11-29, search)
- PDF/X-4 support: added in 1.5.1 per Wikipedia; 1.6.0 coverage also lists it.
  Source: https://en.wikipedia.org/wiki/Scribus (checked 2026-11-29)

### Data and variable-data printing
- No built-in data merge found; the common route is ScribusGenerator, a third-party script. Its
  README "expects a CSV file" and its CLI help mentions "CSV/JSON"; "JSON since 3.0" is not on the
  page: UNVERIFIED. It states "There is unfortunately no way to include dynamically vector files
  (pdf or svg)", and "only the SLA generation works from the command line" (no PDF from its CLI).
  Source: https://github.com/berteh/ScribusGenerator (checked 2026-11-29)
- "Scribus has no native data merge": UNVERIFIED as stated; say "relies on a third-party script".

### Scripting
- Built-in Python scripter, Python 3 the default since 1.5.6.
  Source: https://en.wikipedia.org/wiki/Scribus (checked 2026-11-29)
- `-py <script>` runs a Python script from the command line (`scribus(1)`, Debian trixie).
  Source: https://manpages.debian.org/trixie/scribus-data/scribus.1.en.html (checked 2026-11-29)
- `-g` ("Do not start GUI") appears in the `scribus --help` output quoted on the Gentoo wiki, not on
  the Debian man page; a container recipe runs `xvfb-run -a scribus-ng -g -py …` (re-checked on
  both pages). Whether `-g` still needs an X display without `xvfb-run` is UNVERIFIED: no Scribus
  source says either way, so write "recipes wrap it in xvfb-run", not "Scribus needs an X server".
  Sources: https://wiki.gentoo.org/wiki/Scribus and
  https://hub.docker.com/r/georgmoser/scribus-cli (checked 2026-11-29)
- sla2pdf wraps batch SLA-to-PDF by running "Scribus in a subprocess with a custom Python script".
  Source: https://github.com/sla2pdf-team/sla2pdf (checked 2026-11-29)

### Untrusted documents
- No documented sandbox or resource limits; seven image-loader memory-safety bugs fixed in
  October 2026 (see above). Absence of a sandbox: UNVERIFIED as a negative.

### Deployment
- Desktop app for Linux, BSDs, macOS 12+, Windows 10+ 64-bit (and others); Qt dependency.
  Sources: https://raw.githubusercontent.com/scribusproject/scribus/master/doc/en/specs.html and
  https://en.wikipedia.org/wiki/Scribus (checked 2026-11-29)

### Licence and price
- Free, GPL (GPL-2.0-or-later per Fedora/Debian packaging) (search).
  Sources: https://packages.fedoraproject.org/pkgs/scribus/scribus and
  https://www.linuxtoday.com/blog/scribus-1-6-7-open-source-desktop-publishing-app-released-with-improvements/ (checked 2026-11-29, search)

### Maturity and ecosystem
- 25 years old; stable 1.6.x line since 31 December 2023 (1.6.0), development 1.7.x.
  Sources: https://en.wikipedia.org/wiki/Scribus and https://habr.com/en/news/784336 (checked 2026-11-29, search)

### Where Scribus clearly beats pxml
- Visual editor with separation preview, ink coverage and gamut warnings on screen.
- Wider platform list, including Windows.
- 25 years of use, 400+ spot palettes, PostScript output.
- Python, a general-purpose language with its whole ecosystem, as the scripting language.

### Where pxml clearly beats Scribus
- Built for headless batch: one command, documented without a display, no third-party merge
  script (Scribus batch recipes wrap `-g -py` in `xvfb-run`; whether that is strictly required is
  UNVERIFIED, see Scripting).
- Variable data is native (`--data`, `<for>`), not an add-on.
- Untrusted-input model: confined reads, counted budgets, a script language with no I/O. Scribus
  scripts are full Python, which is the opposite of safe for strangers' documents.
- MIT versus GPL, which matters to anyone embedding the engine in a product.
- Text source under version control.

---

## 4. Canva (print, Bulk Create, Connect API)

### What it is, who uses it
- Browser-based design SaaS; plans Free (US$0), Pro (US$18/mo list), Business (US$25 per person
  per month list), Enterprise (quote). Source: https://www.canva.com/pricing/ (checked 2026-11-29)

### Authoring model
- Visual templates in the browser; data is bound to placeholder elements for Bulk Create.
  Source: https://www.canva.com/help/bulk-create/ (checked 2026-11-29)

### Layout model
- Fixed designed pages; one design (or one page) per data row.
  Source: https://www.canva.com/help/bulk-create/ (checked 2026-11-29)

### Preview fidelity
- The editor works in RGB hex; CMYK is converted "to the closest possible CMYK match" at print,
  and bright colours may print muted; Canva suggests ordering a printed test copy.
  Source: https://www.canva.com/help/cmyk-for-print/ (checked 2026-11-29)
- "Crop marks only appear in exported PDFs and not inside the Canva editor."
  Source: https://www.canva.com/help/margins-bleed-crop-marks/ (checked 2026-11-29)

### Print production
- Bleed fixed at 0.125 in (3.175 mm) for trimmed products; crop marks fixed size, off by default;
  PDF Print preset with "Crop marks and bleed".
  Source: https://www.canva.com/help/margins-bleed-crop-marks/ (checked 2026-11-29)
- CMYK PDF download is a paid extra (Pro, Teams, Business, Education, Nonprofits).
  Source: https://www.canva.com/help/download-or-purchase/ (checked 2026-11-29)
- REFUTED ("The colour palette does not offer CMYK or PANTONE swatches": the cited page says
  neither; it says the editor uses hex and suggests converting CMYK values to hex. Canva's Brand
  Kit help says "Only Canva Pro users, and Canva Teams and Canva Business administrators and brand
  designers can add CMYK colors" to brand palettes via "Add CMYK"). Corrected: the editor works in
  hex; Pro users and Business brand admins can attach CMYK values to Brand Kit colours; what happens
  to those values at PDF Print export is not documented. PANTONE: not mentioned on any Canva page
  found, so "not documented", never "no PANTONE".
  Sources: https://www.canva.com/en_gb/help/cmyk-for-print/ and https://www.canva.com/help/color-palettes/ (checked 2026-11-29)
- Spot/separation colours, overprint, registration marks, ICC output-intent choice and PDF/X in
  the consumer editor: not documented on any Canva help page found. UNVERIFIED; do not claim
  absence, say "not documented".
- Print-partner (private) export settings do expose `pdfX`, `cmyk`, bleed (`bleedMicrons`) and
  `cropMarks`; spot colours and ICC profiles are not mentioned.
  Source: https://www.canva.dev/docs/print-partnerships/reference/export-settings.md (checked 2026-11-29)

### Data and variable-data printing
- Bulk Create: CSV, XLSX, Canva Sheets, connected apps or manual tables; up to 150 data fields;
  Canva Sheet selections capped at 300 rows; images embedded in XLSX/Sheets cells; output as one
  multi-page design or one design per row; Pro, Teams, Business, Enterprise, Education, Nonprofit.
  Source: https://www.canva.com/help/bulk-create/ (checked 2026-11-29)
- Bulk downloads capped at 200 designs at once; designs up to 350 pages.
  Source: https://www.canva.com/help/download-or-purchase/ (checked 2026-11-29)
- Connect API autofill: Canva Pro (incl. Education and Nonprofits), Teams or Enterprise; MFA is
  required on the developer's account to create the app (not on end users), so "with MFA" was
  imprecise; image and video fields take uploaded assets only, except Sheet media cells, which may
  reference an external URL; "Usage limits will be introduced in the future".
  Source: https://www.canva.dev/docs/connect/autofill-guide/ (checked 2026-11-29)
- Connect API PDF export job: options `size` (Docs only), `pages`, `export_quality`; no CMYK,
  PDF/X, bleed or crop-mark option documented. Export limits: 75 exports per 5 minutes and 500
  per 24 hours per user; 5,000 per 24 hours per app.
  Source: https://www.canva.dev/docs/connect/api-reference/exports/create-design-export-job/ (checked 2026-11-29)

### Scripting
- No user scripting in designs; automation is through the Connect REST API and Apps SDK.
  Sources: https://www.canva.dev/docs/connect/autofill-guide/ (checked 2026-11-29). "No scripting"
  as a negative: UNVERIFIED.

### Untrusted documents
- Not applicable in the self-hosted sense: documents live on Canva's service. Its internal
  isolation is not documented publicly. UNVERIFIED.

### Deployment
- SaaS in the browser and Canva desktop app; Bulk Create on desktop web and desktop app.
  Source: https://www.canva.com/help/bulk-create/ (checked 2026-11-29)
- No self-hosted or on-premises option found. UNVERIFIED as a negative.

### Licence and price
- See pricing above; Bulk Create and CMYK need a paid plan.
  Sources: https://www.canva.com/help/bulk-create/ and https://www.canva.com/help/download-or-purchase/ (checked 2026-11-29)

### Maturity and ecosystem
- Huge template library and user base; Canva also owns Affinity. Founding date and user counts:
  UNVERIFIED (not fetched).

### Where Canva clearly beats pxml
- Anyone can use it: no markup, templates for every format, collaboration in the browser.
- Print ordering built in (Canva Print with PDF proofs).
  Source: https://www.canva.com/help/proof-designs-print/ (checked 2026-11-29, search)
- Data from connected apps and live Sheets without code.

### Where pxml clearly beats Canva
- Press control: documented spot separations, overprint, registration marks, chosen ICC output
  intent and PDF/X metadata; Canva documents RGB-hex editing with conversion "to the closest
  possible CMYK match" (CMYK values only as Brand Kit attachments; spot, overprint and PANTONE not
  documented).
- Scale and automation: no 300-row Canva Sheet selection cap (Canva sets no row cap for CSV/XLSX
  uploads), no 200-design bulk-download cap, no Connect API cap of 500 exports a day per user;
  pxml's limits are 10 000 pages (a fixed constant) and counted budgets (memory and work raised by
  `--memory-max` and `--work-max`).
- Runs on your own machine or server, offline, with no account and no per-seat fee.
- Bleed is any size per page (`bleed="3mm"`), not a fixed 0.125 in.

---

## Matrix for the switcher (one row per attribute)

| Attribute | pxml | InDesign / Server | Affinity | Scribus | Canva |
|---|---|---|---|---|---|
| Authoring | text markup | visual (INDD/IDML) | visual (.af) | visual (SLA XML) | visual, browser |
| Same engine for preview and PDF | same layout pass, different renderers (SVG vs TeX); preview cannot show overprint | same app | same app | UNVERIFIED | editor RGB, PDF converted |
| Spot / separation | yes | yes | yes | yes | not documented |
| Overprint | yes | yes | yes (incl. overprint black) | yes | not documented |
| Crop + registration marks | yes | yes (list UNVERIFIED) | "printers marks" (list UNVERIFIED) | yes | crop marks, fixed size; registration not documented |
| PDF/X | X-1a, X-3, X-4 metadata; strict sign-off deferred to preflight tools | X-1a/X-3/X-4 (official list UNVERIFIED) | X-1a:2003, X-3:2003, X-4 | X-1a, X-3, X-4 | partner API only |
| Variable data | native JSON + loops | Data Merge, Server, APIs | data merge (CSV/JSON/XLSX/Sheets) | third-party script | Bulk Create (paid) |
| Self-hosted headless on Linux | yes | no (Server: Windows Server, macOS); hosted APIs run on Adobe's cloud | no (desktop app, needs the app open) | `-g -py`, recipes wrap it in xvfb-run | no; Connect API is SaaS |
| Untrusted-document model | documented budgets and confinement | not documented | not documented (script permissions only) | not documented | n/a (SaaS) |
| Price | free, MIT | $22.99/mo desktop; $2,100–13,500/yr per server | free with Canva account | free, GPL | $0 / $18 / $25 per mo |
| Age | 3 weeks (v0.1.1) | 27 years | Publisher line since 2019 (UNVERIFIED), merged 2025 | 25 years | n/a |

## Gaps to close before any of this goes on the page
- Adobe helpx pages refused automated fetches (403); marks list and exact PDF/X menu taken from
  search snippets or community posts. Check in a browser before quoting.
- Affinity 3 print options are documented only through Publisher 2 help.
- Canva spot/overprint/PDF/X: absent from consumer docs; say "not documented", never "cannot".
- scribus.net is behind a bot wall; Scribus facts come from the project's GitHub docs, Wikipedia
  and Linux news sites.

## Verification

Adversarial check, 2026-11-29. Every pxml claim was opened at its cited path and line in the pxml
repository; competitor claims were re-fetched, or searched again where the page blocks fetching.

**Confirmed against the source:** all pxml baseline lines (REFERENCE.md lines 10, 51, 65–66, 144,
232–234, 259, 281–282, 285–290, 293, 296, 335, 347, 572, 819, 825; README lines 5, 7, 21, 27, 53;
first commit 2026-11-07; tags v0.1.0, v0.1.1; MIT LICENSE). InDesign Server prices, per-server
licensing, the SaaS restriction, OS statement, scripting/SOAP/Java and export statements; InDesign
desktop and Creative Cloud Pro prices; Wikipedia dates for InDesign and Scribus; APSB26-32 content;
UXP on Server since 18.0; InDesign APIs list; Affinity free/forever, platforms, SSO routing,
scripting beta and disabled-by-default, data-merge formats, Publisher 2 print features and PDF/X
presets, release-note builds and dates, the Canva-account clause and terms date; Scribus specs
colour/PDF/preview/platform rows, `-py` on the Debian man page, `-g` on the Gentoo wiki, sla2pdf;
Canva bleed fixed at 0.125 in ("cannot be adjusted"), crop marks fixed and export-only, hex editing
and "closest possible CMYK match", CMYK PDF plans, 200-design and 350-page limits, Bulk Create
sources, 150 fields, 300 Sheet rows, plans and platforms, prices, print-partner export fields,
Connect PDF export options, Canva Print PDF proofs.

**Changed:**
1. One-paragraph version: REFUTED "headless on Linux, where InDesign Server, Affinity and Canva
   cannot". Canva Connect and Adobe's InDesign APIs are hosted REST services callable from Linux;
   the claim is now "self-hosted headless on Linux". Matrix row renamed and rewritten to match.
2. Canva: REFUTED "palette does not offer CMYK or PANTONE swatches". The cited page does not say
   it; Canva's Brand Kit help lets Pro users and Business brand admins "Add CMYK" to brand colours.
   PANTONE is now "not documented". The "where pxml beats Canva" line was corrected to match.
3. InDesign: REFUTED "four security bulletins in 2026" (five found: APSB26-02, -17, -32, -58,
   -145); APSB26-32 detail corrected (seven critical CVEs, includes an out-of-bounds read; also
   ID20.5.2 and earlier).
4. InDesign: REFUTED "default is knockout" without the [Black]-overprints exception.
5. InDesign Server buying guide: REFUTED the quote "Each virtual partition requires its own
   license"; replaced with Adobe's actual words.
6. InDesign Server "latest version 21.3": now UNVERIFIED (desktop is 22.0; Server notes 403).
7. Data Merge API output formats: the changelog cited does not list them; re-sourced to the API
   reference (search). Advanced Data Merge rulesFile wording and date added.
8. PDF/X-6 line: clarified the source is a Community Expert, not Adobe staff.
9. "Adobe publishes no equivalent model" softened to "none found" (negative UNVERIFIED); "parser
   bugs" changed to "memory-safety bugs" (the bulletin names no parser).
10. Affinity: "3.3" version for Scripting Studio UNVERIFIED on Affinity's pages; REFUTED two terms
    quotes ("devices you use or control", "may suspend, modify, or disable") and replaced them with
    the exact wording; affinity-axi line re-checked (built-in MCP server, "no headless mode") and
    the "(search)" tag dropped; script permissions (file system, network, Canva AI) added.
11. Scribus: REFUTED the security-fix quote (exact words substituted); "linked text frames" not on
    the specs page, UNVERIFIED from that source; specs page body is the 1.5.8 data sheet.
12. Scribus: ScribusGenerator "JSON since 3.0" UNVERIFIED; added "only the SLA generation works from
    the command line". Whether `-g` needs an X display without xvfb-run is UNVERIFIED; the "pxml
    beats Scribus" headless line and the matrix no longer say Scribus needs an X server.
13. Canva Connect autofill: "with MFA" corrected (MFA is a developer-account prerequisite); Sheet
    media-URL exception and Connect export rate limits added; scale line notes the 300-row cap is
    for Canva Sheet selections only, and that pxml's 10 000-page limit is a constant, not a flag.
14. Matrix: Canva marks cell no longer implies registration marks are absent ("not documented").
15. pxml baseline: the scripting quote cited "§7 Scripts", which does not exist; now line 940, §7.

**Still UNVERIFIED (unchanged):** InDesign's exact mark list and PDF/X menu, InDesign APIs pricing,
Affinity 3 parity with Publisher 2 print options, Affinity separations preview, Scribus
screen/PDF renderer sharing, Canva spot/overprint/PDF/X/self-hosting, Affinity commercial-use
wording, Publisher 1/2 dates, Canva founding and user counts.
