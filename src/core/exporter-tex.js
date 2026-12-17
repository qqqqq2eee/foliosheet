// Converts FolioSheet Markdown + LaTeX into a clean, Overleaf-ready .tex file.

import { getPageDimensions } from './paper.js';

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

export function exportToLatex(markdown, settings, sheetTitle = 'Cheat Sheet') {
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
