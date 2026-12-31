# AccessLens Studio V3.4
**Privacy-first accessibility inspection for web developers and students.**

**Website:** https://sheeskhan123.github.io/accesslens/ (GitHub Pages deployment address).

AccessLens helps developers locate likely accessibility barriers in local HTML, plan fixes, and compare revisions. No account, API key, backend, or uploaded source is required. It uses an inert HTML parser and provides practical candidate findings; it does not execute submitted HTML or claim WCAG certification.

## Design update
V3.4 features a mobile-first animated HTML inspector with a bright travelling scan line, sequential focus highlights and layered moving panels. It appears above the hero copy on phones. It also includes stronger section and scroll-triggered entrances, a scroll progress meter and animated real audit charts. The hero is an illustration, not audit results. Motion runs by default while honoring system reduced-motion preferences. All eleven prior tools and underlying audit checks are retained. New: Review Queue adds a twelfth workspace with a source-scoped prioritized action list, manual review/planning states, status and priority filters, progress counts, and CSV export. Reviewed does not mean resolved or WCAG compliant.

**Earlier V3.1 screenshots:** [Overview](overview.png) · [Audit dashboard](audit-dashboard.png)

## Try it
1. Open the website or download and double-click [index.html](index.html) in your browser for an offline experience.
2. Click **Try a sample project** or paste/upload your own HTML.
3. Inspect findings and source context, use the fixes and compare versions.
4. Explore batch audits (up to 10 pages), semantic inventory, accessible component builder, exact contrast and palette tests, manual keyboard checklist, local snapshots and reports.

## Source and development
The root HTML is the self-contained deployed artifact. For editable modules, complete source, build configuration, tests, and licenses, download and extract [AccessLens-Source-V3.4.zip](AccessLens-Source-V3.4.zip). Readable mirrors of the core modules and stylesheet are also in the repository.

Inside the extracted `accesslens` folder, with Node.js 20+:

```sh
npm ci
npm run build
npm test
python -m http.server 8080
```

Open http://localhost:8080 in a browser. To reproduce the standalone HTML, run `python scripts/build-offline.py` after building; the generated file appears in the parent directory. To run the Chromium browser suite, install Python Playwright and Chromium (`python -m pip install playwright`, `python -m playwright install chromium`) then `python tests/browser-v31.py` after building the standalone HTML.

## What is verified
- 26 real static rule groups; 29 automated regression tests passed.
- V3.1 desktop, mobile and offline Chromium verification passed. V3.2: all 29 Node regression tests passed; full local Chromium suite could not be rerun because the binary was unavailable.
- Inert parsing and private client-side source handling, actual candidate findings with line locations, report downloads, batch exports, explicit local snapshots and source-specific manual checklist.
- Native label and focus candidate checks, including disabled fieldset and inert handling; certain browser accessibility-tree fixtures were independently checked.
- Responsive dark/light theme and reduced-motion support.
- See [test results](test-results.txt) and the source archive browser test for the verification procedure.

## Limits and privacy
AccessLens is a static source inspection toolkit, not a rendered accessibility-tree scanner or WCAG compliance service. CSS visibility, computed colors, dynamic behavior, complete accessible name computation and screen-reader behavior require separate browser and assistive technology testing. Contrast tools calculate exact ratios for opaque solid colors. No user-supplied HTML executes or loads external resources. Source is session-only unless you explicitly save a snapshot; saved records retain findings, excerpts and checklist selections, so avoid saving confidential source on shared devices.

## Credits
Original project design and implementation for Syntax Hacks 2026, created with OpenAI AI coding assistance. Dependencies: parse5 (MIT), entities (BSD-2-Clause), esbuild (MIT build tooling). See [third-party notices](THIRD-PARTY-NOTICES.md) and the source archive. Interface CSS and SVG visuals are original. No affiliation with W3C. Reference: [WCAG 2.2](https://www.w3.org/TR/WCAG22/) and [WAI evaluation guidance](https://www.w3.org/WAI/test-evaluate/).

### Animated workspaces
All twelve feature views include distinct, finite animated illustrations; data rendering animates independently (contrast, palette, lists, preview, review states). These diagrams are explicitly not live results. System reduced-motion is respected.
