// Comprehensive zero-dependency LaTeX -> Native MathML Core converter.
// Works 100% offline in Chromium 109+, Firefox, and Safari 14.1+ with vector math fonts.

export function escapeXml(str) {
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

export function renderLatex(latex, displayMode = false) {
  return renderLatexCore(latex, displayMode);
}

export function renderLatexToHtml(latex, displayMode = false) {
  const res = renderLatexCore(latex, displayMode);
  if (displayMode) {
    return `<div class="math-block">${res.html}</div>`;
  }
  return `<span class="math-inline">${res.html}</span>`;
}
