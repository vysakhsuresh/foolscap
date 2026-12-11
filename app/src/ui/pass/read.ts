import { GREY, INK, PAPER, RAG, RED, SLATE, badge, doc, heading, lines, picture, rect, sheet, table, text, type Pass } from './kit.ts';

const SCAN_PAPER = '#D9D3C4';
const SEARCH = '#F59E0B';

/** The Read and capture family: opening, reading and capturing a document. */
export const READ_PASSES = {
  // Changed words marked in both: red where words went, green where words came.
  compare: {
    before: doc(1, 6, 24, 42) + doc(27, 6, 24, 42),
    after:
      sheet(1, 6, 24, 42) +
      heading(8.5, 11, 10) +
      rect(7.5, 21.6, 16, 4.4, '#F5A3A3', 'rx="1"') +
      lines(8.5, 17.5, 14, 6) +
      rect(8.5, 23.6, 13, 0.9, RED) +
      sheet(27, 6, 24, 42) +
      heading(34.5, 11, 10) +
      rect(33.5, 21.6, 16, 4.4, '#9FE0B5', 'rx="1"') +
      rect(33.5, 31.6, 16, 4.4, '#9FE0B5', 'rx="1"') +
      lines(34.5, 17.5, 14, 6),
  },
  // A file, then the same file open in a reader at page 3 of 12.
  read: {
    before: `<path d="M15 9h16l7 7v30H15z" fill="${PAPER}"/><path d="M31 9v7h7" fill="#D9D3C5"/>` + lines(19, 21, 15, 4) + badge(10, 38, 'PDF', RED),
    after: rect(1, 1, 50, 54, '#191C24', 'rx="3"') + rect(1, 1, 50, 7.5, '#272B35', 'rx="3"') + '<circle class="pass-acc" cx="6" cy="4.8" r="1.6"/>' + text(47, 6.6, '3 / 12', 4.6, '#CBD5E1', 'end') + doc(9, 11, 34, 42),
  },
  summarise: {
    before: sheet(9, 5, 34, 46) + lines(15.5, 10, 24, 13, 3, GREY, 1.4),
    after:
      sheet(9, 5, 34, 46) +
      [12, 23, 34].map((y, i) => `<circle class="pass-acc" cx="17" cy="${y + 1.2}" r="2"/>` + rect(21, y, [17, 13, 16][i] ?? 16, 2.6, INK, 'rx="1.2" opacity=".75"') + rect(21, y + 4.6, [12, 10, 13][i] ?? 12, 1.8, GREY, 'rx=".9"')).join('') +
      '<path class="pass-acc" d="M41 3l1.4 3.6L46 8l-3.6 1.4L41 13l-1.4-3.6L36 8l3.6-1.4z"/>',
  },
  // A skewed photo of a page on a table, then the page straight and clean.
  scan: {
    before: table() + `<g transform="rotate(-10 26 28) skewX(5)">${rect(11, 8, 32, 44, '#000', 'opacity=".35"')}${rect(9, 5, 32, 44, '#CFC8B8')}${heading(14, 10, 13, '#4B4F58')}${lines(14, 17, 22, 6, 5, '#8E939C')}</g>`,
    after: table() + doc(9, 4, 34, 48),
  },
  // A picture of words, then words that select and search.
  ocr: {
    before:
      sheet(9, 5, 34, 46, SCAN_PAPER) +
      Array.from({ length: 7 }, (_, r) => `<path d="M16 ${12 + r * 5.4}H${(16 + 23 * (RAG[r] ?? 1)).toFixed(2)}" stroke="#7E838C" stroke-width="2.2" stroke-dasharray="2.4 .8 1.2 .7 1.8 .9"/>`).join('') +
      (
        [
          [24, 16],
          [35, 30],
          [19, 41],
        ] as const
      )
        .map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".7" fill="#6B6F78"/>`)
        .join(''),
    after:
      sheet(9, 5, 34, 46, SCAN_PAPER) +
      Array.from({ length: 7 }, (_, r) => (r > 0 && r < 4 ? rect(15, 10.2 + r * 5.4, 2 + 23 * (RAG[r] ?? 1), 4, '#9CC3FF') : '') + rect(16, 11 + r * 5.4, 23 * (RAG[r] ?? 1), 2.2, '#4B5563', 'rx="1"')).join('') +
      `<circle cx="37" cy="40" r="6" fill="#fff" fill-opacity=".4" stroke="${SEARCH}" stroke-width="2.2"/><path d="M41.4 44.4l5 5" stroke="${SEARCH}" stroke-width="2.8" stroke-linecap="round"/>`,
  },
  'extract-text': {
    before: sheet(5, 4, 42, 48) + heading(12, 9, 18) + lines(12, 16, 14, 7) + picture(29, 16, 14, 11) + lines(29, 31, 14, 3, 5, GREY, 2.2, 3),
    after: sheet(5, 4, 42, 48, '#FBFBF9', false) + [32, 28, 34, 16, 0, 30, 26, 33, 20].map((w, r) => (w ? rect(9, 8 + r * 4.8, w, 1.8, '#6B7280', 'rx=".3"') : '')).join('') + badge(51, 0, 'TXT', SLATE, 6.5, true),
  },
} satisfies Record<string, Pass>;
