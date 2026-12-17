import test from 'node:test';
import assert from 'node:assert/strict';

import { TEMPLATES } from '../src/data/templates.js';
import { AI_PROMPTS } from '../src/data/prompts.js';
import { parseDocument } from '../src/core/markdown.js';
import { exportToLatex } from '../src/core/exporter-tex.js';
import { DEFAULT_SETTINGS, PAPER_SIZES, THEMES } from '../src/core/paper.js';

test('all 19 templates (18 starter + blank) parse with ZERO LaTeX errors and valid settings', () => {
  assert.ok(TEMPLATES.length >= 18, `Expected >= 18 templates, got ${TEMPLATES.length}`);
  const ids = new Set();
  for (const tpl of TEMPLATES) {
    assert.ok(!ids.has(tpl.id), `Duplicate template id: ${tpl.id}`);
    ids.add(tpl.id);
    assert.ok(PAPER_SIZES[tpl.settings.paper], `Invalid paper in ${tpl.id}: ${tpl.settings.paper}`);
    assert.ok(THEMES.some((t) => t.id === tpl.settings.theme), `Invalid theme in ${tpl.id}: ${tpl.settings.theme}`);

    const doc = parseDocument(tpl.markdown);
    assert.ok(doc.stats.cards >= 3, `${tpl.id} should have at least 3 cards, got ${doc.stats.cards}`);
    assert.equal(
      doc.stats.mathErrors.length,
      0,
      `Math errors in template "${tpl.id}":\n` + doc.stats.mathErrors.map((e) => `  - ${e.errors.join(', ')} :: ${e.tex}`).join('\n')
    );

    // Ensure no raw unparsed \frac or \sum leaked outside <math> tags or <code> tags
    for (const card of doc.cards) {
      for (const blk of card.blocks) {
        if (blk.type === 'code') continue;
        const stripped = blk.html.replace(/<math[\s\S]*?<\/math>/g, '').replace(/<code[\s\S]*?<\/code>/g, '');
        assert.ok(!/\\(frac|sum|int|begin|quad|mathbb|mathcal)\b/.test(stripped),
          `Leaked LaTeX command in ${tpl.id} (${card.title}): ${stripped}`);
      }
    }

    // Ensure .tex export works cleanly
    const tex = exportToLatex(tpl.markdown, { ...DEFAULT_SETTINGS, ...tpl.settings }, tpl.title);
    assert.ok(tex.includes('\\begin{document}') && tex.includes('\\end{document}'));
  }
});

test('all 8 AI prompts are non-empty and bilingual-labeled', () => {
  assert.equal(AI_PROMPTS.length, 8);
  for (const p of AI_PROMPTS) {
    assert.ok(p.titleEn && p.titleZh && p.prompt.length > 120, `Incomplete prompt: ${p.id}`);
  }
});
