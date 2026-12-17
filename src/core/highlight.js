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

export function highlightCode(code, langRaw = '') {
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
