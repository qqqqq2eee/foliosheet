/* FolioSheet v1.0.0 (MIT) — Built 2026-12-17 */
(function () {
  'use strict';
  var __mods = {
"src/core/paper.js": function(__exp, __req) {
// Paper dimensions (exact physical mm), themes, fonts, card accent colors, and defaults.
// Standard CSS reference pixel density: 96 px = 1 inch = 25.4 mm.

const PX_PER_MM = 96 / 25.4;
const PX_PER_PT = 96 / 72;

const PAPER_SIZES = {
  letter: { id: 'letter', name: 'US Letter', label: '8.5 × 11 in', widthMm: 215.9, heightMm: 279.4, isCard: false, pro: false },
  a4:     { id: 'a4',     name: 'A4',        label: '210 × 297 mm', widthMm: 210, heightMm: 297, isCard: false, pro: false },
  card35: { id: 'card35', name: '3×5″ Card', label: 'Index Card', widthMm: 76.2, heightMm: 127, isCard: true, pro: true, carrier: 'letter' },
  card46: { id: 'card46', name: '4×6″ Card', label: 'Index Card', widthMm: 101.6, heightMm: 152.4, isCard: true, pro: true, carrier: 'letter' },
  card57: { id: 'card57', name: '5×7″ Card', label: 'Index Card', widthMm: 127, heightMm: 177.8, isCard: true, pro: true, carrier: 'letter' },
};

const THEMES = [
  { id: 'classic',   nameEn: 'Classic Print',  nameZh: '经典黑白', swatch: '#1e293b', pro: false, descEn: 'Crisp monochrome for library laser printers' },
  { id: 'stem',      nameEn: 'STEM Color',     nameZh: '学科彩色', swatch: '#2563eb', pro: false, descEn: 'Soft topic-coded headers for fast scanning' },
  { id: 'academic',  nameEn: 'Academic Ink',   nameZh: '学术深蓝', swatch: '#0f2942', pro: true,  descEn: 'Oxford navy headings with burgundy accents' },
  { id: 'swiss',     nameEn: 'Minimal Swiss',  nameZh: '瑞士极简', swatch: '#0f172a', pro: true,  descEn: 'Hairline rules, zero box clutter, max density' },
  { id: 'blueprint', nameEn: 'Blueprint',      nameZh: '工程蓝图', swatch: '#0369a1', pro: true,  descEn: 'Technical slate-cyan cards for engineering' },
  { id: 'dense',     nameEn: 'Ultra-Dense',    nameZh: '极限微缩', swatch: '#000000', pro: true,  descEn: 'Pure black & tight spacing for 3×5″ cards' },
];

const FONTS = [
  { id: 'sans',      nameEn: 'Clean Sans', nameZh: '现代无衬线' },
  { id: 'serif',     nameEn: 'Academic Serif', nameZh: '学术衬线' },
  { id: 'condensed', nameEn: 'Compact Narrow', nameZh: '紧凑窄体' },
];

const CARD_COLORS = ['blue', 'emerald', 'amber', 'rose', 'violet', 'teal', 'slate'];

const IMAGE_FILTERS = [
  { id: 'none',     nameEn: 'Original',      nameZh: '原图' },
  { id: 'gray',     nameEn: 'Grayscale',     nameZh: '省墨灰度' },
  { id: 'contrast', nameEn: 'High Contrast', nameZh: '高对比锐化' },
  { id: 'invert',   nameEn: 'Invert Dark',   nameZh: '反转暗色PPT' },
];

const DEFAULT_SETTINGS = {
  paper: 'letter',
  orientation: 'landscape',
  columns: 3,
  autoColumns: true,
  targetPages: 1, // 0 = free flow
  fontSizePt: 7.4,
  lineHeight: 1.22,
  marginMm: 6.5,
  colGapMm: 3.2,
  cardGapMm: 2.4,
  cardPadPx: 4.5,
  packMode: 'sequential', // 'sequential' | 'dense'
  theme: 'stem',
  font: 'sans',
  showHeader: true,
  showCutMarks: true,
  carrierPaper: 'letter', // for index card printing
  imageFilter: 'none',
  fontScaleWarningPt: 5.0,
};

function getPageDimensions(settings) {
  const spec = PAPER_SIZES[settings.paper] || PAPER_SIZES.letter;
  const landscape = settings.orientation === 'landscape';
  const widthMm = landscape ? Math.max(spec.widthMm, spec.heightMm) : Math.min(spec.widthMm, spec.heightMm);
  const heightMm = landscape ? Math.min(spec.widthMm, spec.heightMm) : Math.max(spec.widthMm, spec.heightMm);
  const carrierSpec = PAPER_SIZES[settings.carrierPaper] || PAPER_SIZES.letter;
  const carrierWidthMm = landscape ? Math.max(carrierSpec.widthMm, carrierSpec.heightMm) : Math.min(carrierSpec.widthMm, carrierSpec.heightMm);
  const carrierHeightMm = landscape ? Math.min(carrierSpec.widthMm, carrierSpec.heightMm) : Math.max(carrierSpec.widthMm, carrierSpec.heightMm);

  const marginMm = Math.max(1.5, Math.min(20, Number(settings.marginMm) || 6));
  const colGapMm = Math.max(1, Math.min(12, Number(settings.colGapMm) || 3));
  const cardGapMm = Math.max(0.8, Math.min(12, Number(settings.cardGapMm) || 2.2));
  const columns = Math.max(1, Math.min(6, Math.round(Number(settings.columns) || 3)));

  const widthPx = widthMm * PX_PER_MM;
  const heightPx = heightMm * PX_PER_MM;
  const marginPx = marginMm * PX_PER_MM;
  const colGapPx = colGapMm * PX_PER_MM;
  const cardGapPx = cardGapMm * PX_PER_MM;
  const contentWidthPx = Math.max(80, widthPx - 2 * marginPx);
  const contentHeightPx = Math.max(60, heightPx - 2 * marginPx);
  const colWidthPx = Math.max(50, (contentWidthPx - (columns - 1) * colGapPx) / columns);

  return {
    spec,
    isCard: spec.isCard,
    landscape,
    widthMm,
    heightMm,
    carrierWidthMm: spec.isCard ? carrierWidthMm : widthMm,
    carrierHeightMm: spec.isCard ? carrierHeightMm : heightMm,
    widthPx,
    heightPx,
    marginPx,
    colGapPx,
    cardGapPx,
    columns,
    contentWidthPx,
    contentHeightPx,
    colWidthPx,
  };
}

__exp.getPageDimensions = getPageDimensions; __exp.PX_PER_MM = PX_PER_MM; __exp.PX_PER_PT = PX_PER_PT; __exp.PAPER_SIZES = PAPER_SIZES; __exp.THEMES = THEMES; __exp.FONTS = FONTS; __exp.CARD_COLORS = CARD_COLORS; __exp.IMAGE_FILTERS = IMAGE_FILTERS; __exp.DEFAULT_SETTINGS = DEFAULT_SETTINGS;

},
"src/core/latex-mathml.js": function(__exp, __req) {
// Comprehensive zero-dependency LaTeX -> Native MathML Core converter.
// Works 100% offline in Chromium 109+, Firefox, and Safari 14.1+ with vector math fonts.

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const GREEK_LOWER = {
  alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ϵ', varepsilon: 'ε',
  zeta: 'ζ', eta: 'η', theta: 'θ', vartheta: 'ϑ', iota: 'ι', kappa: 'κ',
  lambda: 'λ', mu: 'μ', nu: 'ν', xi: 'ξ', omicron: 'ο', pi: 'π', varpi: 'ϖ',
  rho: 'ρ', varrho: 'ϱ', sigma: 'σ', varsigma: 'ς', tau: 'τ', upsilon: 'υ',
  phi: 'ϕ', varphi: 'φ', chi: 'χ', psi: 'ψ', omega: 'ω',
};

const GREEK_UPPER = {
  Alpha: 'Α', Beta: 'Β', Gamma: 'Γ', Delta: 'Δ', Epsilon: 'Ε', Zeta: 'Ζ',
  Eta: 'Η', Theta: 'Θ', Iota: 'Ι', Kappa: 'Κ', Lambda: 'Λ', Mu: 'Μ',
  Nu: 'Ν', Xi: 'Ξ', Pi: 'Π', Rho: 'Ρ', Sigma: 'Σ', Tau: 'Τ',
  Upsilon: 'Υ', Phi: 'Φ', Chi: 'Χ', Psi: 'Ψ', Omega: 'Ω',
};

const SYMBOLS_MI = {
  infty: '∞', partial: '∂', nabla: '∇', hbar: 'ℏ', hslash: 'ℏ', ell: 'ℓ', wp: '℘',
  Re: 'ℜ', Im: 'ℑ', aleph: 'ℵ', emptyset: '∅', varnothing: '∅',
  imath: 'ı', jmath: 'ȷ',
};

const BIG_OPS = {
  sum: '∑', prod: '∏', coprod: '∐',
  int: '∫', iint: '∬', iiint: '∭', iiiint: '⨌', oint: '∮', idotsint: '∫⋯∫',
  bigcup: '⋃', bigcap: '⋂', bigsqcup: '⨆', bigvee: '⋁', bigwedge: '⋀',
  bigoplus: '⨁', bigotimes: '⨂', bigodot: '⨀', biguplus: '⨄',
};

const OPERATORS_MO = {
  times: '×', div: '÷', cdot: '⋅', ast: '∗', star: '⋆', circ: '∘', bullet: '∙',
  pm: '±', mp: '∓', oplus: '⊕', ominus: '⊖', otimes: '⊗', oslash: '⊘', odot: '⊙', bowtie: '⋈',
  cap: '∩', cup: '∪', uplus: '⊎', sqcap: '⊓', sqcup: '⊔', setminus: '∖', smallsetminus: '∖',
  vee: '∨', lor: '∨', wedge: '∧', land: '∧', lnot: '¬', neg: '¬',
  le: '≤', leq: '≤', leqq: '≦', ge: '≥', geq: '≥', geqq: '≧',
  ll: '≪', gg: '≫', ne: '≠', neq: '≠', equiv: '≡', notequiv: '≢',
  approx: '≈', cong: '≅', sim: '∼', simeq: '≃', propto: '∝', asymp: '≍',
  doteq: '≐', coloneqq: '≔', eqqcolon: '≕', triangleq: '≜',
  prec: '≺', preceq: '⪯', succ: '≻', succeq: '⪰',
  subset: '⊂', supset: '⊃', subseteq: '⊆', supseteq: '⊇', nsubseteq: '⊈',
  subsetneq: '⊊', sqsubset: '⊏', sqsubseteq: '⊑',
  in: '∈', notin: '∉', ni: '∋', owns: '∋',
  perp: '⊥', bot: '⊥', top: '⊤', parallel: '∥', mid: '∣', nmid: '∤',
  vdash: '⊢', dashv: '⊣', models: '⊨', vDash: '⊨', Vdash: '⊩',
  forall: '∀', exists: '∃', nexists: '∄', therefore: '∴', because: '∵',
  to: '→', rightarrow: '→', gets: '←', leftarrow: '←', leftrightarrow: '↔',
  Rightarrow: '⇒', implies: '⇒', Leftarrow: '⇐', Leftrightarrow: '⇔', iff: '⟺',
  longleftarrow: '⟵', longrightarrow: '⟶', longleftrightarrow: '⟷',
  Longleftarrow: '⟸', Longrightarrow: '⟹', Longleftrightarrow: '⟺',
  uparrow: '↑', downarrow: '↓', updownarrow: '↕', Uparrow: '⇑', Downarrow: '⇓',
  nearrow: '↗', searrow: '↘', swarrow: '↙', nwarrow: '↖',
  mapsto: '↦', longmapsto: '⟼', hookrightarrow: '↪', hookleftarrow: '↩',
  rightleftharpoons: '⇌', leftrightharpoons: '⇋', twoheadrightarrow: '↠',
  rightrightarrows: '⇉', leadsto: '↝',
  cdots: '⋯', ldots: '…', dots: '…', dotsc: '…', dotsb: '⋯', dotsm: '⋯',
  vdots: '⋮', ddots: '⋱',
  angle: '∠', measuredangle: '∡', triangle: '△', square: '□', Box: '□',
  blacksquare: '■', diamond: '◇', lozenge: '◊',
  degree: '°', prime: '′', dagger: '†', ddagger: '‡', S: '§',
  surd: '√', flat: '♭', natural: '♮', sharp: '♯',
  checkmark: '✓', maltese: '✠', colon: ':',
  langle: '⟨', rangle: '⟩', lfloor: '⌊', rfloor: '⌋', lceil: '⌈', rceil: '⌉',
  lbrace: '{', rbrace: '}', lbrack: '[', rbrack: ']',
  lvert: '|', rvert: '|', vert: '|', lVert: '‖', rVert: '‖', Vert: '‖',
  backslash: '\\',
};

const NAMED_FUNCS_LIMITS = new Set([
  'lim', 'limsup', 'liminf', 'max', 'min', 'sup', 'inf', 'argmax', 'argmin', 'det', 'Pr', 'gcd',
]);

const NAMED_FUNCS = {
  sin: 'sin', cos: 'cos', tan: 'tan', cot: 'cot', sec: 'sec', csc: 'csc',
  arcsin: 'arcsin', arccos: 'arccos', arctan: 'arctan',
  sinh: 'sinh', cosh: 'cosh', tanh: 'tanh', coth: 'coth', sech: 'sech', csch: 'csch',
  exp: 'exp', log: 'log', ln: 'ln', lg: 'lg',
  lim: 'lim', limsup: 'lim sup', liminf: 'lim inf',
  max: 'max', min: 'min', sup: 'sup', inf: 'inf',
  argmax: 'arg max', argmin: 'arg min', arg: 'arg',
  det: 'det', dim: 'dim', ker: 'ker', hom: 'hom', rank: 'rank', tr: 'tr',
  deg: 'deg', gcd: 'gcd', lcm: 'lcm', mod: 'mod', bmod: 'mod',
  Pr: 'Pr', Var: 'Var', Cov: 'Cov', Corr: 'Corr',
  sgn: 'sgn', diag: 'diag', span: 'span', null: 'null',
  softmax: 'softmax', sigmoid: 'σ',
};

const SPACINGS = {
  ',': '0.1667em', ':': '0.2222em', '>': '0.2222em', ';': '0.2778em',
  ' ': '0.25em', quad: '1em', qquad: '2em', '!': '-0.1667em', enspace: '0.5em', thinspace: '0.1667em',
};

const BB_MAP = {
  A: '𝔸', B: '𝔹', C: 'ℂ', D: '𝔻', E: '𝔼', F: '𝔽', G: '𝔾', H: 'ℍ', I: '𝕀',
  J: '𝕁', K: '𝕂', L: '𝕃', M: '𝕄', N: 'ℕ', O: '𝕆', P: 'ℙ', Q: 'ℚ', R: 'ℝ',
  S: '𝕊', T: '𝕋', U: '𝕌', V: '𝕍', W: '𝕎', X: '𝕏', Y: '𝕐', Z: 'ℤ',
  '0': '𝟘', '1': '𝟙', '2': '𝟚',
};

const CAL_MAP = {
  A: '𝒜', B: 'ℬ', C: '𝒞', D: '𝒟', E: 'ℰ', F: 'ℱ', G: '𝒢', H: 'ℋ', I: 'ℐ',
  J: '𝒥', K: '𝒦', L: 'ℒ', M: 'ℳ', N: '𝒩', O: '𝒪', P: '𝒫', Q: '𝒬', R: 'ℛ',
  S: '𝒮', T: '𝒯', U: '𝒰', V: '𝒱', W: '𝒲', X: '𝒳', Y: '𝒴', Z: '𝒵',
};

const FRAK_MAP = {
  A: '𝔄', B: '𝔅', C: 'ℭ', D: '𝔇', E: '𝔈', F: '𝔉', G: '𝔊', H: 'ℌ', I: 'ℑ',
  L: '𝔏', M: '𝔐', N: '𝔑', O: '𝔒', P: '𝔓', Q: '𝔔', R: 'ℜ', S: '𝔖', Z: 'ℨ',
};

const ACCENTS = {
  hat: { ch: '^', over: true },
  widehat: { ch: '̂', over: true },
  check: { ch: 'ˇ', over: true },
  tilde: { ch: '~', over: true },
  widetilde: { ch: '̃', over: true },
  acute: { ch: '´', over: true },
  grave: { ch: '`', over: true },
  dot: { ch: '˙', over: true },
  ddot: { ch: '¨', over: true },
  bar: { ch: '¯', over: true },
  overline: { ch: '¯', over: true, stretchy: true },
  underline: { ch: '_', over: false, stretchy: true },
  vec: { ch: '→', over: true, stretchy: true },
  overrightarrow: { ch: '→', over: true, stretchy: true },
  overleftarrow: { ch: '←', over: true, stretchy: true },
  overbrace: { ch: '⏞', over: true, stretchy: true },
  underbrace: { ch: '⏟', over: false, stretchy: true },
};

const SIZE_CMDS = new Set([
  'displaystyle', 'textstyle', 'scriptstyle', 'scriptscriptstyle',
  'tiny', 'scriptsize', 'footnotesize', 'small', 'normalsize', 'large', 'Large', 'LARGE', 'huge', 'Huge',
  'limits', 'nolimits', 'notag', 'nonumber', 'allowbreak', 'hline', 'cline', 'toprule', 'midrule', 'bottomrule',
]);

const DELIM_SCALE = {
  big: '1.2em', bigl: '1.2em', bigr: '1.2em', bigm: '1.2em',
  Big: '1.5em', Bigl: '1.5em', Bigr: '1.5em', Bigm: '1.5em',
  bigg: '1.8em', biggl: '1.8em', biggr: '1.8em', biggm: '1.8em',
  Bigg: '2.2em', Biggl: '2.2em', Biggr: '2.2em', Biggm: '2.2em',
};

const MATRIX_DELIMS = {
  matrix: ['', ''],
  smallmatrix: ['', ''],
  pmatrix: ['(', ')'],
  bmatrix: ['[', ']'],
  Bmatrix: ['{', '}'],
  vmatrix: ['|', '|'],
  Vmatrix: ['‖', '‖'],
  cases: ['{', ''],
  dcases: ['{', ''],
  rcases: ['', '}'],
};

const ESCAPED_CHARS = {
  '{': '{', '}': '}', '%': '%', '$': '$', '&': '&', '#': '#', '_': '_', '|': '‖',
};

const SAFE_COLORS = new Set([
  'red', 'blue', 'green', 'orange', 'purple', 'teal', 'navy', 'maroon', 'gray', 'grey', 'black', 'crimson', 'indigo', 'emerald', 'amber',
]);

function sanitizeColor(raw) {
  const s = raw.trim();
  if (/^#[0-9a-fA-F]{3,6}$/.test(s)) return s;
  if (SAFE_COLORS.has(s.toLowerCase())) return s.toLowerCase();
  return '';
}

function tokenize(input) {
  const tokens = [];
  let i = 0;
  const n = input.length;
  while (i < n) {
    const ch = input[i];
    if (ch === ' ' || ch === '\t' || ch === '\n' || ch === '\r') {
      i++;
      continue;
    }
    if (ch === '%') {
      while (i < n && input[i] !== '\n') i++;
      continue;
    }
    if (ch === '\\') {
      if (i + 1 >= n) break;
      const next = input[i + 1];
      if (/[a-zA-Z]/.test(next)) {
        let j = i + 2;
        while (j < n && /[a-zA-Z]/.test(input[j])) j++;
        tokens.push({ type: 'cmd', value: input.slice(i + 1, j) });
        i = j;
      } else {
        tokens.push({ type: 'cmd', value: next });
        i += 2;
      }
      continue;
    }
    if (ch === '{' || ch === '}' || ch === '[' || ch === ']' || ch === '^' || ch === '_' || ch === '&' || ch === "'") {
      tokens.push({ type: ch, value: ch });
      i++;
      continue;
    }
    if (/[0-9]/.test(ch)) {
      let j = i + 1;
      while (j < n && (/[0-9]/.test(input[j]) || (input[j] === '.' && /[0-9]/.test(input[j + 1] || '')))) j++;
      tokens.push({ type: 'num', value: input.slice(i, j) });
      i = j;
      continue;
    }
    if (/[a-zA-Z]/.test(ch)) {
      tokens.push({ type: 'alpha', value: ch });
      i++;
      continue;
    }
    tokens.push({ type: 'sym', value: ch });
    i++;
  }
  return tokens;
}

function mapUnicode(text, table) {
  let out = '';
  for (const ch of text) {
    out += table[ch] || ch;
  }
  return out;
}

function stripTagsToText(tokens) {
  return tokens.map((t) => (t.type === 'cmd' ? (ESCAPED_CHARS[t.value] || (SPACINGS[t.value] ? ' ' : '')) : t.value)).join('');
}

class Parser {
  constructor(tokens, rawInput, displayMode) {
    this.tokens = tokens;
    this.rawInput = rawInput;
    this.displayMode = displayMode;
    this.pos = 0;
    this.errors = [];
    this.depth = 0;
  }

  peek(offset = 0) {
    return this.tokens[this.pos + offset] || null;
  }

  next() {
    return this.tokens[this.pos++] || null;
  }

  eof() {
    return this.pos >= this.tokens.length;
  }

  readRawGroupText() {
    const t = this.peek();
    if (!t) return '';
    if (t.type === '{') {
      this.next();
      let depth = 1;
      let out = '';
      while (!this.eof() && depth > 0) {
        const cur = this.next();
        if (cur.type === '{') depth++;
        else if (cur.type === '}') depth--;
        else if (cur.type === 'cmd') {
          if (ESCAPED_CHARS[cur.value]) out += ESCAPED_CHARS[cur.value];
          else if (GREEK_LOWER[cur.value]) out += GREEK_LOWER[cur.value];
          else if (GREEK_UPPER[cur.value]) out += GREEK_UPPER[cur.value];
          else if (cur.value === ' ') out += ' ';
        } else {
          out += cur.value;
        }
      }
      return out;
    }
    this.next();
    return t.type === 'cmd' ? '' : t.value;
  }

  readRawGroupTokens() {
    const t = this.peek();
    if (!t) return [];
    if (t.type === '{') {
      this.next();
      let depth = 1;
      const out = [];
      while (!this.eof() && depth > 0) {
        const cur = this.next();
        if (cur.type === '{') depth++;
        else if (cur.type === '}') depth--;
        if (depth > 0) out.push(cur);
      }
      return out;
    }
    return [this.next()];
  }

  readOptionalBracket(ctx) {
    const t = this.peek();
    if (!t || t.type !== '[') return null;
    this.next();
    const parts = [];
    while (!this.eof()) {
      const cur = this.peek();
      if (cur.type === ']') {
        this.next();
        break;
      }
      parts.push(this.parseScripted(ctx));
    }
    return parts.length === 1 ? parts[0] : `<mrow>${parts.join('')}</mrow>`;
  }

  readArg(ctx) {
    const t = this.peek();
    if (!t) {
      this.errors.push('Missing argument');
      return '<mrow></mrow>';
    }
    if (t.type === '{') {
      this.next();
      const inner = this.parseSequence(ctx, (tok) => tok.type === '}');
      if (this.peek()?.type === '}') this.next();
      return inner;
    }
    const atom = this.parseAtom(ctx);
    return atom.html;
  }

  readTextArg() {
    // Preserve original spaces using raw scanning? Approximate gracefully from rawInput if possible,
    // otherwise tokenize-level spacing:
    const startTok = this.peek();
    if (!startTok) return '';
    if (startTok.type !== '{') {
      this.next();
      return startTok.type === 'cmd' ? (ESCAPED_CHARS[startTok.value] || '') : startTok.value;
    }
    this.next();
    let depth = 1;
    let out = '';
    let prevType = '';
    while (!this.eof() && depth > 0) {
      const cur = this.next();
      if (cur.type === '{') {
        depth++;
      } else if (cur.type === '}') {
        depth--;
      } else if (cur.type === 'cmd') {
        if (ESCAPED_CHARS[cur.value]) out += ESCAPED_CHARS[cur.value];
        else if (cur.value === ' ' || cur.value === ',' || cur.value === ';' || cur.value === 'quad') out += ' ';
        else if (GREEK_LOWER[cur.value]) out += GREEK_LOWER[cur.value];
        else if (GREEK_UPPER[cur.value]) out += GREEK_UPPER[cur.value];
        else if (OPERATORS_MO[cur.value]) out += OPERATORS_MO[cur.value];
        prevType = 'cmd';
      } else {
        if (prevType === 'sym' && (out.endsWith(',') || out.endsWith(':') || out.endsWith(';')) && cur.type === 'alpha') {
          out += ' ';
        }
        out += cur.value;
        prevType = cur.type;
      }
    }
    return out;
  }

  readDelimiter() {
    const t = this.next();
    if (!t) return '';
    if (t.type === 'sym' && t.value === '.') return '';
    if (t.type === 'cmd') {
      if (t.value === '.') return '';
      if (ESCAPED_CHARS[t.value]) return ESCAPED_CHARS[t.value];
      if (OPERATORS_MO[t.value]) return OPERATORS_MO[t.value];
      return '';
    }
    return t.value;
  }

  parseSequence(ctx, stopFn = () => false) {
    if (this.depth++ > 80) {
      this.errors.push('Maximum nesting depth exceeded');
      this.depth--;
      return '<mrow></mrow>';
    }
    const items = [];
    while (!this.eof()) {
      const t = this.peek();
      if (stopFn(t)) break;
      if (t.type === '}') break;
      if (t.type === 'cmd' && (t.value === 'over' || t.value === 'choose' || t.value === 'atop')) {
        const cmd = this.next().value;
        const num = items.length === 1 ? items[0] : `<mrow>${items.join('')}</mrow>`;
        const den = this.parseSequence(ctx, stopFn);
        this.depth--;
        if (cmd === 'choose') {
          return `<mrow><mo stretchy="true">(</mo><mfrac linethickness="0">${num}${den}</mfrac><mo stretchy="true">)</mo></mrow>`;
        }
        if (cmd === 'atop') {
          return `<mfrac linethickness="0">${num}${den}</mfrac>`;
        }
        return `<mfrac>${num}${den}</mfrac>`;
      }
      const part = this.parseScripted(ctx);
      if (part) items.push(part);
    }
    this.depth--;
    if (items.length === 0) return '<mrow></mrow>';
    if (items.length === 1) return items[0];
    return `<mrow>${items.join('')}</mrow>`;
  }

  parseScripted(ctx) {
    let base = this.parseAtom(ctx);
    let sub = null;
    let sup = null;
    let primes = 0;
    let forceLimits = null; // true | false | null

    while (!this.eof()) {
      const t = this.peek();
      if (t.type === "'") {
        primes++;
        this.next();
      } else if (t.type === 'cmd' && t.value === 'limits') {
        forceLimits = true;
        this.next();
      } else if (t.type === 'cmd' && t.value === 'nolimits') {
        forceLimits = false;
        this.next();
      } else if (t.type === '_' && sub === null) {
        this.next();
        sub = this.readArg(ctx);
      } else if (t.type === '^' && sup === null) {
        this.next();
        sup = this.readArg(ctx);
      } else {
        break;
      }
    }

    if (primes > 0) {
      const pStr = '′'.repeat(primes);
      const pNode = `<mo>${pStr}</mo>`;
      sup = sup ? `<mrow>${pNode}${sup}</mrow>` : pNode;
    }

    if (sub === null && sup === null) return base.html;

    const useUnderOver =
      forceLimits === true ||
      base.alwaysUnderOver ||
      (base.movableLimits && forceLimits !== false && ctx.display);

    if (sub !== null && sup !== null) {
      return useUnderOver
        ? `<munderover>${base.html}${sub}${sup}</munderover>`
        : `<msubsup>${base.html}${sub}${sup}</msubsup>`;
    }
    if (sub !== null) {
      return useUnderOver
        ? `<munder>${base.html}${sub}</munder>`
        : `<msub>${base.html}${sub}</msub>`;
    }
    return useUnderOver
      ? `<mover>${base.html}${sup}</mover>`
      : `<msup>${base.html}${sup}</msup>`;
  }

  parseAtom(ctx) {
    const t = this.peek();
    if (!t) return { html: '' };

    if (t.type === '{') {
      this.next();
      const inner = this.parseSequence(ctx, (tok) => tok.type === '}');
      if (this.peek()?.type === '}') this.next();
      return { html: inner };
    }

    if (t.type === 'num') {
      this.next();
      return { html: `<mn>${escapeXml(t.value)}</mn>` };
    }

    if (t.type === 'alpha') {
      this.next();
      return { html: `<mi>${escapeXml(t.value)}</mi>` };
    }

    if (t.type === '[' || t.type === ']') {
      this.next();
      return { html: `<mo stretchy="false">${escapeXml(t.value)}</mo>` };
    }

    if (t.type === '^' || t.type === '_' || t.type === "'") {
      // Bare script without explicit base
      return { html: '<mrow></mrow>' };
    }

    if (t.type === 'sym') {
      this.next();
      if (t.value === '-') return { html: '<mo>−</mo>' };
      if (t.value === '*') return { html: '<mo>∗</mo>' };
      if (t.value === '(' || t.value === ')') return { html: `<mo stretchy="false">${t.value}</mo>` };
      if (t.value === '|' || t.value === '/') return { html: `<mo stretchy="false">${t.value}</mo>` };
      return { html: `<mo>${escapeXml(t.value)}</mo>` };
    }

    if (t.type === 'cmd') {
      this.next();
      return this.parseCommand(t.value, ctx);
    }

    this.next();
    return { html: '' };
  }

  parseCommand(cmd, ctx) {
    if (cmd === 'displaystyle') {
      ctx.display = true;
      return { html: '' };
    }
    if (cmd === 'textstyle' || cmd === 'scriptstyle' || cmd === 'scriptscriptstyle') {
      ctx.display = false;
      return { html: '' };
    }
    if (SIZE_CMDS.has(cmd)) return { html: '' };

    if (SPACINGS[cmd] !== undefined) {
      return { html: `<mspace width="${SPACINGS[cmd]}"></mspace>` };
    }
    if (ESCAPED_CHARS[cmd] !== undefined) {
      return { html: `<mo stretchy="false">${escapeXml(ESCAPED_CHARS[cmd])}</mo>` };
    }
    if (cmd === '\\') {
      return { html: '<mspace linebreak="newline"></mspace>' };
    }

    // Negation
    if (cmd === 'not') {
      const next = this.peek();
      if (next?.type === 'cmd') {
        const negMap = { in: '∉', '=': '≠', equiv: '≢', subset: '⊄', subseteq: '⊈', leq: '≰', geq: '≱', sim: '≁', approx: '≉', implies: '⇏', Rightarrow: '⇏', to: '↛', rightarrow: '↛' };
        if (negMap[next.value]) {
          this.next();
          return { html: `<mo>${negMap[next.value]}</mo>` };
        }
      } else if (next?.type === 'sym' && next.value === '=') {
        this.next();
        return { html: '<mo>≠</mo>' };
      }
      return { html: '<mo>¬</mo>' };
    }

    // Fractions & binomials
    if (cmd === 'frac' || cmd === 'dfrac' || cmd === 'tfrac' || cmd === 'cfrac') {
      const subCtx = { ...ctx, display: cmd === 'dfrac' ? true : false };
      const num = this.readArg(subCtx);
      const den = this.readArg(subCtx);
      const cls = cmd === 'dfrac' ? ' class="mml-dfrac"' : cmd === 'tfrac' ? ' class="mml-tfrac"' : '';
      return { html: `<mfrac${cls}>${num}${den}</mfrac>` };
    }
    if (cmd === 'binom' || cmd === 'dbinom' || cmd === 'tbinom') {
      const subCtx = { ...ctx, display: false };
      const n = this.readArg(subCtx);
      const k = this.readArg(subCtx);
      return { html: `<mrow><mo stretchy="true">(</mo><mfrac linethickness="0">${n}${k}</mfrac><mo stretchy="true">)</mo></mrow>` };
    }

    // Roots
    if (cmd === 'sqrt') {
      const idx = this.readOptionalBracket({ ...ctx, display: false });
      const body = this.readArg(ctx);
      return { html: idx ? `<mroot>${body}${idx}</mroot>` : `<msqrt>${body}</msqrt>` };
    }

    // Left / Right extensible delimiters
    if (cmd === 'left') {
      const open = this.readDelimiter();
      const body = this.parseSequence(ctx, (tok) => tok.type === 'cmd' && tok.value === 'right');
      let close = '';
      if (this.peek()?.type === 'cmd' && this.peek().value === 'right') {
        this.next();
        close = this.readDelimiter();
      } else {
        this.errors.push('Unmatched \\left');
      }
      const o = open ? `<mo stretchy="true">${escapeXml(open)}</mo>` : '';
      const c = close ? `<mo stretchy="true">${escapeXml(close)}</mo>` : '';
      return { html: `<mrow>${o}${body}${c}</mrow>` };
    }
    if (cmd === 'right') {
      this.errors.push('Unmatched \\right');
      this.readDelimiter();
      return { html: '' };
    }
    if (cmd === 'middle') {
      const d = this.readDelimiter();
      return { html: d ? `<mo stretchy="true">${escapeXml(d)}</mo>` : '' };
    }
    if (DELIM_SCALE[cmd]) {
      const d = this.readDelimiter();
      return { html: d ? `<mo stretchy="true" minsize="${DELIM_SCALE[cmd]}" maxsize="${DELIM_SCALE[cmd]}">${escapeXml(d)}</mo>` : '' };
    }

    // Text & operator names
    if (cmd === 'text' || cmd === 'textrm' || cmd === 'textup' || cmd === 'textsf' || cmd === 'textsc' || cmd === 'mbox' || cmd === 'hbox') {
      const txt = this.readTextArg();
      return { html: `<mtext>${escapeXml(txt).replace(/ /g, '&#160;')}</mtext>` };
    }
    if (cmd === 'textbf') {
      const txt = this.readTextArg();
      return { html: `<mtext class="mml-bold">${escapeXml(txt).replace(/ /g, '&#160;')}</mtext>` };
    }
    if (cmd === 'textit') {
      const txt = this.readTextArg();
      return { html: `<mtext class="mml-italic">${escapeXml(txt).replace(/ /g, '&#160;')}</mtext>` };
    }
    if (cmd === 'texttt' || cmd === 'mathtt') {
      const txt = this.readTextArg();
      return { html: `<mtext class="mml-mono">${escapeXml(txt).replace(/ /g, '&#160;')}</mtext>` };
    }
    if (cmd === 'operatorname') {
      if (this.peek()?.type === 'sym' && this.peek().value === '*') this.next();
      const txt = this.readTextArg().trim();
      return { html: `<mo>${escapeXml(txt)}</mo>`, movableLimits: true };
    }
    if (cmd === 'hspace' || cmd === 'vspace') {
      if (this.peek()?.type === 'sym' && this.peek().value === '*') this.next();
      this.readRawGroupText();
      return { html: cmd === 'hspace' ? '<mspace width="0.5em"></mspace>' : '' };
    }
    if (cmd === 'label' || cmd === 'tag' || cmd === 'ref' || cmd === 'eqref') {
      const arg = this.readRawGroupText();
      if (cmd === 'eqref') return { html: `<mtext>(${escapeXml(arg)})</mtext>` };
      if (cmd === 'ref') return { html: `<mtext>${escapeXml(arg)}</mtext>` };
      return { html: '' };
    }

    // Font styles
    if (cmd === 'mathbb' || cmd === 'Bbb') {
      const txt = stripTagsToText(this.readRawGroupTokens());
      return { html: `<mi mathvariant="normal">${escapeXml(mapUnicode(txt, BB_MAP))}</mi>` };
    }
    if (cmd === 'mathcal' || cmd === 'mathscr') {
      const txt = stripTagsToText(this.readRawGroupTokens());
      return { html: `<mi mathvariant="normal">${escapeXml(mapUnicode(txt, CAL_MAP))}</mi>` };
    }
    if (cmd === 'mathfrak') {
      const txt = stripTagsToText(this.readRawGroupTokens());
      return { html: `<mi mathvariant="normal">${escapeXml(mapUnicode(txt, FRAK_MAP))}</mi>` };
    }
    if (cmd === 'mathbf' || cmd === 'boldsymbol' || cmd === 'bm' || cmd === 'bf') {
      const inner = this.readArg(ctx);
      return { html: `<mrow class="mml-bold">${inner}</mrow>` };
    }
    if (cmd === 'mathrm' || cmd === 'rm' || cmd === 'mathsf' || cmd === 'sf') {
      const inner = this.readArg(ctx);
      return { html: `<mrow class="mml-upright">${inner}</mrow>` };
    }
    if (cmd === 'mathit') {
      const inner = this.readArg(ctx);
      return { html: `<mrow class="mml-italic">${inner}</mrow>` };
    }

    // Styling
    if (cmd === 'boxed') {
      const inner = this.readArg(ctx);
      return { html: `<mrow class="mml-boxed">${inner}</mrow>` };
    }
    if (cmd === 'color') {
      const c = sanitizeColor(this.readRawGroupText());
      const rest = this.parseSequence(ctx, (tok) => tok.type === '}');
      return { html: c ? `<mrow style="color:${c}">${rest}</mrow>` : rest };
    }
    if (cmd === 'textcolor') {
      const c = sanitizeColor(this.readRawGroupText());
      const body = this.readArg(ctx);
      return { html: c ? `<mrow style="color:${c}">${body}</mrow>` : body };
    }
    if (cmd === 'cancel') {
      const body = this.readArg(ctx);
      return { html: `<mrow class="mml-cancel">${body}</mrow>` };
    }
    if (cmd === 'phantom' || cmd === 'hphantom' || cmd === 'vphantom') {
      const body = this.readArg(ctx);
      return { html: `<mphantom>${body}</mphantom>` };
    }
    if (cmd === 'pmod') {
      const body = this.readArg(ctx);
      return { html: `<mrow><mspace width="0.4em"></mspace><mo stretchy="false">(</mo><mo>mod</mo><mspace width="0.2em"></mspace>${body}<mo stretchy="false">)</mo></mrow>` };
    }

    // Accents
    if (ACCENTS[cmd]) {
      const acc = ACCENTS[cmd];
      const body = this.readArg(ctx);
      const stretchy = acc.stretchy ? 'true' : 'false';
      const op = `<mo stretchy="${stretchy}">${escapeXml(acc.ch)}</mo>`;
      const alwaysUnderOver = cmd === 'overbrace' || cmd === 'underbrace';
      return {
        html: acc.over
          ? `<mover accent="${!alwaysUnderOver}">${body}${op}</mover>`
          : `<munder accentunder="${!alwaysUnderOver}">${body}${op}</munder>`,
        alwaysUnderOver,
      };
    }

    // Overset / Underset / Stackrel / Extensible arrows
    if (cmd === 'overset' || cmd === 'stackrel') {
      const top = this.readArg({ ...ctx, display: false });
      const base = this.readArg(ctx);
      return { html: `<mover>${base}${top}</mover>` };
    }
    if (cmd === 'underset') {
      const bot = this.readArg({ ...ctx, display: false });
      const base = this.readArg(ctx);
      return { html: `<munder>${base}${bot}</munder>` };
    }
    if (cmd === 'xrightarrow' || cmd === 'xleftarrow') {
      const bot = this.readOptionalBracket({ ...ctx, display: false });
      const top = this.readArg({ ...ctx, display: false });
      const arrow = `<mo stretchy="true">${cmd === 'xrightarrow' ? '→' : '←'}</mo>`;
      if (bot) return { html: `<munderover>${arrow}${bot}${top}</munderover>` };
      return { html: `<mover>${arrow}${top}</mover>` };
    }
    if (cmd === 'substack') {
      const rows = this.parseTableRows(ctx, (tok) => tok.type === '}');
      const trs = rows.map((r) => `<mtr><mtd>${r[0] || ''}</mtd></mtr>`).join('');
      return { html: `<mtable class="mml-substack">${trs}</mtable>` };
    }

    // Environments
    if (cmd === 'begin') {
      const env = this.readRawGroupText().trim();
      return this.parseEnvironment(env, ctx);
    }

    // Big operators
    if (BIG_OPS[cmd]) {
      const isIntegral = cmd.includes('int');
      return {
        html: `<mo largeop="true" movablelimits="${!isIntegral}" symmetric="true">${BIG_OPS[cmd]}</mo>`,
        movableLimits: !isIntegral,
      };
    }

    // Named functions
    if (NAMED_FUNCS[cmd]) {
      return {
        html: `<mi mathvariant="normal">${escapeXml(NAMED_FUNCS[cmd])}</mi>`,
        movableLimits: NAMED_FUNCS_LIMITS.has(cmd),
      };
    }

    // Greek & symbols
    if (GREEK_LOWER[cmd]) return { html: `<mi>${GREEK_LOWER[cmd]}</mi>` };
    if (GREEK_UPPER[cmd]) return { html: `<mi mathvariant="normal">${GREEK_UPPER[cmd]}</mi>` };
    if (SYMBOLS_MI[cmd]) return { html: `<mi mathvariant="normal">${SYMBOLS_MI[cmd]}</mi>` };
    if (OPERATORS_MO[cmd]) return { html: `<mo>${escapeXml(OPERATORS_MO[cmd])}</mo>` };

    // Unknown command — render safely and log softly
    this.errors.push(`Unknown command \\${cmd}`);
    return { html: `<mi mathvariant="normal" class="mml-unknown">\\${escapeXml(cmd)}</mi>` };
  }

  parseTableRows(ctx, stopFn) {
    const rows = [];
    let currentRow = [];
    while (!this.eof()) {
      const t = this.peek();
      if (stopFn(t)) break;
      const cell = this.parseSequence(
        ctx,
        (tok) => stopFn(tok) || tok.type === '&' || (tok.type === 'cmd' && (tok.value === '\\' || tok.value === 'cr'))
      );
      currentRow.push(cell);
      const sep = this.peek();
      if (!sep || stopFn(sep)) break;
      if (sep.type === '&') {
        this.next();
      } else if (sep.type === 'cmd' && (sep.value === '\\' || sep.value === 'cr')) {
        this.next();
        if (this.peek()?.type === '[') this.readOptionalBracket(ctx);
        rows.push(currentRow);
        currentRow = [];
      }
    }
    if (currentRow.length > 0 && !(currentRow.length === 1 && currentRow[0] === '<mrow></mrow>' && rows.length > 0)) {
      rows.push(currentRow);
    }
    return rows;
  }

  parseEnvironment(env, ctx) {
    if (env === 'array') {
      // Skip column alignment spec like {cc|c}
      if (this.peek()?.type === '{') this.readRawGroupText();
    }
    const isEnd = (tok) => {
      if (tok.type !== 'cmd' || tok.value !== 'end') return false;
      return true;
    };
    const rows = this.parseTableRows({ ...ctx, display: env === 'dcases' || env.startsWith('align') }, isEnd);
    if (this.peek()?.type === 'cmd' && this.peek().value === 'end') {
      this.next();
      const endEnv = this.readRawGroupText().trim();
      if (endEnv && endEnv !== env) {
        this.errors.push(`Mismatched \\begin{${env}} and \\end{${endEnv}}`);
      }
    } else {
      this.errors.push(`Missing \\end{${env}}`);
    }

    const isAligned = env === 'aligned' || env === 'align' || env === 'align*' || env === 'split';
    const isCases = env === 'cases' || env === 'dcases' || env === 'rcases';
    const trs = rows
      .map((row) => {
        const tds = row
          .map((cell, idx) => {
            let cls = '';
            if (isAligned) cls = idx % 2 === 0 ? ' class="mml-ar"' : ' class="mml-al"';
            else if (isCases) cls = ' class="mml-al"';
            return `<mtd${cls}>${cell}</mtd>`;
          })
          .join('');
        return `<mtr>${tds}</mtr>`;
      })
      .join('');

    const tableCls = isAligned ? ' class="mml-aligned"' : isCases ? ' class="mml-cases"' : env === 'smallmatrix' ? ' class="mml-smallmat"' : ' class="mml-matrix"';
    const table = `<mtable${tableCls}>${trs}</mtable>`;

    const delims = MATRIX_DELIMS[env];
    if (delims) {
      const o = delims[0] ? `<mo stretchy="true" symmetric="true">${escapeXml(delims[0])}</mo>` : '';
      const c = delims[1] ? `<mo stretchy="true" symmetric="true">${escapeXml(delims[1])}</mo>` : '';
      return { html: `<mrow>${o}${table}${c}</mrow>` };
    }
    return { html: table };
  }
}

// Preserve whitespace inside \text{...} by capturing verbatim segments before tokenizing.
function renderLatexCore(latex, displayMode) {
  const src = String(latex ?? '').trim();
  if (!src) return { html: '', errors: [] };

  // Replace \text{...} spaces using a placeholder token that survives whitespace skipping
  const textSlots = [];
  const preprocessed = src.replace(/\\(text|textrm|textup|textbf|textit|texttt|mbox|hbox|operatorname\*?)\s*\{([^{}]*)\}/g, (m, fn, inner) => {
    const id = textSlots.length;
    textSlots.push({ fn, inner });
    return `\\${fn}{__TSLOT${id}__}`;
  });

  const tokens = tokenize(preprocessed);
  const parser = new Parser(tokens, preprocessed, displayMode);
  const body = parser.parseSequence({ display: !!displayMode });

  let restored = body.replace(/__TSLOT(\d+)__/g, (_, idx) => {
    const slot = textSlots[Number(idx)];
    if (!slot) return '';
    const unesc = slot.inner.replace(/\\([%$&#_{}])/g, '$1');
    return escapeXml(unesc).replace(/ /g, '&#160;');
  });

  const displayAttr = displayMode ? ' display="block"' : '';
  const mathHtml = `<math xmlns="http://www.w3.org/1998/Math/MathML"${displayAttr}>${restored}</math>`;
  return { html: mathHtml, errors: parser.errors };
}

function renderLatex(latex, displayMode = false) {
  return renderLatexCore(latex, displayMode);
}

function renderLatexToHtml(latex, displayMode = false) {
  const res = renderLatexCore(latex, displayMode);
  if (displayMode) {
    return `<div class="math-block">${res.html}</div>`;
  }
  return `<span class="math-inline">${res.html}</span>`;
}

__exp.escapeXml = escapeXml; __exp.renderLatex = renderLatex; __exp.renderLatexToHtml = renderLatexToHtml;

},
"src/core/highlight.js": function(__exp, __req) {
// Compact zero-dependency syntax highlighter for common CS & STEM languages.

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

const KEYWORDS = {
  py: 'def class return if elif else for while break continue pass import from as with try except finally raise yield lambda async await and or not in is None True False self global nonlocal assert del match case',
  js: 'function const let var return if else for while do break continue switch case default class extends new this super import export from async await try catch finally throw typeof instanceof in of null undefined true false void delete yield',
  c: 'int long short char float double void bool unsigned signed const static extern struct union enum typedef sizeof return if else for while do break continue switch case default class public private protected virtual override template typename namespace using auto new delete nullptr true false include define vector string map unordered_map',
  java: 'public private protected static final abstract class interface extends implements new this super return if else for while do break continue switch case default try catch finally throw throws import package void int long double float boolean char byte short null true false var record',
  sql: 'SELECT FROM WHERE JOIN LEFT RIGHT INNER OUTER ON GROUP BY ORDER ASC DESC HAVING LIMIT OFFSET INSERT INTO VALUES UPDATE SET DELETE CREATE TABLE DROP ALTER INDEX AS DISTINCT COUNT SUM AVG MIN MAX AND OR NOT IN IS NULL LIKE BETWEEN UNION ALL CASE WHEN THEN ELSE END',
  sh: 'if then else elif fi for in do done while case esac function return export local echo cd ls grep sed awk cat chmod sudo rm cp mv mkdir',
  r: 'function if else for in while repeat break next return TRUE FALSE NULL NA Inf NaN library require',
};

const LANG_ALIAS = {
  python: 'py', py: 'py',
  javascript: 'js', js: 'js', typescript: 'js', ts: 'js', jsx: 'js', tsx: 'js',
  c: 'c', cpp: 'c', 'c++': 'c', cc: 'c', h: 'c', hpp: 'c', rust: 'c', rs: 'c', go: 'js',
  java: 'java', kotlin: 'java', csharp: 'java', cs: 'java',
  sql: 'sql', postgres: 'sql', sqlite: 'sql',
  bash: 'sh', sh: 'sh', shell: 'sh', zsh: 'sh',
  r: 'r',
};

const KEYWORD_SETS = Object.fromEntries(
  Object.entries(KEYWORDS).map(([k, v]) => [k, new Set(v.split(' '))])
);

function highlightCode(code, langRaw = '') {
  const lang = LANG_ALIAS[String(langRaw || '').toLowerCase().trim()] || '';
  const src = String(code ?? '');
  if (!lang) return esc(src);

  const kw = KEYWORD_SETS[lang];
  const isSql = lang === 'sql';
  const hashComment = lang === 'py' || lang === 'sh' || lang === 'r';
  const slashComment = lang === 'js' || lang === 'c' || lang === 'java';

  const parts = [];
  let i = 0;
  const n = src.length;
  while (i < n) {
    const ch = src[i];
    // Comments
    if (hashComment && ch === '#') {
      let j = src.indexOf('\n', i);
      if (j === -1) j = n;
      parts.push(`<span class="hl-cm">${esc(src.slice(i, j))}</span>`);
      i = j;
      continue;
    }
    if (slashComment && ch === '/' && src[i + 1] === '/') {
      let j = src.indexOf('\n', i);
      if (j === -1) j = n;
      parts.push(`<span class="hl-cm">${esc(src.slice(i, j))}</span>`);
      i = j;
      continue;
    }
    if (slashComment && ch === '/' && src[i + 1] === '*') {
      let j = src.indexOf('*/', i + 2);
      j = j === -1 ? n : j + 2;
      parts.push(`<span class="hl-cm">${esc(src.slice(i, j))}</span>`);
      i = j;
      continue;
    }
    if (isSql && ch === '-' && src[i + 1] === '-') {
      let j = src.indexOf('\n', i);
      if (j === -1) j = n;
      parts.push(`<span class="hl-cm">${esc(src.slice(i, j))}</span>`);
      i = j;
      continue;
    }
    // Strings
    if (ch === '"' || ch === "'" || (lang === 'js' && ch === '`')) {
      const q = ch;
      let j = i + 1;
      while (j < n) {
        if (src[j] === '\\' && j + 1 < n) { j += 2; continue; }
        if (src[j] === q) { j++; break; }
        if (src[j] === '\n' && q !== '`') break;
        j++;
      }
      parts.push(`<span class="hl-st">${esc(src.slice(i, j))}</span>`);
      i = j;
      continue;
    }
    // Numbers
    if (/[0-9]/.test(ch) && (i === 0 || !/[a-zA-Z0-9_]/.test(src[i - 1]))) {
      let j = i + 1;
      while (j < n && /[0-9a-fA-FxX._]/.test(src[j])) j++;
      parts.push(`<span class="hl-nm">${esc(src.slice(i, j))}</span>`);
      i = j;
      continue;
    }
    // Identifiers / keywords
    if (/[a-zA-Z_]/.test(ch)) {
      let j = i + 1;
      while (j < n && /[a-zA-Z0-9_]/.test(src[j])) j++;
      const word = src.slice(i, j);
      const lookup = isSql ? word.toUpperCase() : word;
      if (kw.has(lookup)) {
        parts.push(`<span class="hl-kw">${esc(word)}</span>`);
      } else if (src[j] === '(') {
        parts.push(`<span class="hl-fn">${esc(word)}</span>`);
      } else {
        parts.push(esc(word));
      }
      i = j;
      continue;
    }
    parts.push(esc(ch));
    i++;
  }
  return parts.join('');
}

__exp.highlightCode = highlightCode;

},
"src/core/markdown.js": function(__exp, __req) {
// GFM Markdown -> Structured FolioSheet Section Cards + Safe HTML + Native MathML.

const { renderLatex, escapeXml } = __req("src/core/latex-mathml.js");
const { highlightCode } = __req("src/core/highlight.js");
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

function parseDocument(markdown) {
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
function toggleCardHiddenInMarkdown(markdown, cardId) {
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

function setCardColorInMarkdown(markdown, cardId, color) {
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

function moveCardInMarkdown(markdown, cardId, direction) {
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

__exp.parseDocument = parseDocument; __exp.toggleCardHiddenInMarkdown = toggleCardHiddenInMarkdown; __exp.setCardColorInMarkdown = setCardColorInMarkdown; __exp.moveCardInMarkdown = moveCardInMarkdown;

},
"src/core/math-normalize.js": function(__exp, __req) {
// Normalizes pasted AI outputs (ChatGPT, Claude, Gemini, Obsidian, Notion)
// while leaving fenced/inline code blocks and normal currency amounts untouched.

function normalizePastedMarkdown(input) {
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

__exp.normalizePastedMarkdown = normalizePastedMarkdown;

},
"src/core/exporter-tex.js": function(__exp, __req) {
// Converts FolioSheet Markdown + LaTeX into a clean, Overleaf-ready .tex file.

const { getPageDimensions } = __req("src/core/paper.js");
function escapeTexText(s) {
  return String(s)
    .replace(/\\/g, '\\textbackslash{}')
    .replace(/([&%$#_{}])/g, '\\$1')
    .replace(/~/g, '\\textasciitilde{}')
    .replace(/\^/g, '\\textasciicircum{}');
}

function convertInlineTex(raw) {
  const slots = [];
  const hold = (val) => {
    const id = slots.length;
    slots.push(val);
    return `\uE020${id}\uE021`;
  };

  let s = String(raw);
  // Protect inline code
  s = s.replace(/`([^`\n]+)`/g, (_, c) => hold(`\\texttt{${escapeTexText(c)}}`));
  // Protect inline math $...$
  s = s.replace(/\\\$/g, () => hold('\\$'));
  s = s.replace(/\$([^\n$]+?)\$/g, (m, tex) => {
    if (tex.startsWith(' ') || tex.endsWith(' ')) return m;
    return hold(`$${tex}$`);
  });
  // Protect \(...\)
  s = s.replace(/\\\(([\s\S]*?)\\\)/g, (_, tex) => hold(`$${tex.trim()}$`));
  // Strip embedded data images gracefully
  s = s.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_, alt) => hold(`\\textit{[Figure: ${escapeTexText((alt || 'image').split('|')[0])}]}`));
  // Links
  s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label) => escapeTexText(label));

  s = escapeTexText(s);
  s = s.replace(/\*\*\*([^*]+)\*\*\*/g, '\\textbf{\\textit{$1}}');
  s = s.replace(/\*\*([^*]+)\*\*/g, '\\textbf{$1}');
  s = s.replace(/\*([^*]+)\*/g, '\\textit{$1}');
  s = s.replace(/==([^=]+)==/g, '\\textbf{$1}');
  s = s.replace(/\uE020(\d+)\uE021/g, (_, i) => slots[Number(i)]);
  return s;
}

function exportToLatex(markdown, settings, sheetTitle = 'Cheat Sheet') {
  const dims = getPageDimensions(settings);
  const src = String(markdown ?? '').replace(/\r\n?/g, '\n');
  const lines = src.split('\n');
  const fontPt = Math.max(5, Math.min(12, Math.round(settings.fontSizePt || 8)));
  const extClassPt = fontPt <= 8 ? '8pt' : fontPt === 9 ? '9pt' : fontPt === 10 ? '10pt' : fontPt === 11 ? '11pt' : '12pt';

  const body = [];
  let inList = false;
  let inCode = false;
  let inMath = false;
  let title = sheetTitle;

  const closeList = () => {
    if (inList) {
      body.push('\\end{itemize}');
      inList = false;
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const t = line.trim();

    if (/^(```|~~~)/.test(t)) {
      closeList();
      if (!inCode) {
        body.push('\\begin{lstlisting}');
        inCode = true;
      } else {
        body.push('\\end{lstlisting}');
        inCode = false;
      }
      continue;
    }
    if (inCode) {
      body.push(line);
      continue;
    }

    if (t.startsWith('$$')) {
      closeList();
      if (t.length > 4 && t.endsWith('$$')) {
        body.push(`\\[${t.slice(2, -2).trim()}\\]`);
      } else if (!inMath) {
        body.push('\\[');
        if (t.slice(2).trim()) body.push(t.slice(2).trim());
        inMath = true;
      } else {
        body.push('\\]');
        inMath = false;
      }
      continue;
    }
    if (inMath) {
      if (t.endsWith('$$')) {
        if (t.slice(0, -2).trim()) body.push(t.slice(0, -2).trim());
        body.push('\\]');
        inMath = false;
      } else {
        body.push(line);
      }
      continue;
    }

    if (!t) {
      closeList();
      body.push('');
      continue;
    }

    if (/^(---\s*page\s*---|\\pagebreak|<!--\s*pagebreak\s*-->)$/i.test(t)) {
      closeList();
      body.push('\\end{multicols*}', '\\newpage', `\\begin{multicols*}{${dims.columns}}`);
      continue;
    }
    if (/^(---\s*col\s*---|\\columnbreak|<!--\s*colbreak\s*-->)$/i.test(t)) {
      closeList();
      body.push('\\columnbreak');
      continue;
    }

    const h1 = t.match(/^#\s+(.+)$/);
    if (h1) {
      title = h1[1].trim();
      continue;
    }

    const h2 = t.match(/^##\s+(.+)$/);
    if (h2) {
      closeList();
      const clean = h2[1].replace(/\s*\[[a-zA-Z]+\]/g, '').trim();
      body.push(`\\section*{${convertInlineTex(clean)}}`);
      continue;
    }

    const h3 = t.match(/^#{3,6}\s+(.+)$/);
    if (h3) {
      closeList();
      body.push(`\\subsection*{${convertInlineTex(h3[1].trim())}}`);
      continue;
    }

    const li = t.match(/^([-*+]|\d+[.)])\s+(.+)$/);
    if (li) {
      if (!inList) {
        body.push('\\begin{itemize}');
        inList = true;
      }
      body.push(`  \\item ${convertInlineTex(li[2])}`);
      continue;
    }

    // Simple markdown table
    if (i + 1 < lines.length && t.includes('|') && /^\s*\|?\s*:?-{2,}:?\s*(\||$)/.test(lines[i + 1])) {
      closeList();
      const split = (r) => r.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
      const hdr = split(t);
      const spec = hdr.map(() => 'l').join(' ');
      body.push(`\\begin{center}\\scriptsize\\begin{tabular}{${spec}}\\hline`);
      body.push(`${hdr.map(convertInlineTex).join(' & ')} \\\\ \\hline`);
      i += 2;
      while (i < lines.length && lines[i].trim() && lines[i].includes('|')) {
        const row = split(lines[i]);
        body.push(`${hdr.map((_, idx) => convertInlineTex(row[idx] || '')).join(' & ')} \\\\`);
        i++;
      }
      i--;
      body.push('\\hline\\end{tabular}\\end{center}');
      continue;
    }

    if (t.startsWith('>')) {
      closeList();
      const q = t.replace(/^>\s?/, '').replace(/^\[![a-zA-Z]+\]\s*/, '');
      body.push(`\\noindent\\textit{${convertInlineTex(q)}}\\\\`);
      continue;
    }

    closeList();
    body.push(convertInlineTex(t));
  }
  closeList();

  const exactPt = Number(settings.fontSizePt || 7.4).toFixed(2);
  const leadPt = (Number(settings.fontSizePt || 7.4) * Number(settings.lineHeight || 1.22)).toFixed(2);
  const hasCjk = /[\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/.test(src);

  return `% Exported from FolioSheet (Overleaf-ready)
%${hasCjk ? ' Note: Contains CJK characters — switch Overleaf compiler to XeLaTeX or LuaLaTeX.' : ' Compiles cleanly with pdfLaTeX, XeLaTeX, or LuaLaTeX.'}
\\documentclass[${extClassPt}]{extarticle}
${hasCjk ? '\\usepackage{xeCJK}' : '\\usepackage[utf8]{inputenc}\n\\usepackage[T1]{fontenc}'}
\\usepackage{amsmath,amssymb,mathtools}
\\usepackage{multicol}
\\usepackage{xcolor}
\\usepackage{enumitem}
\\usepackage{titlesec}
\\usepackage{listings}
\\usepackage[paperwidth=${dims.widthMm.toFixed(2)}mm,paperheight=${dims.heightMm.toFixed(2)}mm,margin=${Number(settings.marginMm || 6).toFixed(2)}mm]{geometry}

\\definecolor{fsInk}{HTML}{0F2942}
\\definecolor{fsTint}{HTML}{EFF6FF}
\\definecolor{fsRule}{HTML}{CBD5E1}

\\pagestyle{empty}
\\setlength{\\parindent}{0pt}
\\setlength{\\parskip}{1.5pt}
\\setlength{\\columnsep}{${Number(settings.colGapMm || 3).toFixed(2)}mm}
\\setlength{\\columnseprule}{0.3pt}
\\def\\columnseprulecolor{\\color{fsRule}}
\\setlist[itemize]{nosep,leftmargin=9pt,topsep=1pt}

\\titleformat{\\section}{\\bfseries\\color{fsInk}\\fontsize{${(Number(exactPt) * 1.1).toFixed(2)}pt}{${(Number(leadPt) * 1.05).toFixed(2)}pt}\\selectfont}{}{0pt}{}[\\vspace{-2pt}{\\color{fsRule}\\titlerule[0.5pt]}]
\\titlespacing*{\\section}{0pt}{4pt}{2pt}
\\titleformat{\\subsection}{\\bfseries\\fontsize{${exactPt}pt}{${leadPt}pt}\\selectfont}{}{0pt}{}
\\titlespacing*{\\subsection}{0pt}{2pt}{1pt}

\\lstset{
  basicstyle=\\ttfamily\\fontsize{${Math.max(4.5, Number(exactPt) * 0.88).toFixed(2)}pt}{${Math.max(5.5, Number(leadPt) * 0.88).toFixed(2)}pt}\\selectfont,
  breaklines=true,
  frame=single,
  rulecolor=\\color{fsRule},
  backgroundcolor=\\color{fsTint},
  aboveskip=2pt,
  belowskip=2pt,
  xleftmargin=2pt,
  xrightmargin=2pt
}

\\begin{document}
\\fontsize{${exactPt}pt}{${leadPt}pt}\\selectfont
${settings.showHeader ? `\\noindent\\textbf{\\large ${convertInlineTex(title)}}\\par\\vspace{2pt}\\hrule\\vspace{3pt}\n` : ''}\\begin{multicols*}{${dims.columns}}
${body.join('\n')}
\\end{multicols*}
\\end{document}
`;
}

__exp.exportToLatex = exportToLatex;

},
"src/core/exporter-html.js": function(__exp, __req) {
// Builds a portable, standalone, offline-ready HTML snapshot of the rendered cheat sheet.

const { escapeXml } = __req("src/core/latex-mathml.js");
function exportToStandaloneHtml({ title, pagesHtml, sheetCss, pageRuleCss, theme, font, imageFilter }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeXml(title || 'FolioSheet')}</title>
<style>
*,*::before,*::after{box-sizing:border-box}
body{margin:0;padding:24px;background:#eceef2;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;display:flex;flex-direction:column;align-items:center;gap:20px}
.print-bar{position:sticky;top:12px;z-index:20;display:flex;gap:10px;align-items:center;background:#0f172a;color:#fff;padding:8px 14px;border-radius:999px;font-size:13px;box-shadow:0 8px 24px rgba(15,23,42,.2)}
.print-bar button{background:#2563eb;color:#fff;border:0;border-radius:999px;padding:6px 14px;font-weight:600;cursor:pointer;font-size:12px}
.print-bar button:hover{background:#1d4ed8}
.sheet-stage{display:flex;flex-direction:column;align-items:center;gap:18px}
${sheetCss}
${pageRuleCss}
@media print{
  body{background:#fff;padding:0;margin:0;display:block}
  .print-bar,.page-caption{display:none!important}
  .sheet-stage{display:block;gap:0}
  .sheet-carrier,.sheet-page{box-shadow:none!important;margin:0!important}
}
</style>
</head>
<body>
<div class="print-bar">
  <span>${escapeXml(title || 'FolioSheet')}</span>
  <button onclick="window.print()">Print / Save PDF</button>
</div>
<div class="sheet-stage" data-theme="${escapeXml(theme)}" data-font="${escapeXml(font)}" data-img-filter="${escapeXml(imageFilter)}">
${pagesHtml}
</div>
</body>
</html>`;
}

__exp.exportToStandaloneHtml = exportToStandaloneHtml;

},
"src/core/license.js": function(__exp, __req) {
// Clean edition & optional Pro license activation (Lemon Squeezy CORS-native or custom endpoint).
// Offline Gumroad ZIP builds with EDITION = 'pro' unlock every feature out of the box.

const LICENSE_STORAGE_KEY = 'foliosheet_license_v1';

function getRuntimeConfig() {
  const winCfg = (typeof window !== 'undefined' && window.FOLIOSHEET_CONFIG) || {};
  const buildEdition = (typeof window !== 'undefined' && window.__FOLIOSHEET_EDITION__) || 'open';
  return {
    edition: winCfg.edition || buildEdition, // 'open' (MIT, all features unlocked) | 'pro' | 'freemium'
    repoUrl: (winCfg.repoUrl || '').trim(),
    checkoutUrl: (winCfg.checkoutUrl || '').trim(),
    priceLabel: winCfg.priceLabel || 'Free (MIT)',
    priceLabelZh: winCfg.priceLabelZh || '免费开源 (MIT)',
    lemonStoreId: String(winCfg.lemonStoreId || '').trim(),
    customVerifyUrl: (winCfg.customVerifyUrl || '').trim(),
    supportEmail: (winCfg.supportEmail || '').trim(),
  };
}

function getStoredLicense() {
  try {
    const raw = localStorage.getItem(LICENSE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && parsed.active && parsed.key) return parsed;
  } catch {
    // ignore storage errors
  }
  return null;
}

function clearStoredLicense() {
  try {
    localStorage.removeItem(LICENSE_STORAGE_KEY);
  } catch {
    // ignore
  }
}

function isProUnlocked() {
  const cfg = getRuntimeConfig();
  if (cfg.edition === 'open' || cfg.edition === 'pro') return true;
  return !!getStoredLicense();
}

async function activateLicenseKey(rawKey) {
  const key = String(rawKey || '').trim();
  if (key.length < 8) {
    return { ok: false, error: 'Please enter a valid license key.' };
  }
  const cfg = getRuntimeConfig();
  if (cfg.edition === 'pro') {
    return { ok: true, message: 'This offline edition is already Pro.' };
  }

  // Option A: Custom verification endpoint (e.g. bundled Cloudflare Worker for Gumroad)
  if (cfg.customVerifyUrl) {
    try {
      const res = await fetch(cfg.customVerifyUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ license_key: key, instance_name: 'FolioSheet Web' }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && (data.valid || data.activated || data.success)) {
        const record = { active: true, key: maskKey(key), provider: 'custom', activatedAt: Date.now() };
        localStorage.setItem(LICENSE_STORAGE_KEY, JSON.stringify(record));
        return { ok: true, record };
      }
      return { ok: false, error: data.error || data.message || 'License key could not be verified.' };
    } catch {
      return { ok: false, error: 'Network error contacting license server. Please try again.' };
    }
  }

  // Option B: Lemon Squeezy direct browser License API (supports CORS)
  if (cfg.lemonStoreId) {
    try {
      const res = await fetch('https://api.lemonsqueezy.com/v1/licenses/activate', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          license_key: key,
          instance_name: `FolioSheet-${navigator.platform || 'browser'}`,
        }),
      });
      const data = await res.json().catch(() => ({}));
      const storeMatch = !data?.meta?.store_id || String(data.meta.store_id) === cfg.lemonStoreId;
      if (res.ok && data.activated && storeMatch) {
        const record = {
          active: true,
          key: maskKey(key),
          provider: 'lemonsqueezy',
          instanceId: data?.instance?.id || '',
          activatedAt: Date.now(),
        };
        localStorage.setItem(LICENSE_STORAGE_KEY, JSON.stringify(record));
        return { ok: true, record };
      }
      return { ok: false, error: data.error || 'Invalid or already maxed-out license key.' };
    } catch {
      return { ok: false, error: 'Network error contacting Lemon Squeezy.' };
    }
  }

  return {
    ok: false,
    error: 'Online license verification is not configured on this host yet. Buyers of the Gumroad offline ZIP get FolioSheet Pro pre-unlocked.',
  };
}

function maskKey(key) {
  if (key.length <= 8) return '****';
  return `${key.slice(0, 4)}…${key.slice(-4)}`;
}

function isCheckoutConfigured(cfg = getRuntimeConfig()) {
  return Boolean(cfg.checkoutUrl && /^https?:\/\//i.test(cfg.checkoutUrl) && !cfg.checkoutUrl.includes('YOUR-'));
}

__exp.getRuntimeConfig = getRuntimeConfig; __exp.getStoredLicense = getStoredLicense; __exp.clearStoredLicense = clearStoredLicense; __exp.isProUnlocked = isProUnlocked; __exp.activateLicenseKey = activateLicenseKey; __exp.isCheckoutConfigured = isCheckoutConfigured;

},
"src/core/i18n.js": function(__exp, __req) {
// Full bilingual English / 中文 UI dictionary.

const STRINGS = {
  en: {
    brandSub: 'Offline Cheat Sheet Studio',
    sheets: 'Sheets',
    templates: 'Templates',
    prompts: 'AI Prompts',
    export: 'Export / PDF',
    upgrade: 'Get Pro',
    proBadge: 'PRO',
    autoFit: 'Auto-Fit',
    autoFitTitle: 'Maximize readable font size to fit exact target page count (Ctrl+Shift+F)',
    target: 'Target',
    freeFlow: 'Auto',
    paper: 'Paper',
    portrait: 'Portrait',
    landscape: 'Landscape',
    cols: 'Cols',
    autoCols: 'Auto',
    layout: 'Layout',
    theme: 'Theme',
    font: 'Font',
    printPdf: 'Print / PDF',
    editor: 'Editor',
    preview: 'Preview',
    outline: 'Outline',
    fitZoom: 'Fit',
    statusFits: 'Fits',
    statusTight: 'Fits · Tiny text',
    statusOverflow: 'Overflow',
    pagesUnit: 'p',
    full: 'full',
    clickAutoFit: 'Click Auto-Fit',
    savedLocal: 'Saved locally',
    words: 'words',
    formulas: 'formulas',
    cards: 'cards',
    mathWarn: 'math warning(s)',
    newSheet: 'New Blank Sheet',
    importMd: 'Import / Merge .md',
    importJson: 'Import Backup',
    exportJson: 'Backup JSON',
    duplicate: 'Duplicate',
    rename: 'Rename',
    delete: 'Delete',
    confirmDelete: 'Delete this sheet?',
    copyPrompt: 'Copy Prompt',
    copied: 'Copied!',
    useTemplate: 'New Sheet',
    replaceCurrent: 'Replace',
    close: 'Close',
    layoutSettings: 'Layout & Typography',
    fontSize: 'Font Size',
    lineHeight: 'Line Height',
    margin: 'Margin',
    colGap: 'Column Gap',
    cardGap: 'Card Gap',
    cardPad: 'Card Padding',
    packMode: 'Packing Mode',
    packSeq: 'Reading Order',
    packDense: 'Dense Pack',
    showHeader: 'Title Header',
    showCutMarks: 'Crop Marks (Cards)',
    carrierPaper: 'Print Carrier',
    imageFilter: 'Image Ink-Saver',
    resetLayout: 'Reset Defaults',
    autoColsLabel: 'Optimize column count during Auto-Fit',
    exportTitle: 'Export & Print',
    printTipTitle: 'For crisp 1:1 vector PDF:',
    printTip1: 'Enable "Background graphics" in Chrome/Edge print dialog for colored card headers.',
    printTip2: 'Keep Scale at 100% (Actual size) and Margins at Default/None.',
    printTipCard: 'Index Card Mode: Cards are centered on Letter/A4 with dashed crop marks. Print at 100% (flip on short edge for front/back landscape) and trim.',
    downloadTex: 'Overleaf LaTeX (.tex)',
    downloadHtml: 'Standalone HTML (.html)',
    downloadMd: 'Markdown (.md)',
    downloadJson: 'Sheet Backup (.json)',
    promptsTitle: 'Zero-Subscription AI Prompts',
    promptsSub: 'Paste any prompt + your lecture slides into ChatGPT, Claude, or Gemini, then paste the output straight back here — math delimiters are auto-fixed.',
    templatesTitle: 'STEM & University Templates',
    templatesSub: '18 exam-ready, formula-checked starter templates. Edit any card or paste your own notes.',
    all: 'All',
    proTitle: 'Unlock FolioSheet Pro',
    proSub: 'Pay once. Zero subscriptions. Runs 100% offline forever.',
    proCompare: 'Compare with €9/mo AI cheat-sheet wrappers — use the AI you already have.',
    freeTier: 'Free',
    proTier: 'Pro (Lifetime)',
    buyPro: 'Get Pro Lifetime',
    haveKey: 'Already have a license key?',
    activate: 'Activate',
    keyPlaceholder: 'Paste your license key…',
    checkoutNotSet: 'Checkout URL is not set yet. Open site-config.js and paste your Gumroad or Lemon Squeezy link.',
    proFeatureToast: 'Pro feature — unlock lifetime access or use the offline Pro edition.',
    normalizedToast: (n) => `Auto-fixed ${n} LaTeX equation(s) from AI paste`,
    autoFitOk: (pt, c, p) => `Auto-Fit: ${pt.toFixed(1)} pt · ${c} col${c > 1 ? 's' : ''} · ${p} page${p > 1 ? 's' : ''}`,
    autoFitTight: (pt) => `Fits at ${pt.toFixed(1)} pt — consider hiding a card or adding a page for readability`,
    autoFitFail: 'Too much content even at 4.0 pt — hide some cards, shrink margins, or switch to 2 pages.',
    imgAdded: 'Image pasted & compressed locally',
    imgTooBig: 'Storage nearly full — try a smaller image or export a backup.',
    freeSheetLimit: 'Free edition allows up to 3 saved sheets. Upgrade to Pro for unlimited sheets.',
    tbCard: 'Card',
    tbMath: '$x$',
    tbBlock: '$$',
    tbCode: 'Code',
    tbTable: 'Table',
    tbCallout: 'Box',
    tbImg: 'Image',
    tbBreak: 'Page Break',
    tbShortcuts: 'Help',
    noCards: 'Add ## Heading lines to create section cards.',
    hiddenLabel: 'Hidden',
    pageOf: (a, b) => `Page ${a} of ${b}`,
    frontSide: 'Front',
    backSide: 'Back',
    cont: '(cont.)',
    shortcutsTitle: 'Shortcuts & Syntax',
    homeLink: 'Home',
    editorPlaceholder: '# Course Final Cheat Sheet\n> Quick subtitle or exam date\n\n## Core Formulas [blue]\n- Inline math: $E = mc^2$\n- Block math:\n$$\n\\int_0^\\infty e^{-x^2}\\,dx = \\frac{\\sqrt{\\pi}}{2}\n$$\n\n> [!warn] Watch out for sign errors!\n\n---page---\n\n## Page 2 Notes [emerald]\nPaste directly from ChatGPT, Claude, or Gemini!',
  },
  zh: {
    brandSub: '离线自动排版小抄工作台',
    sheets: '我的小抄',
    templates: '模板库',
    prompts: 'AI 提示词',
    export: '导出 / PDF',
    upgrade: '升级 Pro',
    proBadge: 'PRO',
    autoFit: '一键适配',
    autoFitTitle: '自动二分搜索最大可读字号，严格塞进目标页数 (Ctrl+Shift+F)',
    target: '目标页数',
    freeFlow: '自由',
    paper: '纸张',
    portrait: '纵向',
    landscape: '横向',
    cols: '分栏',
    autoCols: '自动',
    layout: '排版',
    theme: '主题',
    font: '字体',
    printPdf: '打印 / PDF',
    editor: '编辑区',
    preview: '实时预览',
    outline: '卡片大纲',
    fitZoom: '适应',
    statusFits: '刚好塞下',
    statusTight: '塞下 · 字偏小',
    statusOverflow: '已超出',
    pagesUnit: '页',
    full: '满页率',
    clickAutoFit: '点一键适配',
    savedLocal: '已本地保存',
    words: '词',
    formulas: '公式',
    cards: '卡片',
    mathWarn: '处公式提示',
    newSheet: '新建空白小抄',
    importMd: '导入 / 合并 .md',
    importJson: '导入备份',
    exportJson: '导出 JSON 备份',
    duplicate: '复制一份',
    rename: '重命名',
    delete: '删除',
    confirmDelete: '确定删除这份小抄吗？',
    copyPrompt: '复制提示词',
    copied: '已复制！',
    useTemplate: '新建使用',
    replaceCurrent: '替换当前',
    close: '关闭',
    layoutSettings: '排版与字体微调',
    fontSize: '字号',
    lineHeight: '行距',
    margin: '页边距',
    colGap: '栏间距',
    cardGap: '卡片间距',
    cardPad: '卡片内边距',
    packMode: '排布策略',
    packSeq: '顺序流式',
    packDense: '紧密拼排',
    showHeader: '显示标题栏',
    showCutMarks: '显示裁切线（索引卡）',
    carrierPaper: '打印底纸',
    imageFilter: '图片省墨滤镜',
    resetLayout: '恢复默认',
    autoColsLabel: '一键适配时同时优化分栏数',
    exportTitle: '导出与打印',
    printTipTitle: '打印高清矢量 PDF 小提示：',
    printTip1: '在浏览器打印弹窗勾选“背景图形”，即可保留彩色卡片标题栏。',
    printTip2: '缩放保持 100%（实际大小），边距选“默认”或“无”。',
    printTipCard: '索引卡模式：卡片已居中排在 Letter/A4 纸上并带虚线裁切线，100% 实际大小打印（横向双面请选短边翻转）后沿线裁剪即可。',
    downloadTex: 'Overleaf LaTeX (.tex)',
    downloadHtml: '单文件网页 (.html)',
    downloadMd: 'Markdown (.md)',
    downloadJson: '备份文件 (.json)',
    promptsTitle: '零订阅 AI 提炼提示词库',
    promptsSub: '把提示词和你的课件 PDF 一起发给你已有的 ChatGPT / Claude / Gemini，再把回复直接粘贴回来——公式分隔符会自动修复。',
    templatesTitle: '大学 STEM 考前模板库',
    templatesSub: '18 份公式已校验的高密度小抄模板（含双面索引卡与双语高数），支持直接修改。',
    all: '全部',
    proTitle: '解锁 FolioSheet Pro',
    proSub: '一次买断，永久离线，告别每月订阅。',
    proCompare: '对比同类 €9/月 的 AI 套壳网站——直接用你已有的 AI，立省订阅费。',
    freeTier: '免费版',
    proTier: 'Pro 买断版',
    buyPro: '获取 Pro 买断版',
    haveKey: '已有激活码？',
    activate: '激活',
    keyPlaceholder: '粘贴你的 License Key…',
    checkoutNotSet: '尚未配置收款链接。请在 site-config.js 中填入你的 Gumroad 或 Lemon Squeezy 链接。',
    proFeatureToast: '此为 Pro 功能，升级买断版或使用离线 Pro 包即可解锁。',
    normalizedToast: (n) => `已自动修复粘贴内容中的 ${n} 处 LaTeX 公式`,
    autoFitOk: (pt, c, p) => `已适配：${pt.toFixed(1)} pt · ${c} 栏 · 刚好 ${p} 页`,
    autoFitTight: (pt) => `已塞进 ${pt.toFixed(1)} pt，字号偏小——建议隐藏 1 张卡片或改用 2 页`,
    autoFitFail: '即便缩到 4.0 pt 仍超出，请隐藏部分卡片、调小边距或改为 2 页。',
    imgAdded: '图片已本地压缩并插入',
    imgTooBig: '浏览器本地存储接近上限，建议换小一点的图片或先导出备份。',
    freeSheetLimit: '免费版最多保存 3 份小抄，升级 Pro 可无限保存。',
    tbCard: '卡片',
    tbMath: '$公式$',
    tbBlock: '$$块$$',
    tbCode: '代码',
    tbTable: '表格',
    tbCallout: '提示框',
    tbImg: '插图',
    tbBreak: '分页',
    tbShortcuts: '语法',
    noCards: '输入 ## 标题 即可生成一张知识卡片。',
    hiddenLabel: '已隐藏',
    pageOf: (a, b) => `第 ${a} / ${b} 页`,
    frontSide: '正面',
    backSide: '背面',
    cont: '(续)',
    shortcutsTitle: '快捷键与 Markdown 语法',
    homeLink: '首页',
    editorPlaceholder: '# 期末考试小抄\n> 课程名 · 考试日期\n\n## 核心公式 [blue]\n- 行内公式：$E = mc^2$\n- 独立公式：\n$$\n\\int_0^\\infty e^{-x^2}\\,dx = \\frac{\\sqrt{\\pi}}{2}\n$$\n\n> [!warn] 注意正负号！\n\n---page---\n\n## 第二页笔记 [emerald]\n支持直接粘贴 ChatGPT / Claude / Gemini 的回答！',
  },
};

function detectLang() {
  try {
    const saved = localStorage.getItem('foliosheet_lang');
    if (saved === 'en' || saved === 'zh') return saved;
  } catch { /* ignore */ }
  return 'en';
}

__exp.detectLang = detectLang; __exp.STRINGS = STRINGS;

},
"src/data/templates.js": function(__exp, __req) {
// 12 verified, exam-ready STEM & university starter cheat sheets (+ Blank).
// All LaTeX formulas are verified against latex-mathml.js by tests/templates.test.mjs.

const r = String.raw;
const B = '`';

const TEMPLATES = [
  {
    id: 'calculus-1-2',
    title: 'Calculus I & II',
    titleZh: '微积分 I & II',
    category: 'Math',
    pro: false,
    descEn: 'Limits, derivatives, integration techniques, series convergence tests, and Taylor expansions.',
    descZh: '极限、导数、积分技巧、级数收敛判别法与泰勒展开。',
    settings: { paper: 'letter', orientation: 'landscape', columns: 3, targetPages: 1, theme: 'stem', font: 'sans', fontSizePt: 7.0, lineHeight: 1.18, marginMm: 5.5 },
    markdown: r`# Calculus I & II — Exam Reference
> Limits · Derivatives · Integrals · Infinite Series · Taylor

## Limits & Continuity [blue]
- **Special limits:** $\lim_{x\to 0}\frac{\sin x}{x} = 1$, $\lim_{x\to 0}\frac{1-\cos x}{x} = 0$, $\lim_{n\to\infty}\left(1+\frac{x}{n}\right)^n = e^x$
- **Squeeze:** $g(x)\le f(x)\le h(x)$ and $\lim g = \lim h = L \implies \lim f = L$.
- **L'Hôpital:** If $\frac{0}{0}$ or $\frac{\infty}{\infty}$, then $\lim \frac{f(x)}{g(x)} = \lim \frac{f'(x)}{g'(x)}$.
- **Indeterminate forms:** Rewrite $0\cdot\infty$, $\infty-\infty$ as fractions; use $y = e^{\ln y}$ for $1^\infty, 0^0, \infty^0$.
- **IVT:** $f$ continuous on $[a,b]$ hits every value between $f(a)$ and $f(b)$.

> [!thm] Mean Value Theorem (MVT)
> Continuous on $[a,b]$, differentiable on $(a,b)$ $\implies \exists c\in(a,b)$ with $f'(c) = \frac{f(b)-f(a)}{b-a}$.

## Differentiation Rules [emerald]
- **Product:** $(fg)' = f'g + fg'$ · **Quotient:** $\left(\frac{f}{g}\right)' = \frac{f'g - fg'}{g^2}$
- **Chain:** $\frac{d}{dx}f(g(x)) = f'(g(x))g'(x)$
- **Inverse:** $(f^{-1})'(y) = \frac{1}{f'(f^{-1}(y))}$

| $f(x)$ | $f'(x)$ | $f(x)$ | $f'(x)$ |
| :--- | :--- | :--- | :--- |
| $x^n$ | $nx^{n-1}$ | $\sin x / \cos x$ | $\cos x / -\sin x$ |
| $a^x$ | $a^x \ln a$ | $\tan x$ | $\sec^2 x$ |
| $\ln|x|$ | $1/x$ | $\sec x$ | $\sec x \tan x$ |
| $\arcsin x$ | $\frac{1}{\sqrt{1-x^2}}$ | $\arctan x$ | $\frac{1}{1+x^2}$ |

- **2nd Deriv. Test:** $f'(c)=0$: $f''(c)>0 \to$ local min; $f''(c)<0 \to$ local max.

## Integration Core [violet]
- **FTC I:** $\frac{d}{dx}\int_a^{g(x)} f(t)\,dt = f(g(x))g'(x)$ · **FTC II:** $\int_a^b f(x)\,dx = F(b)-F(a)$
- **By Parts (LIATE):** $\int u\,dv = uv - \int v\,du$ *(Log, Inv trig, Alg, Trig, Exp)*
- **Key integrals:**
  - $\int \tan x\,dx = -\ln|\cos x| + C$
  - $\int \sec x\,dx = \ln|\sec x + \tan x| + C$
  - $\int \frac{dx}{a^2+x^2} = \frac{1}{a}\arctan\frac{x}{a} + C$
  - $\int \frac{dx}{\sqrt{a^2-x^2}} = \arcsin\frac{x}{a} + C$
- **Trig Identities:** $\sin^2 x = \frac{1-\cos 2x}{2}$, $\cos^2 x = \frac{1+\cos 2x}{2}$, $1+\tan^2 x = \sec^2 x$.

| Expression | Substitution | Identity Used |
| :--- | :--- | :--- |
| $\sqrt{a^2-x^2}$ | $x = a\sin\theta$ | $1-\sin^2\theta = \cos^2\theta$ |
| $\sqrt{a^2+x^2}$ | $x = a\tan\theta$ | $1+\tan^2\theta = \sec^2\theta$ |
| $\sqrt{x^2-a^2}$ | $x = a\sec\theta$ | $\sec^2\theta-1 = \tan^2\theta$ |

## Applications & Polar [teal]
- **Arc length:** $L = \int_a^b \sqrt{1+[f'(x)]^2}\,dx = \int_\alpha^\beta \sqrt{\left(\frac{dx}{dt}\right)^2+\left(\frac{dy}{dt}\right)^2}\,dt$
- **Washer:** $V = \pi\int_a^b (R^2-r^2)\,dx$ · **Shell:** $V = 2\pi\int_a^b x\,f(x)\,dx$
- **Average value:** $f_{\text{avg}} = \frac{1}{b-a}\int_a^b f(x)\,dx$
- **Polar area:** $A = \frac{1}{2}\int_\alpha^\beta r(\theta)^2\,d\theta$ with $x=r\cos\theta$, $y=r\sin\theta$.

## Series Convergence Tests [amber]
| Test | Condition / Compute | Converges if |
| :--- | :--- | :--- |
| $n$-th Term | $\lim_{n\to\infty} a_n$ | $\neq 0 \implies$ **div** |
| Geometric | $\sum ar^n$ | $|r|<1$; sum $\frac{a}{1-r}$ |
| $p$-Series | $\sum 1/n^p$ | $p > 1$ |
| Integral | $f\ge 0$, cont., decr. | $\int_1^\infty f(x)\,dx < \infty$ |
| Limit Comp. | $L = \lim a_n/b_n > 0$ | Same as $\sum b_n$ |
| Ratio | $L = \lim |a_{n+1}/a_n|$ | $L<1$ ($L>1$ div) |
| Root | $L = \lim |a_n|^{1/n}$ | $L<1$ ($L>1$ div) |
| Alternating | $\sum (-1)^n b_n$ | $b_n \downarrow 0$ |

> [!warn] Common Traps
> 1. $\lim a_n = 0$ does **NOT** prove convergence (e.g. $\sum 1/n$ diverges).
> 2. Always test **both endpoints** separately for interval of convergence.

## Taylor & Maclaurin Series [rose]
$$f(x) = \sum_{n=0}^{\infty} \frac{f^{(n)}(a)}{n!}(x-a)^n, \qquad |R_n(x)| \le \frac{M}{(n+1)!}|x-a|^{n+1}$$
- $\frac{1}{1-x} = \sum_{n=0}^\infty x^n = 1 + x + x^2 + \cdots$ · $(|x|<1)$
- $e^x = \sum_{n=0}^\infty \frac{x^n}{n!} = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \cdots$ · $(R=\infty)$
- $\sin x = \sum_{n=0}^\infty \frac{(-1)^n x^{2n+1}}{(2n+1)!} = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \cdots$ · $(R=\infty)$
- $\cos x = \sum_{n=0}^\infty \frac{(-1)^n x^{2n}}{(2n)!} = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \cdots$ · $(R=\infty)$
- $\ln(1+x) = \sum_{n=1}^\infty \frac{(-1)^{n-1}x^n}{n} = x - \frac{x^2}{2} + \frac{x^3}{3} - \cdots$ · $(-1<x\le 1)$
- $\arctan x = \sum_{n=0}^\infty \frac{(-1)^n x^{2n+1}}{2n+1} = x - \frac{x^3}{3} + \frac{x^5}{5} - \cdots$ · $(|x|\le 1)$
- **Alt. series error:** $|R_n| \le b_{n+1}$ (first omitted term).`,
  },
  {
    id: 'linear-algebra',
    title: 'Linear Algebra',
    titleZh: '线性代数',
    category: 'Math',
    pro: false,
    descEn: 'Matrix ops, determinants, Four Fundamental Subspaces, eigenvalues, orthogonality, and SVD.',
    descZh: '矩阵运算、行列式、四个基本子空间、特征值、正交投影与 SVD。',
    settings: { paper: 'letter', orientation: 'landscape', columns: 3, targetPages: 1, theme: 'stem', font: 'sans', fontSizePt: 7.0, lineHeight: 1.19, marginMm: 5.5 },
    markdown: r`# Linear Algebra — Exam Reference
> Subspaces · Determinants · Eigenvalues · Orthogonality · SVD

## Systems & Four Subspaces [blue]
For $A \in \mathbb{R}^{m\times n}$ with rank $r$ (number of pivots in $\text{rref}(A)$):

| Subspace | Lives in | Dim | Basis |
| :--- | :--- | :--- | :--- |
| Column $\mathcal{C}(A)$ | $\mathbb{R}^m$ | $r$ | Pivot cols of **original** $A$ |
| Row $\mathcal{C}(A^T)$ | $\mathbb{R}^n$ | $r$ | Nonzero rows of $\text{rref}(A)$ |
| Null $\mathcal{N}(A)$ | $\mathbb{R}^n$ | $n-r$ | Special solutions ($Ax=0$) |
| Left Null $\mathcal{N}(A^T)$ | $\mathbb{R}^m$ | $m-r$ | Solutions of $A^T y = 0$ |

- **Rank-Nullity:** $\operatorname{rank}(A) + \operatorname{nullity}(A) = n$.
- **Orthogonal complements:** $\mathcal{C}(A^T) \perp \mathcal{N}(A)$ and $\mathcal{C}(A) \perp \mathcal{N}(A^T)$.
- **General solution** of $Ax = b$: $x = x_p + x_n$ where $x_n \in \mathcal{N}(A)$.

## Matrix Algebra & Inverses [emerald]
- $(AB)^T = B^T A^T$, $(AB)^{-1} = B^{-1}A^{-1}$, $(A^{-1})^T = (A^T)^{-1}$.
- **$2\times 2$ inverse:**
$$\begin{pmatrix}a & b \\ c & d\end{pmatrix}^{-1} = \frac{1}{ad-bc}\begin{pmatrix}d & -b \\ -c & a\end{pmatrix}$$
- **Gauss-Jordan:** Row reduce $[A \mid I] \to [I \mid A^{-1}]$.
- **Invertible Matrix Theorem ($n\times n$):** All equivalent:
  1. $A^{-1}$ exists · 2. $\det(A) \neq 0$ · 3. $\operatorname{rank}(A) = n$
  4. $\mathcal{N}(A) = \{0\}$ · 5. Cols linearly independent & span $\mathbb{R}^n$
  6. $\lambda = 0$ is **not** an eigenvalue of $A$.

## Determinants [violet]
- **Row ops:** Swap rows $\to \times(-1)$; scale row by $k \to \times k$; add multiple of row to another $\to$ unchanged.
- $\det(AB) = \det(A)\det(B)$, $\det(A^T) = \det(A)$, $\det(cA) = c^n\det(A)$.
- $\det(A^{-1}) = \frac{1}{\det(A)}$. Triangular matrix: product of diagonal entries.
- **Cofactor expansion:** $\det(A) = \sum_{j=1}^n (-1)^{i+j} a_{ij} \det(M_{ij})$.
- **Cramer's rule:** $x_j = \frac{\det(A_j(b))}{\det(A)}$ (replace col $j$ with $b$).
- **Geometry:** $|\det(A)|$ = volume scaling factor of transformation $x \mapsto Ax$.

## Orthogonality & Least Squares [teal]
- **Dot product:** $u\cdot v = u^T v = \|u\|\|v\|\cos\theta$. **Cauchy-Schwarz:** $|u\cdot v| \le \|u\|\|v\|$.
- **Orthogonal matrix $Q$:** Orthonormal cols $\implies Q^T Q = I$. Square $Q \implies Q^{-1}=Q^T$, preserves lengths $\|Qx\|=\|x\|$, $\det Q = \pm 1$.
- **Projection onto $a$:** $\operatorname{proj}_a(b) = \frac{a^T b}{a^T a} a$, matrix $P = \frac{aa^T}{a^T a}$.
- **Projection onto $\mathcal{C}(A)$:** $P = A(A^T A)^{-1} A^T$ ($P^2=P$, $P^T=P$).
- **Normal equations (Least Squares):** Minimize $\|Ax-b\|_2^2$:
$$A^T A \hat{x} = A^T b \implies \hat{x} = (A^T A)^{-1} A^T b$$
- **Gram-Schmidt:** $v_k = a_k - \sum_{j=1}^{k-1}(q_j^T a_k) q_j$, then $q_k = v_k / \|v_k\|$. Gives $A = QR$ ($R$ upper triangular).

## Eigenvalues & Diagonalization [amber]
- $Av = \lambda v$ ($v\neq 0$) $\iff \det(A - \lambda I) = 0$.
- **Trace & Det checks:** $\sum_{i=1}^n \lambda_i = \operatorname{tr}(A)$ and $\prod_{i=1}^n \lambda_i = \det(A)$.
- **$2\times 2$ shortcut:** $\lambda^2 - \operatorname{tr}(A)\lambda + \det(A) = 0$.
- **Diagonalization:** $A = S\Lambda S^{-1} \iff$ $n$ linearly independent eigenvectors (for each $\lambda$, $\text{GM} = \dim\mathcal{N}(A-\lambda I) = \text{AM}$).
- **Powers:** $A^k = S\Lambda^k S^{-1}$, $e^{At} = S e^{\Lambda t} S^{-1}$.
- **Eigenvalues of $A^k$:** $\lambda^k$; of $A^{-1}$: $1/\lambda$; of $A+cI$: $\lambda+c$.

> [!thm] Spectral Theorem
> If $A = A^T$ (real symmetric), then all $\lambda_i \in \mathbb{R}$, distinct eigenspaces are orthogonal, and $A = Q\Lambda Q^T$.

## Positive Definite & SVD [rose]
- **Symmetric $A$ is PD** ($x^T A x > 0\;\forall x\neq 0$) $\iff$ all $\lambda_i > 0$ $\iff$ all pivots $> 0$ $\iff$ all leading principal minors $> 0$ $\iff A = R^T R$ (full col rank).
- **SVD ($A \in \mathbb{R}^{m\times n}$):**
$$A = U \Sigma V^T = \sum_{i=1}^r \sigma_i u_i v_i^T$$
  - $v_i$: orthonormal eigenvectors of $A^T A$ (right singular vectors).
  - $\sigma_i = \sqrt{\lambda_i(A^T A)} > 0$: singular values, ordered $\sigma_1 \ge \cdots \ge \sigma_r$.
  - $u_i = \frac{1}{\sigma_i} A v_i$: orthonormal eigenvectors of $AA^T$ (left singular vectors).
  - **Best rank-$k$ approx (Eckart-Young):** $A_k = \sum_{i=1}^k \sigma_i u_i v_i^T$.
  - **Pseudoinverse:** $A^+ = V \Sigma^+ U^T$. **Condition #:** $\kappa_2(A) = \sigma_1/\sigma_r$.

> [!warn] Common Traps
> Never pull pivot columns from $\text{rref}(A)$ for $\mathcal{C}(A)$ — always take the corresponding columns from the **original** $A$.`,
  },
  {
    id: 'probability-stats',
    title: 'Probability & Statistics',
    titleZh: '概率论与数理统计',
    category: 'Math',
    pro: true,
    descEn: 'Bayes, discrete/continuous distributions table, moments, CLT, confidence intervals, and MLE.',
    descZh: '贝叶斯、离散/连续分布速查表、中心极限定理、置信区间、假设检验与 MLE。',
    settings: { paper: 'letter', orientation: 'landscape', columns: 3, targetPages: 1, theme: 'stem', font: 'sans', fontSizePt: 7.0, lineHeight: 1.18, marginMm: 5.5 },
    markdown: r`# Probability & Statistics — Exam Sheet
> Counting · Bayes · Distributions · CLT · Hypothesis Testing

## Axioms, Counting & Bayes [blue]
- **Inclusion-Exclusion:** $P(A\cup B) = P(A)+P(B)-P(A\cap B)$.
- **Permutations:** $P(n,k) = \frac{n!}{(n-k)!}$ · **Combinations:** $\binom{n}{k} = \frac{n!}{k!(n-k)!}$.
- **Stars & Bars:** $k$ identical items into $n$ bins: $\binom{n+k-1}{k}$.
- **Conditional:** $P(A\mid B) = \frac{P(A\cap B)}{P(B)}$. **Indep:** $P(A\cap B)=P(A)P(B)$.
- **Law of Total Prob:** $P(B) = \sum_i P(B\mid A_i)P(A_i)$.
- **Bayes' Theorem:**
$$P(A_i\mid B) = \frac{P(B\mid A_i)P(A_i)}{\sum_j P(B\mid A_j)P(A_j)}$$

## Expectation, Variance & Cov [emerald]
- **Linearity (always!):** $\mathbb{E}[aX + bY + c] = a\mathbb{E}[X] + b\mathbb{E}[Y] + c$.
- **LOTUS:** $\mathbb{E}[g(X)] = \sum g(x)p(x)$ or $\int g(x)f(x)\,dx$.
- **Variance:** $\operatorname{Var}(X) = \mathbb{E}[X^2] - (\mathbb{E}[X])^2$, $\operatorname{Var}(aX+b)=a^2\operatorname{Var}(X)$.
- **Covariance:** $\operatorname{Cov}(X,Y) = \mathbb{E}[XY] - \mathbb{E}[X]\mathbb{E}[Y]$.
- **Sum variance:** $\operatorname{Var}(X\pm Y) = \operatorname{Var}(X)+\operatorname{Var}(Y)\pm 2\operatorname{Cov}(X,Y)$.
- **Correlation:** $\rho = \frac{\operatorname{Cov}(X,Y)}{\sigma_X \sigma_Y} \in [-1,1]$.
- **Adam / Eve:** $\mathbb{E}[X]=\mathbb{E}[\mathbb{E}[X\mid Y]]$; $\operatorname{Var}(X)=\mathbb{E}[\operatorname{Var}(X\mid Y)]+\operatorname{Var}(\mathbb{E}[X\mid Y])$.
- **MGF:** $M_X(t) = \mathbb{E}[e^{tX}]$, $M_X^{(k)}(0) = \mathbb{E}[X^k]$, $M_{X+Y}(t)=M_X(t)M_Y(t)$ (indep).

## Discrete Distributions [violet]
| Dist | PMF $P(X=k)$ | $\mathbb{E}[X]$ | $\operatorname{Var}(X)$ |
| :--- | :--- | :--- | :--- |
| $\text{Bern}(p)$ | $p^k(1-p)^{1-k}$ | $p$ | $p(1-p)$ |
| $\text{Bin}(n,p)$ | $\binom{n}{k}p^k(1-p)^{n-k}$ | $np$ | $np(1-p)$ |
| $\text{Geom}(p)$* | $(1-p)^{k-1}p$ | $1/p$ | $(1-p)/p^2$ |
| $\text{Pois}(\lambda)$ | $e^{-\lambda}\lambda^k / k!$ | $\lambda$ | $\lambda$ |
| $\text{HGeom}$ | $\frac{\binom{K}{k}\binom{N-K}{n-k}}{\binom{N}{n}}$ | $n\frac{K}{N}$ | $np(1-p)\frac{N-n}{N-1}$ |

*\*Trials until 1st success ($k\ge 1$). Check if your course counts failures ($k\ge 0$, mean $\frac{1-p}{p}$)!*

## Continuous Distributions [teal]
| Dist | PDF $f(x)$ | $\mathbb{E}[X]$ | $\operatorname{Var}(X)$ |
| :--- | :--- | :--- | :--- |
| $\text{Unif}(a,b)$ | $\frac{1}{b-a}$ | $\frac{a+b}{2}$ | $\frac{(b-a)^2}{12}$ |
| $\text{Exp}(\lambda)$ | $\lambda e^{-\lambda x}\;(x\ge 0)$ | $1/\lambda$ | $1/\lambda^2$ |
| $\mathcal{N}(\mu,\sigma^2)$ | $\frac{1}{\sigma\sqrt{2\pi}}e^{-\frac{(x-\mu)^2}{2\sigma^2}}$ | $\mu$ | $\sigma^2$ |
| $\text{Gamma}(\alpha,\beta)$ | $\frac{\beta^\alpha}{\Gamma(\alpha)}x^{\alpha-1}e^{-\beta x}$ | $\alpha/\beta$ | $\alpha/\beta^2$ |
| $\text{Beta}(\alpha,\beta)$ | $\frac{1}{B(\alpha,\beta)}x^{\alpha-1}(1-x)^{\beta-1}$ | $\frac{\alpha}{\alpha+\beta}$ | $\frac{\alpha\beta}{(\alpha+\beta)^2(\alpha+\beta+1)}$ |

- **Memoryless ($\text{Exp}$, $\text{Geom}$):** $P(X>s+t\mid X>s) = P(X>t)$.
- **Transform:** If $Y=g(X)$ monotone, $f_Y(y) = f_X(g^{-1}(y))\left|\frac{d}{dy}g^{-1}(y)\right|$.
- **68–95–99.7:** $\mu\pm 1\sigma$ (68%), $\pm 2\sigma$ (95%), $\pm 3\sigma$ (99.7%).

## Inequalities & Limit Theorems [amber]
- **Markov ($X\ge 0, a>0$):** $P(X\ge a) \le \frac{\mathbb{E}[X]}{a}$.
- **Chebyshev:** $P(|X-\mu|\ge k\sigma) \le \frac{1}{k^2}$.
- **Jensen ($g$ convex):** $g(\mathbb{E}[X]) \le \mathbb{E}[g(X)]$.
- **WLLN:** $\bar{X}_n \xrightarrow{p} \mu$ as $n\to\infty$.
- **CLT:** For i.i.d. $X_i$ with mean $\mu$, variance $\sigma^2 < \infty$:
$$\frac{\bar{X}_n - \mu}{\sigma/\sqrt{n}} = \frac{S_n - n\mu}{\sigma\sqrt{n}} \xrightarrow{d} \mathcal{N}(0,1)$$

## Inference, CI & MLE [rose]
- **MLE:** $\hat{\theta}_{\text{MLE}} = \arg\max_\theta \sum_{i=1}^n \ln f(x_i;\theta)$ (set $\frac{\partial \ell}{\partial \theta}=0$, check 2nd deriv).
- **Mean CI ($\sigma$ known):** $\bar{x} \pm z_{\alpha/2}\frac{\sigma}{\sqrt{n}}$ · **($\sigma$ unknown):** $\bar{x} \pm t_{\alpha/2,\,n-1}\frac{s}{\sqrt{n}}$.
- **Proportion CI:** $\hat{p} \pm z_{\alpha/2}\sqrt{\frac{\hat{p}(1-\hat{p})}{n}}$.
- **Common $z_{\alpha/2}$:** 90%: ${B}1.645${B} · 95%: ${B}1.96${B} · 99%: ${B}2.576${B}.
- **Errors:** Type I ($\alpha$) = reject true $H_0$; Type II ($\beta$) = fail to reject false $H_0$; Power $= 1-\beta$.
- **Bias-Var:** $\text{MSE}(\hat{\theta}) = \text{Bias}(\hat{\theta})^2 + \operatorname{Var}(\hat{\theta})$.

> [!warn] Common Traps
> Uncorrelated ($\operatorname{Cov}=0$) does **NOT** imply independent (except jointly Normal). Pairwise indep $\not\implies$ mutual indep.`,
  },
  {
    id: 'dsa',
    title: 'Data Structures & Algorithms',
    titleZh: '数据结构与算法',
    category: 'CS & AI',
    pro: false,
    descEn: 'Big-O complexities, Master Theorem, graph algorithms, DP patterns, and clean Python templates.',
    descZh: '时间/空间复杂度表、主定理、图论模板、动态规划与 Python 核心代码。',
    settings: { paper: 'letter', orientation: 'landscape', columns: 3, targetPages: 1, theme: 'stem', font: 'sans', fontSizePt: 6.9, lineHeight: 1.18, marginMm: 5.5 },
    markdown: r`# Data Structures & Algorithms
> Complexity · Sorting · Graphs · DP · Python Templates

## Complexity Cheat Table [blue]
| Structure | Access | Search | Insert | Delete |
| :--- | :--- | :--- | :--- | :--- |
| Array | $O(1)$ | $O(n)$ | $O(n)$ | $O(n)$ |
| Hash Map (avg) | — | $O(1)$ | $O(1)$ | $O(1)$ |
| Balanced BST | $O(\log n)$ | $O(\log n)$ | $O(\log n)$ | $O(\log n)$ |
| Binary Heap | $O(1)$* | $O(n)$ | $O(\log n)$ | $O(\log n)$ |
| Linked List | $O(n)$ | $O(n)$ | $O(1)$† | $O(1)$† |

*\*min/max peek. †given node pointer.*

| Sort | Avg | Worst | Space | Stable |
| :--- | :--- | :--- | :--- | :--- |
| Merge | $n\log n$ | $n\log n$ | $O(n)$ | Yes |
| Quick | $n\log n$ | $n^2$ | $\log n$ | No |
| Heap | $n\log n$ | $n\log n$ | $O(1)$ | No |
| Counting | $n+k$ | $n+k$ | $O(k)$ | Yes |

## Master Theorem & Sums [emerald]
For $T(n) = aT(n/b) + f(n)$ ($a\ge 1, b>1$), let $c = \log_b a$:
1. $f(n) = O(n^{c-\epsilon}) \implies T(n) = \Theta(n^c)$
2. $f(n) = \Theta(n^c \log^k n) \implies T(n) = \Theta(n^c \log^{k+1} n)$
3. $f(n) = \Omega(n^{c+\epsilon})$ (+ reg.) $\implies T(n) = \Theta(f(n))$
- **Sums:** $\sum_{i=1}^n i = \frac{n(n+1)}{2}$, $\sum_{i=0}^k r^i = \frac{r^{k+1}-1}{r-1}$, $\sum_{i=1}^n \frac{1}{i} = \Theta(\log n)$.

## Binary Search & Sliding Window [violet]
~~~python
# First index where ok(mid) is True
def bsearch(lo, hi, ok):
  while lo < hi:
    mid = (lo + hi) // 2
    if ok(mid): hi = mid
    else: lo = mid + 1
  return lo
~~~
~~~python
# Longest subarray satisfying valid()
l = ans = 0
for r, x in enumerate(arr):
  add(x)
  while not valid():
    remove(arr[l]); l += 1
  ans = max(ans, r - l + 1)
~~~
- **Monotonic stack:** Next greater element in $O(n)$ (pop while ${B}a[i] > a[st[-1]]${B}).

## Shortest Paths & MST [teal]
| Algorithm | Weights | Time | Notes |
| :--- | :--- | :--- | :--- |
| BFS | Unweighted | $O(V+E)$ | Queue, shortest # edges |
| Dijkstra | $w \ge 0$ | $(V+E)\log V$ | Min-heap, greedy |
| Bellman-Ford | Any | $O(VE)$ | Detects neg. cycles |
| DAG Relax | Any | $O(V+E)$ | Topo sort order |
| Floyd-Warshall | Any* | $O(V^3)$ | All-pairs (*no neg cyc) |
| Kruskal (MST) | Any | $E\log E$ | Sort edges + DSU |
| Prim (MST) | Any | $(V+E)\log V$ | Min-heap from root |

~~~python
# Dijkstra (adjacency list: g[u] = [(v, w)])
def dijkstra(g, s):
  dist = {s: 0}; pq = [(0, s)]
  while pq:
    d, u = heapq.heappop(pq)
    if d > dist[u]: continue
    for v, w in g[u]:
      if d + w < dist.get(v, 1e18):
        dist[v] = d + w
        heapq.heappush(pq, (d + w, v))
  return dist
~~~

## Union-Find & Topo Sort [amber]
~~~python
# DSU: O(alpha(n)) amortized
def find(x):
  while p[x] != x:
    p[x] = p[p[x]]; x = p[x]
  return x
def union(a, b):
  ra, rb = find(a), find(b)
  if ra == rb: return False
  if sz[ra] < sz[rb]: ra, rb = rb, ra
  p[rb] = ra; sz[ra] += sz[rb]
  return True
~~~
- **Kahn's Topo Sort:** Push all ${B}indeg[u] == 0${B} to queue; pop ${B}u${B}, decrement neighbors; cycle exists iff output size $< V$.
- **Tree traversals:** Pre (${B}N L R${B}), In (${B}L N R${B} → sorted for BST), Post (${B}L R N${B}).

## Dynamic Programming & NP [rose]
1. Define state & meaning · 2. Transition (recurrence) · 3. Base cases · 4. Order (or memoize).
- **0/1 Knapsack:** ${B}dp[w] = max(dp[w], dp[w-wt] + val)${B} (iterate ${B}w${B} **downward**!).
- **Unbounded Knapsack:** Same, iterate ${B}w${B} **upward**.
- **LCS:** ${B}dp[i][j] = dp[i-1][j-1]+1${B} if match else ${B}max(dp[i-1][j], dp[i][j-1])${B}.
- **NP-Complete:** $X \in \text{NP}$ (poly verifier) AND reduce **known** NPC $Y \le_p X$.

> [!warn] Common Traps
> Never run Dijkstra with negative edges (even without cycles!). For 0/1 knapsack 1D DP, always loop capacity backward.`,
  },
  {
    id: 'discrete-math',
    title: 'Discrete Mathematics',
    titleZh: '离散数学',
    category: 'Math',
    pro: true,
    descEn: 'Propositional logic, proof methods, relations, number theory, recurrences, and graph theory.',
    descZh: '命题逻辑、证明方法、等价关系、数论模运算、递推与图论。',
    settings: { paper: 'letter', orientation: 'landscape', columns: 3, targetPages: 1, theme: 'stem', font: 'sans', fontSizePt: 7.0, lineHeight: 1.19, marginMm: 5.5 },
    markdown: r`# Discrete Mathematics — Exam Sheet
> Logic · Proofs · Sets & Relations · Number Theory · Graphs

## Logic & Equivalences [blue]
- **Implication:** $p \to q \equiv \neg p \lor q$ · **Contrapositive:** $\neg q \to \neg p$ (equivalent!).
- **Converse:** $q \to p$ (NOT equiv) · **Negation:** $\neg(p\to q) \equiv p \land \neg q$.
- **Biconditional:** $p \leftrightarrow q \equiv (p\to q)\land(q\to p)$.
- **De Morgan:** $\neg(p\land q) \equiv \neg p \lor \neg q$, $\neg(p\lor q) \equiv \neg p \land \neg q$.
- **Quantifier negation:** $\neg\forall x\,P(x) \equiv \exists x\,\neg P(x)$; $\neg\exists x\,P(x) \equiv \forall x\,\neg P(x)$.
- **Distributive:** $p\lor(q\land r) \equiv (p\lor q)\land(p\lor r)$.
- **Inference:** Modus Ponens ($p, p\to q \vdash q$); Modus Tollens ($\neg q, p\to q \vdash \neg p$); Resolution ($p\lor q, \neg p\lor r \vdash q\lor r$).

## Proof Templates [emerald]
- **Direct ($P\to Q$):** Assume $P$; deduce $Q$.
- **Contrapositive:** Assume $\neg Q$; deduce $\neg P$.
- **Contradiction:** Assume $P \land \neg Q$; derive contradiction $C \land \neg C$.
- **Induction:** (1) Base case $P(n_0)$. (2) IH: assume $P(k)$ (strong: $P(n_0)\land\dots\land P(k)$). (3) Prove $P(k+1)$.
- **Pigeonhole:** $N$ pigeons in $k$ holes $\implies$ some hole has $\ge \lceil N/k \rceil$.

## Sets, Functions & Relations [violet]
- **Power set:** $|\mathcal{P}(A)| = 2^{|A|}$. **Cartesian:** $|A\times B| = |A||B|$.
- **Injective (1-1):** $f(a)=f(b)\implies a=b$.
- **Surjective (onto):** $\forall b\in B\,\exists a\in A,\,f(a)=b$.
- **Bijective:** Both $\implies$ invertible. $|A|=|B|$ for finite sets.
- **Countable:** $\mathbb{N}, \mathbb{Z}, \mathbb{Q}$. **Uncountable:** $\mathbb{R}, \mathcal{P}(\mathbb{N})$ (Cantor's diagonalization).
- **Relation $R$ on $A$:**
  - *Reflexive:* $\forall a, aRa$ · *Symmetric:* $aRb \to bRa$
  - *Antisymmetric:* $aRb \land bRa \to a=b$ · *Transitive:* $aRb \land bRc \to aRc$
- **Equivalence:** Refl + Sym + Trans (partitions $A$).
- **Partial order (POSET):** Refl + Antisym + Trans.

## Number Theory & Modular [teal]
- **Division alg:** $a = dq + r$, $0 \le r < d$.
- **Euclidean:** $\gcd(a,b) = \gcd(b, a \bmod b)$. $\gcd(a,b)\cdot\operatorname{lcm}(a,b)=ab$.
- **Bézout:** $\exists s,t\in\mathbb{Z}$ such that $sa + tb = \gcd(a,b)$.
- **Mod inverse:** $a^{-1} \bmod m$ exists $\iff \gcd(a,m)=1$ (use Extended Euclidean).
- **Fermat's Little ($p$ prime):** $p \nmid a \implies a^{p-1} \equiv 1 \pmod{p}$; always $a^p \equiv a \pmod{p}$.
- **Euler's:** $\gcd(a,n)=1 \implies a^{\phi(n)} \equiv 1 \pmod{n}$, $\phi(pq)=(p-1)(q-1)$.
- **CRT:** Pairwise coprime $m_i$: $x \equiv a_i \pmod{m_i}$ has unique solution mod $M=\prod m_i$.

## Combinatorics & Recurrences [amber]
- **Binomial Theorem:** $(x+y)^n = \sum_{k=0}^n \binom{n}{k} x^{n-k} y^k$.
- **Pascal:** $\binom{n}{k} = \binom{n-1}{k-1} + \binom{n-1}{k}$. **Sum:** $\sum_{k=0}^n \binom{n}{k} = 2^n$.
- **3-set Incl-Excl:** $|A\cup B\cup C| = \sum|A| - \sum|A\cap B| + |A\cap B\cap C|$.
- **Linear Homog. Recurrence** $a_n = c_1 a_{n-1} + c_2 a_{n-2}$:
  - Solve $r^2 - c_1 r - c_2 = 0$.
  - Distinct roots $r_1, r_2$: $a_n = \alpha r_1^n + \beta r_2^n$.
  - Repeated root $r$: $a_n = (\alpha + \beta n) r^n$.
  - Non-homog: $a_n = a_n^{(h)} + a_n^{(p)}$.

## Graph Theory [rose]
- **Handshaking:** $\sum_{v\in V}\deg(v) = 2|E|$ (even # of odd-degree vertices). Directed: $\sum \deg^- = \sum \deg^+ = |E|$.
- **Tree ($n$ vertices):** Connected & acyclic $\iff$ connected with $n-1$ edges $\iff$ unique path between any pair.
- **Bipartite:** 2-colorable $\iff$ **no odd cycles**.
- **Euler circuit:** Connected & every vertex has **even** degree. **Path:** exactly 0 or 2 odd-degree vertices.
- **Planar (connected, $v\ge 3$):** $v - e + f = 2$, $e \le 3v - 6$ (triangle-free: $e \le 2v - 4$). Kuratowski: no $K_5$ or $K_{3,3}$ subdivision.
- **Complete graph:** $|E(K_n)| = \binom{n}{2} = \frac{n(n-1)}{2}$.`,
  },
  {
    id: 'physics-mechanics',
    title: 'Physics I: Mechanics',
    titleZh: '大学物理 I：力学',
    category: 'Physics & Chem',
    pro: true,
    descEn: 'Kinematics, Newton laws, work-energy, momentum, rotation, moments of inertia, SHM, and gravity.',
    descZh: '运动学、牛顿定律、功与能、动量、刚体转动、简谐振动与万有引力。',
    settings: { paper: 'letter', orientation: 'landscape', columns: 3, targetPages: 1, theme: 'blueprint', font: 'sans', fontSizePt: 7.0, lineHeight: 1.19, marginMm: 5.5 },
    markdown: r`# Physics I: Mechanics — Formula Sheet
> Kinematics · Forces · Energy · Momentum · Rotation · SHM

## Kinematics & Vectors [blue]
- $v = \frac{dx}{dt}$, $a = \frac{dv}{dt} = \frac{d^2 x}{dt^2}$, $\Delta x = \int_{t_1}^{t_2} v\,dt$, $\Delta v = \int_{t_1}^{t_2} a\,dt$.
- **Constant acceleration ($a = \text{const}$):**
  - $v = v_0 + at$ · $\Delta x = v_0 t + \frac{1}{2}at^2$
  - $v^2 = v_0^2 + 2a\Delta x$ · $\Delta x = \frac{v_0+v}{2}t$
- **Projectile:** $v_x = v_0\cos\theta$, $a_y = -g$; range (level) $R = \frac{v_0^2\sin 2\theta}{g}$, max height $H = \frac{v_0^2\sin^2\theta}{2g}$.
- **Uniform circular:** $a_c = \frac{v^2}{r} = \omega^2 r$ (inward), $T = \frac{2\pi r}{v} = \frac{2\pi}{\omega}$.
- **Relative velocity:** $\vec{v}_{AC} = \vec{v}_{AB} + \vec{v}_{BC}$.

## Newton's Laws & Friction [emerald]
- $\sum \vec{F} = m\vec{a} = \frac{d\vec{p}}{dt}$, $\vec{F}_{12} = -\vec{F}_{21}$.
- **Weight:** $W = mg$ ($g = 9.81\,\text{m/s}^2$). **Spring:** $F_s = -kx$.
- **Static friction:** $f_s \le \mu_s N$ · **Kinetic:** $f_k = \mu_k N$.
- **Incline (angle $\theta$):** $N = mg\cos\theta$, $F_\parallel = mg\sin\theta$ (if no other vertical force).
- **Banked curve (no friction):** $\tan\theta = \frac{v^2}{rg}$.

> [!warn] Free-Body Diagram Check
> Never draw $ma$ or "centrifugal force" as a force on an FBD — $ma$ goes on the **RHS** of $\sum F = ma$.

## Work, Energy & Power [violet]
- **Work:** $W = \int \vec{F}\cdot d\vec{r}$ (const: $Fd\cos\theta$).
- **Kinetic:** $K = \frac{1}{2}mv^2$. **Work-Energy:** $W_{\text{net}} = \Delta K$.
- **Potential:** $U_g = mgy$, $U_s = \frac{1}{2}kx^2$, $F_x = -\frac{dU}{dx}$.
- **Conservation:** $K_i + U_i + W_{\text{nc}} = K_f + U_f$ ($W_{\text{fric}} = -f_k d$).
- **Power:** $P = \frac{dW}{dt} = \vec{F}\cdot\vec{v} = \tau\omega$.

## Momentum & Collisions [teal]
- **Momentum:** $\vec{p} = m\vec{v}$. **Impulse:** $\vec{J} = \int \vec{F}\,dt = \Delta\vec{p} = \vec{F}_{\text{avg}}\Delta t$.
- **Center of mass:** $\vec{r}_{\text{cm}} = \frac{\sum m_i \vec{r}_i}{M}$, $M\vec{a}_{\text{cm}} = \sum \vec{F}_{\text{ext}}$.
- **Conserved** ($\vec{p}_i = \vec{p}_f$) whenever $\sum \vec{F}_{\text{ext}} = 0$.
- **Inelastic:** $K$ NOT conserved. *Completely inelastic:* stick together, $v_f = \frac{m_1 v_1 + m_2 v_2}{m_1 + m_2}$.
- **Elastic (1D):** Both $p$ and $K$ conserved; $v_{1i} - v_{2i} = -(v_{1f} - v_{2f})$.

## Rotation & Angular Momentum [amber]
- $s = r\theta$, $v_t = r\omega$, $a_t = r\alpha$, $a_c = r\omega^2$.
- **Torque:** $\vec{\tau} = \vec{r}\times\vec{F}$ ($|\tau| = rF\sin\phi$). **2nd Law:** $\sum\tau = I\alpha = \frac{dL}{dt}$.
- **Rolling w/o slipping:** $v_{\text{cm}} = R\omega$, $a_{\text{cm}} = R\alpha$, $K = \frac{1}{2}Mv_{\text{cm}}^2 + \frac{1}{2}I_{\text{cm}}\omega^2$.
- **Angular momentum:** $\vec{L} = \vec{r}\times\vec{p}$ (particle), $L = I\omega$ (rigid). Conserved if $\sum\tau_{\text{ext}}=0$.
- **Parallel-Axis:** $I = I_{\text{cm}} + Md^2$.

| Object (about axis) | Moment of Inertia $I$ |
| :--- | :--- |
| Point mass / Thin hoop | $MR^2$ |
| Solid cylinder / Disk | $\frac{1}{2}MR^2$ |
| Solid sphere / Hollow sphere | $\frac{2}{5}MR^2$ / $\frac{2}{3}MR^2$ |
| Thin rod (center / end) | $\frac{1}{12}ML^2$ / $\frac{1}{3}ML^2$ |

## Oscillations, Gravity & Constants [rose]
- **SHM:** $x(t) = A\cos(\omega t + \phi)$, $a = -\omega^2 x$, $E = \frac{1}{2}kA^2$.
  - Mass-spring: $\omega = \sqrt{\frac{k}{m}}$, $T = 2\pi\sqrt{\frac{m}{k}}$.
  - Simple pendulum: $T = 2\pi\sqrt{\frac{L}{g}}$ · Physical: $T = 2\pi\sqrt{\frac{I}{mgd}}$.
- **Gravity:** $F = \frac{Gm_1 m_2}{r^2}$, $U = -\frac{Gm_1 m_2}{r}$, $v_{\text{orb}} = \sqrt{\frac{GM}{r}}$, $v_{\text{esc}} = \sqrt{\frac{2GM}{r}}$.
- **Kepler III:** $T^2 = \frac{4\pi^2}{GM}a^3$.
- **Constants:** $G = 6.674\times 10^{-11}\,\text{N}\cdot\text{m}^2/\text{kg}^2$, $g = 9.81\,\text{m/s}^2$, $M_E = 5.97\times 10^{24}\,\text{kg}$, $R_E = 6.37\times 10^6\,\text{m}$.`,
  },
  {
    id: 'physics-em',
    title: 'Physics II: Electromagnetism',
    titleZh: '大学物理 II：电磁学',
    category: 'Physics & Chem',
    pro: true,
    descEn: 'Coulomb, Gauss, potential, capacitors, DC/RC/RL/LC circuits, magnetism, Faraday, and Maxwell.',
    descZh: '库仑/高斯定律、电势、电容、RC/RL/LC 电路、磁场、法拉第与麦克斯韦方程。',
    settings: { paper: 'letter', orientation: 'landscape', columns: 3, targetPages: 1, theme: 'blueprint', font: 'sans', fontSizePt: 7.0, lineHeight: 1.19, marginMm: 5.5 },
    markdown: r`# Physics II: Electromagnetism
> Electrostatics · Circuits · Magnetism · Induction · Maxwell

## Electrostatics & Gauss [blue]
- **Coulomb:** $\vec{F} = k_e \frac{q_1 q_2}{r^2}\hat{r}$, $\vec{E} = \frac{\vec{F}}{q_0}$, $k_e = \frac{1}{4\pi\varepsilon_0} = 8.99\times 10^9$.
- **Gauss's Law:** $\oint \vec{E}\cdot d\vec{A} = \frac{Q_{\text{enc}}}{\varepsilon_0}$.
- **Standard $E$-fields:**
  - Infinite line ($\lambda$): $E = \frac{\lambda}{2\pi\varepsilon_0 r}$
  - Infinite sheet ($\sigma$): $E = \frac{\sigma}{2\varepsilon_0}$ (conductor surface: $\frac{\sigma}{\varepsilon_0}$)
  - Sphere ($r>R$): $E = \frac{k_e Q}{r^2}$; inside conductor: $E = 0$.
- **Dipole ($\vec{p}=q\vec{d}$):** $\vec{\tau} = \vec{p}\times\vec{E}$, $U = -\vec{p}\cdot\vec{E}$.

## Potential & Capacitance [emerald]
- $\Delta V = -\int_a^b \vec{E}\cdot d\vec{l}$, $\vec{E} = -\nabla V$, $U = qV$.
- **Point charge:** $V = \frac{k_e q}{r}$ ($V(\infty)=0$). **Work by ext:** $W_{\text{ext}} = q\Delta V$.
- **Capacitance:** $C = \frac{Q}{V}$. Parallel plate: $C = \frac{\kappa\varepsilon_0 A}{d}$.
- **Energy:** $U = \frac{1}{2}CV^2 = \frac{Q^2}{2C} = \frac{1}{2}QV$; density $u_E = \frac{1}{2}\varepsilon_0 E^2$.
- **Combine:** Parallel $C_{\text{eq}} = \sum C_i$; Series $\frac{1}{C_{\text{eq}}} = \sum \frac{1}{C_i}$.

## DC & RC Circuits [violet]
- $I = \frac{dq}{dt}$, $V = IR$, $R = \frac{\rho L}{A}$, $P = IV = I^2 R = \frac{V^2}{R}$.
- **Combine $R$:** Series $R_{\text{eq}} = \sum R_i$; Parallel $\frac{1}{R_{\text{eq}}} = \sum \frac{1}{R_i}$.
- **Kirchhoff:** $\sum I_{\text{in}} = \sum I_{\text{out}}$ (junction); $\sum \Delta V = 0$ (closed loop).
- **RC Circuit ($\tau = RC$):**
  - Charging: $q(t) = Q_0(1 - e^{-t/\tau})$, $I(t) = \frac{\mathcal{E}}{R}e^{-t/\tau}$.
  - Discharging: $q(t) = Q_0 e^{-t/\tau}$, $I(t) = I_0 e^{-t/\tau}$.

> [!warn] Battery Connected vs Disconnected (Dielectric)
> Connected: $V$ stays constant ($Q, C, U \times \kappa$). Disconnected: $Q$ stays constant ($V, U \div \kappa$).

## Magnetism [teal]
- **Lorentz force:** $\vec{F} = q(\vec{E} + \vec{v}\times\vec{B})$. Wire: $\vec{F} = I\vec{L}\times\vec{B}$.
- **Cyclotron ($v\perp B$):** $r = \frac{mv}{|q|B}$, $\omega = \frac{|q|B}{m}$. (Magnetic force does **zero** work!)
- **Loop dipole ($\vec{\mu}=NI\vec{A}$):** $\vec{\tau} = \vec{\mu}\times\vec{B}$, $U = -\vec{\mu}\cdot\vec{B}$.
- **Biot-Savart:** $d\vec{B} = \frac{\mu_0}{4\pi}\frac{I\,d\vec{l}\times\hat{r}}{r^2}$.
- **Ampère's Law:** $\oint \vec{B}\cdot d\vec{l} = \mu_0 I_{\text{enc}}$.
- **Standard $B$-fields:**
  - Long straight wire: $B = \frac{\mu_0 I}{2\pi r}$
  - Center of circular loop: $B = \frac{\mu_0 I}{2R}$
  - Ideal solenoid ($n = N/L$): $B = \mu_0 n I$
  - Force between parallel wires: $\frac{F}{L} = \frac{\mu_0 I_1 I_2}{2\pi d}$ (same dir $\to$ attract).

## Induction, RL & LC [amber]
- **Flux:** $\Phi_B = \int \vec{B}\cdot d\vec{A}$. **Faraday:** $\mathcal{E} = -N\frac{d\Phi_B}{dt}$.
- **Lenz's Law:** Induced $I$ creates $B_{\text{ind}}$ opposing the **change** in $\Phi_B$.
- **Motional EMF:** $|\mathcal{E}| = BLv$.
- **Inductance:** $\mathcal{E}_L = -L\frac{dI}{dt}$, solenoid $L = \mu_0 n^2 A l$.
- **Energy:** $U_B = \frac{1}{2}LI^2$; density $u_B = \frac{B^2}{2\mu_0}$.
- **RL ($\tau = L/R$):** $I(t) = \frac{\mathcal{E}}{R}(1-e^{-t/\tau})$ (rise); $I_0 e^{-t/\tau}$ (decay).
- **LC:** $\omega = \frac{1}{\sqrt{LC}}$ · **RLC resonance:** $\omega_0 = \frac{1}{\sqrt{LC}}$.

## Maxwell & EM Waves [rose]
$$\oint \vec{E}\cdot d\vec{A} = \frac{Q_{\text{enc}}}{\varepsilon_0}, \qquad \oint \vec{B}\cdot d\vec{A} = 0$$
$$\oint \vec{E}\cdot d\vec{l} = -\frac{d\Phi_B}{dt}, \qquad \oint \vec{B}\cdot d\vec{l} = \mu_0\left(I_{\text{enc}} + \varepsilon_0\frac{d\Phi_E}{dt}\right)$$
- **Speed:** $c = \frac{1}{\sqrt{\mu_0\varepsilon_0}} = 3.00\times 10^8\,\text{m/s} = \lambda f$.
- **Ratio:** $E = cB$. **Poynting:** $\vec{S} = \frac{1}{\mu_0}\vec{E}\times\vec{B}$, $I_{\text{avg}} = \frac{E_0 B_0}{2\mu_0} = \frac{E_0^2}{2\mu_0 c}$.
- **Constants:** $e = 1.602\times 10^{-19}\,\text{C}$, $\varepsilon_0 = 8.854\times 10^{-12}$, $\mu_0 = 4\pi\times 10^{-7}$, $m_e = 9.11\times 10^{-31}\,\text{kg}$.`,
  },
  {
    id: 'general-chemistry',
    title: 'General Chemistry',
    titleZh: '普通化学',
    category: 'Physics & Chem',
    pro: true,
    descEn: 'Gases, thermodynamics, kinetics integrated rate laws, equilibrium, acids/bases, and electrochem.',
    descZh: '气体定律、热力学、动力学积分速率方程、化学平衡、酸碱与电化学。',
    settings: { paper: 'letter', orientation: 'landscape', columns: 3, targetPages: 1, theme: 'stem', font: 'sans', fontSizePt: 7.0, lineHeight: 1.19, marginMm: 5.5 },
    markdown: r`# General Chemistry — Exam Reference
> Gases · Thermo · Kinetics · Equilibrium · Acids/Bases · Electrochem

## Gases & Solutions [blue]
- **Ideal gas:** $PV = nRT$; $M = \frac{dRT}{P}$. **Dalton:** $P_{\text{tot}} = \sum P_i$, $P_i = X_i P_{\text{tot}}$.
- **RMS speed:** $u_{\text{rms}} = \sqrt{\frac{3RT}{M}}$ ($M$ in kg/mol, $R=8.314$).
- **Graham's effusion:** $\frac{r_1}{r_2} = \sqrt{\frac{M_2}{M_1}}$.
- **Molarity:** $M = \frac{\text{mol}}{L}$, $M_1 V_1 = M_2 V_2$. **Dilution:** mol conserved.
- **Colligative:** $\Delta T_b = i K_b m$, $\Delta T_f = i K_f m$, $\Pi = iMRT$.

## Thermodynamics [emerald]
- **Calorimetry:** $q = mc\Delta T = C\Delta T$; phase change $q = n\Delta H$.
- **1st Law:** $\Delta E = q + w$, $w = -P\Delta V$.
- **Hess's Law:** $\Delta H^\circ_{\text{rxn}} = \sum n\Delta H^\circ_f(\text{prod}) - \sum m\Delta H^\circ_f(\text{react})$.
- **Bonds:** $\Delta H \approx \sum D(\text{broken}) - \sum D(\text{formed})$.
- **Gibbs Free Energy:** $\Delta G^\circ = \Delta H^\circ - T\Delta S^\circ$ ($T$ in **Kelvin**!).

| $\Delta H$ | $\Delta S$ | Spontaneous ($\Delta G < 0$) |
| :---: | :---: | :--- |
| $-$ | $+$ | Always (all $T$) |
| $+$ | $-$ | Never |
| $-$ | $-$ | Low $T$ ($T < \Delta H/\Delta S$) |
| $+$ | $+$ | High $T$ ($T > \Delta H/\Delta S$) |

## Chemical Kinetics [violet]
| Order | Rate Law | Integrated Form | Half-Life $t_{1/2}$ |
| :---: | :--- | :--- | :--- |
| 0 | $k$ | $[A]_t = -kt + [A]_0$ | $\frac{[A]_0}{2k}$ |
| 1 | $k[A]$ | $\ln[A]_t = -kt + \ln[A]_0$ | $\frac{\ln 2}{k} \approx \frac{0.693}{k}$ |
| 2 | $k[A]^2$ | $\frac{1}{[A]_t} = kt + \frac{1}{[A]_0}$ | $\frac{1}{k[A]_0}$ |

- **Arrhenius:** $k = A e^{-E_a / RT}$; $\ln\frac{k_2}{k_1} = \frac{E_a}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)$.
- **Catalyst:** Lowers $E_a$ (faster fwd & rev); does **NOT** change $\Delta H, \Delta G$, or $K$.

## Equilibrium & Le Châtelier [teal]
- For $aA + bB \rightleftharpoons cC + dD$: $K_c = \frac{[C]^c[D]^d}{[A]^a[B]^b}$ (omit pure solids/liquids!).
- **Gas relation:** $K_p = K_c (RT)^{\Delta n_{\text{gas}}}$.
- **Direction:** $Q < K \to$ right (products); $Q = K \to$ equil; $Q > K \to$ left.
- **Manipulation:** Reverse $\to 1/K$; multiply by $n \to K^n$; add rxns $\to K_1 K_2$.
- **Thermo link:** $\Delta G = \Delta G^\circ + RT\ln Q$, $\Delta G^\circ = -RT\ln K$.
- **Only $T$ changes $K$!** Endothermic ($\Delta H>0$): heat shifts right ($K\uparrow$).

## Acids, Bases & Buffers [amber]
- $\text{pH} = -\log[\text{H}_3\text{O}^+]$, $\text{pOH} = -\log[\text{OH}^-]$, $\text{pH}+\text{pOH}=14$ (25°C).
- $K_w = K_a K_b = 1.0\times 10^{-14}$ · $\text{p}K_a = -\log K_a$ (smaller $\text{p}K_a \to$ stronger acid).
- **Strong acids (7):** HCl, HBr, HI, HNO$_3$, HClO$_3$, HClO$_4$, H$_2$SO$_4$ (1st H).
- **Henderson-Hasselbalch (buffers):**
$$\text{pH} = \text{p}K_a + \log\frac{[\text{A}^-]}{[\text{HA}]}$$
- **Half-equivalence:** $[\text{HA}]=[\text{A}^-] \implies \text{pH} = \text{p}K_a$.
- **5% rule:** In ICE table, drop $-x$ if $x/[\text{init}] < 0.05$.

## Electrochem & Constants [rose]
- **AN OX / RED CAT:** Anode = oxidation (loses $e^-$); Cathode = reduction (gains $e^-$).
- **Cell potential:** $E^\circ_{\text{cell}} = E^\circ_{\text{red}}(\text{cathode}) - E^\circ_{\text{red}}(\text{anode})$. *(Never multiply $E^\circ$ by stoichiometric coeff!)*
- $\Delta G^\circ = -nFE^\circ_{\text{cell}}$ ($E^\circ > 0 \implies$ galvanic/spontaneous).
- **Nernst:** $E = E^\circ - \frac{RT}{nF}\ln Q = E^\circ - \frac{0.0592}{n}\log Q$ (at 298 K).
- **Constants:** $R = 0.08206\,\text{L}\cdot\text{atm}/(\text{mol}\cdot\text{K}) = 8.314\,\text{J}/(\text{mol}\cdot\text{K})$, $N_A = 6.022\times 10^{23}$, $F = 96485\,\text{C/mol}$, $K = {}^\circ\text{C}+273.15$.

> [!warn] Unit Trap!
> $\Delta H^\circ$ is usually in **kJ**, while $\Delta S^\circ$ is in **J/K**. Divide $\Delta S^\circ$ by 1000 before subtracting!`,
  },
  {
    id: 'machine-learning',
    title: 'Machine Learning',
    titleZh: '机器学习基础',
    category: 'CS & AI',
    pro: true,
    descEn: 'Regression, regularization, logistic/softmax, SVM, backprop, attention, trees, and evaluation metrics.',
    descZh: '线性/逻辑回归、正则化、SVM、反向传播、注意力机制与评估指标。',
    settings: { paper: 'letter', orientation: 'landscape', columns: 3, targetPages: 1, theme: 'stem', font: 'sans', fontSizePt: 6.9, lineHeight: 1.18, marginMm: 5.5 },
    markdown: r`# Machine Learning — Exam Reference
> Regression · Classification · Deep Learning · Ensembles · Metrics

## Linear Models & Regularization [blue]
- **OLS:** $J(w) = \|Xw - y\|_2^2 \implies \hat{w} = (X^T X)^{-1} X^T y$.
- **Ridge ($L_2$):** $\min \|Xw-y\|_2^2 + \lambda\|w\|_2^2 \implies \hat{w} = (X^T X + \lambda I)^{-1} X^T y$. Shrinks smoothly; Gaussian prior on $w$.
- **Lasso ($L_1$):** $\min \|Xw-y\|_2^2 + \lambda\|w\|_1$. Sparse (feature selection); Laplace prior on $w$.
- **Gradient Descent:** $w \leftarrow w - \eta \nabla J(w)$. For MSE: $\nabla J = \frac{2}{n}X^T(Xw - y)$.
- **Bias-Variance:** $\mathbb{E}[(y-\hat{f})^2] = \text{Bias}^2 + \text{Var} + \sigma^2_{\text{noise}}$.
  - Higher $\lambda$ / simpler model $\to$ Bias $\uparrow$, Var $\downarrow$.

## Classification & Losses [emerald]
- **Sigmoid:** $\sigma(z) = \frac{1}{1+e^{-z}}$, $\sigma'(z) = \sigma(z)(1-\sigma(z))$.
- **Logistic (BCE):** $\mathcal{L} = -\frac{1}{n}\sum [y_i\ln\hat{p}_i + (1-y_i)\ln(1-\hat{p}_i)]$; gradient $\frac{1}{n}X^T(\hat{p}-y)$ (convex!).
- **Softmax:** $p_k = \frac{e^{z_k}}{\sum_j e^{z_j}}$. **Cross-Entropy:** $\mathcal{L} = -\sum_k y_k \ln p_k$; $\frac{\partial\mathcal{L}}{\partial z} = p - y$.
- **Hard-margin SVM:** $\min \frac{1}{2}\|w\|^2$ s.t. $y_i(w^T x_i + b) \ge 1$. Margin $= \frac{2}{\|w\|}$.
- **Soft-margin (Hinge):** $\frac{1}{2}\|w\|^2 + C\sum_i \max(0, 1 - y_i(w^T x_i + b))$.
- **Kernel trick:** $K(x,z) = \phi(x)^T\phi(z)$. RBF: $\exp(-\gamma\|x-z\|^2)$; Poly: $(x^T z + c)^d$.

## Neural Nets & Transformers [violet]
- **Forward:** $z^{(l)} = W^{(l)} a^{(l-1)} + b^{(l)}$, $a^{(l)} = g(z^{(l)})$.
- **Backprop:**
$$\delta^{(l)} = \big((W^{(l+1)})^T \delta^{(l+1)}\big) \odot g'(z^{(l)})$$
$$\nabla_{W^{(l)}}\mathcal{L} = \delta^{(l)}(a^{(l-1)})^T, \qquad \nabla_{b^{(l)}}\mathcal{L} = \delta^{(l)}$$
- **Activations:** ReLU $\max(0,z)$ (deriv 0 or 1); GELU $z\Phi(z)$; $\tanh(z)$ (deriv $1-\tanh^2 z$).
- **Adam:** $m_t = \beta_1 m_{t-1} + (1-\beta_1)g_t$, $v_t = \beta_2 v_{t-1} + (1-\beta_2)g_t^2$, bias-correct $\hat{m}_t, \hat{v}_t$, update $-\eta \frac{\hat{m}_t}{\sqrt{\hat{v}_t}+\epsilon}$.
- **Scaled Dot-Product Attention:**
$$\operatorname{Attn}(Q,K,V) = \operatorname{softmax}\left(\frac{QK^T}{\sqrt{d_k}}\right)V$$
  *Divide by $\sqrt{d_k}$ so dot-product variance stays $O(1)$ and softmax doesn't saturate.*
- **Conv2D output size:** $\lfloor \frac{W - K + 2P}{S} \rfloor + 1$.

## Trees, Ensembles & Unsupervised [teal]
- **Gini:** $1 - \sum p_k^2$ · **Entropy:** $H = -\sum p_k \log_2 p_k$ · **IG:** $H(S) - \sum \frac{|S_v|}{|S|}H(S_v)$.
- **Bagging / Random Forest:** Train parallel trees on bootstrap samples (+ random feature subset) $\to$ reduces **variance**.
- **Boosting (AdaBoost / GBDT):** Train sequential weak learners on residuals/errors $\to$ reduces **bias**.
- **$k$-Means:** Alternate assign $c_i = \arg\min_k \|x_i - \mu_k\|^2$ and update $\mu_k$ (non-convex, local minima).
- **PCA:** Center $X$, compute top-$k$ eigenvectors of $\Sigma = \frac{1}{n}X^T X$ (or right singular vectors $V_k$ of $X$). Maximizes projected variance = minimizes reconstruction MSE.

## Generative Models & Bayes [amber]
- **MAP vs MLE:** $\hat{\theta}_{\text{MAP}} = \arg\max P(D\mid\theta)P(\theta)$; $\hat{\theta}_{\text{MLE}} = \arg\max P(D\mid\theta)$.
- **Naive Bayes:** Assumes conditional independence: $P(y\mid x) \propto P(y)\prod_j P(x_j\mid y)$. Add Laplace smoothing $+\alpha$ to avoid 0 prob.
- **KL Divergence (asymmetric!):** $D_{\text{KL}}(P\|Q) = \sum P(x)\ln\frac{P(x)}{Q(x)} \ge 0$.
- **EM Algorithm:** E-step: posterior $q(z) = P(z\mid x, \theta^{(t)})$; M-step: maximize $\mathbb{E}_{q}[\ln P(x,z\mid\theta)]$.

## Metrics & Validation [rose]
- **Precision:** $\frac{\text{TP}}{\text{TP}+\text{FP}}$ · **Recall (TPR):** $\frac{\text{TP}}{\text{TP}+\text{FN}}$ · **FPR:** $\frac{\text{FP}}{\text{FP}+\text{TN}}$.
- **$F_1$:** $\frac{2PR}{P+R}$ · **$F_\beta$:** $(1+\beta^2)\frac{PR}{\beta^2 P + R}$.
- **$R^2$:** $1 - \frac{\sum(y_i - \hat{y}_i)^2}{\sum(y_i - \bar{y})^2}$.
- **ROC-AUC:** Area under TPR vs FPR (invariant to threshold). Use **PR-AUC** for heavy class imbalance.

> [!warn] Data Leakage
> Always fit scalers, imputers, and PCA on the **training fold only**, then transform validation/test!`,
  },
  {
    id: 'operating-systems',
    title: 'Operating Systems',
    titleZh: '操作系统',
    category: 'CS & AI',
    pro: true,
    descEn: 'Processes, threads, scheduling, synchronization, deadlocks, virtual memory, and file systems.',
    descZh: '进程与线程、CPU 调度、同步互斥、死锁、虚拟内存与文件系统。',
    settings: { paper: 'letter', orientation: 'landscape', columns: 3, targetPages: 1, theme: 'stem', font: 'sans', fontSizePt: 7.0, lineHeight: 1.19, marginMm: 5.5 },
    markdown: r`# Operating Systems — Exam Reference
> Processes · Scheduling · Concurrency · Virtual Memory · I/O

## Processes & Threads [blue]
- **Process:** Isolated virtual address space, PCB, PID, open FDs, registers, stack/heap.
- **Thread:** Shares code, heap, globals, FDs; **private** PC, registers, stack, TID.
- **States:** New → Ready ↔ Running → Terminated (+ Blocked/Waiting on I/O).
- **Syscalls (POSIX):**
  - ${B}fork()${B}: clones process (returns 0 to child, child PID to parent; uses copy-on-write).
  - ${B}exec()${B}: replaces process image (keeps PID & open FDs unless ${B}CLOEXEC${B}).
  - ${B}wait()${B}: reaps exited child (prevents **zombie**).
- **Trap / Syscall:** User → Kernel mode via interrupt table; save regs on kernel stack; ${B}iret${B} returns.

## CPU Scheduling [emerald]
- **Turnaround:** $T_{\text{complete}} - T_{\text{arrival}}$ · **Response:** $T_{\text{first run}} - T_{\text{arrival}}$
- **Waiting:** $T_{\text{turnaround}} - T_{\text{burst}}$.

| Policy | Preempt? | Optimizes | Weakness |
| :--- | :---: | :--- | :--- |
| FCFS | No | Simplicity | Convoy effect |
| SJF | No | Avg turnaround* | Starvation; needs burst |
| STCF/SRTF | Yes | Avg turnaround | Starvation; needs burst |
| RR | Yes | Response time | Poor turnaround if $q$ tiny |
| MLFQ | Yes | Both (adaptive) | Needs priority boost |

*\*when all arrive at $t=0$.*

## Concurrency & Sync [violet]
- **Critical section reqs:** Mutual exclusion, Progress, Bounded waiting.
- **Mutex:** Binary lock with ownership. **Semaphore** (${B}wait/P${B} decrements, blocks if $<0$; ${B}signal/V${B} increments).
- **Condition Variable pattern (ALWAYS use ${B}while${B} — Mesa semantics!):**
~~~c
lock(&m);
while (!ready) wait(&cv, &m);
// critical work
unlock(&m);
~~~
- **Producer-Consumer (buffer $N$):** ${B}empty = N, full = 0, mutex = 1${B}.
  - Producer: ${B}P(empty); P(mutex); put(); V(mutex); V(full);${B}
  - Consumer: ${B}P(full); P(mutex); get(); V(mutex); V(empty);${B}

> [!warn] Lock Ordering Trap
> Putting ${B}P(mutex)${B} before ${B}P(empty)${B} causes instant **deadlock** when the buffer is full!

## Deadlocks [rose]
**All 4 Coffman conditions** must hold simultaneously:
1. **Mutual Exclusion** (non-shareable resource)
2. **Hold and Wait** (hold 1, wait for another)
3. **No Preemption** (cannot forcibly take)
4. **Circular Wait** (cycle in Wait-For graph)
- **Prevention:** Break any 1 (most practical: global **lock ordering** breaks #4).
- **Banker's:** Grant request iff resulting state is **safe** ($\exists$ finish sequence with ${B}Need <= Work${B}).

## Virtual Memory & Paging [teal]
- **Address split:** For $2^n$-byte virtual space and page size $2^p$: offset $= p$ bits, VPN $= n - p$ bits.
- **Multi-level page table:** $k$ levels divide VPN into $k$ indices; saves memory for sparse spaces (only allocate used branches).
- **TLB Effective Access Time (EAT):**
$$\text{EAT} = h(t_{\text{TLB}} + t_{\text{mem}}) + (1-h)(t_{\text{TLB}} + (k+1)t_{\text{mem}})$$
- **Page fault EAT:** $(1-p)t_{\text{mem}} + p\cdot t_{\text{fault}}$.
- **Replacement:**
  - **OPT (Belady):** Evict page used farthest in future (lower bound).
  - **FIFO:** Suffers from **Belady's anomaly** (more frames $\to$ more faults).
  - **LRU / Clock:** Clock checks ${B}ref${B} bit (1→0 advance; 0→evict).
- **Thrashing:** Total working set $>$ RAM → constant paging; fix by suspending processes.

## File Systems & Disk [amber]
- **Inode:** Stores metadata (size, perms, timestamps) + direct, single-, double-, triple-indirect block pointers (**NOT** filename!).
- **Directory:** Maps ${B}filename → inode #${B}.
- **Hard link:** New dir entry → same inode (refcount++). **Symlink:** Small file storing path string (can dangle).
- **Crash consistency:**
  - **Journaling (WAL):** Write tx to log → commit → checkpoint to disk → free log.
  - **Data vs Metadata journaling:** Metadata-only writes data blocks **before** committing tx (ext4 ${B}ordered${B}).
- **Disk I/O time:** $T_{\text{seek}} + T_{\text{rot}} + T_{\text{transfer}}$ (avg $T_{\text{rot}} = \frac{1}{2}\cdot\frac{60}{\text{RPM}}$).`,
  },
  {
    id: 'diff-eq',
    title: 'Differential Equations',
    titleZh: '常微分方程与拉普拉斯',
    category: 'Math',
    pro: true,
    descEn: '1st-order ODEs, integrating factors, exact, 2nd-order linear, undetermined coeffs, Laplace table, systems.',
    descZh: '一阶 ODE、积分因子、二阶常系数、待定系数、拉普拉斯变换表与线性方程组。',
    settings: { paper: 'letter', orientation: 'landscape', columns: 3, targetPages: 1, theme: 'academic', font: 'serif', fontSizePt: 7.0, lineHeight: 1.19, marginMm: 5.5 },
    markdown: r`# Differential Equations — Exam Sheet
> 1st Order · 2nd Order · Laplace Transforms · Linear Systems

## First-Order ODEs [blue]
- **Separable:** $y' = g(x)h(y) \implies \int \frac{dy}{h(y)} = \int g(x)\,dx + C$. *(Check lost solutions $h(y)=0$!)*
- **Linear:** $y' + P(x)y = Q(x)$ (normalize coeff of $y'$ to **1**!).
  - Integrating factor $\mu(x) = e^{\int P(x)\,dx}$, then $y = \frac{1}{\mu(x)}\left[\int \mu(x)Q(x)\,dx + C\right]$.
- **Exact:** $M(x,y)\,dx + N(x,y)\,dy = 0$ is exact iff $M_y = N_x$. Find $F$ with $F_x=M, F_y=N$; sol $F(x,y)=C$.
- **Bernoulli:** $y' + P(x)y = Q(x)y^n \implies$ sub $v = y^{1-n}$ ($v' + (1-n)Pv = (1-n)Q$).
- **Autonomous ($y'=f(y)$):** $f(y^*)=0$ equilibrium: $f'(y^*)<0$ stable (sink), $>0$ unstable (source).

## 2nd-Order Linear (Const Coeff) [emerald]
For $ay'' + by' + cy = 0$, characteristic eq $ar^2 + br + c = 0$:
1. **Real distinct ($r_1 \neq r_2$):** $y_h = c_1 e^{r_1 t} + c_2 e^{r_2 t}$.
2. **Repeated ($r$):** $y_h = (c_1 + c_2 t)e^{rt}$.
3. **Complex ($\alpha \pm \beta i$):** $y_h = e^{\alpha t}(c_1\cos\beta t + c_2\sin\beta t)$.
- **Cauchy-Euler:** $ax^2 y'' + bxy' + cy = 0 \implies$ try $y = x^r$: $ar(r-1)+br+c=0$. (Repeated: $x^r \ln x$; complex: $x^\alpha\cos(\beta\ln x)$.)
- **Wronskian:** $W(y_1,y_2) = y_1 y_2' - y_1' y_2 \neq 0 \implies$ linearly independent.

## Non-Homogeneous ($y = y_h + y_p$) [violet]
- **Undetermined Coeffs** (multiply guess by $t^s$ if it overlaps $y_h$!):

| $g(t)$ | Trial $y_p$ |
| :--- | :--- |
| $P_n(t)$ | $A_n t^n + \dots + A_0$ |
| $e^{at}$ | $A e^{at}$ |
| $\cos bt$ or $\sin bt$ | $A\cos bt + B\sin bt$ |
| $e^{at}\cos bt$ | $e^{at}(A\cos bt + B\sin bt)$ |

- **Variation of Parameters** (requires **$y'' + p(t)y' + q(t)y = g(t)$**):
$$y_p = -y_1\int\frac{y_2 g}{W}\,dt + y_2\int\frac{y_1 g}{W}\,dt$$
- **Reduction of order:** Given $y_1$, $y_2 = y_1 \int \frac{e^{-\int p\,dt}}{y_1^2}\,dt$.

## Laplace Transform Table [teal]
$\mathcal{L}\{f(t)\} = F(s) = \int_0^\infty e^{-st}f(t)\,dt$

| $f(t)$ | $F(s) = \mathcal{L}\{f(t)\}$ |
| :--- | :--- |
| $1$ | $1/s$ · $(s>0)$ |
| $t^n$ ($n\in\mathbb{Z}_{\ge 0}$) | $n! / s^{n+1}$ |
| $e^{at}$ | $1/(s-a)$ |
| $\sin(kt)$ / $\cos(kt)$ | $\frac{k}{s^2+k^2}$ / $\frac{s}{s^2+k^2}$ |
| $\sinh(kt)$ / $\cosh(kt)$ | $\frac{k}{s^2-k^2}$ / $\frac{s}{s^2-k^2}$ |
| $e^{at}f(t)$ | $F(s-a)$ |
| $u_c(t)f(t-c)$ | $e^{-cs}F(s)$ |
| $\delta(t-c)$ | $e^{-cs}$ |
| $t^n f(t)$ | $(-1)^n F^{(n)}(s)$ |
| $(f * g)(t)$ | $F(s)G(s)$ |

- **Derivatives:**
  - $\mathcal{L}\{y'\} = sY(s) - y(0)$
  - $\mathcal{L}\{y''\} = s^2 Y(s) - sy(0) - y'(0)$
- **Heaviside rewrite:** $u_c(t)g(t) \implies e^{-cs}\mathcal{L}\{g(t+c)\}$.

## 2×2 Linear Systems ($x' = Ax$) [amber]
- **Real distinct:** $x = c_1 e^{\lambda_1 t}v_1 + c_2 e^{\lambda_2 t}v_2$.
- **Repeated (deficient):** $x = c_1 e^{\lambda t}v + c_2 e^{\lambda t}(tv + \eta)$, $(A-\lambda I)\eta = v$.
- **Complex** $\lambda = \alpha + i\beta$, $v = a + ib$: take $\operatorname{Re}$ and $\operatorname{Im}$ of $e^{(\alpha+i\beta)t}(a+ib)$.
- **Phase portrait** ($\tau = \operatorname{tr} A$, $\Delta = \det A$):
  - $\Delta < 0$: **Saddle** (unstable).
  - $\Delta > 0, \tau^2 > 4\Delta$: **Node** ($\tau<0$ sink, $\tau>0$ source).
  - $\Delta > 0, \tau^2 < 4\Delta$: **Spiral** ($\tau<0$ stable, $\tau>0$ unstable, $\tau=0$ **center**).

## Vibrations & Existence [rose]
- $my'' + \gamma y' + ky = F_0\cos\omega t$, $\omega_0 = \sqrt{k/m}$.
- **Damping:** $\gamma^2 > 4mk$ over · $=4mk$ critical · $<4mk$ under.
- **Resonance ($\gamma=0$):** $\omega = \omega_0 \implies$ amplitude grows as $t\sin\omega_0 t$.
- **Picard (existence/uniqueness):** $y' = f(t,y), y(t_0)=y_0$: unique local sol if $f$ and $\partial f/\partial y$ are continuous near $(t_0, y_0)$.

> [!warn] Common Traps
> Forgetting to divide by leading $a(x)$ before computing $\mu(x)$ or Variation of Parameters!`,
  },
  {
    id: 'econ-finance',
    title: 'Microeconomics & Finance',
    titleZh: '微观经济学与公司金融',
    category: 'Econ & Finance',
    pro: true,
    descEn: 'Elasticity, consumer/producer choice, market structures, TVM, NPV/IRR, CAPM, WACC, and options.',
    descZh: '弹性、消费者/生产者均衡、市场结构、货币时间价值、NPV、CAPM 与 WACC。',
    settings: { paper: 'letter', orientation: 'landscape', columns: 3, targetPages: 1, theme: 'academic', font: 'sans', fontSizePt: 7.0, lineHeight: 1.2, marginMm: 5.5 },
    markdown: r`# Microeconomics & Finance — Sheet
> Elasticity · Market Structures · TVM · Valuation · CAPM

## Elasticity & Surplus [blue]
- **Price elasticity of demand:**
$$E_d = \frac{\%\Delta Q}{\%\Delta P} = \frac{dQ}{dP}\cdot\frac{P}{Q}, \quad \text{Midpoint: }\frac{\Delta Q/\bar{Q}}{\Delta P/\bar{P}}$$
  - $|E_d| > 1$ elastic ($P\uparrow \implies TR\downarrow$); $|E_d| < 1$ inelastic ($P\uparrow \implies TR\uparrow$); $|E_d|=1$ unit ($TR$ max).
- **Cross-price:** $E_{xy} > 0$ substitutes; $< 0$ complements.
- **Income:** $E_I > 0$ normal ($>1$ luxury); $< 0$ inferior.
- **Tax incidence:** More **inelastic** side bears larger share of tax.
- **Deadweight loss (linear):** $\text{DWL} = \frac{1}{2} \cdot t \cdot |\Delta Q|$.
- **CS:** $\int_0^{Q^*} P_d(Q)\,dQ - P^*Q^*$ · **PS:** $P^*Q^* - \int_0^{Q^*} P_s(Q)\,dQ$.

## Consumer & Firm Theory [emerald]
- **Budget:** $p_x x + p_y y = I$. **Optimal bundle:** $\text{MRS}_{xy} = \frac{MU_x}{MU_y} = \frac{p_x}{p_y}$.
- **Cobb-Douglas** $U = x^\alpha y^\beta$: $x^* = \frac{\alpha}{\alpha+\beta}\frac{I}{p_x}$, $y^* = \frac{\beta}{\alpha+\beta}\frac{I}{p_y}$.
- **Costs:** $TC = FC + VC$, $ATC = AFC + AVC$, $MC = \frac{dTC}{dQ}$.
  - $MC$ intersects $ATC$ and $AVC$ at their **minimums**.
- **Profit max (ALL firms):** $MR = MC$ (with $MC$ rising).
- **Short-run shutdown:** $P < AVC$. **Long-run exit:** $P < ATC$.
- **Cost min:** $\text{MRTS} = \frac{MP_L}{MP_K} = \frac{w}{r}$.

## Market Structures [violet]
| Type | $P$ vs $MC$ | LR Profit | Efficiency |
| :--- | :--- | :--- | :--- |
| Perf. Comp. | $P = MR = MC$ | $0$ | Efficient |
| Monopoly | $P > MR = MC$ | $> 0$ possible | DWL $> 0$ |
| Mono. Comp. | $P > MC$ | $0$ (entry) | Excess cap. |
| Oligopoly | $P > MC$ | $> 0$ possible | Strategic |

- **Linear monopoly** $P = a - bQ \implies MR = a - 2bQ$ (twice as steep!).
- **Lerner Index:** $L = \frac{P - MC}{P} = -\frac{1}{E_d}$.
- **Cournot (quantities):** Solve $MR_i(q_1,q_2) = MC_i$ simultaneously.
- **Bertrand (identical goods):** $P_1 = P_2 = MC$ (zero profit).

## Time Value of Money [teal]
- **Future / Present:** $FV = PV(1+r)^n$, $PV = \frac{FV}{(1+r)^n}$. Continuous: $PV e^{rt}$.
- **EAR:** $\left(1 + \frac{\text{APR}}{m}\right)^m - 1$. **Fisher:** $1+r_{\text{nom}} = (1+r_{\text{real}})(1+\pi)$.
- **Perpetuity:** $PV = \frac{C}{r}$ · **Growing:** $PV = \frac{C_1}{r - g}$ ($r > g$).
- **Annuity:**
$$PV = C \cdot \frac{1 - (1+r)^{-n}}{r}, \qquad FV = C \cdot \frac{(1+r)^n - 1}{r}$$
- **Annuity due** (starts $t=0$): multiply ordinary $PV$ or $FV$ by $(1+r)$.
- **NPV:** $\sum_{t=0}^n \frac{CF_t}{(1+r)^t} > 0 \to$ accept. **IRR:** $r$ setting $\text{NPV} = 0$.

## Bonds, Stocks & CAPM [amber]
- **Bond price:** $\sum_{t=1}^n \frac{C}{(1+y)^t} + \frac{F}{(1+y)^n}$. ($y > c \to$ discount; $y < c \to$ premium.)
- **DDM (Gordon):** $P_0 = \frac{D_1}{r_E - g}$, where $D_1 = D_0(1+g)$, $g = b \cdot \text{ROE}$.
- **Portfolio:** $\mathbb{E}[r_p] = \sum w_i r_i$; 2-asset $\sigma_p^2 = w_1^2\sigma_1^2 + w_2^2\sigma_2^2 + 2w_1 w_2\rho\sigma_1\sigma_2$.
- **Beta:** $\beta_i = \frac{\operatorname{Cov}(r_i, r_m)}{\sigma_m^2} = \rho_{i,m}\frac{\sigma_i}{\sigma_m}$.
- **CAPM:** $\mathbb{E}[r_i] = r_f + \beta_i(\mathbb{E}[r_m] - r_f)$.
- **Sharpe Ratio:** $\frac{\mathbb{E}[r_p] - r_f}{\sigma_p}$.

## WACC, Modigliani-Miller & Options [rose]
- **WACC (with taxes $T_c$):**
$$\text{WACC} = \frac{E}{V}r_E + \frac{D}{V}r_D(1 - T_c), \qquad V = E + D$$
- **M&M w/ tax:** $V_L = V_U + T_c D$ (permanent debt).
- **Hamada:** $\beta_L = \beta_U\left[1 + (1-T_c)\frac{D}{E}\right]$.
- **Option payoffs:** Call $\max(S_T - K, 0)$; Put $\max(K - S_T, 0)$.
- **Put-Call Parity (European, no div):** $C + Ke^{-rT} = P + S_0$.

> [!warn] Common Traps
> Use $D_1$ (next year's dividend), **not** $D_0$, in Gordon Growth! And match compounding frequency: semiannual bonds use $y/2$, $C/2$, and $2n$.`,
  },
  {
    id: 'multivar-calc',
    title: 'Multivariable Calculus',
    titleZh: '多元微积分 (Calc III)',
    category: 'Math',
    pro: true,
    descEn: 'Vectors, gradients, Lagrange multipliers, Jacobians, cylindrical/spherical, Green, Stokes, Divergence.',
    descZh: '向量、梯度、拉格朗日乘数、雅可比、柱/球坐标、格林/斯托克斯/散度定理。',
    settings: { paper: 'letter', orientation: 'landscape', columns: 3, targetPages: 1, theme: 'stem', font: 'sans', fontSizePt: 7.0, lineHeight: 1.19, marginMm: 5.5 },
    markdown: r`# Multivariable Calculus — Sheet
> Vectors · Gradients · Optimization · Multiple Integrals · Vector Calc

## Vectors, Lines & Planes [blue]
- **Dot:** $u\cdot v = \sum u_i v_i = \|u\|\|v\|\cos\theta$. **Cross:** $\|u\times v\| = \|u\|\|v\|\sin\theta$ (area of parallelogram).
- **Volume (parallelepiped):** $|u \cdot (v \times w)|$.
- **Line:** $r(t) = r_0 + tv$. **Plane:** $n\cdot(r - r_0) = a(x-x_0)+b(y-y_0)+c(z-z_0)=0$.
- **Point-to-plane dist:** $D = \frac{|ax_1+by_1+cz_1+d|}{\sqrt{a^2+b^2+c^2}}$.
- **Frenet frame:** $T = \frac{r'}{\|r'\|}$, $N = \frac{T'}{\|T'\|}$, $B = T\times N$, $\kappa = \frac{\|r'\times r''\|}{\|r'\|^3}$.

## Partials, Gradient & Chain Rule [emerald]
- **Clairaut:** $f_{xy} = f_{yx}$ if continuous.
- **Tangent plane / Linearization:** $L(x,y) = f(a,b) + f_x(a,b)(x-a) + f_y(a,b)(y-b)$.
- **Gradient:** $\nabla f = \langle f_x, f_y, f_z \rangle$ — points in steepest ascent; $\perp$ to level surface $f=c$.
- **Directional deriv (unit $u$!):** $D_u f = \nabla f \cdot u$. Max rate $= \|\nabla f\|$.
- **Implicit:** For $F(x,y,z)=0$, $\frac{\partial z}{\partial x} = -\frac{F_x}{F_z}$.
- **Chain rule:** $\frac{df}{dt} = \nabla f \cdot r'(t)$.

## Optimization & Lagrange [violet]
- **2nd Deriv Test** (at $\nabla f = 0$): $D = f_{xx}f_{yy} - (f_{xy})^2$.
  - $D>0, f_{xx}>0 \to$ local min · $D>0, f_{xx}<0 \to$ local max · $D<0 \to$ saddle.
- **Lagrange Multipliers** (extrema of $f$ s.t. $g(x,y,z)=k$):
$$\nabla f = \lambda \nabla g \quad \text{and} \quad g(x,y,z) = k$$
  *(Two constraints: $\nabla f = \lambda\nabla g + \mu\nabla h$.)*

## Coordinates & Jacobians [teal]
- **Polar:** $x=r\cos\theta$, $y=r\sin\theta$, $dA = r\,dr\,d\theta$.
- **Cylindrical:** $(r,\theta,z)$, $dV = r\,dz\,dr\,d\theta$.
- **Spherical:** $x = \rho\sin\phi\cos\theta$, $y = \rho\sin\phi\sin\theta$, $z = \rho\cos\phi$, $0\le\phi\le\pi$, $0\le\theta\le 2\pi$:
$$dV = \rho^2 \sin\phi\,d\rho\,d\phi\,d\theta$$
- **General Jacobian:** $\iint_R f\,dA = \iint_S f(x(u,v),y(u,v))\left|\frac{\partial(x,y)}{\partial(u,v)}\right|du\,dv$, where $\frac{\partial(x,y)}{\partial(u,v)} = x_u y_v - x_v y_u$.

## Line & Surface Integrals [amber]
- **Scalar line:** $\int_C f\,ds = \int_a^b f(r(t))\|r'(t)\|\,dt$.
- **Work (vector line):** $\int_C F\cdot dr = \int_a^b F(r(t))\cdot r'(t)\,dt$.
- **Conservative ($F = \nabla f$):** $\int_C \nabla f\cdot dr = f(r(b)) - f(r(a))$. Test (simply connected): 2D $P_y = Q_x$; 3D $\nabla\times F = 0$.
- **Surface area:** $\iint_D \|r_u \times r_v\|\,dA$ (graph $z=g$: $\sqrt{1+g_x^2+g_y^2}$).
- **Flux:** $\iint_S F\cdot dS = \iint_D F(r(u,v))\cdot(r_u\times r_v)\,dA$.
  - For $z=g(x,y)$ upward: $dS = \langle -g_x, -g_y, 1 \rangle\,dA$.

## The Big Three Theorems [rose]
- **Div & Curl:** $\operatorname{div} F = \nabla\cdot F = P_x + Q_y + R_z$; $\operatorname{curl} F = \nabla\times F = \langle R_y-Q_z, P_z-R_x, Q_x-P_y \rangle$.
- **Identities:** $\operatorname{curl}(\nabla f) = 0$; $\operatorname{div}(\operatorname{curl} F) = 0$.
- **Green's (2D, $C$ CCW):** $\oint_C P\,dx + Q\,dy = \iint_D (Q_x - P_y)\,dA$.
- **Stokes' (3D, RHR):**
$$\oint_C F\cdot dr = \iint_S (\nabla\times F)\cdot dS$$
- **Divergence / Gauss (closed $S$, outward):**
$$\iint_S F\cdot dS = \iiint_E (\nabla\cdot F)\,dV$$

> [!warn] Common Traps
> 1. Always normalize $u$ before $D_u f = \nabla f\cdot u$!
> 2. Check **orientation** (CCW / outward) and watch for **singularities** inside $D$ before applying Green/Divergence!`,
  },
  {
    id: 'sql-databases',
    title: 'Databases & SQL',
    titleZh: '数据库系统与 SQL',
    category: 'CS & AI',
    pro: true,
    descEn: 'SQL execution order, joins, window functions, relational algebra, normalization, ACID, and B+ trees.',
    descZh: 'SQL 执行顺序、JOIN、窗口函数、关系代数、范式、ACID 与 B+ 树。',
    settings: { paper: 'letter', orientation: 'landscape', columns: 3, targetPages: 1, theme: 'stem', font: 'sans', fontSizePt: 7.0, lineHeight: 1.19, marginMm: 5.5 },
    markdown: r`# Databases & SQL — Exam Reference
> SQL · Window Functions · Relational Algebra · Normal Forms · ACID

## SQL Execution Order [blue]
Write order vs **actual execution order**:
1. ${B}FROM${B} / ${B}JOIN${B} (tables & joins)
2. ${B}WHERE${B} (filter **rows** — no aggregates!)
3. ${B}GROUP BY${B} (form groups)
4. ${B}HAVING${B} (filter **groups** — aggregates OK)
5. ${B}SELECT${B} / ${B}DISTINCT${B} / Window fns
6. ${B}ORDER BY${B} → 7. ${B}LIMIT${B} / ${B}OFFSET${B}
- **NULL 3-valued logic:** ${B}NULL = NULL${B} is ${B}UNKNOWN${B}. Use ${B}IS NULL${B} / ${B}COALESCE(a, b)${B}. ${B}COUNT(*)${B} counts NULLs; ${B}COUNT(col)${B} skips NULLs.

## Joins & Window Functions [emerald]
~~~sql
SELECT dept, emp, sal,
  RANK() OVER (
    PARTITION BY dept
    ORDER BY sal DESC
  ) AS rnk
FROM staff;
~~~
- ${B}ROW_NUMBER${B}: 1,2,3 · ${B}RANK${B}: 1,1,3 · ${B}DENSE_RANK${B}: 1,1,2.
- ${B}LAG(x,1)${B} / ${B}LEAD(x,1)${B}: prev / next row value.
- **Anti-join (in A not B):** ${B}LEFT JOIN B ... WHERE B.id IS NULL${B} (or ${B}NOT EXISTS${B} — safer than ${B}NOT IN${B} if B has NULLs!).
- **CTE:** ${B}WITH t AS (SELECT ...) SELECT * FROM t;${B}

## Relational Algebra [violet]
| Op | Symbol | Meaning / SQL |
| :--- | :---: | :--- |
| Select | $\sigma_p(R)$ | Filter rows (${B}WHERE${B}) |
| Project | $\pi_A(R)$ | Pick cols, dedup (${B}SELECT DISTINCT${B}) |
| Join | $R \bowtie_\theta S$ | $\sigma_\theta(R \times S)$ |
| Rename | $\rho_{S}(R)$ | Alias (${B}AS${B}) |
| Diff | $R - S$ | In $R$ not $S$ (${B}EXCEPT${B}) |
| Group | $\gamma_{G, \text{agg}}(R)$ | ${B}GROUP BY${B} |

- **Division ($R \div S$):** "Find all students who took **every** core course": $\pi_A(R) - \pi_A((\pi_A(R)\times S) - R)$.

## Functional Deps & Normal Forms [teal]
- **Armstrong's axioms:** Reflexivity ($Y\subseteq X \implies X\to Y$), Augmentation, Transitivity.
- **Superkey:** $X^+ = R$. **Candidate key:** Minimal superkey.
- **BCNF:** For every nontrivial FD $X\to Y$, $X$ is a **superkey**. (Always lossless; may lose FD preservation.)
- **3NF:** $X$ is a superkey **OR** every $A \in Y$ is **prime** (in some candidate key). (Always lossless + FD preserving.)
- **Lossless join** ($R_1, R_2$): $(R_1 \cap R_2) \to R_1$ or $(R_1 \cap R_2) \to R_2$.
- **Canonical cover $F_c$:** Singleton RHS → drop extraneous LHS attrs → drop redundant FDs.

## Transactions, ACID & Concurrency [amber]
- **ACID:** Atomicity (all/nothing), Consistency (invariants), Isolation (concurrent = serial), Durability (survives crash).
- **Conflict:** Two ops on same item, diff tx, $\ge 1$ is **Write** (RW, WR, WW).
- **Conflict serializable** $\iff$ precedence graph (draw $T_i \to T_j$ if $T_i$'s op precedes conflicting $T_j$ op) is **acyclic**.
- **2PL:** Growing (acquire only) → Shrinking (release only). **Strict 2PL:** Hold all X-locks until commit (prevents cascading aborts).
- **Anomalies:** Dirty read (WR uncommitted), Non-repeatable read (RW), Phantom (new row matches predicate).
- **ARIES recovery:** Analysis → Redo (repeat history) → Undo (CLRs, steal/no-force).

## Indexing & Query Cost [rose]
- **B+ Tree (order $d$):** Keys in non-root: $[d, 2d]$; pointers: $[d+1, 2d+1]$. Data pointers in **leaves only** (linked list for range scans!). Height $O(\log_d N)$.
- **Clustered index:** Table sorted by key (at most **1** per table); fast range scans.
- **Join costs** ($M, N$ pages, $B$ buffers):
  - Block nested loop: $M + \lceil \frac{M}{B-2} \rceil N$
  - Sort-merge: $\approx 3(M+N)$ · Grace hash: $3(M+N)$ (if $B > \sqrt{M}$).

> [!warn] Common Trap
> ${B}WHERE x NOT IN (1, NULL)${B} returns **0 rows**! Always use ${B}NOT EXISTS${B} or filter ${B}IS NOT NULL${B}.`,
  },
  {
    id: 'index-card-stats',
    title: '3×5″ Index Card: Stats & Calc',
    titleZh: '3×5 英寸索引卡示例（双面）',
    category: 'General',
    pro: true,
    descEn: 'Ready-to-print front & back 3×5″ index card with crop marks — swap in your own course formulas.',
    descZh: '自带虚线裁切线的 3×5 英寸正反双面索引卡示例，可直接替换为你的课程公式。',
    settings: { paper: 'card35', orientation: 'landscape', columns: 2, targetPages: 2, theme: 'dense', font: 'condensed', fontSizePt: 6.2, lineHeight: 1.14, marginMm: 2.5, colGapMm: 2.0, cardGapMm: 1.5, cardPadPx: 3, showHeader: false, showCutMarks: true },
    markdown: r`## Distributions
- $\text{Bin}(n,p)$: $\mu=np,\;\sigma^2=npq$
- $\text{Pois}(\lambda)$: $\mu=\sigma^2=\lambda,\;\frac{e^{-\lambda}\lambda^k}{k!}$
- $\text{Geom}(p)$: $\mu=\frac{1}{p},\;\sigma^2=\frac{1-p}{p^2}$
- $\text{Exp}(\lambda)$: $\mu=\frac{1}{\lambda},\;\sigma^2=\frac{1}{\lambda^2}$
- $\text{Unif}(a,b)$: $\mu=\frac{a+b}{2},\;\sigma^2=\frac{(b-a)^2}{12}$

## CI & Critical $z$
- $\mu$ ($\sigma$ kn): $\bar{x} \pm z_{\alpha/2}\frac{\sigma}{\sqrt{n}}$
- $\mu$ (unk): $\bar{x} \pm t_{n-1}\frac{s}{\sqrt{n}}$
- $p$: $\hat{p} \pm z_{\alpha/2}\sqrt{\frac{\hat{p}\hat{q}}{n}}$
- $90\%$: ${B}1.645${B} · $95\%$: ${B}1.96${B} · $99\%$: ${B}2.576${B}
- Sample size: $n \ge \left(\frac{z\sigma}{E}\right)^2$

## Variance & Bayes
- $\operatorname{Var}(X)=\mathbb{E}[X^2]-\mu^2$
- $\operatorname{Var}(aX+b)=a^2\operatorname{Var}(X)$
- $P(A\mid B)=\frac{P(B\mid A)P(A)}{P(B)}$
- $P(|X-\mu|\ge k\sigma)\le \frac{1}{k^2}$

---page---

## Derivatives & Integrals
- $\int u\,dv = uv - \int v\,du$
- $(\arctan x)' = \frac{1}{1+x^2}$
- $(\arcsin x)' = \frac{1}{\sqrt{1-x^2}}$
- $\int \sec x\,dx = \ln|\sec x+\tan x|$
- $\sin^2 x = \frac{1-\cos 2x}{2}$
- $\cos^2 x = \frac{1+\cos 2x}{2}$

## Taylor Series
- $e^x = \sum \frac{x^n}{n!}$
- $\sin x = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \cdots$
- $\cos x = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \cdots$
- $\ln(1+x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \cdots$
- $\frac{1}{1-x} = \sum_{n=0}^\infty x^n \;\;(|x|<1)$

## Hypothesis Checks
- $p$-val $\le \alpha \implies$ reject $H_0$
- Type I ($\alpha$): reject true $H_0$
- Type II ($\beta$): miss false $H_0$
- $\chi^2 = \sum \frac{(O-E)^2}{E}$, $\text{df}=(r-1)(c-1)$
- Paired vs 2-sample: check indep!`,
  },
  {
    id: 'zh-gaoshu-bilingual',
    title: 'Bilingual Calculus (中文示例)',
    titleZh: '高等数学（中英双语期末）',
    category: 'General',
    pro: false,
    descEn: 'Shows crisp CJK + English + LaTeX typography for bilingual university courses.',
    descZh: '展示中英文混排 + LaTeX 数学公式 + 三色卡片的期末速查表。',
    settings: { paper: 'a4', orientation: 'landscape', columns: 3, targetPages: 1, theme: 'stem', font: 'sans', fontSizePt: 7.4, lineHeight: 1.24, marginMm: 6 },
    markdown: r`# 高等数学（上）期末速查表
> 极限 · 导数 · 中值定理 · 不定/定积分 · 微分方程

## 等价无穷小 ($x \to 0$) [blue]
- $\sin x \sim \tan x \sim \arcsin x \sim \arctan x \sim \ln(1+x) \sim e^x - 1 \sim x$
- $1 - \cos x \sim \frac{1}{2}x^2$ · $(1+x)^\alpha - 1 \sim \alpha x$
- $a^x - 1 \sim x\ln a$ · $x - \sin x \sim \frac{1}{6}x^3$
- $\tan x - x \sim \frac{1}{3}x^3$ · $x - \ln(1+x) \sim \frac{1}{2}x^2$

> [!warn] 易错提醒
> 乘除法可直接替换等价无穷小；加减法**慎用**（请改用泰勒展开！）。

## 常用泰勒展开 ($x \to 0$) [emerald]
- $e^x = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + o(x^3)$
- $\sin x = x - \frac{x^3}{3!} + \frac{x^5}{5!} + o(x^5)$
- $\cos x = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} + o(x^4)$
- $\ln(1+x) = x - \frac{x^2}{2} + \frac{x^3}{3} + o(x^3)$
- $\frac{1}{1-x} = 1 + x + x^2 + x^3 + o(x^3)$

## 微分中值定理 [violet]
- **罗尔 (Rolle)：** $[a,b]$ 连续，$(a,b)$ 可导，$f(a)=f(b) \implies \exists \xi, f'(\xi)=0$。
- **拉格朗日 (MVT)：** $f(b)-f(a) = f'(\xi)(b-a)$。
- **柯西 (Cauchy)：** $\frac{f(b)-f(a)}{g(b)-g(a)} = \frac{f'(\xi)}{g'(\xi)}$（$g'(\xi)\neq 0$）。
- **变限积分求导：**
$$\frac{d}{dx}\int_{\phi(x)}^{\psi(x)} f(t)\,dt = f(\psi(x))\psi'(x) - f(\phi(x))\phi'(x)$$

## 常用积分公式 [teal]
- $\int \frac{dx}{a^2+x^2} = \frac{1}{a}\arctan\frac{x}{a} + C$
- $\int \frac{dx}{x^2-a^2} = \frac{1}{2a}\ln\left|\frac{x-a}{x+a}\right| + C$
- $\int \frac{dx}{\sqrt{a^2-x^2}} = \arcsin\frac{x}{a} + C$
- $\int \frac{dx}{\sqrt{x^2 \pm a^2}} = \ln\left|x + \sqrt{x^2 \pm a^2}\right| + C$
- $\int \sec x\,dx = \ln|\sec x + \tan x| + C$
- **分部积分（反对幂三指）：** $\int u\,dv = uv - \int v\,du$。
- **华里士点火公式 ($I_n = \int_0^{\pi/2}\sin^n x\,dx$)：** 偶乘 $\frac{\pi}{2}$，奇乘 $1$。

## 几何应用 [amber]
- **弧长：** $s = \int_a^b \sqrt{1 + [y']^2}\,dx$
- **绕 $x$ 轴旋转体积：** $V_x = \pi\int_a^b y^2\,dx$
- **绕 $y$ 轴（柱壳法）：** $V_y = 2\pi\int_a^b x|y|\,dx$
- **极坐标面积：** $S = \frac{1}{2}\int_\alpha^\beta r^2(\theta)\,d\theta$
- **曲率：** $K = \frac{|y''|}{(1+y'^2)^{3/2}}$，曲率半径 $R = 1/K$。

## 微分方程速解 [rose]
- **一阶线性** $y' + P(x)y = Q(x)$：
$$y = e^{-\int P\,dx}\left(\int Q\,e^{\int P\,dx}\,dx + C\right)$$
- **二阶常系数齐次** $y'' + py' + qy = 0$（特征根 $r_1, r_2$）：
  - 相异实根：$C_1 e^{r_1 x} + C_2 e^{r_2 x}$
  - 相等实根：$(C_1 + C_2 x)e^{rx}$
  - 共轭复根 $\alpha \pm i\beta$：$e^{\alpha x}(C_1\cos\beta x + C_2\sin\beta x)$`,
  },
  {
    id: 'signals-systems',
    title: 'Signals & Systems',
    titleZh: '信号与系统',
    category: 'Physics & Chem',
    pro: true,
    descEn: 'LTI convolution, Fourier series & transforms, properties table, sampling theorem, and Z-transform.',
    descZh: 'LTI 卷积、傅里叶级数与变换、性质表、采样定理与 Z 变换。',
    settings: { paper: 'letter', orientation: 'landscape', columns: 3, targetPages: 1, theme: 'blueprint', font: 'sans', fontSizePt: 7.0, lineHeight: 1.19, marginMm: 5.5 },
    markdown: r`# Signals & Systems — Exam Sheet
> LTI · Convolution · Fourier · Sampling · Z-Transform

## System Properties & LTI [blue]
- **Linear:** $T\{ax_1+bx_2\} = aT\{x_1\}+bT\{x_2\}$. **Time-invariant:** $y(t-t_0)=T\{x(t-t_0)\}$.
- **Causal (LTI):** $h(t)=0$ for $t<0$ (DT: $h[n]=0$ for $n<0$).
- **BIBO Stable (LTI):** $\int_{-\infty}^\infty |h(t)|\,dt < \infty$ (DT: $\sum |h[n]| < \infty$).
- **Convolution:** $y(t) = (x*h)(t) = \int_{-\infty}^\infty x(\tau)h(t-\tau)\,d\tau$.
- **Sifting:** $\int_{-\infty}^\infty x(t)\delta(t-t_0)\,dt = x(t_0)$. **Scaling:** $\delta(at) = \frac{1}{|a|}\delta(t)$.

## Continuous Fourier Transform [emerald]
$$X(j\omega) = \int_{-\infty}^\infty x(t)e^{-j\omega t}\,dt, \quad x(t) = \frac{1}{2\pi}\int_{-\infty}^\infty X(j\omega)e^{j\omega t}\,d\omega$$

| $x(t)$ | $X(j\omega)$ |
| :--- | :--- |
| $\delta(t)$ / $1$ | $1$ / $2\pi\delta(\omega)$ |
| $e^{j\omega_0 t}$ | $2\pi\delta(\omega - \omega_0)$ |
| $\cos(\omega_0 t)$ | $\pi[\delta(\omega-\omega_0)+\delta(\omega+\omega_0)]$ |
| $e^{-at}u(t)$ ($\operatorname{Re} a>0$) | $\frac{1}{a + j\omega}$ |
| $e^{-a|t|}$ ($a>0$) | $\frac{2a}{a^2 + \omega^2}$ |
| $\text{rect}(t/T)$ | $T\operatorname{sinc}\left(\frac{\omega T}{2\pi}\right) = \frac{2\sin(\omega T/2)}{\omega}$ |
| $\frac{\sin(Wt)}{\pi t}$ | $1$ for $|\omega|<W$, else $0$ |

## Fourier Properties [violet]
- **Time shift:** $x(t-t_0) \leftrightarrow e^{-j\omega t_0}X(j\omega)$.
- **Freq shift:** $e^{j\omega_0 t}x(t) \leftrightarrow X(j(\omega-\omega_0))$.
- **Scaling:** $x(at) \leftrightarrow \frac{1}{|a|}X(j\omega/a)$.
- **Differentiation:** $\frac{dx}{dt} \leftrightarrow j\omega X(j\omega)$; $-jt\,x(t) \leftrightarrow \frac{dX}{d\omega}$.
- **Convolution:** $x*h \leftrightarrow X(j\omega)H(j\omega)$.
- **Multiplication:** $x(t)y(t) \leftrightarrow \frac{1}{2\pi}(X*Y)(j\omega)$.
- **Parseval:** $\int |x(t)|^2\,dt = \frac{1}{2\pi}\int |X(j\omega)|^2\,d\omega$.

## Fourier Series (Period $T_0$, $\omega_0=\frac{2\pi}{T_0}$) [teal]
- $x(t) = \sum_{k=-\infty}^\infty a_k e^{jk\omega_0 t}$, $a_k = \frac{1}{T_0}\int_{T_0} x(t)e^{-jk\omega_0 t}\,dt$.
- **Real $x(t)$:** $a_{-k} = a_k^*$ (even $\implies$ real; odd $\implies$ purely imaginary).
- **LTI response:** $y(t) = \sum a_k H(jk\omega_0) e^{jk\omega_0 t}$.
- **Parseval:** $\frac{1}{T_0}\int_{T_0}|x(t)|^2\,dt = \sum_{k=-\infty}^\infty |a_k|^2$.

## Sampling & Nyquist [amber]
- Impulse train sampling with period $T_s$ ($\omega_s = 2\pi/T_s$):
$$X_p(j\omega) = \frac{1}{T_s}\sum_{k=-\infty}^\infty X(j(\omega - k\omega_s))$$
- **Nyquist-Shannon:** No aliasing if bandlimited ($|\omega|\le\omega_M$) and $\omega_s > 2\omega_M$ (Nyquist rate $= 2f_M$).
- **Reconstruction:** Ideal LPF with gain $T_s$ and cutoff $\omega_M < \omega_c < \omega_s - \omega_M$.

## Z-Transform & ROC [rose]
- $X(z) = \sum_{n=-\infty}^\infty x[n]z^{-n}$.
- $a^n u[n] \leftrightarrow \frac{1}{1-az^{-1}}$ ($|z|>|a|$); $-a^n u[-n-1] \leftrightarrow \frac{1}{1-az^{-1}}$ ($|z|<|a|$).
- $na^n u[n] \leftrightarrow \frac{az^{-1}}{(1-az^{-1})^2}$ ($|z|>|a|$).
- **Time shift:** $x[n-n_0] \leftrightarrow z^{-n_0}X(z)$. **Conv:** $X(z)H(z)$.
- **ROC rules:** No poles inside ROC. Right-sided: $|z|>r_{\max}$ (causal + stable $\iff$ all poles strictly inside unit circle $|z|<1$!). Stable $\iff$ ROC includes $|z|=1$.

> [!warn] Common Trap
> DTFT is $2\pi$-periodic! Convert continuous frequency via $\Omega = \omega T_s$, where $|\Omega|=\pi$ corresponds to $f_s/2$.`,
  },
  {
    id: 'organic-chem',
    title: 'Organic Chemistry I/II',
    titleZh: '有机化学反应速查',
    category: 'Physics & Chem',
    pro: true,
    descEn: 'pKa ladder, SN1/SN2/E1/E2 decision matrix, alkene additions, aromatics, and IR/NMR spectroscopy.',
    descZh: 'pKa 阶梯、SN1/SN2/E1/E2 判断矩阵、烯烃加成、芳香族与 IR/NMR 波谱。',
    settings: { paper: 'letter', orientation: 'landscape', columns: 3, targetPages: 1, theme: 'stem', font: 'sans', fontSizePt: 7.0, lineHeight: 1.19, marginMm: 5.5 },
    markdown: r`# Organic Chemistry — Exam Sheet
> pKa · SN1/SN2/E1/E2 · Alkenes · Aromatics · IR & NMR

## Essential $\text{p}K_a$ Ladder [blue]
*(Equilibrium favors the **weaker** acid = **higher** $\text{p}K_a$!)*

| Acid | $\text{p}K_a$ | Acid | $\text{p}K_a$ |
| :--- | :---: | :--- | :---: |
| HI / HBr / HCl | $-10$ to $-7$ | Phenol / $\text{NH}_4^+$ | $10$ / $9.2$ |
| $\text{H}_3\text{O}^+$ / $\text{ROH}_2^+$ | $-1.7$ | $\text{H}_2\text{O}$ / ROH | $15.7$ / $16$ |
| RCOOH | $4$–$5$ | Ketone ($\alpha$-H) | $20$ |
| HF | $3.2$ | Terminal alkyne | $25$ |
| $\text{H}_2\text{CO}_3$ | $6.4$ | $\text{NH}_3$ / Alkane | $38$ / $50$ |

- **ARIO** (conjugate base stability): Atom → Resonance → Induction → Orbital ($sp > sp^2 > sp^3$).

## SN1 / SN2 / E1 / E2 Matrix [emerald]
| Substrate | Strong Base / Weak Nuc | Strong Base / Strong Nuc | Weak Base / Strong Nuc | Weak Base / Weak Nuc |
| :--- | :--- | :--- | :--- | :--- |
| Methyl | — | **SN2** | **SN2** | — |
| $1^\circ$ | **E2** (bulky) | **SN2** (maj) / E2 | **SN2** | — |
| $2^\circ$ | **E2** | **E2** (maj) / SN2 | **SN2** | **SN1 / E1** (slow) |
| $3^\circ$ | **E2** | **E2** | — | **SN1 / E1** |

- **SN2:** Rate $= k[\text{RX}][\text{Nuc}]$; **inversion** (Walden); polar **aprotic** (DMSO, DMF, acetone).
- **SN1:** Rate $= k[\text{RX}]$; carbocation (shifts!); **racemization**; polar **protic**.
- **E2:** **Anti-periplanar** $\beta$-H required! Small base → Zaitsev (more sub); bulky ($t\text{-BuO}^-$) → Hofmann (less sub).

## Alkene Additions [violet]
| Reagent | Regio | Stereo | Product |
| :--- | :--- | :--- | :--- |
| HX (no ROOR) | Mark* | — | Alkyl halide |
| HBr, ROOR | Anti-Mark | — | Alkyl bromide |
| $\text{H}_3\text{O}^+$ | Mark* | — | Alcohol |
| 1. $\text{Hg(OAc)}_2$ 2. $\text{NaBH}_4$ | Mark (no shift) | Anti | Alcohol |
| 1. $\text{BH}_3\cdot\text{THF}$ 2. $\text{H}_2\text{O}_2,\text{OH}^-$ | Anti-Mark | **Syn** | Alcohol |
| $\text{Br}_2$ (or $+\text{H}_2\text{O}$) | (Mark OH) | **Anti** | Dibromide / halohydrin |
| $\text{OsO}_4$ / $\text{KMnO}_4$ cold | — | **Syn** | 1,2-Diol |
| $m$CPBA then $\text{H}_3\text{O}^+$ | — | **Anti** | 1,2-Diol |
| $\text{O}_3$, DMS (reductive) | Cleaves C=C | — | Aldehydes / ketones |
| $\text{H}_2$, Pd/C | — | **Syn** | Alkane |

*\*Carbocation rearrangement (H or Me shift) possible!*

## Stereochemistry & Aromatics [teal]
- **Hückel (Aromatic):** Cyclic, planar, fully conjugated, $4n+2\;\pi e^-$ ($n=0,1,2\dots$). Antiaromatic: $4n\;\pi e^-$.
- **EAS Directors:**
  - *Activating ($o,p$):* $-\text{O}^-, -\text{NR}_2, -\text{OH}, -\text{OR}, -\text{R}$
  - *Deactivating ($o,p$):* Halogens ($-\text{F}, -\text{Cl}, -\text{Br}, -\text{I}$)
  - *Deactivating ($m$):* $-\text{NO}_2, -\text{CN}, -\text{SO}_3\text{H}, -\text{CHO}, -\text{COR}, -\text{COOH}$
- **Enantiomers:** Non-superimposable mirror images (invert **all** stereocenters). **Diastereomers:** Invert **some**. **Meso:** Chiral centers + internal mirror plane (achiral!).
- **Max stereoisomers:** $\le 2^n$.

## IR & $^1$H / $^{13}$C NMR [amber]
- **IR ($\text{cm}^{-1}$):** O–H alcohol ${B}3200–3550${B} (broad); O–H acid ${B}2500–3300${B} (v. broad); N–H ${B}3300${B}; C$\equiv$N / C$\equiv$C ${B}2100–2260${B}; **C=O** ${B}1680–1750${B} (strong!).
- **$^1$H NMR ($\delta$, ppm):**
  - ${B}0.9–1.5${B} R–CH$_3$ / R$_2$CH$_2$ · ${B}2.0–2.5${B} $\alpha$ to C=O / Ar
  - ${B}3.3–4.2${B} C–H next to O/N/X · ${B}4.5–6.5${B} vinyl (C=CH)
  - ${B}6.5–8.0${B} aromatic · ${B}9–10${B} aldehyde · ${B}10–12${B} COOH
- **Splitting:** $n + 1$ peaks ($n$ = equivalent vicinal H's).
- **DOU (IHD):** $\frac{2C + 2 + N - H - X}{2}$ (ring = 1, $\pi$ bond = 1, benzene = 4).

## Oxidation & Reduction [rose]
- **$1^\circ$ ROH → Aldehyde:** PCC (or Dess-Martin / Swern). **→ COOH:** $\text{CrO}_3$/$\text{H}_2\text{SO}_4$ (Jones) or $\text{KMnO}_4$.
- **$\text{NaBH}_4$ (mild):** Reduces aldehydes & ketones only (NOT esters/acids).
- **$\text{LiAlH}_4$ (strong):** Reduces aldehydes, ketones, esters, acids, amides.

> [!warn] Friedel-Crafts Trap
> Fails on strongly deactivated rings ($m$-directors) and anilines ($-\text{NH}_2$ reacts with $\text{AlCl}_3$)!`,
  },
  {
    id: 'blank-quickstart',
    title: 'Blank / Quick Start',
    titleZh: '空白模板 / 快速上手',
    category: 'General',
    pro: false,
    descEn: 'Minimal clean starting sheet showing cards, colors, math, tables, callouts, and page breaks.',
    descZh: '极简空白起步模板，演示卡片、颜色标签、公式、表格与分页符语法。',
    settings: { paper: 'letter', orientation: 'landscape', columns: 3, targetPages: 1, theme: 'stem', font: 'sans', fontSizePt: 8.5, lineHeight: 1.25, marginMm: 7 },
    markdown: r`# Course Name — Cheat Sheet
> Midterm / Final · Your Name

## Quick Syntax [blue]
- Start each card with ${B}## Title [color]${B}
- Colors: ${B}blue${B}, ${B}emerald${B}, ${B}amber${B}, ${B}rose${B}, ${B}violet${B}, ${B}teal${B}, ${B}slate${B}
- Hide a card temporarily: add ${B}[hide]${B}
- Inline math: $E = mc^2$ · Highlight: ==key term==
- Block math:
$$x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$$

## Paste From Any AI [emerald]
1. Click **AI Prompts** in the top bar and copy a prompt.
2. Paste it with your slides into ChatGPT, Claude, or Gemini.
3. Paste the response here — ${B}\(...\)${B} and ${B}\[...\]${B} are auto-converted!
4. Hit **Auto-Fit** to squeeze onto exactly 1 or 2 pages.

> [!tip] Paste Images Too
> Press ${B}Ctrl+V${B} with any screenshot or diagram to embed it locally. Use **Layout → Image Ink-Saver** to invert dark slides!

## Callouts & Tables [amber]
| Term | Formula | Unit |
| :--- | :--- | :--- |
| Force | $F = ma$ | N |
| Work | $W = Fd$ | J |

> [!warn] Trap
> Add ${B}---page---${B} on its own line for a manual page break (front/back).`,
  },
];

const TEMPLATE_CATEGORIES = ['All', 'Math', 'CS & AI', 'Physics & Chem', 'Econ & Finance', 'General'];

__exp.TEMPLATES = TEMPLATES; __exp.TEMPLATE_CATEGORIES = TEMPLATE_CATEGORIES;

},
"src/data/prompts.js": function(__exp, __req) {
// 8 battle-tested copy-paste AI prompts for turning slides, notes, or problem sets
// into FolioSheet-ready Markdown using the buyer's existing ChatGPT / Claude / Gemini.

const AI_PROMPTS = [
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

__exp.AI_PROMPTS = AI_PROMPTS;

},
"src/ui/icons.js": function(__exp, __req) {
// Crisp minimalist inline SVG logo and UI icons (24x24 Lucide-inspired geometry).

const LOGO_SVG = `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <rect x="2" y="2" width="28" height="28" rx="7" fill="#0F172A"/>
  <rect x="6.5" y="7" width="19" height="18" rx="2" fill="#FFFFFF"/>
  <rect x="8.5" y="9" width="6.5" height="6" rx="1" fill="#2563EB"/>
  <rect x="17" y="9" width="6.5" height="3.2" rx="0.8" fill="#0D9488"/>
  <rect x="17" y="13.8" width="6.5" height="9.2" rx="1" fill="#E2E8F0"/>
  <rect x="8.5" y="16.8" width="6.5" height="6.2" rx="1" fill="#CBD5E1"/>
  <path d="M5 10V5.5C5 5.22 5.22 5 5.5 5H10" stroke="#60A5FA" stroke-width="1.6" stroke-linecap="round"/>
  <path d="M27 22V26.5C27 26.78 26.78 27 26.5 27H22" stroke="#2DD4BF" stroke-width="1.6" stroke-linecap="round"/>
</svg>`;

function ico(paths, size = 15) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
}

const ICONS = {
  folder: ico('<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>'),
  grid: ico('<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>'),
  sparkles: ico('<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/><path d="M19 16l.9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9L19 16z"/>'),
  wand: ico('<path d="M15 4V2"/><path d="M15 16v-2"/><path d="M8 9h2"/><path d="M20 9h2"/><path d="M17.8 11.8L19 13"/><path d="M17.8 6.2L19 5"/><path d="M12.2 6.2L11 5"/><path d="M3 21l9-9"/>'),
  print: ico('<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>'),
  download: ico('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>'),
  upload: ico('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>'),
  sliders: ico('<line x1="4" y1="6" x2="20" y2="6"/><circle cx="9" cy="6" r="2" fill="currentColor"/><line x1="4" y1="12" x2="20" y2="12"/><circle cx="15" cy="12" r="2" fill="currentColor"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="11" cy="18" r="2" fill="currentColor"/>'),
  globe: ico('<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18z"/>'),
  crown: ico('<path d="M3 18h18l-1.5-9.5-4.5 3.5-3-6-3 6-4.5-3.5L3 18z"/>'),
  lock: ico('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>', 12),
  check: ico('<polyline points="20 6 9 17 4 12"/>', 14),
  close: ico('<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>', 16),
  plus: ico('<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>'),
  copy: ico('<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>', 14),
  trash: ico('<polyline points="3 6 5 6 21 6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>', 14),
  eye: ico('<path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/>', 13),
  eyeOff: ico('<path d="M17.94 17.94A10.9 10.9 0 0 1 12 19c-7 0-11-7-11-7a21.8 21.8 0 0 1 5.06-5.94"/><path d="M1 1l22 22"/>', 13),
  up: ico('<polyline points="18 15 12 9 6 15"/>', 13),
  down: ico('<polyline points="6 9 12 15 18 9"/>', 13),
  list: ico('<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/>', 14),
  image: ico('<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/>', 14),
  rotate: ico('<rect x="3" y="6" width="18" height="12" rx="1.5"/>', 14),
  portrait: ico('<rect x="6" y="3" width="12" height="18" rx="1.5"/>', 14),
  help: ico('<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 0 1 4.8.9c0 1.6-2.3 2.1-2.3 3.6"/><circle cx="12" cy="17.2" r=".8" fill="currentColor"/>', 14),
  zoomIn: ico('<circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/>', 14),
  zoomOut: ico('<circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="8" y1="11" x2="14" y2="11"/>', 14),
  external: ico('<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>', 13),
};

__exp.LOGO_SVG = LOGO_SVG; __exp.ICONS = ICONS;

},
"src/ui/storage.js": function(__exp, __req) {
// Local-first multi-sheet persistence & client-side image compression.

const { DEFAULT_SETTINGS } = __req("src/core/paper.js");
const { TEMPLATES } = __req("src/data/templates.js");
const SHEETS_KEY = 'foliosheet_sheets_v1';
const ACTIVE_KEY = 'foliosheet_active_v1';
const FREE_MAX_SHEETS = 3;

function makeId() {
  return `fs_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

function createSheetFromTemplate(template) {
  const tpl = template || TEMPLATES[0];
  return {
    id: makeId(),
    name: tpl.title,
    markdown: tpl.markdown,
    settings: { ...DEFAULT_SETTINGS, ...(tpl.settings || {}) },
    updatedAt: Date.now(),
  };
}

function loadWorkspace() {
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

function saveWorkspace(sheets, activeId) {
  try {
    localStorage.setItem(SHEETS_KEY, JSON.stringify(sheets));
    localStorage.setItem(ACTIVE_KEY, activeId);
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err?.message || 'Storage quota exceeded' };
  }
}

function estimateStorageKB() {
  try {
    const raw = localStorage.getItem(SHEETS_KEY) || '';
    return Math.round((raw.length * 2) / 1024);
  } catch {
    return 0;
  }
}

// Read pending clipped text sent by the Chrome/Edge extension popup or context menu.
async function consumeExtensionClip() {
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

function compressImageFile(file, maxWidth = 960, quality = 0.84) {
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

function downloadBlob(filename, content, mime = 'text/plain;charset=utf-8') {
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

function slugify(name) {
  return (String(name || 'foliosheet')
    .toLowerCase()
    .replace(/[^a-z0-9\u4e00-\u9fff]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'foliosheet').slice(0, 60);
}

__exp.makeId = makeId; __exp.createSheetFromTemplate = createSheetFromTemplate; __exp.loadWorkspace = loadWorkspace; __exp.saveWorkspace = saveWorkspace; __exp.estimateStorageKB = estimateStorageKB; __exp.consumeExtensionClip = consumeExtensionClip; __exp.compressImageFile = compressImageFile; __exp.downloadBlob = downloadBlob; __exp.slugify = slugify; __exp.FREE_MAX_SHEETS = FREE_MAX_SHEETS;

},
"src/core/paginator.js": function(__exp, __req) {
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
function paginateCards(cards, opts, measurer) {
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
function findBestAutoFit(opts, evaluate) {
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

__exp.paginateCards = paginateCards; __exp.findBestAutoFit = findBestAutoFit;

},
"src/ui/measure.js": function(__exp, __req) {
// DOM offscreen measurement bridge connecting parsed Markdown cards to paginator.js
// and rendering pixel-accurate printable .sheet-page nodes.

const { CARD_COLORS, getPageDimensions } = __req("src/core/paper.js");
const { paginateCards, findBestAutoFit } = __req("src/core/paginator.js");
const { escapeXml } = __req("src/core/latex-mathml.js");
function buildCardInnerHtml(card, startBlock, endBlock, isContinuation, colorIdx, contLabel = '(cont.)') {
  const color = card.color || CARD_COLORS[colorIdx % CARD_COLORS.length];
  const slice = card.blocks.slice(startBlock, endBlock).map((b) => b.html).join('');
  const hasTitle = Boolean(card.title);
  const contHtml = isContinuation ? ` <span class="sc-cont">${escapeXml(contLabel)}</span>` : '';
  const hdr = hasTitle ? `<div class="sc-head">${card.titleHtml || escapeXml(card.title)}${contHtml}</div>` : '';
  return `<section class="sc sc-${color}${isContinuation ? ' is-cont' : ''}${!hasTitle ? ' no-head' : ''}" data-card-id="${card.id}" data-line="${card.startLine}">${hdr}<div class="sc-body">${slice}</div></section>`;
}

function buildSheetHeaderHtml(doc) {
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

function layoutDocument(doc, settings, { showWatermark = false, contLabel = '(cont.)' } = {}) {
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

function runAutoFit(doc, settings, opts = {}) {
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

function renderPagesHtml(doc, settings, layout, { showWatermark = false, t } = {}) {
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

function buildDynamicPageRule(settings) {
  const dims = getPageDimensions(settings);
  const w = dims.isCard ? dims.carrierWidthMm : dims.widthMm;
  const h = dims.isCard ? dims.carrierHeightMm : dims.heightMm;
  return `@page { size: ${w.toFixed(2)}mm ${h.toFixed(2)}mm; margin: 0; }`;
}

__exp.buildCardInnerHtml = buildCardInnerHtml; __exp.buildSheetHeaderHtml = buildSheetHeaderHtml; __exp.layoutDocument = layoutDocument; __exp.runAutoFit = runAutoFit; __exp.renderPagesHtml = renderPagesHtml; __exp.buildDynamicPageRule = buildDynamicPageRule;

},
"src/ui/app.js": function(__exp, __req) {
// FolioSheet Studio — Main interactive controller (MV3 CSP-safe: zero inline handlers).

const { PAPER_SIZES, THEMES, FONTS, CARD_COLORS, IMAGE_FILTERS, DEFAULT_SETTINGS, getPageDimensions } = __req("src/core/paper.js");
const { parseDocument, toggleCardHiddenInMarkdown, setCardColorInMarkdown, moveCardInMarkdown } = __req("src/core/markdown.js");
const { normalizePastedMarkdown } = __req("src/core/math-normalize.js");
const { exportToLatex } = __req("src/core/exporter-tex.js");
const { exportToStandaloneHtml } = __req("src/core/exporter-html.js");
const { getRuntimeConfig, isProUnlocked, activateLicenseKey, isCheckoutConfigured, getStoredLicense } = __req("src/core/license.js");
const { STRINGS, detectLang } = __req("src/core/i18n.js");
const { escapeXml } = __req("src/core/latex-mathml.js");
const { TEMPLATES, TEMPLATE_CATEGORIES } = __req("src/data/templates.js");
const { AI_PROMPTS } = __req("src/data/prompts.js");
const { LOGO_SVG, ICONS } = __req("src/ui/icons.js");
const { loadWorkspace, saveWorkspace, createSheetFromTemplate, makeId, estimateStorageKB, consumeExtensionClip, compressImageFile, downloadBlob, slugify, FREE_MAX_SHEETS } = __req("src/ui/storage.js");
const { layoutDocument, runAutoFit, renderPagesHtml, buildDynamicPageRule } = __req("src/ui/measure.js");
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

}
};
  var __cache = Object.create(null);
  function __req(id) {
    if (__cache[id]) return __cache[id];
    var exp = {};
    __cache[id] = exp;
    if (!__mods[id]) throw new Error('Missing module: ' + id);
    __mods[id](exp, __req);
    return exp;
  }
  __req("src/ui/app.js");
})();
