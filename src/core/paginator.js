// Deterministic column-flow pagination & binary-search Auto-Fit solver.
// Pure logic — DOM measurement is injected via `measurer` for easy unit testing.

function makePage(columns) {
  return {
    columns: Array.from({ length: columns }, () => ({ items: [], usedHeight: 0 })),
  };
}

/**
 * Paginates parsed cards across explicit pages and columns.
 *
 * @param {Array} cards
 * @param {Object} opts
 * @param {number} opts.columns
 * @param {number} opts.firstPageHeight  Available height on page 1 (after header/footer)
 * @param {number} opts.otherPageHeight  Available height on pages 2+ (after footer)
 * @param {number} opts.cardGap          Vertical gap between cards (px)
 * @param {string} opts.packMode         'sequential' | 'dense'
 * @param {Object} measurer
 * @param {function(card): number} measurer.measureCard
 * @param {function(card): { chrome: number, contChrome: number, blocks: number[] }} measurer.measureCardParts
 */
export function paginateCards(cards, opts, measurer) {
  const columns = Math.max(1, opts.columns);
  const cardGap = Math.max(0, opts.cardGap || 0);
  const dense = opts.packMode === 'dense';
  const pageHeight = (pIdx) => (pIdx === 0 ? opts.firstPageHeight : opts.otherPageHeight);

  const pages = [makePage(columns)];
  let pageIdx = 0;
  let colIdx = 0;

  const ensureNextCol = () => {
    colIdx++;
    if (colIdx >= columns) {
      pageIdx++;
      colIdx = 0;
      if (!pages[pageIdx]) pages.push(makePage(columns));
    }
  };

  const ensureNextPage = () => {
    const curPage = pages[pageIdx];
    const hasAny = curPage.columns.some((c) => c.items.length > 0);
    if (!hasAny) return;
    pageIdx++;
    colIdx = 0;
    if (!pages[pageIdx]) pages.push(makePage(columns));
  };

  const pushItem = (pIdx, cIdx, item, height) => {
    const col = pages[pIdx].columns[cIdx];
    const gap = col.items.length > 0 ? cardGap : 0;
    col.items.push(item);
    col.usedHeight += gap + height;
  };

  const remaining = (pIdx, cIdx) => {
    const col = pages[pIdx].columns[cIdx];
    const gap = col.items.length > 0 ? cardGap : 0;
    return pageHeight(pIdx) - col.usedHeight - gap;
  };

  let colorSeq = 0;

  for (const card of cards) {
    if (card.hidden) continue;

    if (card.isPageBreak) {
      ensureNextPage();
      continue;
    }
    if (card.isColBreak) {
      if (pages[pageIdx].columns[colIdx].items.length > 0) {
        ensureNextCol();
      }
      continue;
    }

    const assignedColorIdx = colorSeq++;
    const fullHeight = measurer.measureCard(card);
    const totalBlocks = card.blocks.length;

    // Dense mode: try to place the whole card in the shortest column of the current page
    // (or advance to a new page if none fits).
    if (dense) {
      let bestCol = -1;
      let bestRem = -Infinity;
      for (let c = 0; c < columns; c++) {
        const rem = remaining(pageIdx, c);
        if (rem >= fullHeight - 0.5 && rem > bestRem) {
          bestRem = rem;
          bestCol = c;
        }
      }
      if (bestCol !== -1) {
        pushItem(pageIdx, bestCol, { card, startBlock: 0, endBlock: totalBlocks, isContinuation: false, colorIdx: assignedColorIdx }, fullHeight);
        continue;
      }
      // If card fits on a fresh column of next page, start one
      if (fullHeight <= opts.otherPageHeight + 0.5) {
        ensureNextPage();
        pushItem(pageIdx, 0, { card, startBlock: 0, endBlock: totalBlocks, isContinuation: false, colorIdx: assignedColorIdx }, fullHeight);
        continue;
      }
      // Otherwise pick the column with the most space on current page (or fresh page if mostly full) and split below
      let maxCol = 0;
      for (let c = 1; c < columns; c++) {
        if (remaining(pageIdx, c) > remaining(pageIdx, maxCol)) maxCol = c;
      }
      if (remaining(pageIdx, maxCol) < pageHeight(pageIdx) * 0.25 && pages[pageIdx].columns[maxCol].items.length > 0) {
        ensureNextPage();
        colIdx = 0;
      } else {
        colIdx = maxCol;
      }
    } else {
      // Sequential mode: does the entire card fit in current column?
      if (remaining(pageIdx, colIdx) >= fullHeight - 0.5) {
        pushItem(pageIdx, colIdx, { card, startBlock: 0, endBlock: totalBlocks, isContinuation: false, colorIdx: assignedColorIdx }, fullHeight);
        continue;
      }
      // Does it fit on an empty column cleanly (if current column isn't empty)?
      const curColEmpty = pages[pageIdx].columns[colIdx].items.length === 0;
      if (!curColEmpty) {
        const nextPageMax = colIdx + 1 < columns ? pageHeight(pageIdx) : opts.otherPageHeight;
        if (fullHeight <= nextPageMax + 0.5) {
          // Move whole card to next column so it stays intact (unless current column still has > 55% free AND card is huge)
          const curRem = remaining(pageIdx, colIdx);
          if (curRem < pageHeight(pageIdx) * 0.65 || totalBlocks <= 4) {
            ensureNextCol();
            pushItem(pageIdx, colIdx, { card, startBlock: 0, endBlock: totalBlocks, isContinuation: false, colorIdx: assignedColorIdx }, fullHeight);
            continue;
          }
        }
      }
    }

    // Split card across columns along atomic block boundaries
    if (totalBlocks === 0) {
      if (remaining(pageIdx, colIdx) < fullHeight && pages[pageIdx].columns[colIdx].items.length > 0) {
        ensureNextCol();
      }
      pushItem(pageIdx, colIdx, { card, startBlock: 0, endBlock: 0, isContinuation: false, colorIdx: assignedColorIdx }, fullHeight);
      continue;
    }

    const parts = measurer.measureCardParts(card);
    let bIdx = 0;
    let isCont = false;
    let guard = 0;

    while (bIdx < totalBlocks && guard++ < 500) {
      const chrome = isCont ? parts.contChrome : parts.chrome;
      let rem = remaining(pageIdx, colIdx);
      const colEmpty = pages[pageIdx].columns[colIdx].items.length === 0;
      const minNeeded = chrome + (parts.blocks[bIdx] || 0);

      // If even chrome + first block doesn't fit in a non-empty column, move to next column
      if (!colEmpty && rem < minNeeded + (card.blocks[bIdx]?.keepWithNext ? (parts.blocks[bIdx + 1] || 0) : 0)) {
        ensureNextCol();
        continue;
      }

      let used = chrome;
      let end = bIdx;
      while (end < totalBlocks) {
        const bh = parts.blocks[end] || 0;
        if (end > bIdx && used + bh > rem + 0.5) break;
        used += bh;
        end++;
      }

      // Avoid stranding a subheading (keepWithNext) as the sole trailing block of a chunk
      if (end > bIdx + 1 && end < totalBlocks && card.blocks[end - 1]?.keepWithNext) {
        used -= parts.blocks[end - 1] || 0;
        end--;
      }

      // Ensure forward progress even if a single block exceeds the full column height
      if (end === bIdx) {
        used = chrome + (parts.blocks[bIdx] || 0);
        end = bIdx + 1;
      }

      pushItem(pageIdx, colIdx, {
        card,
        startBlock: bIdx,
        endBlock: end,
        isContinuation: isCont,
        colorIdx: assignedColorIdx,
      }, used);

      bIdx = end;
      isCont = true;
      if (bIdx < totalBlocks) {
        ensureNextCol();
      }
    }
  }

  // Trim trailing completely empty page (keep at least 1 page)
  while (pages.length > 1 && pages[pages.length - 1].columns.every((c) => c.items.length === 0)) {
    pages.pop();
  }

  // Compute fill metrics across used columns
  let totalUsed = 0;
  let totalCapacity = 0;
  let maxColumnOverflow = 0;
  for (let p = 0; p < pages.length; p++) {
    const cap = pageHeight(p);
    for (let c = 0; c < columns; c++) {
      const u = pages[p].columns[c].usedHeight;
      totalUsed += Math.min(u, cap);
      totalCapacity += cap;
      if (u > cap + 1) maxColumnOverflow = Math.max(maxColumnOverflow, u - cap);
    }
  }

  return {
    pages,
    pageCount: pages.length,
    fillRatio: totalCapacity > 0 ? totalUsed / totalCapacity : 0,
    totalUsed,
    totalCapacity,
    hasTallBlockOverflow: maxColumnOverflow > 1,
    maxColumnOverflow,
  };
}

/**
 * Finds the largest readable font size (and optionally best column count)
 * that fits all cards inside `targetPages`.
 *
 * @param {Object} opts
 * @param {number} opts.targetPages
 * @param {number[]} opts.candidateColumns
 * @param {number} opts.minPt
 * @param {number} opts.maxPt
 * @param {number} opts.precisionPt
 * @param {function(columns, fontSizePt): { pageCount: number, fillRatio: number, hasTallBlockOverflow: boolean }} evaluate
 */
export function findBestAutoFit(opts, evaluate) {
  const target = Math.max(1, opts.targetPages || 1);
  const minPt = opts.minPt ?? 4.0;
  const maxPt = opts.maxPt ?? 11.5;
  const precision = opts.precisionPt ?? 0.1;
  const colsList = opts.candidateColumns && opts.candidateColumns.length ? opts.candidateColumns : [3];

  let best = null;
  let fallback = null;

  for (const cols of colsList) {
    // Check if even minPt fits
    const lowRes = evaluate(cols, minPt);
    const lowFits = lowRes.pageCount <= target && !lowRes.hasTallBlockOverflow && !lowRes.hasHorizontalOverflow;
    if (!lowFits) {
      const lowPenalty = (lowRes.pageCount - target) * 10000 + (lowRes.maxHorizOverflowPx || 0) * 50 + (lowRes.hasTallBlockOverflow ? 5000 : 0);
      if (!fallback || lowPenalty < fallback.penalty) {
        fallback = { columns: cols, fontSizePt: minPt, fits: false, penalty: lowPenalty, ...lowRes };
      }
      continue;
    }

    let lo = minPt;
    let hi = maxPt;
    let bestPt = minPt;
    let bestRes = lowRes;

    // Quick check at maxPt first
    const hiRes = evaluate(cols, maxPt);
    if (hiRes.pageCount <= target && !hiRes.hasTallBlockOverflow && !hiRes.hasHorizontalOverflow) {
      bestPt = maxPt;
      bestRes = hiRes;
    } else {
      for (let iter = 0; iter < 15 && hi - lo > precision; iter++) {
        const mid = Math.round(((lo + hi) / 2) * 100) / 100;
        const res = evaluate(cols, mid);
        if (res.pageCount <= target && !res.hasTallBlockOverflow && !res.hasHorizontalOverflow) {
          bestPt = mid;
          bestRes = res;
          lo = mid;
        } else {
          hi = mid;
        }
      }
    }

    // Round down cleanly to 0.05pt so rounding never pushes content over
    const safePt = Math.floor(bestPt * 20) / 20;
    const score = safePt + bestRes.fillRatio * 0.08;
    if (!best || score > best.score) {
      best = { columns: cols, fontSizePt: Math.max(minPt, safePt), fits: true, score, ...bestRes };
    }
  }

  return best || fallback || { columns: colsList[0], fontSizePt: minPt, fits: false, pageCount: target + 1, fillRatio: 1 };
}
