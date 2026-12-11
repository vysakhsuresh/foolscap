import { BLUE, GREEN, GREY, INK, ORANGE, PALE, PAPER, PURPLE, RED, badge, doc, four, gap, heading, lines, photo, picture, portrait, rect, sheet, signature, text, type Pass } from './kit.ts';

const WORD_BLUE = { heading: BLUE, lines: '#9DB3DD' } as const;
const RULE = '#C6CBD2';

/** A phone with a page on its screen. */
const phone = (screen: string): string => rect(13, 1, 26, 54, '#14161C', 'rx="4.5" stroke="#3A3F4B" stroke-width="1"') + rect(15.5, 5, 21, 46, PAPER, 'rx="1"') + screen;

/** The Convert and print family: one kind of file in, another out. */
export const CONVERT_PASSES = {
  compress: {
    before: sheet(14, 6, 32, 42) + sheet(12, 8, 32, 42) + sheet(10, 10, 32, 42) + doc(8, 12, 32, 42) + badge(52, 1, '8.4 MB', RED, 7, true),
    after: doc(8, 12, 32, 42) + badge(52, 1, '1.2 MB', GREEN, 7, true),
  },
  'compress-image': {
    before: portrait(6, 8, 38, 44) + badge(52, 1, '3.1 MB', RED, 7, true),
    after: portrait(11, 14, 28, 33) + badge(52, 1, '48 KB', GREEN, 7, true),
  },
  'pdf-to-word': {
    before: doc(10, 8, 34, 44) + badge(3, 2, 'PDF', RED),
    after: doc(10, 8, 34, 44, WORD_BLUE) + rect(36, 19.2, 1.1, 5.4, BLUE) + badge(3, 2, 'DOCX', BLUE),
  },
  'pdf-to-excel': {
    before:
      sheet(5, 8, 43, 44) +
      heading(12, 13, 16) +
      [0, 1, 2, 3, 4, 5].map((r) => rect(12, 20 + r * 5, 11, 2.2, GREY, 'rx="1"') + rect(27, 20 + r * 5, 8, 2.2, GREY, 'rx="1"') + rect(38, 20 + r * 5, 6, 2.2, GREY, 'rx="1"')).join('') +
      badge(2, 2, 'PDF', RED),
    after:
      sheet(5, 8, 43, 44, PAPER, false) +
      rect(5, 8, 43, 7, '#BFE5CC', 'rx="1.8"') +
      [0, 1, 2, 3, 4, 5, 6, 7].map((r) => rect(5, 15 + r * 5, 43, 0.6, RULE)).join('') +
      [20, 34].map((x) => rect(x, 8, 0.6, 44, RULE)).join('') +
      [0, 1, 2, 3, 4, 5, 6].map((r) => rect(8, 17.5 + r * 5, 9, 2, INK, 'rx="1" opacity=".65"') + rect(23, 17.5 + r * 5, 8, 2, INK, 'rx="1" opacity=".65"') + rect(37, 17.5 + r * 5, 8, 2, GREEN, 'rx="1"')).join('') +
      badge(2, 2, 'XLSX', GREEN),
  },
  'pdf-to-powerpoint': {
    before: doc(12, 8, 28, 42) + badge(5, 2, 'PDF', RED),
    after:
      sheet(1, 14, 50, 32, PAPER, false) +
      heading(6, 19, 20) +
      [0, 1, 2].map((r) => `<circle cx="7.5" cy="${28.1 + r * 5.5}" r="1.3" fill="${ORANGE}"/>` + rect(10.5, 27 + r * 5.5, 14 - r * 2, 2.2, GREY, 'rx="1"')).join('') +
      picture(29, 25, 18, 16) +
      badge(2, 4, 'PPTX', ORANGE),
  },
  // Text too small to read on a phone, then the same words set to fit it.
  'pdf-to-epub': {
    before: phone(rect(17.5, 7, 8, 1.6, INK) + Array.from({ length: 14 }, (_, r) => rect(17.5, 10.5 + r * 2.8, 7.6, 0.9, GREY) + rect(27, 10.5 + r * 2.8, 7.6, 0.9, GREY)).join('')) + badge(2, 2, 'PDF', RED),
    after: phone(rect(18, 8.5, 12, 3.4, INK, 'rx="1.2"') + lines(18, 16, 16, 6, 5.4, '#6B7280', 2.8)) + badge(2, 2, 'EPUB', PURPLE),
  },
  'office-to-pdf': {
    before: doc(10, 8, 34, 44, WORD_BLUE) + badge(3, 2, 'DOCX', BLUE),
    after: doc(10, 8, 34, 44) + badge(3, 2, 'PDF', RED),
  },
  // Into a box for keeping.
  'pdf-a': {
    before: doc(11, 8, 30, 44) + badge(4, 2, 'PDF', RED),
    after: doc(11, 2, 30, 40) + rect(3, 26, 46, 29, '#7D5C3A', 'rx="1.6"') + rect(3, 26, 46, 5, '#9C7650', 'rx="1.6"') + rect(17, 36, 18, 9, PAPER, 'rx="1"') + rect(20, 39.4, 12, 2, INK, 'rx="1"') + badge(3, 2, 'PDF/A', GREEN, 6.5),
  },
  'rent-receipts': {
    before: sheet(7, 5, 38, 46) + rect(13, 11, 18, 3, PALE, 'rx="1"') + [20, 27, 34].map((y) => rect(13, y, 28, 0.9, PALE)).join('') + gap(31, 39, 9, 9),
    after: sheet(13, 1, 38, 46) + sheet(10, 3, 38, 46) + sheet(7, 5, 38, 46) + heading(13, 10, 16) + text(13, 23, 'Rs 15,000', 6.4) + rect(13, 27, 24, 2, GREY, 'rx="1"') + rect(31, 39, 9, 9, '#E59A8A', 'rx="1"') + signature(13, 37, 0.55),
  },
  'images-to-pdf': {
    before: photo(1, 6, 24, 18, -10) + photo(26, 3, 24, 18, 8) + photo(12, 28, 27, 20, -3),
    after: sheet(14, 4, 32, 44) + sheet(10, 8, 32, 44) + picture(16.5, 13, 23, 17) + lines(16.5, 34, 23, 2) + badge(3, 42, 'PDF', RED),
  },
  'pdf-to-images': {
    before: sheet(9, 6, 34, 46) + heading(16, 11, 13) + picture(16, 17, 23, 14) + lines(16, 35, 23, 3) + badge(3, 2, 'PDF', RED),
    after: photo(1, 4, 24, 19) + photo(27, 4, 24, 19) + photo(1, 29, 24, 19) + photo(27, 29, 24, 19) + badge(2, 1, 'JPG', GREEN, 6.5),
  },
  'n-up': {
    before: four(['1', '2', '3', '4']),
    after:
      sheet(1, 0, 50, 56, PAPER, false) +
      (
        [
          [4, 2, '1'],
          [28, 2, '2'],
          [4, 30, '3'],
          [28, 30, '4'],
        ] as const
      )
        .map(([x, y, l]) => rect(x + 0.5, y + 0.5, 19, 23, '#FBF9F4', 'stroke="#C9CDD3" stroke-width=".7"') + text(x + 10, y + 16, l, 11, '#7B818C', 'middle'))
        .join(''),
  },
  'extract-images': {
    before: sheet(5, 3, 42, 50) + picture(11, 8, 16, 12) + lines(30, 9, 13, 3) + lines(11, 25, 32, 2) + picture(25, 35, 18, 12) + lines(11, 36, 10, 3),
    after: photo(14, 2, 34, 25, 4) + photo(3, 25, 36, 27, -3) + badge(5, 27, 'JPG', GREEN, 6),
  },
} satisfies Record<string, Pass>;
