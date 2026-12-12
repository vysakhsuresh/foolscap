/**
 * The mark: the Folded F. One strip of foolscap folded twice into an F,
 * cream on the front and magenta on the back, where each arm turns out of
 * the stem along a crease. Drawn flat in Sheaf's colours (navy, cream, its
 * magenta lifted a little brighter), because Foolscap is Sheaf on the web.
 *
 * One drawing, used everywhere: the header and the way home
 * (scripts/gen-pages.ts), the share pictures (scripts/gen-og.ts) and every
 * icon file (scripts/gen-brand.ts). The fold throws a thin shadow on the
 * stem under each arm; below about 40 pixels that shadow is under a pixel
 * and only blurs, so small sizes leave it out.
 */
export const BRAND = {
  navy: '#101A2B',
  paper: '#F7F5EF',
  margin: '#FF2D87',
} as const;

/** On a 100 grid. The stem's front: a strip 18 wide, from the top crease down. */
const STEM = 'M26 31H44V87H26Z';
/** The arms' backs: each starts at a 45° crease across the stem and runs right. */
const ARMS = 'M26 31L44 13H76V31ZM30 63L44 49H64V63Z';
/** Where each arm's shadow falls on the stem. */
const SHADOWS = 'M26 31H44V34.5H26ZM30 63H44V66.5H30Z';

/** The F's own box, 26–76 across and 13–87 down, with a little room. */
const CROPS = { tall: '24 11 54 78', square: '13 11 78 78' } as const;

function drawing(front: string, shadows: boolean): string {
  return (
    `<path class="mark__front" d="${STEM}" fill="${front}"/>` +
    (shadows ? `<path d="${SHADOWS}" fill="${BRAND.navy}" fill-opacity=".16"/>` : '') +
    `<path d="${ARMS}" fill="${BRAND.margin}"/>`
  );
}

const scaled = (body: string, scale: number) => (scale === 1 ? body : `<g transform="translate(50 50) scale(${scale}) translate(-50 -50)">${body}</g>`);

export interface MarkOptions {
  /** 'tile': the F on Sheaf's navy, rounded. 'square': the same, full bleed, for an icon a platform rounds itself. */
  readonly ground?: 'tile' | 'square';
  /** Small sizes: no shadows. */
  readonly small?: boolean;
  /** Shrinks the drawing towards the middle (a maskable icon keeps it inside the safe circle). */
  readonly scale?: number;
  /** Extra attributes for the <svg> element (class, size, aria). */
  readonly attrs?: string;
}

/** The mark on Sheaf's navy tile: the share pictures. */
export function markSvg({ ground = 'tile', small = false, scale = 1, attrs = 'xmlns="http://www.w3.org/2000/svg"' }: MarkOptions = {}): string {
  const back = `<rect width="100" height="100"${ground === 'tile' ? ' rx="22"' : ''} fill="${BRAND.navy}"/>`;
  return `<svg ${attrs} viewBox="0 0 100 100">${back}${scaled(drawing(BRAND.paper, !small), scale)}</svg>`;
}

/** How much of the drawing to keep: the fold's shadows only where they are a pixel or more. */
type Detail = 'tiny' | 'small' | 'full';

/**
 * The mark as part of the page, for the header and the way home: no tile,
 * the F straight on the page's own ground. The front is cream on the dark
 * theme; the light theme restyles `.mark__front` to navy (components.css),
 * because cream on a light page is not there at all. `crop` trims the
 * drawing to the F: 'tall' for a box shaped like it, 'square' to fill a
 * square one.
 *
 * The icon files draw the same thing: the favicon on nothing at all (the tab
 * is its ground, and `adaptive` picks the front's colour from the browser's
 * own light or dark), the install icons on the site's dark ground, because a
 * phone fills an icon's empty corners with black anyway.
 */
export function siteMarkSvg({
  small = false,
  detail = small ? 'small' : 'full',
  crop,
  attrs = '',
  ground,
  scale = 1,
  adaptive = false,
}: {
  readonly small?: boolean;
  readonly detail?: Detail;
  readonly crop?: keyof typeof CROPS;
  readonly attrs?: string;
  /** A solid ground: rounded like an app tile, or full bleed for a platform that rounds it itself. */
  readonly ground?: { readonly colour: string; readonly round: boolean };
  /** Shrinks the drawing towards the middle (a maskable icon keeps it inside the safe circle). */
  readonly scale?: number;
  readonly adaptive?: boolean;
} = {}): string {
  const box = crop ? CROPS[crop] : '0 0 100 100';
  const style = adaptive ? `<style>.mark__front{fill:${BRAND.paper}}@media (prefers-color-scheme: light){.mark__front{fill:${BRAND.navy}}}</style>` : '';
  const back = ground ? `<rect width="100" height="100"${ground.round ? ' rx="22"' : ''} fill="${ground.colour}"/>` : '';
  return `<svg ${attrs} viewBox="${box}">${style}${back}${scaled(drawing(BRAND.paper, detail === 'full'), scale)}</svg>`;
}
