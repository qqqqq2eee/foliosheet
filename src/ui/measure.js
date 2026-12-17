// DOM offscreen measurement bridge connecting parsed Markdown cards to paginator.js
// and rendering pixel-accurate printable .sheet-page nodes.

import { CARD_COLORS, getPageDimensions } from '../core/paper.js';
import { paginateCards, findBestAutoFit } from '../core/paginator.js';
import { escapeXml } from '../core/latex-mathml.js';

export function buildCardInnerHtml(card, startBlock, endBlock, isContinuation, colorIdx, contLabel = '(cont.)') {
  const color = card.color || CARD_COLORS[colorIdx % CARD_COLORS.length];
  const slice = card.blocks.slice(startBlock, endBlock).map((b) => b.html).join('');
  const hasTitle = Boolean(card.title);
  const contHtml = isContinuation ? ` <span class="sc-cont">${escapeXml(contLabel)}</span>` : '';
  const hdr = hasTitle ? `<div class="sc-head">${card.titleHtml || escapeXml(card.title)}${contHtml}</div>` : '';
  return `<section class="sc sc-${color}${isContinuation ? ' is-cont' : ''}${!hasTitle ? ' no-head' : ''}" data-card-id="${card.id}" data-line="${card.startLine}">${hdr}<div class="sc-body">${slice}</div></section>`;
}

export function buildSheetHeaderHtml(doc) {
  if (!doc.titleHtml) return '';
  const sub = doc.subtitleHtml ? `<div class="sh-sub">${doc.subtitleHtml}</div>` : '';
  return `<header class="sh-hdr"><div class="sh-title">${doc.titleHtml}</div>${sub}</header>`;
}

function createMeasureHost() {
  let host = document.getElementById('fs-measure-host');
  if (!host) {
    host = document.createElement('div');
    host.id = 'fs-measure-host';
    host.setAttribute('aria-hidden', 'true');
    host.style.cssText = 'position:fixed;left:-99999px;top:0;visibility:hidden;pointer-events:none;z-index:-1;contain:style layout;';
    document.body.appendChild(host);
  }
  return host;
}

function applyTypographyVars(el, settings) {
  el.style.setProperty('--fs-pt', `${Number(settings.fontSizePt || 7.4).toFixed(3)}pt`);
  el.style.setProperty('--fs-lh', String(Number(settings.lineHeight || 1.22).toFixed(3)));
  el.style.setProperty('--fs-cpad', `${Number(settings.cardPadPx ?? 4.5).toFixed(2)}px`);
  el.style.setProperty('--fs-cgap', `${Number(settings.cardGapMm ?? 2.4).toFixed(2)}mm`);
}

export function layoutDocument(doc, settings, { showWatermark = false, contLabel = '(cont.)' } = {}) {
  const dims = getPageDimensions(settings);
  const host = createMeasureHost();
  host.setAttribute('data-theme', settings.theme || 'stem');
  host.setAttribute('data-font', settings.font || 'sans');
  host.setAttribute('data-img-filter', settings.imageFilter || 'none');
  host.className = 'sheet-scope';
  applyTypographyVars(host, settings);

  // Measure page-1 header if enabled
  let headerHeight = 0;
  if (settings.showHeader && doc.titleHtml) {
    host.style.width = `${dims.contentWidthPx}px`;
    host.innerHTML = buildSheetHeaderHtml(doc);
    const hdrEl = host.firstElementChild;
    if (hdrEl) {
      const cs = getComputedStyle(hdrEl);
      headerHeight = Math.ceil(hdrEl.getBoundingClientRect().height + parseFloat(cs.marginBottom || '0') + 1);
    }
  }

  const footerHeight = showWatermark ? 11 : 0;
  // Tiny 2px safety cushion prevents subpixel rounding from clipping the bottom border when printing
  const safety = 2;
  const firstPageHeight = Math.max(40, dims.contentHeightPx - headerHeight - footerHeight - safety);
  const otherPageHeight = Math.max(40, dims.contentHeightPx - footerHeight - safety);

  // Measure cards at exact column width
  host.style.width = `${dims.colWidthPx}px`;
  const visibleCards = doc.cards.filter((c) => !c.hidden && !c.isPageBreak && !c.isColBreak);
  const fullHeights = new Map();
  let maxHorizOverflowPx = 0;

  if (visibleCards.length > 0) {
    host.innerHTML = visibleCards
      .map((c, idx) => `<div class="m-wrap" data-id="${c.id}">${buildCardInnerHtml(c, 0, c.blocks.length, false, idx, contLabel)}</div>`)
      .join('');
    for (const wrap of host.children) {
      fullHeights.set(wrap.dataset.id, Math.ceil(wrap.getBoundingClientRect().height * 10) / 10);
      const sc = wrap.firstElementChild;
      if (sc) {
        const body = sc.querySelector('.sc-body');
        if (body) {
          const ovBody = body.scrollWidth - body.clientWidth;
          if (ovBody > maxHorizOverflowPx) maxHorizOverflowPx = ovBody;
        }
        for (const el of sc.querySelectorAll('.tbl-wrap, .math-block, .li-txt, .card-p')) {
          const ov = el.scrollWidth - el.clientWidth;
          if (ov > maxHorizOverflowPx) maxHorizOverflowPx = ov;
        }
      }
    }
  }

  const partsCache = new Map();
  const measurer = {
    measureCard(card) {
      return fullHeights.get(card.id) ?? 0;
    },
    measureCardParts(card) {
      if (partsCache.has(card.id)) return partsCache.get(card.id);
      const wrapHtml = `
        <div id="m-empty">${buildCardInnerHtml(card, 0, 0, false, 0, contLabel)}</div>
        <div id="m-cont">${buildCardInnerHtml(card, 0, 0, true, 0, contLabel)}</div>
        <div id="m-full">${buildCardInnerHtml(card, 0, card.blocks.length, false, 0, contLabel)}</div>
      `;
      host.innerHTML = wrapHtml;
      const chrome = Math.ceil(host.querySelector('#m-empty').getBoundingClientRect().height * 10) / 10;
      const contChrome = Math.ceil(host.querySelector('#m-cont').getBoundingClientRect().height * 10) / 10;
      const bodyEl = host.querySelector('#m-full .sc-body');
      const blockHeights = [];
      if (bodyEl) {
        const kids = Array.from(bodyEl.children);
        for (let i = 0; i < kids.length; i++) {
          const el = kids[i];
          const rect = el.getBoundingClientRect();
          const cs = getComputedStyle(el);
          const mb = parseFloat(cs.marginBottom || '0');
          const mt = parseFloat(cs.marginTop || '0');
          // Approximate effective vertical contribution (collapse adjacent margins slightly)
          const h = rect.height + Math.max(mb, i + 1 < kids.length ? parseFloat(getComputedStyle(kids[i + 1]).marginTop || '0') : 0) + (i === 0 ? mt : 0);
          blockHeights.push(Math.ceil(h * 10) / 10);
        }
      }
      const res = { chrome: chrome + 1.5, contChrome: contChrome + 1.5, blocks: blockHeights };
      partsCache.set(card.id, res);
      return res;
    },
  };

  const result = paginateCards(doc.cards, {
    columns: dims.columns,
    firstPageHeight,
    otherPageHeight,
    cardGap: dims.cardGapPx,
    packMode: settings.packMode || 'sequential',
  }, measurer);

  // Clear host so hidden math nodes don't linger in DOM/print tree
  host.innerHTML = '';

  result.maxHorizOverflowPx = Math.max(0, Math.round(maxHorizOverflowPx * 10) / 10);
  result.hasHorizontalOverflow = maxHorizOverflowPx > 2;

  return { dims, result, headerHeight };
}

export function runAutoFit(doc, settings, opts = {}) {
  const targetPages = Math.max(1, Number(settings.targetPages) || 1);
  const dims = getPageDimensions(settings);

  let candidateColumns;
  if (settings.autoColumns) {
    if (dims.isCard) {
      candidateColumns = dims.landscape ? [1, 2] : [1];
    } else if (dims.landscape) {
      candidateColumns = [2, 3, 4];
    } else {
      candidateColumns = [1, 2, 3];
    }
  } else {
    candidateColumns = [dims.columns];
  }

  return findBestAutoFit({
    targetPages,
    candidateColumns,
    minPt: dims.isCard ? 3.8 : 4.2,
    maxPt: dims.isCard ? 9.5 : 11.5,
    precisionPt: 0.1,
  }, (cols, fontSizePt) => {
    const trial = { ...settings, columns: cols, fontSizePt };
    const { result } = layoutDocument(doc, trial, opts);
    return result;
  });
}

export function renderPagesHtml(doc, settings, layout, { showWatermark = false, t } = {}) {
  const { dims, result } = layout;
  const total = result.pages.length;
  const contLabel = t ? t.cont : '(cont.)';

  return result.pages.map((page, pIdx) => {
    const colsHtml = page.columns.map((col) => {
      const itemsHtml = col.items.map((it) =>
        buildCardInnerHtml(it.card, it.startBlock, it.endBlock, it.isContinuation, it.colorIdx, contLabel)
      ).join('');
      return `<div class="sheet-col" style="gap:${Number(settings.cardGapMm ?? 2.4)}mm">${itemsHtml}</div>`;
    }).join('');

    const hdrHtml = pIdx === 0 && settings.showHeader ? buildSheetHeaderHtml(doc) : '';
    const wmHtml = showWatermark
      ? `<div class="sh-wm">Made with FolioSheet · Page ${pIdx + 1}/${total}</div>`
      : '';

    const pageStyle = [
      `width:${dims.widthMm}mm`,
      `height:${dims.heightMm}mm`,
      `padding:${Number(settings.marginMm || 6)}mm`,
      `--fs-pt:${Number(settings.fontSizePt || 7.4).toFixed(3)}pt`,
      `--fs-lh:${Number(settings.lineHeight || 1.22).toFixed(3)}`,
      `--fs-cpad:${Number(settings.cardPadPx ?? 4.5).toFixed(2)}px`,
      `--fs-cgap:${Number(settings.cardGapMm ?? 2.4).toFixed(2)}mm`,
    ].join(';');

    const gridStyle = `grid-template-columns:repeat(${dims.columns},minmax(0,1fr));column-gap:${Number(settings.colGapMm || 3)}mm`;
    const sheetInner = `<div class="sheet-page sheet-scope${dims.isCard ? ' is-index-card' : ''}${dims.isCard && settings.showCutMarks ? ' has-cuts' : ''}" data-page="${pIdx + 1}" style="${pageStyle}">
      ${dims.isCard && settings.showCutMarks ? '<span class="cm cm-tl"></span><span class="cm cm-tr"></span><span class="cm cm-bl"></span><span class="cm cm-br"></span>' : ''}
      ${hdrHtml}
      <div class="sheet-grid" style="${gridStyle}">${colsHtml}</div>
      ${wmHtml}
    </div>`;

    const sideNote = dims.isCard && total === 2
      ? ` · ${pIdx === 0 ? (t?.frontSide || 'Front') : (t?.backSide || 'Back')}`
      : '';
    const caption = `<div class="page-caption">${t ? t.pageOf(pIdx + 1, total) : `Page ${pIdx + 1} of ${total}`}${sideNote} · ${dims.spec.name} ${dims.landscape ? 'Landscape' : 'Portrait'}</div>`;

    if (dims.isCard) {
      // On screen we display the crisp zoomed index card; at print time .sheet-carrier expands to Letter/A4 centering the card with exact crop marks!
      return `<div class="sheet-unit is-card-unit">${caption}<div class="sheet-carrier" style="--cw:${dims.carrierWidthMm}mm;--ch:${dims.carrierHeightMm}mm">${sheetInner}</div></div>`;
    }
    return `<div class="sheet-unit">${caption}${sheetInner}</div>`;
  }).join('');
}

export function buildDynamicPageRule(settings) {
  const dims = getPageDimensions(settings);
  const w = dims.isCard ? dims.carrierWidthMm : dims.widthMm;
  const h = dims.isCard ? dims.carrierHeightMm : dims.heightMm;
  return `@page { size: ${w.toFixed(2)}mm ${h.toFixed(2)}mm; margin: 0; }`;
}
