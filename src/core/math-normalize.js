// Normalizes pasted AI outputs (ChatGPT, Claude, Gemini, Obsidian, Notion)
// while leaving fenced/inline code blocks and normal currency amounts untouched.

export function normalizePastedMarkdown(input) {
  const raw = String(input ?? '').replace(/\r\n?/g, '\n');
  let mathConverted = 0;
  let cleaned = false;

  // Strip stray zero-width characters commonly copied from web UIs
  const stripped = raw.replace(/[\u200B\u200C\u200D\uFEFF]/g, '');
  if (stripped !== raw) cleaned = true;

  // Protect fenced code blocks and inline code spans
  const fences = [];
  let text = stripped.replace(/(```[\s\S]*?```|~~~[\s\S]*?~~~)/g, (m) => {
    const id = fences.length;
    fences.push(m);
    return `\uE000FENCE${id}\uE001`;
  });

  const inlines = [];
  text = text.replace(/(`+[^`\n]*?`+)/g, (m) => {
    const id = inlines.length;
    inlines.push(m);
    return `\uE000CODE${id}\uE001`;
  });

  // Convert display math \[ ... \] -> $$ ... $$
  text = text.replace(/\\\[([\s\S]*?)\\\]/g, (_, inner) => {
    mathConverted++;
    const trimmed = inner.trim();
    return `\n$$\n${trimmed}\n$$\n`;
  });

  // Convert inline math \( ... \) -> $ ... $
  text = text.replace(/\\\(([\s\S]*?)\\\)/g, (_, inner) => {
    mathConverted++;
    const trimmed = inner.trim();
    return `$${trimmed}$`;
  });

  // Normalize bare indented $$ delimiters and single-line display equations wrapped with spaces
  text = text.replace(/^[ \t]+\$\$([ \t]*)$/gm, (_, tail) => {
    cleaned = true;
    return `$$${tail}`;
  });

  // Normalize Windows-style / Notion smart quotes only when around math? Leave prose intact.
  // Collapse 3+ blank lines to 2
  const collapsed = text.replace(/\n{3,}/g, '\n\n');
  if (collapsed !== text) cleaned = true;
  text = collapsed;

  // Restore inline code and fenced blocks
  text = text.replace(/\uE000CODE(\d+)\uE001/g, (_, i) => inlines[Number(i)]);
  text = text.replace(/\uE000FENCE(\d+)\uE001/g, (_, i) => fences[Number(i)]);

  return { text, mathConverted, changed: mathConverted > 0 || cleaned };
}
