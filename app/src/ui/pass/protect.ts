import { GREEN, GREY, INK, PALE, PAPER, RAG, badge, doc, heading, lines, padlock, page, rect, sheet, text, tick, type Pass } from './kit.ts';

/** A page whose words have gone pale under a shut padlock. */
const locked = (): string => sheet(9, 5, 34, 46) + Array.from({ length: 8 }, (_, r) => rect(16.5, 11 + r * 5, 23 * (RAG[r] ?? 1), 2.2, PALE, 'rx="1"')).join('') + padlock(26, 29, 1.6, false);

/** A page with a heading and a label, ready for a number under them. */
const card = (): string => sheet(3, 8, 46, 38) + heading(10, 13, 14) + rect(10, 21, 10, 2, GREY, 'rx="1"');

/** The Protect family: a lock, a seal, or something taken out for good. */
export const PROTECT_PASSES = {
  'add-password': {
    before: page(),
    after: locked(),
  },
  'remove-password': {
    before: locked(),
    after: page() + padlock(41, 16, 1.05, true),
  },
  // Sealed: a rosette with a tick.
  'digital-sign': {
    before: page(),
    after:
      page() +
      '<path d="M31 41l-3.4 12 4.4-2.6 2.6 4.3 2.4-12z M41 41l3.4 12-4.4-2.6-2.6 4.3-2.4-12z" fill="#15803d"/>' +
      tick(36, 37, 8, GREEN) +
      '<circle class="pass-accs" cx="36" cy="37" r="9.2" fill="none" stroke-width="1"/>',
  },
  // The number is painted over and gone from the page, not covered.
  'remove-areas': {
    before: card() + text(10, 32, '4821 7730', 6.8, INK, 'start', 'font-family="ui-monospace,Menlo,Consolas,monospace"') + lines(10, 37, 32, 1),
    after: card() + rect(9, 25.5, 38, 8.5, '#121418', 'rx=".6"') + lines(10, 37, 32, 1),
  },
  'document-details': {
    before: doc(2, 7, 30, 42) + (
      [
        ['Author', 8],
        ['GPS', 19],
        ['Dates', 30],
      ] as const
    )
      .map(([words, y]) => badge(26, y, words, '#E2E8F0', 5.5, false, '#1F2937'))
      .join(''),
    after: doc(2, 7, 30, 42) + tick(42, 26, 7.5, GREEN),
  },
  // A spreadsheet clipped to the PDF.
  attachments: {
    before: page(),
    after:
      page() +
      sheet(31, 4, 17, 22, PAPER, false) +
      rect(31, 4, 17, 5.5, GREEN, 'rx="1.6"') +
      text(39.5, 8.3, 'XLSX', 4.2, '#fff', 'middle') +
      lines(34, 12, 11, 3, 4, GREY, 1.6) +
      '<path d="M37 1v12a2.6 2.6 0 0 0 5.2 0V3.6a1.8 1.8 0 0 0-3.6 0v8.4" stroke="#D6DCE4" stroke-width="1.5" fill="none" stroke-linecap="round"/>',
  },
} satisfies Record<string, Pass>;
