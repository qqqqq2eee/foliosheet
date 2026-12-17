// Zero-dependency FolioSheet build script (MIT open-source edition).
// Produces:
//   1. dist-offline/     (Single-file unlocked FolioSheet.html + 18 raw .md templates + prompts)
//   2. dist-web/         (Static landing + studio + downloadable FolioSheet.html)
//   3. docs/             (Exact copy of dist-web/ ready for GitHub Pages -> main /docs)
//   4. dist-extension/   (MV3 Chrome/Edge extension, strict CSP, zero inline scripts)
//   5. release/*.zip     (Clean forward-slash ZIP archives for GitHub Releases)

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { zipDirectory } from './zip.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const VERSION = '1.0.0';

function safeInlineScript(code) {
  return code.replace(/<\/(script)/gi, '<\\/$1');
}

function copyDir(src, dst) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dst, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dst, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

function cleanDir(dir) {
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
}

function bundleEsmToIife(entryFile) {
  const modules = new Map();
  const order = [];

  function visit(absPath) {
    const resolved = path.resolve(absPath);
    if (modules.has(resolved)) return;
    modules.set(resolved, null);
    let src = fs.readFileSync(resolved, 'utf8').replace(/\r\n?/g, '\n');

    const deps = [];
    src = src.replace(/^import\s*\{([\s\S]*?)\}\s*from\s*['"]([^'"]+)['"];?\s*$/gm, (_, spec, rel) => {
      const target = path.resolve(path.dirname(resolved), rel);
      deps.push(target);
      const id = path.relative(ROOT, target).split(path.sep).join('/');
      const bindings = spec
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
        .map((s) => {
          const m = s.match(/^(\w+)\s+as\s+(\w+)$/);
          return m ? `${m[1]}: ${m[2]}` : s;
        })
        .join(', ');
      return `const { ${bindings} } = __req(${JSON.stringify(id)});`;
    });

    const exportedNames = [];
    src = src.replace(/^export\s+(async\s+)?function\s+(\w+)/gm, (_, asyncKw, name) => {
      exportedNames.push(name);
      return `${asyncKw || ''}function ${name}`;
    });
    src = src.replace(/^export\s+(const|let|var)\s+(\w+)/gm, (_, kw, name) => {
      exportedNames.push(name);
      return `${kw} ${name}`;
    });
    src = src.replace(/^export\s+class\s+(\w+)/gm, (_, name) => {
      exportedNames.push(name);
      return `class ${name}`;
    });
    src = src.replace(/^export\s*\{([\s\S]*?)\};?\s*$/gm, (_, spec) => {
      const assigns = [];
      for (const part of spec.split(',').map((s) => s.trim()).filter(Boolean)) {
        const m = part.match(/^(\w+)\s+as\s+(\w+)$/);
        if (m) assigns.push(`__exp.${m[2]} = ${m[1]};`);
        else assigns.push(`__exp.${part} = ${part};`);
      }
      return assigns.join(' ');
    });

    if (exportedNames.length) {
      src += `\n${exportedNames.map((n) => `__exp.${n} = ${n};`).join(' ')}\n`;
    }

    for (const d of deps) visit(d);
    modules.set(resolved, src);
    order.push(resolved);
  }

  visit(entryFile);

  const entryId = path.relative(ROOT, path.resolve(entryFile)).split(path.sep).join('/');
  const regs = order.map((abs) => {
    const id = path.relative(ROOT, abs).split(path.sep).join('/');
    return `${JSON.stringify(id)}: function(__exp, __req) {\n${modules.get(abs)}\n}`;
  }).join(',\n');

  const bundle = `/* FolioSheet v${VERSION} (MIT) — Built ${new Date().toISOString().slice(0, 10)} */
(function () {
  'use strict';
  var __mods = {\n${regs}\n};
  var __cache = Object.create(null);
  function __req(id) {
    if (__cache[id]) return __cache[id];
    var exp = {};
    __cache[id] = exp;
    if (!__mods[id]) throw new Error('Missing module: ' + id);
    __mods[id](exp, __req);
    return exp;
  }
  __req(${JSON.stringify(entryId)});
})();
`;

  try {
    new Function(bundle);
  } catch (err) {
    fs.writeFileSync(path.join(ROOT, '_bundle_debug.js'), bundle);
    throw new Error(`Bundled JS syntax error: ${err.message} (see _bundle_debug.js)`);
  }
  return bundle;
}

function extractSheetCss(fullCss) {
  const start = fullCss.indexOf('/* === SHEET_CSS_START ===');
  const end = fullCss.indexOf('/* === SHEET_CSS_END ===');
  if (start === -1 || end === -1) return fullCss;
  return fullCss.slice(start, end);
}

async function exportMarkdownTemplates(outDir) {
  const { TEMPLATES } = await import('../src/data/templates.js');
  fs.mkdirSync(outDir, { recursive: true });
  let count = 0;
  for (const tpl of TEMPLATES) {
    if (tpl.id === 'blank-quickstart') continue;
    const fname = `${String(++count).padStart(2, '0')}-${tpl.id}.md`;
    fs.writeFileSync(path.join(outDir, fname), tpl.markdown.trim() + '\n', 'utf8');
  }
  return count;
}

async function exportPromptsMarkdown(outFile) {
  const { AI_PROMPTS } = await import('../src/data/prompts.js');
  const parts = [
    '# FolioSheet — 8 Copy-Paste AI Extraction Prompts',
    '',
    'Paste any prompt below + your lecture slides, PDF, or notes into **ChatGPT, Claude, or Gemini**.',
    'Then paste the generated Markdown directly into `FolioSheet.html` — `\\(...\\)` and `\\[...\\]` equations are converted automatically.',
    '',
  ];
  for (const p of AI_PROMPTS) {
    parts.push(`## ${p.titleEn} / ${p.titleZh}`, '', `_${p.descEn}_`, '', '````text', p.prompt.trim(), '````', '');
  }
  fs.writeFileSync(outFile, parts.join('\n'), 'utf8');
}

function buildStudioHtml(templateHtml, { homeHref, headInject, bodyInject }) {
  return templateHtml
    .replace('<!-- __HOME_HREF__ -->', () => homeHref)
    .replace('<!-- __HEAD_INJECT__ -->', () => headInject)
    .replace('<!-- __BODY_INJECT__ -->', () => bodyInject);
}

async function main() {
  const fullCss = fs.readFileSync(path.join(ROOT, 'src/ui/styles.css'), 'utf8');
  const sheetCss = extractSheetCss(fullCss);
  const studioTpl = fs.readFileSync(path.join(ROOT, 'src/pages/studio.template.html'), 'utf8');
  const siteConfig = fs.readFileSync(path.join(ROOT, 'src/pages/site-config.js'), 'utf8');
  const appBundle = bundleEsmToIife(path.join(ROOT, 'src/ui/app.js'));
  const iconsDir = path.join(ROOT, 'src/assets/icons');
  const shotsDir = path.join(ROOT, 'release/assets');

  // 1. dist-offline/ (Single-file offline FolioSheet.html + raw templates + prompts)
  const offlineDir = path.join(ROOT, 'dist-offline');
  cleanDir(offlineDir);
  const offlineConfigScript = safeInlineScript(
    `window.__FOLIOSHEET_EDITION__ = 'open';\nwindow.FOLIOSHEET_CONFIG = { edition: 'open' };\nwindow.__FOLIOSHEET_EXPORT_CSS__ = ${JSON.stringify(sheetCss)};\n`
  );
  const offlineHtml = buildStudioHtml(studioTpl, {
    homeHref: '#top',
    headInject: `<style>\n${fullCss.replace(/<\/style>/gi, '<\\/style>')}\n</style>`,
    bodyInject: `<script>\n${offlineConfigScript}\n</script>\n<script>\n${safeInlineScript(appBundle)}\n</script>`,
  });
  fs.writeFileSync(path.join(offlineDir, 'FolioSheet.html'), offlineHtml, 'utf8');
  if (fs.existsSync(path.join(ROOT, 'LICENSE'))) {
    fs.copyFileSync(path.join(ROOT, 'LICENSE'), path.join(offlineDir, 'LICENSE'));
  }
  const tplCount = await exportMarkdownTemplates(path.join(offlineDir, 'templates'));
  await exportPromptsMarkdown(path.join(offlineDir, 'AI-PROMPTS.md'));
  fs.writeFileSync(path.join(offlineDir, 'README-FIRST.txt'), `FolioSheet v${VERSION} (MIT License — Free & Offline)
====================================================

1. Unzip this folder anywhere on your computer and double-click "FolioSheet.html".
   Works completely offline in Chrome, Edge, Firefox, or Safari.
2. All features are unlocked (no account, no watermark, no network calls):
   - Auto-Fit engine (exact 1–4 pages or free flow, 1–6 columns)
   - US Letter, A4, and 3x5" / 4x6" / 5x7" index cards with crop marks
   - ${tplCount} starter templates (also saved as raw .md files in ./templates/)
   - 8 copy-paste AI extraction prompts (in-app and in AI-PROMPTS.md)
   - 6 print themes, image paste + Ink-Saver filters, English / 中文 UI
   - Vector Print/PDF, Overleaf-ready .tex, standalone .html, .md, and .json export

PRINTING TIPS
- Press Ctrl+P (or Cmd+P) or click "Export / PDF".
- Enable "Background graphics" in Chrome/Edge to keep colored card headers.
- Keep Scale at 100% (Actual size) and Margins at Default / None.
- For Index Cards: print at 100% on US Letter or A4 (flip on short edge for front/back landscape) and trim along the dashed crop marks.
`, 'utf8');

  // 2. dist-web/ & docs/ (GitHub Pages ready static site + downloadable FolioSheet.html)
  const webDir = path.join(ROOT, 'dist-web');
  cleanDir(webDir);
  fs.copyFileSync(path.join(ROOT, 'src/pages/landing.html'), path.join(webDir, 'index.html'));
  fs.copyFileSync(path.join(ROOT, 'src/pages/landing.css'), path.join(webDir, 'landing.css'));
  fs.copyFileSync(path.join(ROOT, 'src/pages/privacy.html'), path.join(webDir, 'privacy.html'));
  fs.writeFileSync(path.join(webDir, 'site-config.js'), siteConfig);
  fs.writeFileSync(path.join(webDir, 'styles.css'), fullCss);
  fs.writeFileSync(path.join(webDir, 'app.js'), appBundle);
  fs.writeFileSync(path.join(webDir, 'FolioSheet.html'), offlineHtml, 'utf8');
  fs.writeFileSync(
    path.join(webDir, 'studio-meta.js'),
    `window.__FOLIOSHEET_EDITION__ = 'open';\nwindow.__FOLIOSHEET_EXPORT_CSS__ = ${JSON.stringify(sheetCss)};\n`
  );
  const webStudio = buildStudioHtml(studioTpl, {
    homeHref: './index.html',
    headInject: '<link rel="stylesheet" href="./styles.css">',
    bodyInject: '<script src="./site-config.js"></script>\n<script src="./studio-meta.js"></script>\n<script src="./app.js"></script>',
  });
  fs.writeFileSync(path.join(webDir, 'studio.html'), webStudio);
  if (fs.existsSync(shotsDir)) {
    fs.mkdirSync(path.join(webDir, 'assets'), { recursive: true });
    for (const f of ['screenshot-studio.png', 'screenshot-index-card.png', 'screenshot-themes.png', 'screenshot-dsa.png', 'screenshot-zh.png', 'icon-128.png']) {
      const p = path.join(shotsDir, f);
      if (fs.existsSync(p)) fs.copyFileSync(p, path.join(webDir, 'assets', f));
    }
  }
  const docsDir = path.join(ROOT, 'docs');
  cleanDir(docsDir);
  copyDir(webDir, docsDir);

  // 3. dist-extension/ (MV3 Chrome / Edge Extension — strict CSP, zero inline scripts, 100% unlocked)
  const extDir = path.join(ROOT, 'dist-extension');
  cleanDir(extDir);
  copyDir(path.join(ROOT, 'src/extension'), extDir);
  fs.writeFileSync(path.join(extDir, 'site-config.js'), siteConfig);
  fs.writeFileSync(path.join(extDir, 'styles.css'), fullCss);
  fs.writeFileSync(path.join(extDir, 'app.js'), appBundle);
  fs.writeFileSync(
    path.join(extDir, 'studio-meta.js'),
    `window.__FOLIOSHEET_EDITION__ = 'open';\nwindow.__FOLIOSHEET_EXPORT_CSS__ = ${JSON.stringify(sheetCss)};\n`
  );
  const extStudio = buildStudioHtml(studioTpl, {
    homeHref: './studio.html',
    headInject: '<link rel="stylesheet" href="./styles.css">',
    bodyInject: '<script src="./site-config.js"></script>\n<script src="./studio-meta.js"></script>\n<script src="./app.js"></script>',
  });
  fs.writeFileSync(path.join(extDir, 'studio.html'), extStudio);
  if (fs.existsSync(iconsDir)) copyDir(iconsDir, path.join(extDir, 'icons'));

  // 4. Create clean ZIP archives
  const relDir = path.join(ROOT, 'release');
  fs.mkdirSync(relDir, { recursive: true });
  const zOff = zipDirectory(offlineDir, path.join(relDir, `FolioSheet-Offline-v${VERSION}.zip`));
  const zExt = zipDirectory(extDir, path.join(relDir, `FolioSheet-Extension-MV3-v${VERSION}.zip`));

  const kb = (b) => `${(b / 1024).toFixed(1)} KB`;
  console.log(`Built FolioSheet v${VERSION} (MIT):`);
  console.log(`  bundle app.js : ${kb(Buffer.byteLength(appBundle))}`);
  console.log(`  FolioSheet.html (single-file offline): ${kb(fs.statSync(path.join(offlineDir, 'FolioSheet.html')).size)}`);
  console.log(`  docs/ (GitHub Pages ready) & templates exported: ${tplCount} raw .md files`);
  console.log(`  release/FolioSheet-Offline-v${VERSION}.zip (${zOff.count} files, ${kb(zOff.bytes)})`);
  console.log(`  release/FolioSheet-Extension-MV3-v${VERSION}.zip (${zExt.count} files, ${kb(zExt.bytes)})`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
