/**
 * Every tool's icon: the file as it comes in on the left, the tool's light
 * between, and what the tool makes of it on the right. While the icon is on
 * screen (ui/motion.ts) the page moves through the light, like paper through
 * a scanner: the part still to go is the before, the part that is through is
 * already the after. Standing still it reads the same way: this, then that.
 *
 * The picture is 128 × 64 (slots.ts says where each side sits). Each side is
 * a nested <svg>, which clips to its own half without needing an id (an id
 * would be repeated wherever a card's icon is copied).
 */
import type { ToolId } from '../../ops/tools.ts';
import { CONVERT_PASSES } from './convert.ts';
import type { Pass } from './kit.ts';
import { MARK_PASSES } from './mark.ts';
import { PAGES_PASSES } from './pages.ts';
import { PROTECT_PASSES } from './protect.ts';
import { READ_PASSES } from './read.ts';
import { SLOT } from './slots.ts';

export type { Pass } from './kit.ts';

export const PASSES: Record<ToolId, Pass> = {
  ...PAGES_PASSES,
  ...CONVERT_PASSES,
  ...MARK_PASSES,
  ...PROTECT_PASSES,
  ...READ_PASSES,
};

/** The light: a line down the middle, bent into an arrow that says "becomes". */
const LIGHT = 'M64 7V26.5L69 32L64 37.5V57';


/** A tool's icon as an <svg>, its class `pass` plus `cls`. */
export function passSvg(id: ToolId, cls = ''): string {
  const { before, after } = PASSES[id];
  return (
    `<svg class="pass${cls ? ` ${cls}` : ''}" viewBox="0 0 128 64" aria-hidden="true" focusable="false">` +
    `<svg width="64" height="64" viewBox="0 0 64 64" overflow="hidden"><g class="pass__in"><g transform="translate(${SLOT.before} ${SLOT.top})">${before}</g></g></svg>` +
    `<svg x="64" width="64" height="64" viewBox="64 0 64 64" overflow="hidden"><g class="pass__out"><g transform="translate(${SLOT.after} ${SLOT.top})">${after}</g></g></svg>` +
    `<path class="pass__glow" d="${LIGHT}"/><path class="pass__light" d="${LIGHT}"/></svg>`
  );
}
