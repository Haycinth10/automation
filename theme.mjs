// Shared theme, layout constants, and native-shape helpers for the EcoRoute deck.
import fs from 'node:fs';
import pptxgen from 'pptxgenjs';

export const TOTAL_SLIDES = 23;

export const pptx = new pptxgen();
pptx.defineLayout({ name: 'ECOROUTE_WIDE', width: 13.333, height: 7.5 });
pptx.layout = 'ECOROUTE_WIDE';
pptx.author = 'EcoRoute QA';
pptx.company = 'EcoRoute QA';
pptx.subject = 'EcoRoute Playwright E2E Automation Suite — System Documentation';
pptx.title = 'EcoRoute Playwright System Documentation';
pptx.lang = 'en-US';
pptx.theme = {
  headFontFace: 'Segoe UI',
  bodyFontFace: 'Segoe UI',
  lang: 'en-US',
};

export const C = {
  bg: 'F4F8F5',
  white: 'FFFFFF',
  primary: '14532D',
  primary2: '166534',
  accent: '16A34A',
  accentText: '15803D',
  mint: 'DCFCE7',
  mintBg: 'ECFDF5',
  dark: '0F172A',
  body: '1F2937',
  muted: '475569',
  border: 'D3E2D9',
  amber: 'B45309',
  amberBg: 'FEF3C7',
  red: 'B91C1C',
  redBg: 'FEE2E2',
  blue: '1D4ED8',
  blueBg: 'DBEAFE',
  slateBg: 'E2E8F0',
  terminal: '0B1F17',
  terminalText: 'D1FAE5',
};

export const FONT = 'Segoe UI';
export const MONO = 'Consolas';

let pageNo = 1;

export function resetPageNumber() {
  pageNo = 1;
}

export function addContentSlide(pptx, kicker, title, subtitle) {
  pageNo += 1;
  const slide = pptx.addSlide();
  slide.background = { color: C.bg };

  // Left accent rail
  slide.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: 0,
    w: 0.14,
    h: 7.5,
    fill: { color: C.primary },
    line: { color: C.primary, width: 0 },
  });

  // Header
  slide.addText(kicker.toUpperCase(), {
    x: 0.62,
    y: 0.3,
    w: 9.5,
    h: 0.26,
    fontFace: FONT,
    fontSize: 10.5,
    bold: true,
    color: C.accentText,
    charSpacing: 1.1,
    margin: 0,
  });
  slide.addText(title, {
    x: 0.62,
    y: 0.56,
    w: 12.1,
    h: 0.56,
    fontFace: FONT,
    fontSize: 25,
    bold: true,
    color: C.primary,
    margin: 0,
    valign: 'middle',
  });
  if (subtitle) {
    slide.addText(subtitle, {
      x: 0.62,
      y: 1.1,
      w: 12.1,
      h: 0.3,
      fontFace: FONT,
      fontSize: 12,
      color: C.muted,
      margin: 0,
    });
  }

  // Footer
  slide.addShape(pptx.ShapeType.line, {
    x: 0.62,
    y: 7.08,
    w: 12.1,
    h: 0,
    line: { color: C.border, width: 1 },
  });
  slide.addText('EcoRoute Playwright E2E Suite  ·  System Documentation  ·  23 December 2026', {
    x: 0.62,
    y: 7.14,
    w: 9.5,
    h: 0.2,
    fontFace: FONT,
    fontSize: 8.5,
    color: C.muted,
    margin: 0,
  });
  slide.addText(`${String(pageNo).padStart(2, '0')} / ${TOTAL_SLIDES}`, {
    x: 11.4,
    y: 7.14,
    w: 1.32,
    h: 0.2,
    fontFace: FONT,
    fontSize: 8.5,
    color: C.muted,
    align: 'right',
    margin: 0,
  });

  return slide;
}

export function card(slide, x, y, w, h, opts = {}) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x,
    y,
    w,
    h,
    rectRadius: 0.07,
    fill: { color: opts.fill ?? C.white },
    line: {
      color: opts.line ?? C.border,
      width: opts.lineWidth ?? 1,
      dashType: opts.dashType ?? 'solid',
    },
    shadow:
      opts.shadow === false
        ? undefined
        : { type: 'outer', color: '64748B', opacity: 0.14, blur: 3, offset: 1, angle: 90 },
  });
}

export function text(slide, value, x, y, w, h, opts = {}) {
  slide.addText(value, {
    x,
    y,
    w,
    h,
    fontFace: opts.fontFace ?? FONT,
    fontSize: opts.size ?? 12,
    color: opts.color ?? C.body,
    bold: opts.bold ?? false,
    italic: opts.italic ?? false,
    align: opts.align ?? 'left',
    valign: opts.valign ?? 'top',
    margin: opts.margin ?? 0,
    lineSpacingMultiple: opts.lineSpacing ?? 1.06,
    charSpacing: opts.charSpacing,
    fit: 'shrink',
  });
}

export function bullets(slide, items, x, y, w, h, opts = {}) {
  const runs = items.map((item, index) => ({
    text: item,
    options: {
      bullet: { characterCode: '2022', indent: 13 },
      breakLine: index < items.length - 1,
      paraSpaceAfter: opts.gap ?? 5,
      fontSize: opts.size ?? 11.5,
      color: opts.color ?? C.body,
      bold: opts.bold ?? false,
    },
  }));
  slide.addText(runs, {
    x,
    y,
    w,
    h,
    fontFace: FONT,
    margin: 0,
    valign: 'top',
    lineSpacingMultiple: opts.lineSpacing ?? 1.06,
    fit: 'shrink',
  });
}

export function codeBlock(slide, lines, x, y, w, h, opts = {}) {
  const runs = lines.map((line, index) => {
    const entry = typeof line === 'string' ? { text: line } : line;
    return {
      text: entry.text,
      options: {
        breakLine: index < lines.length - 1,
        fontFace: opts.fontFace ?? MONO,
        fontSize: entry.size ?? opts.size ?? 10.5,
        color: entry.color ?? opts.color ?? C.terminalText,
        bold: entry.bold ?? false,
        paraSpaceAfter: entry.spaceAfter ?? opts.spaceAfter ?? 2,
      },
    };
  });
  slide.addText(runs, {
    x,
    y,
    w,
    h,
    fontFace: opts.fontFace ?? MONO,
    margin: 0,
    valign: 'top',
    lineSpacingMultiple: opts.lineSpacing ?? 1.04,
    fit: 'shrink',
  });
}

export function pill(slide, x, y, w, h, label, opts = {}) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x,
    y,
    w,
    h,
    rectRadius: 0.5,
    fill: { color: opts.fill ?? C.mint },
    line: { color: opts.line ?? opts.fill ?? C.mint, width: opts.lineWidth ?? 0 },
  });
  slide.addText(label, {
    x,
    y,
    w,
    h,
    fontFace: FONT,
    fontSize: opts.size ?? 10.5,
    bold: opts.bold ?? true,
    color: opts.color ?? C.primary,
    align: 'center',
    valign: 'middle',
    margin: 0,
  });
}

export function infoCard(slide, x, y, w, h, title, body, opts = {}) {
  card(slide, x, y, w, h, { fill: opts.fill, line: opts.line });
  slide.addShape(pptx.ShapeType.rect, {
    x: x + 0.17,
    y: y + 0.2,
    w: 0.06,
    h: 0.26,
    fill: { color: opts.accent ?? C.accent },
    line: { color: opts.accent ?? C.accent, width: 0 },
  });
  text(slide, title, x + 0.32, y + 0.14, w - 0.48, 0.36, {
    size: opts.titleSize ?? 12.5,
    bold: true,
    color: opts.titleColor ?? C.primary,
    valign: 'middle',
  });
  text(slide, body, x + 0.18, y + 0.55, w - 0.36, h - 0.66, {
    size: opts.bodySize ?? 11,
    color: opts.bodyColor ?? C.body,
    lineSpacing: opts.lineSpacing ?? 1.08,
  });
}

export function stepCircle(slide, x, y, d, label, opts = {}) {
  slide.addShape(pptx.ShapeType.ellipse, {
    x,
    y,
    w: d,
    h: d,
    fill: { color: opts.fill ?? C.primary },
    line: { color: opts.fill ?? C.primary, width: 0 },
  });
  slide.addText(String(label), {
    x,
    y,
    w: d,
    h: d,
    fontFace: FONT,
    fontSize: opts.size ?? 12,
    bold: true,
    color: opts.color ?? C.white,
    align: 'center',
    valign: 'middle',
    margin: 0,
  });
}

export function arrow(slide, pptx, direction, x, y, w, h, color = C.accent) {
  const type = direction === 'right' ? pptx.ShapeType.rightArrow : pptx.ShapeType.downArrow;
  slide.addShape(type, {
    x,
    y,
    w,
    h,
    fill: { color },
    line: { color, width: 0 },
  });
}

export function addTable(slide, rows, opts) {
  slide.addTable(rows, {
    x: opts.x,
    y: opts.y,
    w: opts.w,
    colW: opts.colW,
    rowH: opts.rowH,
    fontFace: opts.fontFace ?? FONT,
    fontSize: opts.fontSize ?? 10.5,
    color: C.body,
    border: { type: 'solid', pt: 0.75, color: opts.borderColor ?? C.border },
    fill: { color: C.white },
    margin: opts.margin ?? 5,
    valign: 'middle',
    autoPage: false,
  });
}

export function headerRow(labels, opts = {}) {
  return labels.map((label) => ({
    text: label,
    options: {
      bold: true,
      color: C.white,
      fill: { color: opts.fill ?? C.primary },
      fontSize: opts.size ?? 10.5,
      align: opts.align ?? 'left',
      valign: 'middle',
    },
  }));
}

export function cell(value, opts = {}) {
  return {
    text: value,
    options: {
      color: opts.color ?? C.body,
      bold: opts.bold ?? false,
      fill: { color: opts.fill ?? C.white },
      fontSize: opts.size ?? 10.5,
      fontFace: opts.fontFace ?? FONT,
      align: opts.align ?? 'left',
      valign: 'middle',
    },
  };
}

export function pngDimensions(filePath) {
  const buffer = fs.readFileSync(filePath);
  if (buffer.toString('ascii', 1, 4) !== 'PNG') return null;
  return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
}
