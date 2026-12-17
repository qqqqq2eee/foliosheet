// Local-first multi-sheet persistence & client-side image compression.

import { DEFAULT_SETTINGS } from '../core/paper.js';
import { TEMPLATES } from '../data/templates.js';

const SHEETS_KEY = 'foliosheet_sheets_v1';
const ACTIVE_KEY = 'foliosheet_active_v1';
export const FREE_MAX_SHEETS = 3;

export function makeId() {
  return `fs_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

export function createSheetFromTemplate(template) {
  const tpl = template || TEMPLATES[0];
  return {
    id: makeId(),
    name: tpl.title,
    markdown: tpl.markdown,
    settings: { ...DEFAULT_SETTINGS, ...(tpl.settings || {}) },
    updatedAt: Date.now(),
  };
}

export function loadWorkspace() {
  try {
    const raw = localStorage.getItem(SHEETS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        const sheets = parsed.map((s) => ({
          id: s.id || makeId(),
          name: s.name || 'Untitled Sheet',
          markdown: typeof s.markdown === 'string' ? s.markdown : '',
          settings: { ...DEFAULT_SETTINGS, ...(s.settings || {}) },
          updatedAt: s.updatedAt || Date.now(),
        }));
        const activeId = localStorage.getItem(ACTIVE_KEY);
        const active = sheets.find((s) => s.id === activeId) ? activeId : sheets[0].id;
        return { sheets, activeId: active };
      }
    }
  } catch {
    // ignore corrupt storage
  }
  const initial = createSheetFromTemplate(TEMPLATES[0]);
  return { sheets: [initial], activeId: initial.id };
}

export function saveWorkspace(sheets, activeId) {
  try {
    localStorage.setItem(SHEETS_KEY, JSON.stringify(sheets));
    localStorage.setItem(ACTIVE_KEY, activeId);
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err?.message || 'Storage quota exceeded' };
  }
}

export function estimateStorageKB() {
  try {
    const raw = localStorage.getItem(SHEETS_KEY) || '';
    return Math.round((raw.length * 2) / 1024);
  } catch {
    return 0;
  }
}

// Read pending clipped text sent by the Chrome/Edge extension popup or context menu.
export async function consumeExtensionClip() {
  try {
    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
      const res = await chrome.storage.local.get(['foliosheet_pending_clip']);
      if (res && res.foliosheet_pending_clip && res.foliosheet_pending_clip.text) {
        await chrome.storage.local.remove(['foliosheet_pending_clip']);
        return res.foliosheet_pending_clip;
      }
    }
  } catch {
    // not running in extension context
  }
  return null;
}

export function compressImageFile(file, maxWidth = 960, quality = 0.84) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file'));
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        const mime = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
        let dataUrl = canvas.toDataURL(mime, quality);
        if (dataUrl.length > 260_000) {
          dataUrl = canvas.toDataURL('image/jpeg', 0.72);
        }
        resolve(dataUrl);
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

export function downloadBlob(filename, content, mime = 'text/plain;charset=utf-8') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    a.remove();
    URL.revokeObjectURL(url);
  }, 500);
}

export function slugify(name) {
  return (String(name || 'foliosheet')
    .toLowerCase()
    .replace(/[^a-z0-9\u4e00-\u9fff]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'foliosheet').slice(0, 60);
}
