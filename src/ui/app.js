// FolioSheet Studio — Main interactive controller (MV3 CSP-safe: zero inline handlers).

import { PAPER_SIZES, THEMES, FONTS, CARD_COLORS, IMAGE_FILTERS, DEFAULT_SETTINGS, getPageDimensions } from '../core/paper.js';
import { parseDocument, toggleCardHiddenInMarkdown, setCardColorInMarkdown, moveCardInMarkdown } from '../core/markdown.js';
import { normalizePastedMarkdown } from '../core/math-normalize.js';
import { exportToLatex } from '../core/exporter-tex.js';
import { exportToStandaloneHtml } from '../core/exporter-html.js';
import { getRuntimeConfig, isProUnlocked, activateLicenseKey, isCheckoutConfigured, getStoredLicense } from '../core/license.js';
import { STRINGS, detectLang } from '../core/i18n.js';
import { escapeXml } from '../core/latex-mathml.js';
import { TEMPLATES, TEMPLATE_CATEGORIES } from '../data/templates.js';
import { AI_PROMPTS } from '../data/prompts.js';
import { LOGO_SVG, ICONS } from './icons.js';
import {
  loadWorkspace, saveWorkspace, createSheetFromTemplate, makeId, estimateStorageKB,
  consumeExtensionClip, compressImageFile, downloadBlob, slugify, FREE_MAX_SHEETS,
} from './storage.js';
import { layoutDocument, runAutoFit, renderPagesHtml, buildDynamicPageRule } from './measure.js';

const SHEET_CSS_FOR_EXPORT = (typeof window !== 'undefined' && window.__FOLIOSHEET_EXPORT_CSS__) || '';

const state = {
  sheets: [],
  activeId: '',
  doc: null,
  layout: null,
  lang: detectLang(),
  zoomMode: 'fit', // 'fit' | number
  zoom: 0.9,
  outlineOpen: false,
  drawerOpen: false,
  popoverOpen: false,
  activeModal: null, // 'templates' | 'prompts' | 'export' | 'pro' | 'shortcuts' | null
  tplCategory: 'All',
  mobileView: 'preview',
};

const $ = (id) => document.getElementById(id);
const t = () => STRINGS[state.lang] || STRINGS.en;
const activeSheet = () => state.sheets.find((s) => s.id === state.activeId) || state.sheets[0];

function toast(msg, ms = 2600) {
  const rack = $('toast-rack');
  if (!rack) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  rack.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 0.2s';
    setTimeout(() => el.remove(), 220);
  }, ms);
}

function persist() {
  const res = saveWorkspace(state.sheets, state.activeId);
  if (!res.ok) toast(t().imgTooBig, 4000);
}

function requirePro(cb) {
  if (isProUnlocked()) {
    cb();
  } else {
    toast(t().proFeatureToast);
    openModal('pro');
  }
}

// ---------- Rendering Core ----------
let renderTimer = null;
function scheduleRender(delay = 90) {
  clearTimeout(renderTimer);
  renderTimer = setTimeout(() => renderSheet(), delay);
}

function ensurePrintStyle(settings) {
  let styleEl = document.getElementById('dynamic-print-page');
  if (!styleEl) {
    styleEl = document.createElement('style');
    styleEl.id = 'dynamic-print-page';
    document.head.appendChild(styleEl);
  }
  styleEl.textContent = buildDynamicPageRule(settings);
}

function renderSheet() {
  const sheet = activeSheet();
  if (!sheet) return;
  const pro = isProUnlocked();
  const tr = t();

  state.doc = parseDocument(sheet.markdown);
  state.layout = layoutDocument(state.doc, sheet.settings, { showWatermark: !pro, contLabel: tr.cont });
  ensurePrintStyle(sheet.settings);

  const stage = $('sheet-stage');
  stage.setAttribute('data-theme', sheet.settings.theme || 'stem');
  stage.setAttribute('data-font', sheet.settings.font || 'sans');
  stage.setAttribute('data-img-filter', sheet.settings.imageFilter || 'none');
  stage.innerHTML = renderPagesHtml(state.doc, sheet.settings, state.layout, { showWatermark: !pro, t: tr });

  // Safety-net shrink for any table or display math slightly wider than its column (e.g. manual 5-6 cols)
  fitWideElements(stage);

  // Click a card in preview -> jump editor to that heading line
  stage.querySelectorAll('.sc[data-line]').forEach((cardEl) => {
    cardEl.addEventListener('click', () => {
      const lineIdx = Number(cardEl.dataset.line || 0);
      jumpToLine(lineIdx);
    });
  });

  // Re-layout if an embedded image finishes decoding with new dimensions
  stage.querySelectorAll('img.sheet-img').forEach((img) => {
    if (!img.complete) {
      img.addEventListener('load', () => scheduleRender(30), { once: true });
    }
  });

  updateStatusPill();
  updateEditorFooter();
  if (state.outlineOpen) renderOutline();
  applyZoom();
}

function fitWideElements(stage) {
  for (const wrap of stage.querySelectorAll('.tbl-wrap, .math-block')) {
    const child = wrap.firstElementChild;
    if (!child) continue;
    const avail = wrap.clientWidth - 2;
    const needed = child.scrollWidth;
    if (avail > 20 && needed > avail + 1.5) {
      const ratio = Math.max(0.56, avail / needed);
      const basePx = parseFloat(getComputedStyle(child).fontSize) || 10;
      child.style.fontSize = `${(basePx * ratio).toFixed(2)}px`;
    }
  }
}

function updateStatusPill() {
  const sheet = activeSheet();
  const pill = $('status-pill');
  if (!sheet || !state.layout || !pill) return;
  const tr = t();
  const { pageCount, fillRatio, hasTallBlockOverflow } = state.layout.result;
  const target = Number(sheet.settings.targetPages) || 0;
  const pt = Number(sheet.settings.fontSizePt || 7.4);
  const pct = Math.min(100, Math.round(fillRatio * 100));

  let cls = 'is-ok';
  let label = '';
  if (target > 0 && (pageCount > target || hasTallBlockOverflow)) {
    cls = 'is-err';
    const extra = pageCount - target;
    label = `${tr.statusOverflow}${extra > 0 ? ` (+${extra}${tr.pagesUnit})` : ''} · ${pageCount}/${target}${tr.pagesUnit} · ${tr.clickAutoFit}`;
  } else if (pt < (sheet.settings.fontScaleWarningPt || 5.0)) {
    cls = 'is-warn';
    label = `${tr.statusTight} · ${pageCount}${target ? `/${target}` : ''}${tr.pagesUnit} · ${pt.toFixed(1)}pt`;
  } else {
    cls = 'is-ok';
    label = `${tr.statusFits} · ${pageCount}${target ? `/${target}` : ''}${tr.pagesUnit} · ${pct}% ${tr.full} · ${pt.toFixed(1)}pt`;
  }

  pill.className = `status-pill ${cls}`;
  pill.innerHTML = `<span class="fill-meter"><span style="width:${cls === 'is-err' ? 100 : pct}%"></span></span><span>${escapeXml(label)}</span>`;
}

function updateEditorFooter() {
  const el = $('editor-stats');
  if (!el || !state.doc) return;
  const tr = t();
  const { words, formulas, visibleCards, cards, mathErrors } = state.doc.stats;
  const cardTxt = visibleCards === cards ? `${cards}` : `${visibleCards}/${cards}`;
  let html = `${words} ${tr.words} · ${formulas} ${tr.formulas} · ${cardTxt} ${tr.cards}`;
  if (mathErrors.length > 0) {
    const first = mathErrors[0];
    html += ` · <span class="math-err-badge" title="${escapeXml(`${first.errors[0]} in ${first.tex}`)}">${mathErrors.length} ${tr.mathWarn}</span>`;
  }
  el.innerHTML = html;
}

function applyZoom() {
  const sheet = activeSheet();
  const scroll = $('preview-scroll');
  const wrap = $('sheet-stage-wrap');
  const scaler = $('sheet-stage-scaler');
  const stage = $('sheet-stage');
  if (!sheet || !scroll || !wrap || !scaler || !stage) return;

  const dims = getPageDimensions(sheet.settings);
  const availW = Math.max(240, scroll.clientWidth - 56);
  const availH = Math.max(240, scroll.clientHeight - 72);

  let z = state.zoom;
  if (state.zoomMode === 'fit') {
    const fitW = availW / (dims.widthPx + (dims.isCard ? 46 : 4));
    const fitH = availH / (dims.heightPx + (dims.isCard ? 66 : 36));
    z = dims.isCard ? Math.min(fitW, fitH, 2.0) : Math.min(fitW, 1.35);
    z = Math.max(0.32, Math.round(z * 100) / 100);
  }
  state.zoom = z;

  wrap.style.transform = `scale(${z})`;
  // Measure unscaled stage size to keep scrollbars accurate
  const rawW = stage.scrollWidth || dims.widthPx;
  const rawH = stage.scrollHeight || dims.heightPx;
  scaler.style.width = `${Math.ceil(rawW * z)}px`;
  scaler.style.height = `${Math.ceil(rawH * z)}px`;
  const zVal = $('zoom-val');
  if (zVal) zVal.textContent = `${Math.round(z * 100)}%`;
}

function handleAutoFit() {
  const sheet = activeSheet();
  if (!sheet) return;
  const tr = t();
  if (!sheet.settings.targetPages) {
    sheet.settings.targetPages = 1;
  }
  const doc = parseDocument(sheet.markdown);
  const best = runAutoFit(doc, sheet.settings, { showWatermark: !isProUnlocked(), contLabel: tr.cont });
  sheet.settings.columns = best.columns;
  sheet.settings.fontSizePt = best.fontSizePt;
  sheet.updatedAt = Date.now();
  persist();
  syncControls();
  renderSheet();

  if (!best.fits) {
    toast(tr.autoFitFail, 4200);
  } else if (best.fontSizePt < (sheet.settings.fontScaleWarningPt || 5.0)) {
    toast(tr.autoFitTight(best.fontSizePt), 3600);
  } else {
    toast(tr.autoFitOk(best.fontSizePt, best.columns, best.pageCount));
  }
}

// ---------- Editor Helpers ----------
function jumpToLine(lineIdx) {
  const ta = $('md-editor');
  if (!ta) return;
  if (window.innerWidth <= 920) {
    setMobileView('editor');
  }
  const lines = ta.value.split('\n');
  let offset = 0;
  for (let i = 0; i < Math.min(lineIdx, lines.length); i++) offset += lines[i].length + 1;
  ta.focus();
  ta.setSelectionRange(offset, offset + (lines[lineIdx]?.length || 0));
  const approxLineH = 19.2;
  ta.scrollTop = Math.max(0, lineIdx * approxLineH - ta.clientHeight * 0.28);
}

function insertSnippet(before, after = '', placeholder = '') {
  const ta = $('md-editor');
  if (!ta) return;
  const start = ta.selectionStart;
  const end = ta.selectionEnd;
  const selected = ta.value.slice(start, end) || placeholder;
  const replacement = `${before}${selected}${after}`;
  ta.setRangeText(replacement, start, end, 'select');
  ta.focus();
  const selStart = start + before.length;
  ta.setSelectionRange(selStart, selStart + selected.length);
  onMarkdownChange(ta.value);
}

function onMarkdownChange(val) {
  const sheet = activeSheet();
  if (!sheet) return;
  sheet.markdown = val;
  sheet.updatedAt = Date.now();
  persist();
  scheduleRender(80);
}

async function handleImageFile(file) {
  const tr = t();
  if (!file || !file.type.startsWith('image/')) return;
  try {
    const dataUrl = await compressImageFile(file);
    const label = (file.name || 'diagram').replace(/\.[^.]+$/, '').replace(/[\[\]|]/g, '');
    insertSnippet(`\n![${label}|85%](${dataUrl})\n`, '', '');
    toast(tr.imgAdded);
  } catch {
    toast('Could not process image file.');
  }
}

// ---------- Outline Rail ----------
function renderOutline() {
  const rail = $('outline-rail');
  if (!rail || !state.doc) return;
  const tr = t();
  const realCards = state.doc.cards.filter((c) => !c.isPageBreak && !c.isColBreak);
  if (realCards.length === 0) {
    rail.innerHTML = `<div class="outline-empty">${escapeXml(tr.noCards)}</div>`;
    return;
  }
  rail.innerHTML = realCards.map((c, idx) => {
    const color = c.color || CARD_COLORS[idx % CARD_COLORS.length];
    return `<div class="outline-item${c.hidden ? ' is-hidden' : ''}" data-card-id="${c.id}" data-line="${c.startLine}">
      <span class="outline-dot dot-${color}" data-action="color" title="Cycle card color"></span>
      <span class="outline-title">${escapeXml(c.title || '(Intro)')}</span>
      <span class="outline-actions">
        <button data-action="up" title="Move up">${ICONS.up}</button>
        <button data-action="down" title="Move down">${ICONS.down}</button>
        <button data-action="hide" title="${c.hidden ? 'Show' : 'Hide'}">${c.hidden ? ICONS.eyeOff : ICONS.eye}</button>
      </span>
    </div>`;
  }).join('');

  rail.querySelectorAll('.outline-item').forEach((row) => {
    const id = row.dataset.cardId;
    const line = Number(row.dataset.line || 0);
    row.querySelector('.outline-title').addEventListener('click', () => jumpToLine(line));
    row.querySelector('[data-action="color"]').addEventListener('click', (e) => {
      e.stopPropagation();
      requirePro(() => {
        const sheet = activeSheet();
        const card = state.doc.cards.find((x) => x.id === id);
        const curIdx = CARD_COLORS.indexOf(card?.color || '');
        const nextColor = CARD_COLORS[(curIdx + 1) % CARD_COLORS.length];
        sheet.markdown = setCardColorInMarkdown(sheet.markdown, id, nextColor);
        $('md-editor').value = sheet.markdown;
        persist();
        renderSheet();
      });
    });
    row.querySelector('[data-action="hide"]').addEventListener('click', (e) => {
      e.stopPropagation();
      const sheet = activeSheet();
      sheet.markdown = toggleCardHiddenInMarkdown(sheet.markdown, id);
      $('md-editor').value = sheet.markdown;
      persist();
      renderSheet();
    });
    row.querySelector('[data-action="up"]').addEventListener('click', (e) => {
      e.stopPropagation();
      const sheet = activeSheet();
      sheet.markdown = moveCardInMarkdown(sheet.markdown, id, -1);
      $('md-editor').value = sheet.markdown;
      persist();
      renderSheet();
    });
    row.querySelector('[data-action="down"]').addEventListener('click', (e) => {
      e.stopPropagation();
      const sheet = activeSheet();
      sheet.markdown = moveCardInMarkdown(sheet.markdown, id, 1);
      $('md-editor').value = sheet.markdown;
      persist();
      renderSheet();
    });
  });
}

// ---------- Sync UI Controls ----------
function syncControls() {
  const sheet = activeSheet();
  if (!sheet) return;
  const s = sheet.settings;
  const pro = isProUnlocked();
  const tr = t();

  $('sheet-title-input').value = sheet.name;
  $('md-editor').value = sheet.markdown;

  // Target page segmented buttons
  document.querySelectorAll('#seg-target button').forEach((btn) => {
    btn.classList.toggle('is-active', Number(btn.dataset.val) === Number(s.targetPages));
  });

  // Orientation segmented buttons
  document.querySelectorAll('#seg-orient button').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.val === s.orientation);
  });

  // Paper select
  const paperSel = $('sel-paper');
  paperSel.innerHTML = Object.values(PAPER_SIZES).map((p) => {
    const lock = p.pro && !pro ? ' 🔒' : '';
    return `<option value="${p.id}"${p.id === s.paper ? ' selected' : ''}>${p.name}${lock}</option>`;
  }).join('');

  // Columns select
  const colSel = $('sel-cols');
  colSel.value = String(s.columns);

  // Theme select
  const themeSel = $('sel-theme');
  themeSel.innerHTML = THEMES.map((th) => {
    const label = state.lang === 'zh' ? th.nameZh : th.nameEn;
    const lock = th.pro && !pro ? ' 🔒' : '';
    return `<option value="${th.id}"${th.id === s.theme ? ' selected' : ''}>${label}${lock}</option>`;
  }).join('');

  // Font select
  const fontSel = $('sel-font');
  fontSel.innerHTML = FONTS.map((f) => {
    const label = state.lang === 'zh' ? f.nameZh : f.nameEn;
    return `<option value="${f.id}"${f.id === s.font ? ' selected' : ''}>${label}</option>`;
  }).join('');

  // Popover sliders
  const bindVal = (id, val, fmt) => {
    const inp = $(id);
    const out = $(`${id}-val`);
    if (inp) inp.value = String(val);
    if (out) out.textContent = fmt;
  };
  bindVal('rng-pt', s.fontSizePt, `${Number(s.fontSizePt).toFixed(1)} pt`);
  bindVal('rng-lh', s.lineHeight, Number(s.lineHeight).toFixed(2));
  bindVal('rng-margin', s.marginMm, `${Number(s.marginMm).toFixed(1)} mm`);
  bindVal('rng-cgap', s.colGapMm, `${Number(s.colGapMm).toFixed(1)} mm`);
  bindVal('rng-kgap', s.cardGapMm, `${Number(s.cardGapMm).toFixed(1)} mm`);
  bindVal('rng-cpad', s.cardPadPx, `${Number(s.cardPadPx).toFixed(1)} px`);

  $('chk-autocols').checked = !!s.autoColumns;
  $('chk-header').checked = !!s.showHeader;
  $('chk-cutmarks').checked = !!s.showCutMarks;
  $('sel-pack').value = s.packMode || 'sequential';
  $('sel-carrier').value = s.carrierPaper || 'letter';

  const imgSel = $('sel-imgfilter');
  imgSel.innerHTML = IMAGE_FILTERS.map((f) => {
    const label = state.lang === 'zh' ? f.nameZh : f.nameEn;
    return `<option value="${f.id}"${f.id === (s.imageFilter || 'none') ? ' selected' : ''}>${label}</option>`;
  }).join('');

  // Edition badge & Upgrade button
  const cfg = getRuntimeConfig();
  const tag = $('brand-tag');
  const upg = $('btn-upgrade');
  if (pro) {
    tag.textContent = cfg.edition === 'open' ? 'MIT' : (cfg.edition === 'pro' ? 'OFFLINE' : 'PRO');
    tag.classList.toggle('is-free', cfg.edition === 'open');
    upg.style.display = 'none';
  } else {
    tag.textContent = 'FREE';
    tag.classList.add('is-free');
    upg.style.display = '';
  }

  $('btn-lang').querySelector('.btn-txt').textContent = state.lang === 'zh' ? 'EN' : '中文';
  $('saved-label').textContent = tr.savedLocal;
}

// ---------- Drawer & Modals ----------
function openDrawer() {
  state.drawerOpen = true;
  state.popoverOpen = false;
  $('layout-popover').classList.remove('is-open');
  $('sheets-drawer').classList.add('is-open');
  $('backdrop').classList.add('is-open');
  $('modal-host').innerHTML = '';
  renderDrawer();
}

function renderDrawer() {
  const body = $('drawer-body');
  const tr = t();
  const pro = isProUnlocked();
  const kb = estimateStorageKB();
  $('drawer-title').textContent = `${tr.sheets} (${state.sheets.length}${pro ? '' : `/${FREE_MAX_SHEETS}`})`;
  $('drawer-storage').textContent = `${kb} KB stored locally · 100% private`;

  body.innerHTML = state.sheets
    .slice()
    .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))
    .map((s) => {
      const p = PAPER_SIZES[s.settings?.paper] || PAPER_SIZES.letter;
      const active = s.id === state.activeId ? ' is-active' : '';
      const date = new Date(s.updatedAt || Date.now()).toLocaleDateString();
      return `<div class="sheet-row${active}" data-id="${s.id}">
        <div class="sheet-row-info">
          <div class="sheet-row-name">${escapeXml(s.name)}</div>
          <div class="sheet-row-meta">${p.name} · ${s.settings.columns}c · ${date}</div>
        </div>
        <button class="btn btn-icon btn-sm" data-act="dup" title="${escapeXml(tr.duplicate)}">${ICONS.copy}</button>
        ${state.sheets.length > 1 ? `<button class="btn btn-icon btn-sm btn-danger" data-act="del" title="${escapeXml(tr.delete)}">${ICONS.trash}</button>` : ''}
      </div>`;
    }).join('');

  body.querySelectorAll('.sheet-row').forEach((row) => {
    const id = row.dataset.id;
    row.querySelector('.sheet-row-info').addEventListener('click', () => {
      state.activeId = id;
      persist();
      syncControls();
      renderSheet();
      closeOverlays();
    });
    row.querySelector('[data-act="dup"]').addEventListener('click', (e) => {
      e.stopPropagation();
      if (!canCreateMoreSheets()) return;
      const orig = state.sheets.find((x) => x.id === id);
      const copy = { ...orig, id: makeId(), name: `${orig.name} (Copy)`, settings: { ...orig.settings }, updatedAt: Date.now() };
      state.sheets.push(copy);
      state.activeId = copy.id;
      persist();
      syncControls();
      renderSheet();
      renderDrawer();
    });
    const delBtn = row.querySelector('[data-act="del"]');
    if (delBtn) {
      delBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (state.sheets.length <= 1) return;
        state.sheets = state.sheets.filter((x) => x.id !== id);
        if (state.activeId === id) state.activeId = state.sheets[0].id;
        persist();
        syncControls();
        renderSheet();
        renderDrawer();
      });
    }
  });
}

function canCreateMoreSheets() {
  if (isProUnlocked() || state.sheets.length < FREE_MAX_SHEETS) return true;
  toast(t().freeSheetLimit, 3600);
  closeOverlays();
  openModal('pro');
  return false;
}

function closeOverlays() {
  state.drawerOpen = false;
  state.activeModal = null;
  $('sheets-drawer').classList.remove('is-open');
  $('backdrop').classList.remove('is-open');
  $('modal-host').innerHTML = '';
}

function openModal(kind) {
  state.drawerOpen = false;
  state.popoverOpen = false;
  state.activeModal = kind;
  $('sheets-drawer').classList.remove('is-open');
  $('layout-popover').classList.remove('is-open');
  $('backdrop').classList.add('is-open');

  if (kind === 'templates') renderTemplatesModal();
  else if (kind === 'prompts') renderPromptsModal();
  else if (kind === 'export') renderExportModal();
  else if (kind === 'pro') renderProModal();
  else if (kind === 'shortcuts') renderShortcutsModal();
}

function renderTemplatesModal() {
  const tr = t();
  const pro = isProUnlocked();
  const host = $('modal-host');
  const filtered = state.tplCategory === 'All'
    ? TEMPLATES
    : TEMPLATES.filter((x) => x.category === state.tplCategory);

  host.innerHTML = `<div class="modal modal-lg" role="dialog" aria-modal="true">
    <div class="modal-head">
      <h3>${escapeXml(tr.templatesTitle)}</h3>
      <button class="btn btn-icon" id="modal-close" aria-label="${escapeXml(tr.close)}">${ICONS.close}</button>
    </div>
    <div class="modal-body">
      <p class="modal-sub">${escapeXml(tr.templatesSub)}</p>
      <div class="filter-pills">
        ${TEMPLATE_CATEGORIES.map((cat) => `<button class="filter-pill${cat === state.tplCategory ? ' is-active' : ''}" data-cat="${cat}">${cat === 'All' ? escapeXml(tr.all) : escapeXml(cat)}</button>`).join('')}
      </div>
      <div class="tpl-grid">
        ${filtered.map((tpl) => {
          const title = state.lang === 'zh' ? tpl.titleZh : tpl.title;
          const desc = state.lang === 'zh' ? tpl.descZh : tpl.descEn;
          const locked = tpl.pro && !pro;
          const p = PAPER_SIZES[tpl.settings.paper] || PAPER_SIZES.letter;
          const badge = locked ? `<span class="pro-pill">${ICONS.lock} PRO</span>` : `<span class="tpl-card-cat">${escapeXml(tpl.category)}</span>`;
          return `<div class="tpl-card" data-tpl="${tpl.id}">
            <div class="tpl-card-top">
              <div class="tpl-card-title">${escapeXml(title)}</div>
              ${badge}
            </div>
            <div class="tpl-card-desc">${escapeXml(desc)}</div>
            <div class="tpl-card-foot">
              <span class="tpl-card-meta">${p.name} · ${tpl.settings.targetPages}${tr.pagesUnit}</span>
              <div style="display:flex;gap:4px">
                <button class="btn btn-sm btn-outline" data-act="replace">${escapeXml(tr.replaceCurrent)}</button>
                <button class="btn btn-sm btn-ink" data-act="new">${escapeXml(tr.useTemplate)}</button>
              </div>
            </div>
          </div>`;
        }).join('')}
      </div>
    </div>
  </div>`;

  $('modal-close').addEventListener('click', closeOverlays);
  host.querySelectorAll('.filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.tplCategory = btn.dataset.cat;
      renderTemplatesModal();
    });
  });
  host.querySelectorAll('.tpl-card').forEach((card) => {
    const tpl = TEMPLATES.find((x) => x.id === card.dataset.tpl);
    const apply = (replace) => {
      if (tpl.pro && !isProUnlocked()) {
        toast(tr.proFeatureToast);
        openModal('pro');
        return;
      }
      if (replace) {
        const s = activeSheet();
        s.name = state.lang === 'zh' ? tpl.titleZh : tpl.title;
        s.markdown = tpl.markdown;
        s.settings = { ...DEFAULT_SETTINGS, ...tpl.settings };
        s.updatedAt = Date.now();
      } else {
        if (!canCreateMoreSheets()) return;
        const created = createSheetFromTemplate(tpl);
        created.name = state.lang === 'zh' ? tpl.titleZh : tpl.title;
        state.sheets.push(created);
        state.activeId = created.id;
      }
      persist();
      syncControls();
      renderSheet();
      closeOverlays();
      toast(`Loaded "${tpl.title}"`);
    };
    card.querySelector('[data-act="new"]').addEventListener('click', () => apply(false));
    card.querySelector('[data-act="replace"]').addEventListener('click', () => apply(true));
  });
}

function renderPromptsModal() {
  const tr = t();
  const host = $('modal-host');
  host.innerHTML = `<div class="modal modal-lg" role="dialog" aria-modal="true">
    <div class="modal-head">
      <h3>${escapeXml(tr.promptsTitle)}</h3>
      <button class="btn btn-icon" id="modal-close" aria-label="${escapeXml(tr.close)}">${ICONS.close}</button>
    </div>
    <div class="modal-body">
      <p class="modal-sub">${escapeXml(tr.promptsSub)}</p>
      ${AI_PROMPTS.map((p) => {
        const title = state.lang === 'zh' ? p.titleZh : p.titleEn;
        const tag = state.lang === 'zh' ? p.tagZh : p.tagEn;
        const desc = state.lang === 'zh' ? p.descZh : p.descEn;
        return `<div class="prompt-card" data-pid="${p.id}">
          <div class="prompt-head">
            <div class="prompt-title">${escapeXml(title)} <span class="prompt-tag">${escapeXml(tag)}</span></div>
            <button class="btn btn-sm btn-primary" data-copy>${ICONS.copy} <span>${escapeXml(tr.copyPrompt)}</span></button>
          </div>
          <div class="prompt-desc">${escapeXml(desc)}</div>
          <pre class="prompt-pre">${escapeXml(p.prompt)}</pre>
        </div>`;
      }).join('')}
    </div>
  </div>`;
  $('modal-close').addEventListener('click', closeOverlays);
  host.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const pid = btn.closest('.prompt-card').dataset.pid;
      const item = AI_PROMPTS.find((x) => x.id === pid);
      if (!item) return;
      try {
        await navigator.clipboard.writeText(item.prompt);
      } catch {
        const tmp = document.createElement('textarea');
        tmp.value = item.prompt;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand('copy');
        tmp.remove();
      }
      btn.querySelector('span').textContent = tr.copied;
      setTimeout(() => { btn.querySelector('span').textContent = tr.copyPrompt; }, 1600);
    });
  });
}

function renderExportModal() {
  const tr = t();
  const pro = isProUnlocked();
  const sheet = activeSheet();
  const dims = getPageDimensions(sheet.settings);
  const host = $('modal-host');
  const lockPill = pro ? '' : ` <span class="pro-pill">${ICONS.lock} PRO</span>`;

  host.innerHTML = `<div class="modal modal-sm" role="dialog" aria-modal="true">
    <div class="modal-head">
      <h3>${escapeXml(tr.exportTitle)}</h3>
      <button class="btn btn-icon" id="modal-close" aria-label="${escapeXml(tr.close)}">${ICONS.close}</button>
    </div>
    <div class="modal-body">
      <div class="export-tip">
        <strong>${escapeXml(tr.printTipTitle)}</strong>
        <ul>
          <li>${escapeXml(tr.printTip1)}</li>
          <li>${escapeXml(tr.printTip2)}</li>
          ${dims.isCard ? `<li><strong>${escapeXml(tr.printTipCard)}</strong></li>` : ''}
        </ul>
      </div>
      <div class="export-grid">
        <button class="export-btn is-primary" id="exp-print">
          ${ICONS.print}
          <div><strong>${escapeXml(tr.printPdf)}</strong><span>${dims.spec.name} · ${state.layout?.result.pageCount || 1} ${tr.pagesUnit} · Crisp 1:1 vector</span></div>
        </button>
        <button class="export-btn" id="exp-tex">
          ${ICONS.download}
          <div><strong>${escapeXml(tr.downloadTex)}${lockPill}</strong><span>multicol + amsmath</span></div>
        </button>
        <button class="export-btn" id="exp-html">
          ${ICONS.download}
          <div><strong>${escapeXml(tr.downloadHtml)}${lockPill}</strong><span>Shareable single file</span></div>
        </button>
        <button class="export-btn" id="exp-md">
          ${ICONS.download}
          <div><strong>${escapeXml(tr.downloadMd)}</strong><span>Clean source text</span></div>
        </button>
        <button class="export-btn" id="exp-json">
          ${ICONS.download}
          <div><strong>${escapeXml(tr.downloadJson)}</strong><span>Includes layout settings</span></div>
        </button>
      </div>
    </div>
  </div>`;

  $('modal-close').addEventListener('click', closeOverlays);
  $('exp-print').addEventListener('click', () => {
    closeOverlays();
    setTimeout(() => window.print(), 80);
  });
  $('exp-md').addEventListener('click', () => {
    downloadBlob(`${slugify(sheet.name)}.md`, sheet.markdown, 'text/markdown;charset=utf-8');
    toast('Downloaded .md');
  });
  $('exp-json').addEventListener('click', () => {
    const payload = JSON.stringify({ format: 'foliosheet-v1', sheet }, null, 2);
    downloadBlob(`${slugify(sheet.name)}.foliosheet.json`, payload, 'application/json');
    toast('Downloaded .json backup');
  });
  $('exp-tex').addEventListener('click', () => {
    requirePro(() => {
      const tex = exportToLatex(sheet.markdown, sheet.settings, sheet.name);
      downloadBlob(`${slugify(sheet.name)}.tex`, tex, 'application/x-tex;charset=utf-8');
      toast('Downloaded Overleaf-ready .tex');
    });
  });
  $('exp-html').addEventListener('click', () => {
    requirePro(() => {
      const pagesHtml = renderPagesHtml(state.doc, sheet.settings, state.layout, { showWatermark: false, t: tr });
      const html = exportToStandaloneHtml({
        title: sheet.name,
        pagesHtml,
        sheetCss: SHEET_CSS_FOR_EXPORT,
        pageRuleCss: buildDynamicPageRule(sheet.settings),
        theme: sheet.settings.theme,
        font: sheet.settings.font,
        imageFilter: sheet.settings.imageFilter,
      });
      downloadBlob(`${slugify(sheet.name)}.html`, html, 'text/html;charset=utf-8');
      toast('Downloaded standalone .html');
    });
  });
}

function renderProModal() {
  const tr = t();
  const cfg = getRuntimeConfig();
  const lic = getStoredLicense();
  const hasCheckout = isCheckoutConfigured(cfg);
  const price = state.lang === 'zh' ? cfg.priceLabelZh : cfg.priceLabel;
  const host = $('modal-host');

  const freeItems = state.lang === 'zh'
    ? ['Letter & A4（1–2 页）', '一键 Auto-Fit 排版与 LaTeX 公式', 'ChatGPT/Claude/Gemini 粘贴自动修复', '4 份精选模板 + 8 个 AI 提示词', '2 套主题 · 最多保存 3 份小抄', '导出矢量 PDF & Markdown']
    : ['US Letter & A4 (1–2 pages)', 'Auto-Fit solver & native LaTeX math', 'Smart AI paste from ChatGPT/Claude/Gemini', '4 starter templates + all 8 AI prompts', '2 themes · up to 3 saved sheets', 'Vector PDF & Markdown export'];

  const proItems = state.lang === 'zh'
    ? ['全部 18 份 STEM / 大学精选模板', '3×5″ / 4×6″ / 5×7″ 索引卡 + 裁切线', '全部 6 套主题 + 自定义卡片配色', '无限页数 · 无限本地保存', 'Overleaf .tex & 单文件 .html 导出', '无页脚水印 + 离线单文件永久版']
    : ['All 18 STEM & university templates', '3×5″, 4×6″, 5×7″ Index Cards + crop marks', 'All 6 themes + custom card accent cycling', 'Unlimited pages & unlimited saved sheets', 'Overleaf .tex & standalone .html export', 'Zero watermark + offline single-file HTML'];

  host.innerHTML = `<div class="modal" role="dialog" aria-modal="true">
    <div class="modal-head">
      <h3>${escapeXml(tr.proTitle)}</h3>
      <button class="btn btn-icon" id="modal-close" aria-label="${escapeXml(tr.close)}">${ICONS.close}</button>
    </div>
    <div class="modal-body">
      <p class="modal-sub">${escapeXml(tr.proSub)} <strong>${escapeXml(tr.proCompare)}</strong></p>
      <div class="pro-compare-grid">
        <div class="pro-box">
          <h4>${escapeXml(tr.freeTier)}</h4>
          <div class="pro-price">$0</div>
          <ul class="pro-list">${freeItems.map((x) => `<li>${ICONS.check}<span>${escapeXml(x)}</span></li>`).join('')}</ul>
        </div>
        <div class="pro-box is-featured">
          <h4>${escapeXml(tr.proTier)}</h4>
          <div class="pro-price">${escapeXml(price)}</div>
          <ul class="pro-list">${proItems.map((x) => `<li>${ICONS.check}<span>${escapeXml(x)}</span></li>`).join('')}</ul>
          <div style="margin-top:12px">
            ${hasCheckout
              ? `<a class="btn btn-primary" style="width:100%;height:36px;text-decoration:none" href="${escapeXml(cfg.checkoutUrl)}" target="_blank" rel="noopener noreferrer">${escapeXml(tr.buyPro)} ${ICONS.external}</a>`
              : `<button class="btn btn-primary" style="width:100%;height:36px" id="btn-buy-unconf">${escapeXml(tr.buyPro)} →</button>`
            }
          </div>
        </div>
      </div>
      <div id="checkout-note" style="font-size:11.5px;color:#b45309;display:none;margin-bottom:10px;background:#fffbeb;padding:8px 10px;border-radius:6px;border:1px solid #fde68a">
        ${escapeXml(tr.checkoutNotSet)}
      </div>
      <div style="border-top:1px solid var(--border);padding-top:12px">
        <div style="font-size:12px;font-weight:650">${escapeXml(tr.haveKey)}</div>
        ${lic ? `<div class="license-msg is-ok">Active license: ${escapeXml(lic.key)}</div>` : `
          <div class="license-row">
            <input type="text" id="lic-input" placeholder="${escapeXml(tr.keyPlaceholder)}">
            <button class="btn btn-ink" style="height:34px;padding:0 14px" id="lic-activate">${escapeXml(tr.activate)}</button>
          </div>
          <div class="license-msg" id="lic-msg"></div>
        `}
      </div>
    </div>
  </div>`;

  $('modal-close').addEventListener('click', closeOverlays);
  const unconf = $('btn-buy-unconf');
  if (unconf) {
    unconf.addEventListener('click', () => {
      $('checkout-note').style.display = 'block';
    });
  }
  const actBtn = $('lic-activate');
  if (actBtn) {
    actBtn.addEventListener('click', async () => {
      const key = $('lic-input').value;
      const msg = $('lic-msg');
      actBtn.disabled = true;
      msg.className = 'license-msg';
      msg.textContent = 'Verifying…';
      const res = await activateLicenseKey(key);
      actBtn.disabled = false;
      if (res.ok) {
        msg.className = 'license-msg is-ok';
        msg.textContent = 'FolioSheet Pro unlocked! Thank you.';
        syncControls();
        renderSheet();
        setTimeout(closeOverlays, 900);
      } else {
        msg.className = 'license-msg is-err';
        msg.textContent = res.error;
      }
    });
  }
}

function renderShortcutsModal() {
  const tr = t();
  const host = $('modal-host');
  host.innerHTML = `<div class="modal modal-sm" role="dialog" aria-modal="true">
    <div class="modal-head">
      <h3>${escapeXml(tr.shortcutsTitle)}</h3>
      <button class="btn btn-icon" id="modal-close" aria-label="${escapeXml(tr.close)}">${ICONS.close}</button>
    </div>
    <div class="modal-body">
      <div class="kbd-grid">
        <div class="kbd-row"><span>Auto-Fit</span><span><kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>F</kbd></span></div>
        <div class="kbd-row"><span>Print / PDF</span><span><kbd>Ctrl</kbd>+<kbd>P</kbd></span></div>
        <div class="kbd-row"><span>Bold</span><span><kbd>Ctrl</kbd>+<kbd>B</kbd></span></div>
        <div class="kbd-row"><span>Inline Math</span><span><kbd>Ctrl</kbd>+<kbd>M</kbd></span></div>
        <div class="kbd-row"><span>Paste Image</span><span><kbd>Ctrl</kbd>+<kbd>V</kbd></span></div>
        <div class="kbd-row"><span>Close Modal</span><span><kbd>Esc</kbd></span></div>
      </div>
      <div class="pop-divider"></div>
      <div style="font-size:12px;line-height:1.65;color:var(--ink-2)">
        <div><code>## Title [blue]</code> — Section card (colors: <code>blue</code>, <code>emerald</code>, <code>amber</code>, <code>rose</code>, <code>violet</code>, <code>teal</code>, <code>slate</code>)</div>
        <div><code>## Title [hide]</code> — Temporarily mute a card without deleting it</div>
        <div><code>---page---</code> or <code>---col---</code> — Explicit page break / column break</div>
        <div><code>$x^2$</code> / <code>$$\\sum x_i$$</code> — Inline & display LaTeX math (<code>\\(...\\)</code> auto-fixed on paste)</div>
        <div><code>&gt; [!warn]</code>, <code>[!thm]</code>, <code>[!tip]</code>, <code>[!def]</code>, <code>[!ex]</code> — Compact callout boxes</div>
        <div><code>==text==</code> — Highlight · <code>![alt|70%](...)</code> — Sized image</div>
      </div>
    </div>
  </div>`;
  $('modal-close').addEventListener('click', closeOverlays);
}

// ---------- Mobile View & Resizer ----------
function setMobileView(view) {
  state.mobileView = view;
  $('workspace').setAttribute('data-mobile-view', view);
  $('mtab-editor').classList.toggle('is-active', view === 'editor');
  $('mtab-preview').classList.toggle('is-active', view === 'preview');
  if (view === 'preview') setTimeout(applyZoom, 20);
}

function setupResizer() {
  const resizer = $('resizer');
  const pane = $('editor-pane');
  const ws = $('workspace');
  if (!resizer || !pane || !ws) return;
  let dragging = false;
  resizer.addEventListener('mousedown', (e) => {
    e.preventDefault();
    dragging = true;
    resizer.classList.add('is-dragging');
    document.body.style.cursor = 'col-resize';
  });
  window.addEventListener('mousemove', (e) => {
    if (!dragging) return;
    const rect = ws.getBoundingClientRect();
    const pct = ((e.clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(24, Math.min(68, pct));
    pane.style.width = `${clamped}%`;
    if (state.zoomMode === 'fit') applyZoom();
  });
  window.addEventListener('mouseup', () => {
    if (!dragging) return;
    dragging = false;
    resizer.classList.remove('is-dragging');
    document.body.style.cursor = '';
  });
}

// ---------- Static Labels & Icons ----------
function applyLabels() {
  const tr = t();
  const setTxt = (id, text) => {
    const el = $(id);
    if (!el) return;
    const span = el.querySelector('.btn-txt');
    if (span) span.textContent = text;
    else el.textContent = text;
  };
  setTxt('btn-sheets', tr.sheets);
  setTxt('btn-templates', tr.templates);
  setTxt('btn-prompts', tr.prompts);
  setTxt('btn-export', tr.export);
  setTxt('btn-upgrade', tr.upgrade);
  setTxt('btn-autofit', tr.autoFit);
  $('btn-autofit').title = tr.autoFitTitle;
  setTxt('lbl-target', tr.target);
  setTxt('lbl-paper', tr.paper);
  setTxt('lbl-cols', tr.cols);
  setTxt('lbl-theme', tr.theme);
  setTxt('btn-layout', tr.layout);
  setTxt('btn-zoom-fit', tr.fitZoom);
  setTxt('mtab-editor', tr.editor);
  setTxt('mtab-preview', tr.preview);
  setTxt('btn-outline', tr.outline);
  setTxt('tb-card', tr.tbCard);
  setTxt('tb-code', tr.tbCode);
  setTxt('tb-table', tr.tbTable);
  setTxt('tb-callout', tr.tbCallout);
  setTxt('tb-img', tr.tbImg);
  setTxt('tb-break', tr.tbBreak);
  setTxt('tb-help', tr.tbShortcuts);
  setTxt('btn-new-sheet', tr.newSheet);
  setTxt('btn-import-md', tr.importMd);
  setTxt('btn-import-json', tr.importJson);
  setTxt('btn-export-all', tr.exportJson);
  setTxt('pop-heading', tr.layoutSettings);
  setTxt('btn-reset-layout', tr.resetLayout);
  setTxt('plbl-pt', tr.fontSize);
  setTxt('plbl-lh', tr.lineHeight);
  setTxt('plbl-margin', tr.margin);
  setTxt('plbl-cgap', tr.colGap);
  setTxt('plbl-kgap', tr.cardGap);
  setTxt('plbl-cpad', tr.cardPad);
  setTxt('plbl-pack', tr.packMode);
  setTxt('plbl-font', tr.font);
  setTxt('plbl-carrier', tr.carrierPaper);
  setTxt('plbl-img', tr.imageFilter);
  setTxt('plbl-autocols', tr.autoColsLabel);
  setTxt('plbl-header', tr.showHeader);
  setTxt('plbl-cutmarks', tr.showCutMarks);
  const freeBtn = document.querySelector('#seg-target button[data-val="0"]');
  if (freeBtn) freeBtn.textContent = tr.freeFlow;
  $('md-editor').placeholder = tr.editorPlaceholder;
  const packSel = $('sel-pack');
  if (packSel && packSel.options.length === 2) {
    packSel.options[0].textContent = tr.packSeq;
    packSel.options[1].textContent = tr.packDense;
  }
}

function mountIcons() {
  $('brand-logo').innerHTML = LOGO_SVG;
  const put = (id, svg) => {
    const el = $(id)?.querySelector('.ico');
    if (el) el.innerHTML = svg;
  };
  put('btn-sheets', ICONS.folder);
  put('btn-templates', ICONS.grid);
  put('btn-prompts', ICONS.sparkles);
  put('btn-export', ICONS.print);
  put('btn-upgrade', ICONS.crown);
  put('btn-lang', ICONS.globe);
  put('btn-autofit', ICONS.wand);
  put('btn-layout', ICONS.sliders);
  put('btn-outline', ICONS.list);
  put('tb-img', ICONS.image);
  put('tb-help', ICONS.help);
  put('btn-zoom-out', ICONS.zoomOut);
  put('btn-zoom-in', ICONS.zoomIn);
  put('btn-new-sheet', ICONS.plus);
  put('btn-import-md', ICONS.upload);
  put('btn-import-json', ICONS.upload);
  put('btn-export-all', ICONS.download);
  $('drawer-close').innerHTML = ICONS.close;
  $('btn-orient-p').innerHTML = ICONS.portrait;
  $('btn-orient-l').innerHTML = ICONS.rotate;
}

// ---------- Event Wiring ----------
function bindEvents() {
  $('sheet-title-input').addEventListener('input', (e) => {
    const s = activeSheet();
    s.name = e.target.value || 'Untitled Sheet';
    s.updatedAt = Date.now();
    persist();
  });

  $('btn-sheets').addEventListener('click', openDrawer);
  $('drawer-close').addEventListener('click', closeOverlays);
  $('btn-templates').addEventListener('click', () => openModal('templates'));
  $('btn-prompts').addEventListener('click', () => openModal('prompts'));
  $('btn-export').addEventListener('click', () => openModal('export'));
  $('btn-upgrade').addEventListener('click', () => openModal('pro'));
  $('btn-autofit').addEventListener('click', handleAutoFit);
  $('status-pill').addEventListener('click', () => {
    if ($('status-pill').classList.contains('is-err')) handleAutoFit();
  });

  $('btn-lang').addEventListener('click', () => {
    state.lang = state.lang === 'zh' ? 'en' : 'zh';
    try { localStorage.setItem('foliosheet_lang', state.lang); } catch { /* ignore */ }
    applyLabels();
    syncControls();
    renderSheet();
  });

  $('btn-layout').addEventListener('click', (e) => {
    e.stopPropagation();
    state.popoverOpen = !state.popoverOpen;
    $('layout-popover').classList.toggle('is-open', state.popoverOpen);
    $('btn-layout').classList.toggle('is-active', state.popoverOpen);
  });
  $('layout-popover').addEventListener('click', (e) => e.stopPropagation());
  document.addEventListener('click', () => {
    if (state.popoverOpen) {
      state.popoverOpen = false;
      $('layout-popover').classList.remove('is-open');
      $('btn-layout').classList.remove('is-active');
    }
  });

  $('backdrop').addEventListener('click', (e) => {
    if (e.target === $('backdrop')) closeOverlays();
  });

  // Target page segmented control
  document.querySelectorAll('#seg-target button').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = Number(btn.dataset.val);
      if ((val === 0 || val > 2) && !isProUnlocked()) {
        toast(t().proFeatureToast);
        openModal('pro');
        return;
      }
      const s = activeSheet();
      s.settings.targetPages = val;
      persist();
      syncControls();
      renderSheet();
    });
  });

  // Orientation
  document.querySelectorAll('#seg-orient button').forEach((btn) => {
    btn.addEventListener('click', () => {
      const s = activeSheet();
      s.settings.orientation = btn.dataset.val;
      persist();
      syncControls();
      renderSheet();
    });
  });

  // Paper
  $('sel-paper').addEventListener('change', (e) => {
    const id = e.target.value;
    const spec = PAPER_SIZES[id];
    if (spec?.pro && !isProUnlocked()) {
      syncControls();
      toast(t().proFeatureToast);
      openModal('pro');
      return;
    }
    const s = activeSheet();
    s.settings.paper = id;
    if (spec.isCard) {
      s.settings.marginMm = Math.min(s.settings.marginMm, 3.0);
      s.settings.colGapMm = Math.min(s.settings.colGapMm, 2.0);
      s.settings.cardGapMm = Math.min(s.settings.cardGapMm, 1.5);
      s.settings.columns = Math.min(s.settings.columns, s.settings.orientation === 'landscape' ? 2 : 1);
      s.settings.showHeader = false;
      s.settings.showCutMarks = true;
    } else if (s.settings.marginMm < 4) {
      s.settings.marginMm = 6;
    }
    persist();
    syncControls();
    renderSheet();
  });

  // Columns
  $('sel-cols').addEventListener('change', (e) => {
    const s = activeSheet();
    s.settings.columns = Number(e.target.value);
    persist();
    renderSheet();
  });

  // Theme
  $('sel-theme').addEventListener('change', (e) => {
    const id = e.target.value;
    const th = THEMES.find((x) => x.id === id);
    if (th?.pro && !isProUnlocked()) {
      syncControls();
      toast(t().proFeatureToast);
      openModal('pro');
      return;
    }
    const s = activeSheet();
    s.settings.theme = id;
    persist();
    renderSheet();
  });

  // Font & Popover controls
  $('sel-font').addEventListener('change', (e) => {
    activeSheet().settings.font = e.target.value;
    persist(); renderSheet();
  });
  $('sel-pack').addEventListener('change', (e) => {
    activeSheet().settings.packMode = e.target.value;
    persist(); renderSheet();
  });
  $('sel-carrier').addEventListener('change', (e) => {
    activeSheet().settings.carrierPaper = e.target.value;
    persist(); renderSheet();
  });
  $('sel-imgfilter').addEventListener('change', (e) => {
    activeSheet().settings.imageFilter = e.target.value;
    persist(); renderSheet();
  });

  const wireRange = (id, key, fmt) => {
    $(id).addEventListener('input', (e) => {
      const v = Number(e.target.value);
      activeSheet().settings[key] = v;
      $(`${id}-val`).textContent = fmt(v);
      persist();
      scheduleRender(40);
    });
  };
  wireRange('rng-pt', 'fontSizePt', (v) => `${v.toFixed(1)} pt`);
  wireRange('rng-lh', 'lineHeight', (v) => v.toFixed(2));
  wireRange('rng-margin', 'marginMm', (v) => `${v.toFixed(1)} mm`);
  wireRange('rng-cgap', 'colGapMm', (v) => `${v.toFixed(1)} mm`);
  wireRange('rng-kgap', 'cardGapMm', (v) => `${v.toFixed(1)} mm`);
  wireRange('rng-cpad', 'cardPadPx', (v) => `${v.toFixed(1)} px`);

  $('chk-autocols').addEventListener('change', (e) => { activeSheet().settings.autoColumns = e.target.checked; persist(); });
  $('chk-header').addEventListener('change', (e) => { activeSheet().settings.showHeader = e.target.checked; persist(); renderSheet(); });
  $('chk-cutmarks').addEventListener('change', (e) => { activeSheet().settings.showCutMarks = e.target.checked; persist(); renderSheet(); });
  $('btn-reset-layout').addEventListener('click', () => {
    activeSheet().settings = { ...DEFAULT_SETTINGS };
    persist(); syncControls(); renderSheet();
    toast('Layout reset');
  });

  // Editor events
  const ta = $('md-editor');
  ta.addEventListener('input', (e) => onMarkdownChange(e.target.value));
  ta.addEventListener('paste', (e) => {
    const items = e.clipboardData?.items || [];
    for (const item of items) {
      if (item.type.startsWith('image/')) {
        e.preventDefault();
        handleImageFile(item.getAsFile());
        return;
      }
    }
    const text = e.clipboardData?.getData('text/plain');
    if (text && (/\\\(|\\\[|[\u200B\u200C\u200D\uFEFF]/.test(text))) {
      const norm = normalizePastedMarkdown(text);
      if (norm.changed) {
        e.preventDefault();
        ta.setRangeText(norm.text, ta.selectionStart, ta.selectionEnd, 'end');
        onMarkdownChange(ta.value);
        if (norm.mathConverted > 0) toast(t().normalizedToast(norm.mathConverted));
      }
    }
  });
  ta.addEventListener('dragover', (e) => { e.preventDefault(); });
  ta.addEventListener('drop', (e) => {
    const file = e.dataTransfer?.files?.[0];
    if (file && file.type.startsWith('image/')) {
      e.preventDefault();
      handleImageFile(file);
    }
  });

  // Editor toolbar
  $('btn-outline').addEventListener('click', () => {
    state.outlineOpen = !state.outlineOpen;
    $('outline-rail').classList.toggle('is-open', state.outlineOpen);
    $('btn-outline').classList.toggle('is-active', state.outlineOpen);
    if (state.outlineOpen) renderOutline();
  });
  $('tb-card').addEventListener('click', () => insertSnippet('\n## ', ' [blue]\n- ', 'New Section'));
  $('tb-math').addEventListener('click', () => insertSnippet('$', '$', 'x^2'));
  $('tb-block').addEventListener('click', () => insertSnippet('\n$$\n', '\n$$\n', '\\frac{a}{b}'));
  $('tb-code').addEventListener('click', () => insertSnippet('\n```python\n', '\n```\n', 'def solve(x):\n  return x'));
  $('tb-table').addEventListener('click', () => insertSnippet('\n| Term | Formula |\n| :--- | :--- |\n| ', ' | $x$ |\n', 'Item'));
  $('tb-callout').addEventListener('click', () => insertSnippet('\n> [!warn] ', '\n', 'Watch out for sign errors!'));
  $('tb-break').addEventListener('click', () => insertSnippet('\n---page---\n\n', '', ''));
  $('tb-help').addEventListener('click', () => openModal('shortcuts'));
  $('tb-img').addEventListener('click', () => $('file-img').click());
  $('file-img').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (file) handleImageFile(file);
    e.target.value = '';
  });

  // Zoom bar
  $('btn-zoom-fit').addEventListener('click', () => { state.zoomMode = 'fit'; applyZoom(); });
  $('btn-zoom-in').addEventListener('click', () => { state.zoomMode = 'manual'; state.zoom = Math.min(2.4, Math.round((state.zoom + 0.15) * 100) / 100); applyZoom(); });
  $('btn-zoom-out').addEventListener('click', () => { state.zoomMode = 'manual'; state.zoom = Math.max(0.35, Math.round((state.zoom - 0.15) * 100) / 100); applyZoom(); });

  // Mobile tabs
  $('mtab-editor').addEventListener('click', () => setMobileView('editor'));
  $('mtab-preview').addEventListener('click', () => setMobileView('preview'));

  // Drawer actions
  $('btn-new-sheet').addEventListener('click', () => {
    if (!canCreateMoreSheets()) return;
    const blank = TEMPLATES.find((x) => x.id === 'blank-quickstart') || TEMPLATES[0];
    const created = createSheetFromTemplate(blank);
    created.name = 'Untitled Sheet';
    state.sheets.push(created);
    state.activeId = created.id;
    persist(); syncControls(); renderSheet(); closeOverlays();
  });
  $('btn-import-md').addEventListener('click', () => $('file-md').click());
  $('file-md').addEventListener('change', async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    if (files.length > 1 && !isProUnlocked()) {
      e.target.value = '';
      toast('Batch-merging multiple .md files is a Pro feature.');
      closeOverlays(); openModal('pro');
      return;
    }
    const parts = [];
    for (const f of files) {
      const txt = await f.text();
      const norm = normalizePastedMarkdown(txt);
      parts.push(norm.text.trim());
    }
    if (!canCreateMoreSheets()) { e.target.value = ''; return; }
    const created = {
      id: makeId(),
      name: files.length === 1 ? files[0].name.replace(/\.[^.]+$/, '') : `Merged (${files.length} files)`,
      markdown: parts.join('\n\n'),
      settings: { ...DEFAULT_SETTINGS },
      updatedAt: Date.now(),
    };
    state.sheets.push(created);
    state.activeId = created.id;
    persist(); syncControls(); renderSheet(); closeOverlays();
    toast(`Imported ${files.length} file(s)`);
    e.target.value = '';
  });
  $('btn-import-json').addEventListener('click', () => $('file-json').click());
  $('file-json').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      const incoming = data.sheet ? [data.sheet] : Array.isArray(data.sheets) ? data.sheets : [];
      if (!incoming.length) throw new Error('Invalid backup');
      for (const item of incoming) {
        if (!isProUnlocked() && state.sheets.length >= FREE_MAX_SHEETS) break;
        state.sheets.push({
          id: makeId(),
          name: item.name || 'Imported Sheet',
          markdown: String(item.markdown || ''),
          settings: { ...DEFAULT_SETTINGS, ...(item.settings || {}) },
          updatedAt: Date.now(),
        });
      }
      state.activeId = state.sheets[state.sheets.length - 1].id;
      persist(); syncControls(); renderSheet(); renderDrawer();
      toast('Backup imported');
    } catch {
      toast('Invalid FolioSheet JSON file');
    }
    e.target.value = '';
  });
  $('btn-export-all').addEventListener('click', () => {
    const payload = JSON.stringify({ format: 'foliosheet-workspace-v1', exportedAt: new Date().toISOString(), sheets: state.sheets }, null, 2);
    downloadBlob('foliosheet-workspace-backup.json', payload, 'application/json');
    toast('Workspace backup exported');
  });

  // Global keyboard shortcuts
  window.addEventListener('keydown', (e) => {
    const mod = e.ctrlKey || e.metaKey;
    if (e.key === 'Escape') {
      closeOverlays();
      state.popoverOpen = false;
      $('layout-popover').classList.remove('is-open');
      $('btn-layout').classList.remove('is-active');
    } else if (mod && e.shiftKey && e.key.toLowerCase() === 'f') {
      e.preventDefault();
      handleAutoFit();
    } else if (mod && e.key.toLowerCase() === 's') {
      e.preventDefault();
      persist();
      toast(t().savedLocal);
    } else if (mod && e.key.toLowerCase() === 'b' && document.activeElement === ta) {
      e.preventDefault();
      insertSnippet('**', '**', 'bold');
    } else if (mod && e.key.toLowerCase() === 'm' && document.activeElement === ta) {
      e.preventDefault();
      if (e.shiftKey) insertSnippet('\n$$\n', '\n$$\n', 'x = y');
      else insertSnippet('$', '$', 'x');
    }
  });

  window.addEventListener('resize', () => {
    if (state.zoomMode === 'fit') applyZoom();
  });
}

// ---------- Boot ----------
async function boot() {
  mountIcons();
  const ws = loadWorkspace();
  state.sheets = ws.sheets;
  state.activeId = ws.activeId;

  // Optional query params (?template=..., ?lang=zh, ?theme=..., ?paper=...)
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get('lang') === 'zh' || params.get('lang') === 'en') {
      state.lang = params.get('lang');
    }
    const tplId = params.get('template');
    if (tplId) {
      const tpl = TEMPLATES.find((x) => x.id === tplId);
      if (tpl && (!tpl.pro || isProUnlocked())) {
        const s = createSheetFromTemplate(tpl);
        s.name = state.lang === 'zh' ? tpl.titleZh : tpl.title;
        state.sheets = [s, ...state.sheets.filter((x) => x.id !== s.id)];
        state.activeId = s.id;
      }
    }
    const themeParam = params.get('theme');
    if (themeParam) {
      const th = THEMES.find((x) => x.id === themeParam);
      if (th && (!th.pro || isProUnlocked())) {
        activeSheet().settings.theme = themeParam;
      }
    }
    if (params.get('outline') === '1') {
      state.outlineOpen = true;
      $('outline-rail').classList.add('is-open');
      $('btn-outline').classList.add('is-active');
    }
  } catch { /* ignore */ }

  // Check for text clipped from Chrome/Edge extension
  const clip = await consumeExtensionClip();
  if (clip && clip.text) {
    const norm = normalizePastedMarkdown(clip.text);
    const s = activeSheet();
    const heading = clip.title ? `\n\n## ${clip.title.slice(0, 48)} [teal]\n` : '\n\n## Clipped Notes [teal]\n';
    s.markdown = `${s.markdown.trimEnd()}${heading}${norm.text.trim()}\n`;
    s.updatedAt = Date.now();
    persist();
    setTimeout(() => toast('Added clipped notes from browser'), 250);
  }

  applyLabels();
  syncControls();
  bindEvents();
  setupResizer();
  renderSheet();

  // Re-measure once web/system fonts settle
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => scheduleRender(20));
  }
  // Auto-run fit if requested via ?autofit=1 (used for showcase verification)
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autofit') === '1') {
      setTimeout(handleAutoFit, 120);
    }
  } catch { /* ignore */ }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
