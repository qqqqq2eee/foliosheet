import test from 'node:test';
import assert from 'node:assert/strict';

import { renderLatex } from '../src/core/latex-mathml.js';
import { normalizePastedMarkdown } from '../src/core/math-normalize.js';
import { parseDocument, toggleCardHiddenInMarkdown, setCardColorInMarkdown, moveCardInMarkdown } from '../src/core/markdown.js';
import { paginateCards, findBestAutoFit } from '../src/core/paginator.js';
import { exportToLatex } from '../src/core/exporter-tex.js';
import { getPageDimensions, DEFAULT_SETTINGS } from '../src/core/paper.js';

test('LaTeX -> MathML handles fractions, roots, scripts, integrals, Greek, matrices, cases, text', () => {
  const cases = [
    String.raw`E = mc^2`,
    String.raw`\frac{-b \pm \sqrt{b^2 - 4ac}}{2a}`,
    String.raw`\sqrt[3]{x^2 + 1}`,
    String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`,
    String.raw`\sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{\pi^2}{6}`,
    String.raw`\lim_{x \to 0} \frac{\sin x}{x} = 1`,
    String.raw`\binom{n}{k} = \frac{n!}{k!(n-k)!}`,
    String.raw`\begin{pmatrix} a & b \\ c & d \end{pmatrix}^{-1} = \frac{1}{ad-bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}`,
    String.raw`f(x) = \begin{cases} x^2 & \text{if } x \ge 0 \\ -x & \text{otherwise} \end{cases}`,
    String.raw`\mathbb{E}[X] = \int_{-\infty}^{\infty} x f(x)\,\mathrm{d}x`,
    String.raw`\operatorname{softmax}(z)_i = \frac{e^{z_i}}{\sum_j e^{z_j}}`,
    String.raw`\left. \frac{x^3}{3} \right|_0^1`,
    String.raw`a \not\in B \land C \not\implies D`,
    String.raw`a^{p-1} \equiv 1 \pmod{p}`,
    String.raw`\vec{F} = q(\vec{E} + \vec{v} \times \vec{B})`,
    String.raw`\widehat{\beta} = (X^T X)^{-1} X^T y`,
    String.raw`\operatorname*{arg\,max}_\theta P(\theta \mid x)`,
    String.raw`\boxed{x = 42}`,
  ];
  for (const expr of cases) {
    const res = renderLatex(expr, true);
    assert.equal(res.errors.length, 0, `Errors for "${expr}": ${res.errors.join('; ')}`);
    assert.ok(res.html.startsWith('<math '), `Expected <math> wrapper for "${expr}"`);
    assert.ok(res.html.includes('</math>'));
  }
});

test('LaTeX \\text preserves internal spaces', () => {
  const res = renderLatex(String.raw`\text{if } x > 0`, false);
  assert.equal(res.errors.length, 0);
  assert.ok(res.html.includes('if&#160;'));
});

test('LaTeX escapes XSS payloads safely', () => {
  const res = renderLatex(String.raw`\text{<script>alert(1)</script>}`, false);
  assert.ok(!res.html.includes('<script>'));
  assert.ok(res.html.includes('&lt;script&gt;'));
});

test('normalizePastedMarkdown converts ChatGPT/Claude delimiters while protecting code blocks', () => {
  const input = 'Inline \\(a + b\\) and:\n\\[\n\\frac{1}{2}\n\\]\n```js\nconst s = "\\(not math\\)";\n```\nAlso `\\[nope\\]` and $20.';
  const res = normalizePastedMarkdown(input);
  assert.equal(res.mathConverted, 2);
  assert.ok(res.text.includes('Inline $a + b$'));
  assert.ok(res.text.includes('$$\n\\frac{1}{2}\n$$'));
  assert.ok(res.text.includes('"\\(not math\\)"'));
  assert.ok(res.text.includes('`\\[nope\\]`'));
  assert.ok(res.text.includes('$20'));
});

test('parseDocument extracts title, subtitle, cards, colors, hidden, tables, callouts, and strips XSS', () => {
  const md = `# Physics Final
> Fall 2026

## Kinematics [blue]
- Velocity: $v = v_0 + at$
- Price is $20 and $30 today.
- <img src=x onerror=alert(1)> [bad](javascript:alert(1))

| A | B |
| :--- | ---: |
| 1 | $x \\mid y$ |

> [!warn] Sign Trap
> Check minus signs!

## Draft [hide]
Secret

---page---

## Page 2 [rose]
$$\nF = ma\n$$`;

  const doc = parseDocument(md);
  assert.equal(doc.title, 'Physics Final');
  assert.equal(doc.subtitle, 'Fall 2026');
  assert.equal(doc.stats.cards, 3);
  assert.equal(doc.stats.visibleCards, 2);
  assert.equal(doc.stats.mathErrors.length, 0);

  const kin = doc.cards[0];
  assert.equal(kin.color, 'blue');
  assert.equal(kin.hidden, false);
  const allHtml = kin.blocks.map((b) => b.html).join('\n');
  assert.ok(!allHtml.includes('<img'));
  assert.ok(allHtml.includes('&lt;img'));
  assert.ok(!allHtml.includes('javascript:alert'));
  assert.ok(allHtml.includes('$20 and $30'));
  assert.ok(allHtml.includes('co-warn'));
  assert.ok(allHtml.includes('<table'));

  const escDoc = parseDocument('## Notes\n*\\*footnote here*');
  assert.ok(escDoc.cards[0].blocks[0].html.includes('<em>*footnote here</em>'));

  assert.equal(doc.cards[1].hidden, true);
  assert.equal(doc.cards[2].isPageBreak, true);
  assert.equal(doc.cards[3].color, 'rose');
});

test('card markdown manipulation: toggle hidden, set color, move', () => {
  const md = '## First [blue]\n- a\n## Second\n- b';
  const hidden = toggleCardHiddenInMarkdown(md, 'card-0');
  assert.ok(hidden.includes('## First [blue] [hide]'));
  const shown = toggleCardHiddenInMarkdown(hidden, 'card-0');
  assert.ok(!shown.includes('[hide]'));

  const recolored = setCardColorInMarkdown(md, 'card-0', 'rose');
  assert.ok(recolored.includes('## First [rose]'));

  const moved = moveCardInMarkdown(md, 'card-0', 1);
  assert.ok(moved.indexOf('## Second') < moved.indexOf('## First'));
});

test('paginator splits cards, respects page breaks, dense packs, and Auto-Fit maximizes font size', () => {
  const cards = [
    { id: 'c1', hidden: false, isPageBreak: false, isColBreak: false, blocks: [{}, {}, {}] },
    { id: 'c2', hidden: false, isPageBreak: false, isColBreak: false, blocks: [{}, {}, {}] },
    { id: 'brk', hidden: false, isPageBreak: true, isColBreak: false, blocks: [] },
    { id: 'c3', hidden: false, isPageBreak: false, isColBreak: false, blocks: [{}, {}, {}] },
  ];
  const res = paginateCards(cards, {
    columns: 2, firstPageHeight: 100, otherPageHeight: 100, cardGap: 4, packMode: 'sequential',
  }, {
    measureCard: () => 40,
    measureCardParts: () => ({ chrome: 10, contChrome: 10, blocks: [10, 10, 10] }),
  });
  assert.equal(res.pageCount, 2);
  assert.equal(res.pages[0].columns[0].items.length, 2);
  assert.equal(res.pages[1].columns[0].items.length, 1);

  // Auto-fit binary search
  const fit = findBestAutoFit({
    targetPages: 1, candidateColumns: [2, 3], minPt: 4, maxPt: 10, precisionPt: 0.1,
  }, (cols, pt) => {
    const capacity = cols * 100;
    const needed = pt * 35;
    return { pageCount: Math.ceil(needed / capacity), fillRatio: Math.min(1, needed / capacity), hasTallBlockOverflow: false };
  });
  assert.equal(fit.fits, true);
  assert.equal(fit.columns, 3);
  assert.ok(fit.fontSizePt >= 8.4 && fit.fontSizePt <= 8.6, `Got ${fit.fontSizePt}`);
});

test('paper dimensions & LaTeX export produce valid Overleaf document', () => {
  const cardDims = getPageDimensions({ ...DEFAULT_SETTINGS, paper: 'card35', orientation: 'landscape' });
  assert.equal(cardDims.isCard, true);
  assert.ok(Math.abs(cardDims.widthMm - 127) < 0.01);
  assert.ok(Math.abs(cardDims.heightMm - 76.2) < 0.01);

  const tex = exportToLatex('# My Sheet\n## Sec [blue]\n- Math $x^2$ and **bold**\n---page---\n## P2\nHi', DEFAULT_SETTINGS, 'My Sheet');
  assert.ok(tex.includes('\\documentclass'));
  assert.ok(tex.includes('\\begin{multicols*}{3}'));
  assert.ok(tex.includes('\\newpage'));
  assert.ok(tex.includes('\\section*{Sec}'));
  assert.ok(tex.includes('\\textbf{bold}'));
  assert.ok(!tex.includes('[blue]'));

  const texCjk = exportToLatex('# 高等数学\n## 极限\n- $\\sin x \\sim x$', DEFAULT_SETTINGS, '高数');
  assert.ok(texCjk.includes('\\usepackage{xeCJK}'));
});
