// 8 battle-tested copy-paste AI prompts for turning slides, notes, or problem sets
// into FolioSheet-ready Markdown using the buyer's existing ChatGPT / Claude / Gemini.

export const AI_PROMPTS = [
  {
    id: 'one-page-exam',
    titleEn: '1-Page Exam Sheet from Slides',
    titleZh: '课件 PDF → 单页高密度小抄',
    tagEn: 'Most Popular',
    tagZh: '最常用',
    descEn: 'Attach lecture PDFs or paste raw notes to produce a tight, high-yield 1-page sheet.',
    descZh: '上传课件 PDF 或粘贴课堂笔记，生成直接可粘贴的 1 页考前小抄。',
    prompt: `Convert the attached lecture notes/slides into an ultra-dense, exam-ready 1-page cheat sheet formatted strictly in Markdown for FolioSheet.

Rules:
1. Start with \`# <Course Name> — Exam Cheat Sheet\` and a 1-line subtitle \`> <Scope / Topics>\`.
2. Group into 8–14 concise cards using \`## Card Title [color]\` where color cycles among: blue, emerald, amber, rose, violet, teal.
3. Prioritize formulas, theorems, boundary conditions, decision rules, and common exam traps. Cut filler prose, history, and repetition.
4. Use LaTeX math: \`$...$\` for inline and \`$$...$$\` for key display equations. Never wrap currency like $20 in math.
5. Use compact bullet points, tiny Markdown tables for comparisons, and \`> [!warn] ...\` callouts for common mistakes or sign traps.
6. Keep total length around 550–800 words so it prints comfortably on 1 landscape Letter/A4 page in 3 columns.
7. Output ONLY the raw Markdown inside a single code block (no intro or outro).`,
  },
  {
    id: 'two-page-final',
    titleEn: '2-Page Front & Back Final Review',
    titleZh: '期末复习 → 正反双面 2 页小抄',
    tagEn: 'Finals',
    tagZh: '期末',
    descEn: 'Covers a full semester cleanly split across Page 1 (core) and Page 2 (advanced/examples).',
    descZh: '覆盖整学期内容，用 ---page--- 自动切分正面与背面。',
    prompt: `Create a comprehensive 2-page (front & back) final exam cheat sheet from the material below, formatted strictly for FolioSheet.

Rules:
1. Start with \`# <Course> Final Cheat Sheet\` and \`> Full Semester Review · Front & Back\`.
2. Use \`## Topic [color]\` cards (colors: blue, emerald, amber, rose, violet, teal).
3. Put foundational definitions, formulas, and first-half topics on Page 1. Insert \`---page---\` on its own line, then put second-half topics, edge cases, and 2–3 tiny worked-pattern templates on Page 2.
4. Use \`$...$\` / \`$$...$$\` LaTeX for all math, compact tables for comparing methods/tests, and \`> [!thm]\`, \`> [!tip]\`, \`> [!warn]\` callouts.
5. Target 1,200–1,600 words total. Every bullet should be <= 2 lines.
6. Output ONLY the raw Markdown.`,
  },
  {
    id: 'index-card-3x5',
    titleEn: '3×5″ Index Card (Micro-Dense)',
    titleZh: '3×5 索引卡（极限精简公式）',
    tagEn: 'Index Card',
    tagZh: '索引卡',
    descEn: 'Ruthlessly stripped to bare equations, constants, and 3-word triggers for tiny index cards.',
    descZh: '只留核心公式、常数与 3 词触发提示，专为 3×5 / 4×6 英寸小卡片优化。',
    prompt: `Distill the notes below for a 3x5-inch front-and-back index card (FolioSheet Markdown). Space is extremely tight.

Rules:
1. No \`#\` title header (saves vertical space). Use short 2–3 word \`## Title\` cards (4–6 cards per side).
2. NO full sentences. Use symbols, arrows (→, ⇔), abbreviations, and exact LaTeX equations (\`$...$\` and compact \`$$...$$\`).
3. Include only formulas/constants that are easy to forget or confuse during an exam; drop trivial basics.
4. Split Front and Back with \`---page---\`. Keep total under 300 words across both sides.
5. Output ONLY raw Markdown.`,
  },
  {
    id: 'cs-algorithms',
    titleEn: 'CS / Coding & Algorithms Sheet',
    titleZh: 'CS / 算法与代码模板小抄',
    tagEn: 'CS',
    tagZh: '计算机',
    descEn: 'Clean complexity tables, invariants, recurrence relations, and minimal 6-line code templates.',
    descZh: '包含复杂度表、循环不变式、递推公式与极简 6 行代码模板。',
    prompt: `Build a compact CS exam cheat sheet from the syllabus/notes below (FolioSheet Markdown).

Rules:
1. Group by data structure or algorithmic paradigm using \`## Name [color]\`.
2. Include a compact Markdown complexity table (Best / Avg / Worst / Space / Notes).
3. Keep code snippets ultra-short (5–10 lines max, 2-space indent, short variable names, max ~44 chars per line so they fit cleanly in a narrow 3-column layout). Use Python unless specified otherwise.
4. Add a \`> [!warn]\` callout for subtle bugs (off-by-one, negative weights, mutation, base cases).
5. Use LaTeX for recurrences and Big-O bounds (e.g. \`$O(V \\log V + E)$\`).
6. Output ONLY raw Markdown.`,
  },
  {
    id: 'trim-compress',
    titleEn: 'Shrink & Compress to Fit 1 Page',
    titleZh: '超页压缩（删废话保考点）',
    tagEn: 'Trim',
    tagZh: '压缩',
    descEn: 'Paste an overflowing FolioSheet draft to cut 40% of length without losing a single formula.',
    descZh: '把塞不进 1 页的小抄草稿贴进去，瘦身 40% 同时保留所有公式。',
    prompt: `Compress the following FolioSheet Markdown cheat sheet by ~40% so it prints at a larger, easier-to-read font size on 1 page.

Rules:
1. Keep ALL \`## Heading [color]\` tags (merge tiny 1-line cards only if closely related).
2. Preserve 100% of formulas, equations, constants, signs, and edge-case conditions.
3. Replace wordy explanations with terse phrases, symbols (→, ⇔, iff, w.r.t., s.t.), and compact tables.
4. Convert vertical lists of short equations into semicolon-separated pairs on single lines where readable.
5. Do NOT change valid LaTeX syntax. Output ONLY the compressed Markdown.`,
  },
  {
    id: 'past-exam-traps',
    titleEn: 'Past Exams → Traps & Decision Tree',
    titleZh: '历年真题 → 题型判断与避坑',
    tagEn: 'High Yield',
    tagZh: '高分技巧',
    descEn: 'Upload past exams or homework solutions to extract "If you see X → use method Y" rules.',
    descZh: '上传往年真题或作业答案，提炼“看到什么特征 → 用什么方法”决策表。',
    prompt: `Analyze the attached practice exams / problem sets and output a FolioSheet Markdown section focused on exam execution (NOT textbook summaries).

Include these cards:
- \`## Pattern → Method Matrix [blue]\` — table: "When problem says / gives..." | "Use..." | "Key formula"
- \`## Step-by-Step Recipes [emerald]\` — 3–5 numbered micro-checklists (3–4 steps each) for the most frequently tested multi-part problems.
- \`## Common Point-Losers [rose]\` — bullet list of exact traps (forgot +C, degrees vs radians, two-tailed vs one-tailed, independence check, units, sign conventions).
- \`## Quick Sanity Checks [amber]\` — fast ways to double-check answers before turning in the exam.

Use LaTeX for math. Output ONLY raw Markdown.`,
  },
  {
    id: 'proofs-theorems',
    titleEn: 'Theorems & Proof Skeletons',
    titleZh: '定理条件与证明骨架',
    tagEn: 'Math',
    tagZh: '数学',
    descEn: 'Great for proof-based math: exact hypotheses, conclusions, converses, and 2-line proof ideas.',
    descZh: '适合证明类数学课：精确列出前提条件、结论、逆命题反例与证明思路。',
    prompt: `Summarize these proof-based math notes into a FolioSheet Markdown cheat sheet.

For each major theorem/lemma, use a compact format:
- **Name** — *Hypotheses* $\\implies$ *Conclusion*. *Idea:* 1-line proof hook (e.g. "Apply MVT to $g(x)=...$").
- Highlight necessary vs sufficient conditions, and include classic counterexamples when a hypothesis is dropped using \`> [!warn] Counterexample:\`.
- Include a card \`## Proof Strategy Guide [violet]\` mapping statement forms ($\\forall, \\exists!, A=B$, "infinitely many", "converges") to standard openings.
- Output ONLY raw Markdown.`,
  },
  {
    id: 'zh-bilingual',
    titleEn: 'Chinese / Bilingual Notes → Sheet',
    titleZh: '中文 / 中英双语期末速通小抄',
    tagEn: '中文',
    tagZh: '双语',
    descEn: 'Turns Chinese or English lecture notes into a crisp bilingual cheat sheet with LaTeX.',
    descZh: '将全英课件或中文笔记整理成中英对照、术语准确的高密度小抄。',
    prompt: `请把下面提供的课件/笔记整理成一份可直接粘贴到 FolioSheet 的高密度考前小抄（Markdown 格式，中文解释 + 保留关键英文专业术语）。

要求：
1. 开头写 \`# <课程名> 考前小抄\` 和一行副标题 \`> <范围 / 学期>\`。
2. 用 \`## 卡片标题 [color]\` 分块（color 轮换：blue、emerald、amber、rose、violet、teal），保留 8–12 张核心卡片。
3. 所有数学公式使用 LaTeX：行内用 \`$...$\`，关键独立公式用 \`$$...$$\`。
4. 只保留核心公式、定义、适用条件、对比表格（Markdown 表格）和高频易错点（用 \`> [!warn] ...\` 标注），删除废话和重复铺垫。
5. 控制在 800–1200 字左右，方便一键排版塞进 1 页横向 A4/Letter（如需正反 2 页请用 \`---page---\` 分页）。
6. 只输出纯 Markdown 代码块，不要附加多余解释。`,
  },
];
