// Generates pixel-exact transparent PNG raster icons (16, 32, 48, 128, 256, 512)
// in a single headless Chrome/Edge call via <canvas>.toDataURL (immune to min-window-size clamping).

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

export function findBrowser() {
  const candidates = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  ];
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  throw new Error('Could not find Chrome or Edge binary');
}

const ICON_SVG = `<svg viewBox="0 0 128 128" width="512" height="512" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect x="4" y="4" width="120" height="120" rx="28" fill="#0F172A"/>
  <rect x="26" y="28" width="76" height="72" rx="8" fill="#FFFFFF"/>
  <rect x="34" y="36" width="26" height="24" rx="4" fill="#2563EB"/>
  <rect x="68" y="36" width="26" height="13" rx="3" fill="#0D9488"/>
  <rect x="68" y="55" width="26" height="37" rx="4" fill="#E2E8F0"/>
  <rect x="34" y="67" width="26" height="25" rx="4" fill="#CBD5E1"/>
  <path d="M18 40V20C18 18.895 18.895 18 20 18H40" stroke="#60A5FA" stroke-width="6.5" stroke-linecap="round"/>
  <path d="M110 88V108C110 109.105 109.105 110 108 110H88" stroke="#2DD4BF" stroke-width="6.5" stroke-linecap="round"/>
</svg>`;

const SIZES = [16, 32, 48, 128, 256, 512];

async function main() {
  const browser = findBrowser();
  const outDir = path.join(ROOT, 'src/assets/icons');
  const relIcons = path.join(ROOT, 'release/assets');
  const tmpDir = path.join(ROOT, '_tmp_icons');
  fs.rmSync(tmpDir, { recursive: true, force: true });
  fs.mkdirSync(outDir, { recursive: true });
  fs.mkdirSync(relIcons, { recursive: true });
  fs.mkdirSync(tmpDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'icon.svg'), ICON_SVG, 'utf8');

  const svgDataUri = `data:image/svg+xml;base64,${Buffer.from(ICON_SVG, 'utf8').toString('base64')}`;
  const htmlPath = path.join(tmpDir, 'render.html');
  fs.writeFileSync(htmlPath, `<!doctype html><html><body><pre id="out"></pre><script>
    const sizes = ${JSON.stringify(SIZES)};
    const img = new Image();
    img.onload = () => {
      const result = {};
      for (const sz of sizes) {
        const c = document.createElement('canvas');
        c.width = sz; c.height = sz;
        const ctx = c.getContext('2d');
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.clearRect(0, 0, sz, sz);
        ctx.drawImage(img, 0, 0, sz, sz);
        result[sz] = c.toDataURL('image/png').split(',')[1];
      }
      document.getElementById('out').textContent = JSON.stringify(result);
    };
    img.onerror = (e) => { document.getElementById('out').textContent = 'ERR'; };
    img.src = ${JSON.stringify(svgDataUri)};
  </script></body></html>`, 'utf8');

  const profile = path.join(tmpDir, 'prof');
  fs.mkdirSync(profile, { recursive: true });
  const dom = execFileSync(browser, [
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--window-size=600,600',
    '--virtual-time-budget=2500',
    `--user-data-dir=${profile}`,
    '--dump-dom',
    pathToFileURL(htmlPath).href,
  ], { stdio: ['ignore', 'pipe', 'pipe'], timeout: 30000, maxBuffer: 16 * 1024 * 1024 }).toString('utf8');

  const m = dom.match(/<pre id="out">([\s\S]*?)<\/pre>/);
  if (!m || !m[1] || m[1] === 'ERR') throw new Error('Failed to rasterize SVG icons');
  const data = JSON.parse(m[1]);

  for (const sz of SIZES) {
    const buf = Buffer.from(data[sz], 'base64');
    const out = path.join(outDir, `icon-${sz}.png`);
    fs.writeFileSync(out, buf);
    const w = buf.readUInt32BE(16);
    const h = buf.readUInt32BE(20);
    if (w !== sz || h !== sz) throw new Error(`Icon ${sz} has wrong dimensions ${w}x${h}`);
    console.log(`Generated icon-${sz}.png (${w}x${h}, ${buf.length} bytes)`);
  }

  fs.copyFileSync(path.join(outDir, 'icon-128.png'), path.join(relIcons, 'icon-128.png'));
  fs.copyFileSync(path.join(outDir, 'icon-512.png'), path.join(relIcons, 'icon-512.png'));
  fs.rmSync(tmpDir, { recursive: true, force: true });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((err) => { console.error(err); process.exit(1); });
}
