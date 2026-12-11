import { GREEN, RED, badge, doc, four, gap, heading, lines, mini, numbered, page, picture, sheet, text, tick, type Pass } from './kit.ts';

/** The Pages family: what each tool does to a document's pages. */
export const PAGES_PASSES = {
  merge: {
    before: doc(1, 8, 23, 34) + doc(28, 13, 23, 34),
    after: sheet(14, 3, 30, 46) + doc(10, 7, 30, 46),
  },
  split: {
    before: sheet(16, 1, 30, 46) + sheet(13, 3, 30, 46) + doc(10, 5, 30, 46),
    after: mini(0, 14, 15, 24) + mini(18.5, 14, 15, 24) + mini(37, 14, 15, 24),
  },
  // The second page lies on its side; afterwards all four are upright and in order.
  organise: {
    before:
      numbered(4, 2, 20, 24, '3') +
      numbered(28, 2, 20, 24, '1') +
      numbered(4, 30, 20, 24, '4') +
      sheet(26.5, 32, 23, 20, undefined, false) +
      text(38, 46, '2', 12, '#7B818C', 'middle', 'transform="rotate(90 38 42)"'),
    after: four(['1', '2', '3', '4']),
  },
  'extract-pages': {
    before: four(['1', '2', '3', '4']),
    after: numbered(4, 2, 20, 24, '1') + tick(23, 4, 3.8, 'acc') + gap(28, 2, 20, 24) + numbered(4, 30, 20, 24, '3') + tick(23, 32, 3.8, 'acc') + gap(28, 30, 20, 24),
  },
  'insert-pages': {
    before: mini(1, 10, 15, 24) + gap(18.5, 10, 15, 24) + text(26, 26.5, '+', 13, 'acc', 'middle') + mini(36, 10, 15, 24) + text(8.5, 47, '1', 9, 'ink', 'middle') + text(43.5, 47, '2', 9, 'ink', 'middle'),
    after:
      mini(1, 10, 15, 24) +
      mini(18.5, 10, 15, 24, '#DDF6FF') +
      '<rect class="pass-accs" x="18.5" y="10" width="15" height="24" rx="1.8" fill="none" stroke-width="1.2"/>' +
      mini(36, 10, 15, 24) +
      text(8.5, 47, '1', 9, 'ink', 'middle') +
      text(26, 47, '2', 9, 'acc', 'middle') +
      text(43.5, 47, '3', 9, 'ink', 'middle'),
  },
  crop: {
    before: sheet(3, 1, 46, 54) + heading(15, 14, 12) + lines(15, 20, 22, 3) + picture(15, 36, 22, 9),
    after:
      sheet(11, 10, 30, 38) +
      heading(15, 14, 12) +
      lines(15, 20, 22, 3) +
      picture(15, 36, 22, 9) +
      ['M8 14V7H15', 'M37 7H44V14', 'M8 44V51H15', 'M37 51H44V44'].map((d) => `<path class="pass-accs" d="${d}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`).join(''),
  },
  bookmarks: {
    before: page(),
    after:
      [10, 19, 28].map((y, i) => `<rect class="pass-acc" x="37" y="${y}" width="11" height="6.5" rx="1.6" opacity="${[1, 0.75, 0.5][i]}"/>`).join('') +
      page() +
      '<path class="pass-acc" d="M16 4h5v11l-2.5-2.4L16 15z"/>',
  },
  'page-labels': {
    before: mini(2, 6, 14, 20) + mini(19, 6, 14, 20) + mini(36, 6, 14, 20) + ['1', '2', '3'].map((l, i) => text(9 + i * 17, 42, l, 10, 'ink', 'middle')).join(''),
    after: mini(2, 6, 14, 20) + mini(19, 6, 14, 20) + mini(36, 6, 14, 20) + ['i', 'ii', '1'].map((l, i) => text(9 + i * 17, 42, l, 10, i < 2 ? 'acc' : 'ink', 'middle')).join(''),
  },
  'split-by-size': {
    before: sheet(14, 8, 30, 40) + sheet(11, 10, 30, 40) + doc(8, 12, 30, 40) + badge(52, 1, '40 MB', RED, 7, true),
    after: [1, 28].map((x) => sheet(x + 3, 18, 21, 30) + mini(x, 20, 21, 30) + badge(x - 0.8, 8, '20 MB', GREEN, 6)).join(''),
  },
} satisfies Record<string, Pass>;
