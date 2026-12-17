// GFM Markdown -> Structured FolioSheet Section Cards + Safe HTML + Native MathML.

import { renderLatex, escapeXml } from './latex-mathml.js';
import { highlightCode } from './highlight.js';

const COLOR_ALIASES = {
  blue: 'blue',
  emerald: 'emerald', green: 'emerald',
  amber: 'amber', yellow: 'amber', orange: 'amber',
  rose: 'rose', red: 'rose', pink: 'rose',
  violet: 'violet', purple: 'violet', indigo: 'violet',
  teal: 'teal', cyan: 'teal',
  slate: 'slate', gray: 'slate', grey: 'slate', black: 'slate',
};

const CALLOUT_META = {
  thm:  { cls: 'co-thm',  label: 'Theorem' },
  def:  { cls: 'co-def',  label: 'Def' },
  tip:  { cls: 'co-tip',  label: 'Tip' },
  warn: { cls: 'co-warn', label: 'Trap' },
  ex:   { cls: 'co-ex',   label: 'Example' },
  note: { cls: 'co-note', label: 'Note' },
  key:  { cls: 'co-key',  label: 'Key' },
};

function sanitizeUrl(raw, allowDataImage = false) {
  const s = String(raw || '').trim();
  if (!s) return '';
  if (allowDataImage && /^data:image\/(png|jpeg|jpg|webp|gif|svg\+xml);base64,[A-Za-z0-9+/=\s]+$/i.test(s)) {
    return s.replace(/\s+/g, '');
  }
  if (/^https?:\/\//i.test(s) || /^\.{0,2}\//.test(s)) {
    return s.replace(/["'<>]/g, '');
  }
  return '';
}

function renderInline(raw, stats) {
  if (!raw) return '';
  const slots = [];
  const hold = (html) => {
    const id = slots.length;
    slots.push(html);
    return `\uE010${id}\uE011`;
  };

  let s = String(raw);

  // 1. Inline code spans
  s = s.replace(/`([^`\n]+)`/g, (_, code) => hold(`<code>${escapeXml(code)}</code>`));

  // 2. Inline image syntax ![alt|width](url)
  s = s.replace(/!\[([^\]]*)\]\(([^)\s]+(?:\s+"[^"]*")?)\)/g, (_, altRaw, targetRaw) => {
    const urlPart = targetRaw.replace(/\s+"[^"]*"$/, '');
    const safe = sanitizeUrl(urlPart, true);
    if (!safe) return escapeXml(altRaw);
    const [alt, widthHint] = altRaw.split('|');
    let style = '';
    if (widthHint) {
      const w = widthHint.trim();
      if (/^\d{1,3}%$/.test(w)) style = ` style="width:${w}"`;
      else if (/^\d{1,4}px$/.test(w)) style = ` style="max-width:${w}"`;
    }
    return hold(`<img class="sheet-img" src="${safe}" alt="${escapeXml((alt || '').trim())}"${style}>`);
  });

  // 3. Inline LaTeX \( ... \)
  s = s.replace(/\\\(([\s\S]*?)\\\)/g, (_, tex) => {
    stats.formulas++;
    const res = renderLatex(tex, false);
    if (res.errors.length) stats.mathErrors.push({ tex, errors: res.errors });
    return hold(`<span class="math-inline">${res.html}</span>`);
  });

  // 4. Inline LaTeX $ ... $ (Pandoc-style boundary checks + avoid plain currency)
  // Protect escaped \$
  s = s.replace(/\\\$/g, () => hold('$'));
  let out = '';
  let i = 0;
  while (i < s.length) {
    if (s[i] === '$' && s[i + 1] !== '$' && s[i + 1] !== ' ' && s[i + 1] !== '\t' && s[i + 1] !== undefined) {
      let j = i + 1;
      let found = -1;
      while (j < s.length) {
        if (s[j] === '\\') { j += 2; continue; }
        if (s[j] === '$' && s[j + 1] !== '$' && s[j - 1] !== ' ' && s[j - 1] !== '\t') {
          found = j;
          break;
        }
        j++;
      }
      if (found !== -1) {
        const candidate = s.slice(i + 1, found);
        // Reject obvious currency pair like "$20 and $30"
        const looksLikeCurrency = /^\d[\d,.]*\s+(and|or|to|per|\/|-|–|for|vs)\b/i.test(candidate);
        if (!looksLikeCurrency && !candidate.includes('\n')) {
          stats.formulas++;
          const res = renderLatex(candidate, false);
          if (res.errors.length) stats.mathErrors.push({ tex: candidate, errors: res.errors });
          out += hold(`<span class="math-inline">${res.html}</span>`);
          i = found + 1;
          continue;
        }
      }
    }
    out += s[i++];
  }
  s = out;

  // 5. Links [text](url)
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, url) => {
    const safe = sanitizeUrl(url, false);
    if (!safe) return escapeXml(label);
    return hold(`<a href="${escapeXml(safe)}" target="_blank" rel="noopener noreferrer">${escapeXml(label)}</a>`);
  });

  // 6. Escape remaining raw HTML (and preserve Markdown backslash escapes like \*)
  s = s.replace(/\\([*_~#[\]|])/g, (_, ch) => hold(escapeXml(ch)));
  s = escapeXml(s);

  // 7. Inline emphasis
  s = s.replace(/\*\*\*([^*\n]+)\*\*\*/g, '<strong><em>$1</em></strong>');
  s = s.replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/__([^_\n]+)__/g, '<strong>$1</strong>');
  s = s.replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
  s = s.replace(/(^|[\s(])_([^_\n]+)_(?=[\s).,;:!?]|$)/g, '$1<em>$2</em>');
  s = s.replace(/~~([^~\n]+)~~/g, '<del>$1</del>');
  s = s.replace(/==([^=\n]+)==/g, '<mark>$1</mark>');

  // 8. Restore held tokens
  s = s.replace(/\uE010(\d+)\uE011/g, (_, idx) => slots[Number(idx)]);
  return s;
}

function splitTableRow(line) {
  let s = line.trim();
  if (s.startsWith('|')) s = s.slice(1);
  if (s.endsWith('|') && !s.endsWith('\\|')) s = s.slice(0, -1);
  const cells = [];
  let cur = '';
  let inMath = false;
  let inCode = false;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === '\\' && s[i + 1] === '|') { cur += '|'; i++; continue; }
    if (ch === '`') inCode = !inCode;
    else if (ch === '$' && !inCode) inMath = !inMath;
    if (ch === '|' && !inMath && !inCode) {
      cells.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  cells.push(cur.trim());
  return cells;
}

function isTableSeparator(line) {
  return /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)+\|?\s*$/.test(line) ||
         /^\s*\|\s*:?-{2,}:?\s*\|\s*$/.test(line);
}

function parseTableAlign(line) {
  return splitTableRow(line).map((cell) => {
    const c = cell.trim();
    const left = c.startsWith(':');
    const right = c.endsWith(':');
    if (left && right) return 'center';
    if (right) return 'right';
    return 'left';
  });
}

function parseHeadingTags(rawTitle) {
  let title = rawTitle.trim();
  let color = null;
  let hidden = false;
  title = title.replace(/\s*\[([a-zA-Z]+)\]\s*/g, (m, tag) => {
    const low = tag.toLowerCase();
    if (low === 'hide' || low === 'hidden' || low === 'mute') {
      hidden = true;
      return ' ';
    }
    if (COLOR_ALIASES[low]) {
      color = COLOR_ALIASES[low];
      return ' ';
    }
    return m;
  });
  return { title: title.trim(), color, hidden };
}

function parseBlocks(lines, startOffset, stats) {
  const blocks = [];
  let i = 0;
  const n = lines.length;

  while (i < n) {
    const line = lines[i];
    const trimmed = line.trim();
    const absLine = startOffset + i;

    if (!trimmed) { i++; continue; }

    // Horizontal rule inside card
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
      blocks.push({ type: 'hr', line: absLine, html: '<hr class="card-hr">' });
      i++;
      continue;
    }

    // Fenced code block
    const fenceMatch = trimmed.match(/^(```+|~~~+)(.*)$/);
    if (fenceMatch) {
      const marker = fenceMatch[1][0];
      const len = fenceMatch[1].length;
      const lang = fenceMatch[2].trim();
      const codeLines = [];
      i++;
      while (i < n) {
        const closeRe = new RegExp(`^\\s*${marker === '`' ? '`' : '~'}{${len},}\\s*$`);
        if (closeRe.test(lines[i])) { i++; break; }
        codeLines.push(lines[i]);
        i++;
      }
      const code = codeLines.join('\n');
      const langBadge = lang ? `<span class="code-lang">${escapeXml(lang)}</span>` : '';
      blocks.push({
        type: 'code',
        line: absLine,
        html: `<div class="code-wrap">${langBadge}<pre><code>${highlightCode(code, lang)}</code></pre></div>`,
      });
      continue;
    }

    // Display math $$ ... $$ or \[ ... \]
    if (trimmed.startsWith('$$')) {
      let tex = '';
      if (trimmed.length > 2 && trimmed.endsWith('$$') && trimmed.slice(2, -2).trim().length > 0) {
        tex = trimmed.slice(2, -2).trim();
        i++;
      } else {
        const rest = trimmed.slice(2);
        const mathLines = rest ? [rest] : [];
        i++;
        while (i < n) {
          const cur = lines[i].trim();
          if (cur.endsWith('$$')) {
            const before = cur.slice(0, -2);
            if (before) mathLines.push(before);
            i++;
            break;
          }
          mathLines.push(lines[i]);
          i++;
        }
        tex = mathLines.join('\n').trim();
      }
      stats.formulas++;
      const res = renderLatex(tex, true);
      if (res.errors.length) stats.mathErrors.push({ tex, errors: res.errors });
      blocks.push({ type: 'math', line: absLine, html: `<div class="math-block">${res.html}</div>` });
      continue;
    }

    if (trimmed.startsWith('\\[')) {
      let tex = '';
      if (trimmed.endsWith('\\]') && trimmed.length > 4) {
        tex = trimmed.slice(2, -2).trim();
        i++;
      } else {
        const rest = trimmed.slice(2);
        const mathLines = rest ? [rest] : [];
        i++;
        while (i < n) {
          const cur = lines[i].trim();
          if (cur.endsWith('\\]')) {
            const before = cur.slice(0, -2);
            if (before) mathLines.push(before);
            i++;
            break;
          }
          mathLines.push(lines[i]);
          i++;
        }
        tex = mathLines.join('\n').trim();
      }
      stats.formulas++;
      const res = renderLatex(tex, true);
      if (res.errors.length) stats.mathErrors.push({ tex, errors: res.errors });
      blocks.push({ type: 'math', line: absLine, html: `<div class="math-block">${res.html}</div>` });
      continue;
    }

    // Subheadings ### / ####
    const subMatch = trimmed.match(/^(#{3,6})\s+(.+)$/);
    if (subMatch) {
      const level = Math.min(4, subMatch[1].length);
      blocks.push({
        type: 'subhead',
        line: absLine,
        keepWithNext: true,
        html: `<h${level} class="card-h${level}">${renderInline(subMatch[2], stats)}</h${level}>`,
      });
      i++;
      continue;
    }

    // Blockquote / Callout
    if (trimmed.startsWith('>')) {
      const qLines = [];
      while (i < n && lines[i].trim().startsWith('>')) {
        qLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      const first = qLines[0] || '';
      const coMatch = first.match(/^\[!([a-zA-Z]+)\]\s*(.*)$/);
      if (coMatch) {
        const kind = coMatch[1].toLowerCase();
        const meta = CALLOUT_META[kind] || CALLOUT_META.note;
        const customTitle = coMatch[2].trim();
        const bodyLines = qLines.slice(1);
        const label = customTitle ? `${meta.label}: ${renderInline(customTitle, stats)}` : meta.label;
        const bodyHtml = bodyLines.length
          ? `<div class="co-body">${bodyLines.map((l) => renderInline(l, stats)).join('<br>')}</div>`
          : '';
        blocks.push({
          type: 'callout',
          line: absLine,
          html: `<div class="callout ${meta.cls}"><div class="co-title">${label}</div>${bodyHtml}</div>`,
        });
      } else {
        blocks.push({
          type: 'quote',
          line: absLine,
          html: `<blockquote class="card-quote">${qLines.map((l) => renderInline(l, stats)).join('<br>')}</blockquote>`,
        });
      }
      continue;
    }

    // GFM Table
    if (i + 1 < n && trimmed.includes('|') && isTableSeparator(lines[i + 1])) {
      const headers = splitTableRow(trimmed);
      const aligns = parseTableAlign(lines[i + 1]);
      const rows = [];
      i += 2;
      while (i < n && lines[i].trim() && lines[i].includes('|')) {
        rows.push(splitTableRow(lines[i]));
        i++;
      }
      const thead = `<thead><tr>${headers.map((h, idx) => `<th style="text-align:${aligns[idx] || 'left'}">${renderInline(h, stats)}</th>`).join('')}</tr></thead>`;
      const tbody = `<tbody>${rows.map((r) => `<tr>${headers.map((_, idx) => `<td style="text-align:${aligns[idx] || 'left'}">${renderInline(r[idx] || '', stats)}</td>`).join('')}</tr>`).join('')}</tbody>`;
      blocks.push({
        type: 'table',
        line: absLine,
        html: `<div class="tbl-wrap"><table class="card-tbl">${thead}${tbody}</table></div>`,
      });
      continue;
    }

    // List item (emitted individually so paginator can split long lists across columns cleanly)
    const ulMatch = line.match(/^(\s*)([-*+])\s+(.+)$/);
    const olMatch = line.match(/^(\s*)(\d+)[.)]\s+(.+)$/);
    if (ulMatch || olMatch) {
      const m = ulMatch || olMatch;
      const ordered = !!olMatch;
      const indent = Math.floor(m[1].replace(/\t/g, '  ').length / 2);
      const content = m[3];
      const num = ordered ? Number(m[2]) : 0;
      const subClass = indent > 0 ? ' is-nested' : '';
      const marker = ordered ? `<span class="li-num">${num}.</span>` : '<span class="li-dot">•</span>';
      blocks.push({
        type: 'li',
        ordered,
        indent,
        line: absLine,
        html: `<div class="card-li${subClass}">${marker}<div class="li-txt">${renderInline(content, stats)}</div></div>`,
      });
      i++;
      continue;
    }

    // Standalone image
    if (/^!\[[^\]]*\]\([^)]+\)$/.test(trimmed)) {
      blocks.push({
        type: 'image',
        line: absLine,
        html: `<div class="card-fig">${renderInline(trimmed, stats)}</div>`,
      });
      i++;
      continue;
    }

    // Paragraph (absorb plain continuation lines)
    const pLines = [trimmed];
    i++;
    while (i < n) {
      const nxt = lines[i].trim();
      if (!nxt) break;
      if (/^(#{1,6}\s|```|~~~|\$\$|\\\[|>|[-*+]\s|\d+[.)]\s|(-{3,}|\*{3,}|_{3,})$)/.test(nxt)) break;
      if (i + 1 < n && nxt.includes('|') && isTableSeparator(lines[i + 1])) break;
      pLines.push(nxt);
      i++;
    }
    blocks.push({
      type: 'p',
      line: absLine,
      html: `<p class="card-p">${pLines.map((l) => renderInline(l, stats)).join(' ')}</p>`,
    });
  }

  return blocks;
}

export function parseDocument(markdown) {
  const src = String(markdown ?? '').replace(/\r\n?/g, '\n');
  const lines = src.split('\n');
  const stats = { words: 0, chars: src.length, formulas: 0, cards: 0, visibleCards: 0, mathErrors: [] };

  let title = '';
  let subtitle = '';
  let contentStart = 0;

  // Scan optional leading H1 + subtitle
  let k = 0;
  while (k < lines.length && !lines[k].trim()) k++;
  if (k < lines.length && /^#\s+/.test(lines[k].trim())) {
    title = lines[k].trim().replace(/^#\s+/, '').trim();
    k++;
    while (k < lines.length && !lines[k].trim()) k++;
    if (k < lines.length) {
      const nxt = lines[k].trim();
      if (/^>\s*[^[]/.test(nxt)) {
        subtitle = nxt.replace(/^>\s*/, '').trim();
        k++;
      } else if (/^\*[^*]+\*$/.test(nxt) || /^_[^_]+_$/.test(nxt)) {
        subtitle = nxt.slice(1, -1).trim();
        k++;
      }
    }
    contentStart = k;
  }

  const cards = [];
  let curTitle = null;
  let curColor = null;
  let curHidden = false;
  let curStart = contentStart;
  let curLines = [];
  let cardCounter = 0;

  const flush = (endLine) => {
    if (curTitle === null && curLines.every((l) => !l.trim())) {
      curLines = [];
      return;
    }
    const blocks = parseBlocks(curLines, curStart, stats);
    if (curTitle === null && blocks.length === 0) return;
    cards.push({
      id: `card-${cardCounter++}`,
      title: curTitle ?? '',
      titleHtml: curTitle ? renderInline(curTitle, stats) : '',
      color: curColor,
      hidden: curHidden,
      startLine: curStart,
      endLine,
      blocks,
      isPageBreak: false,
      isColBreak: false,
    });
    curLines = [];
  };

  let inFence = false;
  for (let i = contentStart; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();
    if (/^(```|~~~)/.test(trimmed)) {
      inFence = !inFence;
      curLines.push(line);
      continue;
    }
    if (!inFence) {
      if (/^(---\s*page\s*---|\\pagebreak|<!--\s*pagebreak\s*-->)$/i.test(trimmed)) {
        flush(i - 1);
        cards.push({ id: `brk-${cardCounter++}`, isPageBreak: true, isColBreak: false, startLine: i, endLine: i, title: '', blocks: [], hidden: false });
        curTitle = null; curColor = null; curHidden = false; curStart = i + 1;
        continue;
      }
      if (/^(---\s*col\s*---|\\columnbreak|<!--\s*colbreak\s*-->)$/i.test(trimmed)) {
        flush(i - 1);
        cards.push({ id: `brk-${cardCounter++}`, isPageBreak: false, isColBreak: true, startLine: i, endLine: i, title: '', blocks: [], hidden: false });
        curTitle = null; curColor = null; curHidden = false; curStart = i + 1;
        continue;
      }
      const h2 = trimmed.match(/^##\s+(.+)$/);
      if (h2) {
        flush(i - 1);
        const parsed = parseHeadingTags(h2[1]);
        curTitle = parsed.title;
        curColor = parsed.color;
        curHidden = parsed.hidden;
        curStart = i;
        continue;
      }
    }
    curLines.push(line);
  }
  flush(lines.length - 1);

  const plainWords = src.replace(/!\[[^\]]*\]\(data:[^)]+\)/g, '').replace(/[#*`$>|\[\]()]/g, ' ').trim();
  stats.words = plainWords ? plainWords.split(/\s+/).length : 0;
  const realCards = cards.filter((c) => !c.isPageBreak && !c.isColBreak);
  stats.cards = realCards.length;
  stats.visibleCards = realCards.filter((c) => !c.hidden).length;

  return {
    title,
    titleHtml: title ? renderInline(title, { formulas: 0, mathErrors: [] }) : '',
    subtitle,
    subtitleHtml: subtitle ? renderInline(subtitle, { formulas: 0, mathErrors: [] }) : '',
    cards,
    stats,
  };
}

// Reorder, toggle hidden, or update color tag of a card directly inside raw Markdown.
export function toggleCardHiddenInMarkdown(markdown, cardId) {
  const doc = parseDocument(markdown);
  const card = doc.cards.find((c) => c.id === cardId && !c.isPageBreak && !c.isColBreak);
  if (!card) return markdown;
  const lines = markdown.replace(/\r\n?/g, '\n').split('\n');
  const line = lines[card.startLine] || '';
  if (!/^##\s+/.test(line.trim())) return markdown;
  if (/\[(?:hide|hidden|mute)\]/i.test(line)) {
    lines[card.startLine] = line.replace(/\s*\[(?:hide|hidden|mute)\]/ig, '');
  } else {
    lines[card.startLine] = `${line.trimEnd()} [hide]`;
  }
  return lines.join('\n');
}

export function setCardColorInMarkdown(markdown, cardId, color) {
  const doc = parseDocument(markdown);
  const card = doc.cards.find((c) => c.id === cardId && !c.isPageBreak && !c.isColBreak);
  if (!card) return markdown;
  const lines = markdown.replace(/\r\n?/g, '\n').split('\n');
  const line = lines[card.startLine] || '';
  if (!/^##\s+/.test(line.trim())) return markdown;
  const colorRe = new RegExp(`\\s*\\[(?:${Object.keys(COLOR_ALIASES).join('|')})\\]`, 'ig');
  const cleaned = line.replace(colorRe, '').trimEnd();
  lines[card.startLine] = color ? `${cleaned} [${color}]` : cleaned;
  return lines.join('\n');
}

export function moveCardInMarkdown(markdown, cardId, direction) {
  const doc = parseDocument(markdown);
  const realCards = doc.cards.filter((c) => !c.isPageBreak && !c.isColBreak && c.title);
  const idx = realCards.findIndex((c) => c.id === cardId);
  const targetIdx = idx + direction;
  if (idx === -1 || targetIdx < 0 || targetIdx >= realCards.length) return markdown;

  const lines = markdown.replace(/\r\n?/g, '\n').split('\n');
  const a = realCards[Math.min(idx, targetIdx)];
  const b = realCards[Math.max(idx, targetIdx)];
  // Only swap cleanly if adjacent in document (no break between them)
  if (a.endLine + 1 !== b.startLine) return markdown;
  const sliceA = lines.slice(a.startLine, a.endLine + 1);
  const sliceB = lines.slice(b.startLine, b.endLine + 1);
  const next = [
    ...lines.slice(0, a.startLine),
    ...sliceB,
    ...sliceA,
    ...lines.slice(b.endLine + 1),
  ];
  return next.join('\n');
}
