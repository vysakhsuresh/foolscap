/**
 * The pieces every tool's picture is drawn from, so forty-six pictures share
 * one hand: cream foolscap sheets with the red margin line from the mark,
 * grey lines of words, small coloured labels. Each helper returns SVG markup
 * in a 52 × 56 frame; ui/pass/index.ts puts the before in the left slot and
 * the after in the right one.
 *
 * Colours here are the document's own (paper, ink, a photo's sky), the same
 * in both themes, like the white paper of a document on a tool page. Anything
 * in the family's colour or the page's text colour is a class instead:
 * `pass-acc` fills and `pass-accs` strokes in the family's ink, `pass-ink` in
 * the page's soft text, `pass-dash` a dashed outline in it.
 */

export const PAPER = '#F4F0E6';
export const INK = '#2B2F38';
export const GREY = '#9EA4AE';
export const PALE = '#CDD1D6';
export const RED = '#E5383B';
export const GREEN = '#1F9D55';
export const BLUE = '#2B6BE6';
export const ORANGE = '#E8692E';
export const PURPLE = '#7C5CE6';
export const SLATE = '#5B6475';
const MARGIN = '#FF2D87';
const SHADOW = '#000';
const SKY = '#8FC3E6';
const SUN = '#FFD66B';
const HILL = '#3F8F5F';
const HILL_NEAR = '#2F6F4A';

const n = (v: number): string => String(Math.round(v * 100) / 100);

/** A rectangle; `more` is extra attributes, written as they are. */
export const rect = (x: number, y: number, w: number, h: number, fill: string, more = ''): string =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${fill}"${more ? ` ${more}` : ''}/>`;

/** Words: `fill` is a colour, or 'ink' / 'acc' for the page's text or the family's colour. */
export const text = (x: number, y: number, words: string, size: number, fill = INK, anchor: 'start' | 'middle' | 'end' = 'start', more = ''): string => {
  const paint = fill === 'ink' ? 'class="pass-ink"' : fill === 'acc' ? 'class="pass-acc"' : `fill="${fill}"`;
  return `<text x="${n(x)}" y="${n(y)}" font-size="${size}" ${paint}${anchor === 'start' ? '' : ` text-anchor="${anchor}"`} font-weight="700"${more ? ` ${more}` : ''}>${words}</text>`;
};

/** A sheet of foolscap, its shadow, and (wide enough to show it) the red margin line. */
export const sheet = (x: number, y: number, w: number, h: number, paper = PAPER, margin = true): string =>
  rect(x + 1, y + 1.6, w, h, SHADOW, 'rx="1.8" opacity=".34"') + rect(x, y, w, h, paper, 'rx="1.8"') + (margin && w >= 16 ? rect(x + 4.2, y, 0.7, h, MARGIN, 'opacity=".6"') : '');

/** How long each line of a paragraph runs, as a fraction: the rag of real text. */
export const RAG = [1, 0.84, 0.94, 0.7, 0.9, 0.78, 0.97, 0.62, 0.88, 0.75] as const;

/** `count` lines of words, `gap` apart, starting at line `from` of the rag. */
export const lines = (x: number, y: number, w: number, count: number, gap = 5, fill = GREY, h = 2.2, from = 0): string => {
  let out = '';
  for (let i = 0; i < count; i++) out += rect(x, y + i * gap, w * (RAG[(i + from) % RAG.length] ?? 1), h, fill, `rx="${n(h / 2)}"`);
  return out;
};

/** A heading: one short dark bar. */
export const heading = (x: number, y: number, w: number, fill = INK): string => rect(x, y, w, 3.2, fill, 'rx="1.1"');

export interface DocLook {
  readonly paper?: string;
  readonly heading?: string;
  readonly lines?: string;
}

/** A page of a document: a sheet with a heading and as many lines as fit. */
export const doc = (x: number, y: number, w: number, h: number, look: DocLook = {}): string =>
  sheet(x, y, w, h, look.paper ?? PAPER) + heading(x + 7.5, y + 5, w * 0.42, look.heading ?? INK) + lines(x + 7.5, y + 11.5, w - 11, Math.max(1, Math.floor((h - 14) / 5)), 5, look.lines ?? GREY);

/** The usual page, filling the frame. */
export const page = (look: DocLook = {}): string => doc(9, 5, 34, 46, look);

/** A small page with no margin: one of a row. */
export const mini = (x: number, y: number, w: number, h: number, paper = PAPER): string =>
  sheet(x, y, w, h, paper, false) + rect(x + 3, y + 3.5, w * 0.45, 2.2, INK, 'rx="1"') + lines(x + 3, y + 8, w - 6, Math.max(1, Math.floor((h - 10) / 4)), 4, GREY, 1.8);

/** A page that shows only its number. */
export const numbered = (x: number, y: number, w: number, h: number, label: string): string => sheet(x, y, w, h, PAPER, false) + text(x + w / 2, y + h * 0.66, label, 12, '#7B818C', 'middle');

/** The four pages of a 2 × 2 grid. */
export const four = (labels: readonly [string, string, string, string]): string =>
  numbered(4, 2, 20, 24, labels[0]) + numbered(28, 2, 20, 24, labels[1]) + numbered(4, 30, 20, 24, labels[2]) + numbered(28, 30, 20, 24, labels[3]);

/** A pill label: a size, a file type. `right` puts its right end at x. */
export const badge = (x: number, y: number, words: string, fill: string, size = 7, right = false, ink = '#fff'): string => {
  const w = words.length * size * 0.6 + size * 1.1;
  const h = size * 1.55;
  const left = right ? x - w : x;
  return rect(left, y, w, h, fill, `rx="${n(h / 2)}"`) + text(left + w / 2, y + h * 0.71, words, size, ink, 'middle');
};

/** A landscape: sky, sun and two hills. */
export const picture = (x: number, y: number, w: number, h: number): string =>
  rect(x, y, w, h, SKY) +
  `<circle cx="${n(x + w * 0.72)}" cy="${n(y + h * 0.32)}" r="${n(Math.min(w, h) * 0.15)}" fill="${SUN}"/>` +
  `<path d="M${n(x)} ${n(y + h)}V${n(y + h * 0.66)}L${n(x + w * 0.3)} ${n(y + h * 0.4)}L${n(x + w * 0.55)} ${n(y + h * 0.7)}L${n(x + w * 0.72)} ${n(y + h * 0.55)}L${n(x + w)} ${n(y + h * 0.78)}V${n(y + h)}Z" fill="${HILL}"/>` +
  `<path d="M${n(x)} ${n(y + h)}V${n(y + h * 0.86)}L${n(x + w * 0.45)} ${n(y + h * 0.76)}L${n(x + w)} ${n(y + h * 0.9)}V${n(y + h)}Z" fill="${HILL_NEAR}"/>`;

/** A printed photo, turned by `turn` degrees. */
export const photo = (x: number, y: number, w: number, h: number, turn = 0): string =>
  `<g transform="rotate(${turn} ${n(x + w / 2)} ${n(y + h / 2)})">${sheet(x, y, w, h, PAPER, false)}${picture(x + 1.5, y + 1.5, w - 3, h - 3)}</g>`;

/** A head-and-shoulders photo in a paper frame. */
export const portrait = (x: number, y: number, w: number, h: number): string =>
  rect(x - 1.5, y - 1.5, w + 3, h + 3, PAPER, 'rx="1.6"') +
  rect(x, y, w, h, '#9CC7E3') +
  `<path d="M${n(x + w * 0.12)} ${n(y + h)}C${n(x + w * 0.14)} ${n(y + h * 0.74)} ${n(x + w * 0.32)} ${n(y + h * 0.68)} ${n(x + w * 0.5)} ${n(y + h * 0.68)}S${n(x + w * 0.86)} ${n(y + h * 0.74)} ${n(x + w * 0.88)} ${n(y + h)}Z" fill="#2F5D8C"/>` +
  rect(x + w * 0.44, y + h * 0.56, w * 0.12, h * 0.14, '#D9A27A') +
  `<ellipse cx="${n(x + w * 0.5)}" cy="${n(y + h * 0.42)}" rx="${n(w * 0.21)}" ry="${n(h * 0.2)}" fill="#E9B68C"/>` +
  `<path d="M${n(x + w * 0.28)} ${n(y + h * 0.42)}C${n(x + w * 0.26)} ${n(y + h * 0.15)} ${n(x + w * 0.74)} ${n(y + h * 0.15)} ${n(x + w * 0.72)} ${n(y + h * 0.4)}C${n(x + w * 0.62)} ${n(y + h * 0.3)} ${n(x + w * 0.4)} ${n(y + h * 0.3)} ${n(x + w * 0.28)} ${n(y + h * 0.42)}Z" fill="#3A2A22"/>` +
  `<circle cx="${n(x + w * 0.43)}" cy="${n(y + h * 0.44)}" r="${n(w * 0.022)}" fill="${INK}"/><circle cx="${n(x + w * 0.57)}" cy="${n(y + h * 0.44)}" r="${n(w * 0.022)}" fill="${INK}"/>`;

/** A handwritten signature. */
export const signature = (x: number, y: number, scale = 1, ink = '#1D3E9E'): string =>
  `<path transform="translate(${n(x)} ${n(y)}) scale(${n(scale)})" d="M0 7C3-1 6-1 5 6C4 11 9 3 11 2C13 1 12 8 14 7C16 6 17 2 19 3C21 4 20 8 23 6C26 4 28 3 33 5" fill="none" stroke="${ink}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`;

/** A padlock, its shackle open or shut. */
export const padlock = (cx: number, cy: number, s: number, open: boolean, body = '#F2C14E'): string => {
  const shackle = open ? `M${n(cx + 4 * s)} ${n(cy - 2 * s)}V${n(cy - 9 * s)}a${n(4 * s)} ${n(4 * s)} 0 0 0 ${n(-8 * s)} 0V${n(cy - 6.5 * s)}` : `M${n(cx - 4 * s)} ${n(cy - 2 * s)}V${n(cy - 6 * s)}a${n(4 * s)} ${n(4 * s)} 0 0 1 ${n(8 * s)} 0V${n(cy - 2 * s)}`;
  return (
    `<path d="${shackle}" fill="none" stroke="${body}" stroke-width="${n(2 * s)}" stroke-linecap="round"/>` +
    rect(cx - 6 * s, cy - 2.5 * s, 12 * s, 10 * s, body, `rx="${n(1.6 * s)}"`) +
    `<circle cx="${n(cx)}" cy="${n(cy + 1.6 * s)}" r="${n(1.3 * s)}" fill="#5a3f08"/>` +
    rect(cx - 0.5 * s, cy + 2 * s, s, 2.6 * s, '#5a3f08')
  );
};

/** A tick in a disc; 'acc' draws the disc in the family's colour. */
export const tick = (cx: number, cy: number, r: number, disc = GREEN): string =>
  `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" ${disc === 'acc' ? 'class="pass-acc"' : `fill="${disc}"`}/>` +
  `<path d="M${n(cx - r * 0.45)} ${n(cy)}l${n(r * 0.32)} ${n(r * 0.34)}l${n(r * 0.6)} ${n(-r * 0.68)}" fill="none" stroke="${disc === 'acc' ? '#0b0e15' : '#fff'}" stroke-width="${n(r * 0.28)}" stroke-linecap="round" stroke-linejoin="round"/>`;

/** An empty place, outlined in dashes in the page's text colour. */
export const gap = (x: number, y: number, w: number, h: number): string =>
  `<rect class="pass-dash" x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="1.6" fill="none" stroke-width="1" stroke-dasharray="2.2 1.8"/>`;

/** A wooden table top, for a page photographed on it. */
export const table = (): string =>
  rect(0, 0, 52, 56, '#5B3D26', 'rx="3"') + [7, 19, 31, 44].map((y, i) => `<path d="M0 ${y}C14 ${y + 3} 30 ${y - 3} 52 ${y + (i % 2 ? 2 : -2)}" stroke="#6E4A2F" stroke-width="2.4" fill="none"/>`).join('');

/** A tool's two pictures: the file as it comes in, and what the tool makes of it. */
export interface Pass {
  readonly before: string;
  readonly after: string;
}
