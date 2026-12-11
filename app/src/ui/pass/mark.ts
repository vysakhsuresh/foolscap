import { GREY, INK, RED, doc, gap, heading, lines, page, picture, rect, sheet, signature, text, type Pass } from './kit.ts';

const FIELD = 'stroke="#B9BEC6" stroke-width=".8"';
const HIGHLIGHT = '#FFE45C';

/** A form's labels and boxes; `filled` writes the answers in. */
const form = (filled: boolean): string =>
  sheet(3, 5, 46, 44) +
  heading(10, 10, 14) +
  rect(10, 21, 7, 2.2, GREY, 'rx="1"') +
  rect(20, 18, 25, 8, '#fff', FIELD) +
  (filled ? text(22, 24.3, 'Asha', 6.5) : '') +
  rect(10, 31, 7, 2.2, GREY, 'rx="1"') +
  rect(20, 28, 25, 8, '#fff', FIELD) +
  (filled ? text(22, 34.3, '1990', 6.5) : '') +
  rect(10, 39, 6, 6, '#fff', FIELD) +
  (filled ? '<path d="M11.2 42l1.6 1.8 3.6-4.4" stroke="#6d28d9" stroke-width="1.4" fill="none" stroke-linecap="round"/>' : '') +
  rect(19, 41, 16, 2.2, GREY, 'rx="1"');

/** A statement line with an amount at its right. */
const statement = (amount: string, editing: boolean): string =>
  sheet(2, 10, 48, 32) +
  heading(9, 15, 16) +
  rect(9, 29, 10, 2.2, GREY, 'rx="1"') +
  (editing ? '<rect class="pass-acc" x="22" y="24.6" width="26" height="11" rx="1.6" opacity=".45"/>' : '') +
  text(46, 33, amount, 9, INK, 'end') +
  (editing ? '<rect class="pass-acc" x="46.8" y="25.4" width="1.1" height="9.6"/>' : '') +
  lines(9, 37, 30, 1);

/** Two pages on paper of one colour. */
const twoPages = (paper: string): string => doc(1, 6, 23, 40, { paper }) + doc(28, 10, 23, 40, { paper });

/** The Mark up family: something written, drawn or placed on the page. */
export const MARK_PASSES = {
  watermark: {
    before: page(),
    after: page() + text(26, 31.5, 'DRAFT', 9.5, RED, 'middle', 'opacity=".6" letter-spacing=".4" transform="rotate(-50 26 28)"'),
  },
  'page-numbers': {
    before: [1, 28].map((x) => sheet(x, 6, 23, 38) + heading(x + 7, 11, 9) + lines(x + 7, 17.5, 13, 3)).join(''),
    after: [1, 28]
      .map((x, i) => sheet(x, 6, 23, 38) + heading(x + 7, 11, 9) + lines(x + 7, 17.5, 13, 3) + `<circle class="pass-accs" cx="${x + 13.5}" cy="37" r="4.4" fill="none" stroke-width="1.3"/>` + text(x + 13.5, 39.8, String(i + 1), 7.6, INK, 'middle'))
      .join(''),
  },
  sign: {
    before: sheet(5, 7, 42, 40) + heading(12, 12, 14) + lines(12, 19, 30, 2) + text(12, 40, '×', 7, GREY) + rect(17, 40, 26, 0.9, INK),
    after: sheet(5, 7, 42, 40) + heading(12, 12, 14) + lines(12, 19, 30, 2) + text(12, 40, '×', 7, GREY) + rect(17, 40, 26, 0.9, INK) + signature(17, 29, 0.8),
  },
  // Highlighted, struck out, a sticky note and an arrow.
  'mark-up': {
    before: page(),
    after:
      sheet(9, 5, 34, 46) +
      heading(16.5, 10, 14) +
      rect(15.5, 20.6, 23, 4.4, HIGHLIGHT, 'rx="1"') +
      lines(16.5, 21.5, 23, 6) +
      rect(16.5, 32, 18, 1.1, RED) +
      `<g transform="rotate(8 42 12)">${rect(35, 5, 14, 14, HIGHLIGHT, 'rx="1"')}${rect(38, 9, 8, 1.4, '#B8941D')}${rect(38, 12.5, 6, 1.4, '#B8941D')}</g>` +
      '<path class="pass-accs" d="M49 48L35 38M35 38l1 4.6M35 38l4.6.6" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  },
  'edit-text': {
    before: statement('5,000', false),
    after: statement('8,000', true),
  },
  'add-text': {
    before: page() + gap(14, 30, 26, 12),
    after: sheet(9, 5, 34, 46) + heading(16.5, 10, 14) + lines(16.5, 16.5, 23, 2) + gap(14, 30, 26, 12) + text(17, 39.4, 'Paid', 9, '#5B21B6') + '<rect class="pass-acc" x="36" y="32" width="1.1" height="8.5"/>',
  },
  'edit-images': {
    before: sheet(9, 5, 34, 46) + picture(15.5, 10, 11, 8) + lines(29, 11, 10, 2) + lines(15.5, 31, 23, 3),
    after:
      sheet(9, 5, 34, 46) +
      lines(15.5, 31, 23, 3) +
      picture(15.5, 10, 23, 17) +
      '<rect class="pass-accs" x="15.5" y="10" width="23" height="17" fill="none" stroke-width=".9"/>' +
      (
        [
          [15.5, 10],
          [38.5, 10],
          [15.5, 27],
          [38.5, 27],
        ] as const
      )
        .map(([x, y]) => `<rect class="pass-accs" x="${x - 1.6}" y="${y - 1.6}" width="3.2" height="3.2" fill="#fff" stroke-width=".8"/>`)
        .join(''),
  },
  'add-image': {
    before: sheet(9, 5, 34, 46) + lines(15.5, 11, 13, 3) + lines(15.5, 30, 23, 3),
    after: sheet(9, 5, 34, 46) + lines(15.5, 11, 13, 3) + lines(15.5, 30, 23, 3) + rect(30, 9, 11, 11, '#7c3aed', 'rx="2.6"') + rect(30, 15, 11, 5, '#a21caf', 'rx="2.6" opacity=".6"') + text(35.5, 17.6, 'A', 8, '#fff', 'middle'),
  },
  'fill-form': {
    before: form(false),
    after: form(true),
  },
  background: {
    before: twoPages('#FCFCFA'),
    after: twoPages('#F1D7AF'),
  },
  'create-form': {
    before:
      sheet(3, 5, 46, 44) +
      heading(10, 10, 14) +
      [21, 31].map((y) => rect(10, y, 7, 2.2, GREY, 'rx="1"') + `<path d="M20 ${y + 2}H45" stroke="${INK}" stroke-width=".9" stroke-dasharray="1.6 1.1"/>`).join('') +
      rect(10, 39, 6, 6, 'none', 'stroke="#6B7280" stroke-width=".8"') +
      rect(19, 41, 16, 2.2, GREY, 'rx="1"'),
    after:
      sheet(3, 5, 46, 44) +
      heading(10, 10, 14) +
      [21, 31].map((y) => rect(10, y, 7, 2.2, GREY, 'rx="1"') + `<rect class="pass-accs" x="20" y="${y - 3}" width="25" height="8" rx="1.2" fill="#EFE7FF" stroke-width="1"/>`).join('') +
      '<rect class="pass-acc" x="22" y="19.5" width="1" height="5"/>' +
      '<rect class="pass-accs" x="10" y="39" width="6" height="6" rx="1" fill="#EFE7FF" stroke-width="1"/>' +
      rect(19, 41, 16, 2.2, GREY, 'rx="1"'),
  },
  'header-footer': {
    before: sheet(9, 5, 34, 46) + lines(16.5, 15, 23, 5),
    after: sheet(9, 5, 34, 46) + rect(16.5, 9, 12, 2.4, INK, 'rx="1"') + '<rect class="pass-acc" x="16.5" y="12.4" width="23" height="1"/>' + lines(16.5, 15, 23, 5) + '<rect class="pass-acc" x="16.5" y="42" width="23" height="1"/>' + rect(31, 45, 8.5, 2, GREY, 'rx="1"'),
  },
} satisfies Record<string, Pass>;
