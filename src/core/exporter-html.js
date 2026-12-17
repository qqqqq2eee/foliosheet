// Builds a portable, standalone, offline-ready HTML snapshot of the rendered cheat sheet.

import { escapeXml } from './latex-mathml.js';

export function exportToStandaloneHtml({ title, pagesHtml, sheetCss, pageRuleCss, theme, font, imageFilter }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeXml(title || 'FolioSheet')}</title>
<style>
*,*::before,*::after{box-sizing:border-box}
body{margin:0;padding:24px;background:#eceef2;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;display:flex;flex-direction:column;align-items:center;gap:20px}
.print-bar{position:sticky;top:12px;z-index:20;display:flex;gap:10px;align-items:center;background:#0f172a;color:#fff;padding:8px 14px;border-radius:999px;font-size:13px;box-shadow:0 8px 24px rgba(15,23,42,.2)}
.print-bar button{background:#2563eb;color:#fff;border:0;border-radius:999px;padding:6px 14px;font-weight:600;cursor:pointer;font-size:12px}
.print-bar button:hover{background:#1d4ed8}
.sheet-stage{display:flex;flex-direction:column;align-items:center;gap:18px}
${sheetCss}
${pageRuleCss}
@media print{
  body{background:#fff;padding:0;margin:0;display:block}
  .print-bar,.page-caption{display:none!important}
  .sheet-stage{display:block;gap:0}
  .sheet-carrier,.sheet-page{box-shadow:none!important;margin:0!important}
}
</style>
</head>
<body>
<div class="print-bar">
  <span>${escapeXml(title || 'FolioSheet')}</span>
  <button onclick="window.print()">Print / Save PDF</button>
</div>
<div class="sheet-stage" data-theme="${escapeXml(theme)}" data-font="${escapeXml(font)}" data-img-filter="${escapeXml(imageFilter)}">
${pagesHtml}
</div>
</body>
</html>`;
}
