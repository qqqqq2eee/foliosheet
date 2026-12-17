// Paper dimensions (exact physical mm), themes, fonts, card accent colors, and defaults.
// Standard CSS reference pixel density: 96 px = 1 inch = 25.4 mm.

export const PX_PER_MM = 96 / 25.4;
export const PX_PER_PT = 96 / 72;

export const PAPER_SIZES = {
  letter: { id: 'letter', name: 'US Letter', label: '8.5 × 11 in', widthMm: 215.9, heightMm: 279.4, isCard: false, pro: false },
  a4:     { id: 'a4',     name: 'A4',        label: '210 × 297 mm', widthMm: 210, heightMm: 297, isCard: false, pro: false },
  card35: { id: 'card35', name: '3×5″ Card', label: 'Index Card', widthMm: 76.2, heightMm: 127, isCard: true, pro: true, carrier: 'letter' },
  card46: { id: 'card46', name: '4×6″ Card', label: 'Index Card', widthMm: 101.6, heightMm: 152.4, isCard: true, pro: true, carrier: 'letter' },
  card57: { id: 'card57', name: '5×7″ Card', label: 'Index Card', widthMm: 127, heightMm: 177.8, isCard: true, pro: true, carrier: 'letter' },
};

export const THEMES = [
  { id: 'classic',   nameEn: 'Classic Print',  nameZh: '经典黑白', swatch: '#1e293b', pro: false, descEn: 'Crisp monochrome for library laser printers' },
  { id: 'stem',      nameEn: 'STEM Color',     nameZh: '学科彩色', swatch: '#2563eb', pro: false, descEn: 'Soft topic-coded headers for fast scanning' },
  { id: 'academic',  nameEn: 'Academic Ink',   nameZh: '学术深蓝', swatch: '#0f2942', pro: true,  descEn: 'Oxford navy headings with burgundy accents' },
  { id: 'swiss',     nameEn: 'Minimal Swiss',  nameZh: '瑞士极简', swatch: '#0f172a', pro: true,  descEn: 'Hairline rules, zero box clutter, max density' },
  { id: 'blueprint', nameEn: 'Blueprint',      nameZh: '工程蓝图', swatch: '#0369a1', pro: true,  descEn: 'Technical slate-cyan cards for engineering' },
  { id: 'dense',     nameEn: 'Ultra-Dense',    nameZh: '极限微缩', swatch: '#000000', pro: true,  descEn: 'Pure black & tight spacing for 3×5″ cards' },
];

export const FONTS = [
  { id: 'sans',      nameEn: 'Clean Sans', nameZh: '现代无衬线' },
  { id: 'serif',     nameEn: 'Academic Serif', nameZh: '学术衬线' },
  { id: 'condensed', nameEn: 'Compact Narrow', nameZh: '紧凑窄体' },
];

export const CARD_COLORS = ['blue', 'emerald', 'amber', 'rose', 'violet', 'teal', 'slate'];

export const IMAGE_FILTERS = [
  { id: 'none',     nameEn: 'Original',      nameZh: '原图' },
  { id: 'gray',     nameEn: 'Grayscale',     nameZh: '省墨灰度' },
  { id: 'contrast', nameEn: 'High Contrast', nameZh: '高对比锐化' },
  { id: 'invert',   nameEn: 'Invert Dark',   nameZh: '反转暗色PPT' },
];

export const DEFAULT_SETTINGS = {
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

export function getPageDimensions(settings) {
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
