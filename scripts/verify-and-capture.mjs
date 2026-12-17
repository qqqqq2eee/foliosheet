// Headless Chrome/Edge verification & screenshot capture for MIT open-source FolioSheet.

import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { findBrowser } from './generate-icons.mjs';

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const TMP = path.join(ROOT, '_tmp_verify');
const ASSETS = path.join(ROOT, 'release/assets');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
};

function startStaticServer(rootDir) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = (req.url || '/').split('?')[0];
      const filePath = path.join(rootDir, urlPath === '/' ? 'index.html' : urlPath);
      if (!filePath.startsWith(rootDir) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        res.writeHead(404); res.end('Not found'); return;
      }
      res.writeHead(200, { 'Content-Type': MIME[path.extname(filePath).toLowerCase()] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => resolve({ server, baseUrl: `http://127.0.0.1:${server.address().port}` }));
  });
}

let profCounter = 0;
async function runChrome(browser, extraArgs, url) {
  const profile = path.join(TMP, `p${++profCounter}`);
  fs.mkdirSync(profile, { recursive: true });
  const { stdout } = await execFileAsync(browser, [
    '--headless=new', '--disable-gpu', '--no-sandbox', '--disable-dev-shm-usage',
    '--hide-scrollbars', '--force-device-scale-factor=1',
    '--run-all-compositor-stages-before-draw', '--virtual-time-budget=3000',
    `--user-data-dir=${profile}`, ...extraArgs, url,
  ], { timeout: 60000, maxBuffer: 32 * 1024 * 1024, encoding: 'utf8' });
  return stdout;
}

function stripCode(html) {
  return html.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '');
}

async function main() {
  const browser = findBrowser();
  const mode = process.argv[2] || 'all';
  fs.rmSync(TMP, { recursive: true, force: true });
  fs.mkdirSync(TMP, { recursive: true });
  fs.mkdirSync(ASSETS, { recursive: true });

  const docsSrv = await startStaticServer(path.join(ROOT, 'docs'));
  try {
    if (mode === 'all') {
      const fileUrl = `${pathToFileURL(path.join(ROOT, 'dist-offline/FolioSheet.html')).href}?template=calculus-1-2&autofit=1`;
      const dom = stripCode(await runChrome(browser, ['--dump-dom', '--window-size=1280,800'], fileUrl));
      const hasMath = dom.includes('<math ');
      const hasMit = dom.includes('>MIT<');
      const noWatermark = !dom.includes('Made with FolioSheet');
      const noProLock = !dom.includes('PRO OFFLINE');
      const upgradeHidden = /id="btn-upgrade"[^>]*style="[^"]*display:\s*none/i.test(dom) || /style="[^"]*display:\s*none[^"]*"[^>]*id="btn-upgrade"/i.test(dom);
      console.log(`[file:// MIT] hasMath=${hasMath} hasMit=${hasMit} noWatermark=${noWatermark} noProLock=${noProLock} upgradeHidden=${upgradeHidden}`);
      if (!hasMath || !hasMit || !noWatermark || !noProLock || !upgradeHidden) {
        throw new Error('Offline MIT verification failed!');
      }

      const shots = [
        ['screenshot-studio.png', `${docsSrv.baseUrl}/studio.html?template=calculus-1-2&autofit=1`],
        ['screenshot-index-card.png', `${docsSrv.baseUrl}/studio.html?template=index-card-stats&autofit=1`],
        ['screenshot-themes.png', `${docsSrv.baseUrl}/studio.html?template=physics-mechanics&outline=1&autofit=1`],
        ['screenshot-dsa.png', `${docsSrv.baseUrl}/studio.html?template=dsa&autofit=1`],
        ['screenshot-zh.png', `${docsSrv.baseUrl}/studio.html?template=zh-gaoshu-bilingual&lang=zh&autofit=1`],
      ];
      await Promise.all(shots.map(async ([name, url]) => {
        const out = path.join(ASSETS, name);
        await runChrome(browser, ['--window-size=1280,800', `--screenshot=${out}`], url);
        console.log(`  [shot] ${name} (${(fs.statSync(out).size / 1024).toFixed(1)} KB)`);
      }));
    }

    if (mode === 'landing' || mode === 'all') {
      const landingDom = stripCode(await runChrome(browser, ['--dump-dom', '--window-size=1280,900'], `${docsSrv.baseUrl}/index.html`));
      if (landingDom.includes('Gumroad') || landingDom.includes('$9')) {
        throw new Error('Landing page still contains commercial text!');
      }
      const out = path.join(ASSETS, 'verify-landing-mit.png');
      await runChrome(browser, ['--window-size=1280,900', `--screenshot=${out}`], `${docsSrv.baseUrl}/index.html`);
      console.log(`  [shot] verify-landing-mit.png (${(fs.statSync(out).size / 1024).toFixed(1)} KB) — 0 commercial text`);
    }
  } finally {
    docsSrv.server.close();
    fs.rmSync(TMP, { recursive: true, force: true });
  }
}

main().catch((err) => { console.error(err); process.exit(1); });
