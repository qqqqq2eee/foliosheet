# FolioSheet

**Free, open-source (MIT), zero-dependency, offline-first exam cheat sheet & index card studio.**

Paste Markdown, LaTeX math, code blocks, tables, or screenshots (including directly from ChatGPT, Claude, or Gemini). Click **Auto-Fit** to binary-search the largest readable font size and column layout that fits **exactly 1 page, 2 pages front & back, or 3×5″ / 4×6″ / 5×7″ index cards** — with zero silent overflow, no account, no watermark, and zero external network requests.

![FolioSheet Studio — Calculus I & II](docs/assets/screenshot-studio.png)

## Why FolioSheet?

Most students already have access to ChatGPT, Claude, or Gemini; the annoying part of finals week is fighting Word margins, Overleaf compile loops, CSS `column-count` print bugs, or squeezing notes onto a 3×5″ index card. FolioSheet runs entirely locally in a single **~320 KB** HTML file.

## Features

- **Deterministic Auto-Fit Engine**: Measures actual rendered cards (both height and horizontal width so tables/equations don't clip) and splits tall sections cleanly across columns with `(cont.)` headers. Supports *Reading Order* and *Dense Pack*, plus a `< 5.0 pt` readability warning.
- **Exact-Scale Index Cards**: US Letter, A4, 3×5″, 4×6″, and 5×7″ in portrait or landscape. Index cards print centered on Letter/A4 with dashed corner crop marks.
- **Zero Dependencies & 100% Offline**: Built-in LaTeX → Native MathML Core renderer, GFM Markdown parser, syntax highlighter (Python, JS/TS, C/C++, Java, SQL, Bash, R), and HTML sanitizer. No `node_modules`, no CDN, builds in `< 1s` with Node.js 20+.
- **Bring Your Own AI**: Automatically converts `\(...\)` and `\[...\]` delimiters on paste (leaving code blocks and `$20` currency safe). Includes 8 copy-paste extraction prompts for ChatGPT, Claude, and Gemini.
- **6 Print Themes & Ink-Saver**: Classic Print (B&W), STEM Color, Academic Ink, Minimal Swiss, Blueprint, and Ultra-Dense. Paste/drop images with Grayscale, High-Contrast, or Invert Dark Slides filters.
- **18 Verified Starter Templates**: Calculus I & II, Multivariable Calculus, Linear Algebra, Differential Equations, Probability & Statistics, Discrete Math, Data Structures & Algorithms, Machine Learning, Operating Systems, Databases & SQL, Physics I & II, General Chemistry, Organic Chemistry I/II, Signals & Systems, Microeconomics & Finance, 3×5″ Front/Back Index Card, and Bilingual Calculus (高等数学).
- **Exports**: Crisp 1:1 vector Print / Save as PDF, Overleaf-ready `.tex`, standalone `.html`, `.md`, and `.foliosheet.json` backup.
- **Bilingual UI**: Instant English / 中文 toggle with CJK font support.
- **Optional MV3 Browser Extension**: Chrome/Edge extension with right-click *"Send selection to FolioSheet"* and quick-paste popup (`storage` + `contextMenus` only).

<p float="left">
  <img src="docs/assets/screenshot-index-card.png" width="49%" alt="3x5 index card mode with crop marks" />
  <img src="docs/assets/screenshot-themes.png" width="49%" alt="Blueprint theme and outline sidebar" />
</p>

## Quick Use

- **Live demo (GitHub Pages)**: https://qqqqq2eee.github.io/foliosheet/
- **Offline single file**: Download and double-click `docs/FolioSheet.html` in Chrome, Edge, Firefox, or Safari.
- **Browser extension**: Run `node scripts/build.mjs` and load `dist-extension/` as an unpacked extension in `chrome://extensions` or `edge://extensions`.

## Development & Build (Node.js 20+, no `npm install`)

```bash
node --test tests/*.test.mjs        # Unit & all-template LaTeX verification tests
node scripts/build.mjs              # Build docs/, dist-web/, dist-offline/, dist-extension/, and release/*.zip
node scripts/generate-icons.mjs     # Regenerate PNG icons (requires Chrome or Edge)
node scripts/verify-and-capture.mjs # Headless Chrome verification & screenshot refresh
```

## Disclaimer & Maintenance

- **Formula accuracy & exam rules**: The bundled starter templates are provided for convenience and may contain typos or omit course-specific conventions. Always double-check formulas against your own syllabus and follow your institution's exam rules.
- **No data collection**: Everything runs strictly in your own browser with zero network calls, servers, analytics, or tracking.
- **As-is / unmaintained**: This project is released as-is under the MIT License and is **not actively maintained**. Feel free to fork, modify, or self-host it for your own needs.

## License

[MIT](LICENSE)
