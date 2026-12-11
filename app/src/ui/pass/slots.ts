/**
 * Where a tool icon's two pictures sit in its 128 × 64 frame: the before at
 * x 6, the after at x 70, so one slot to the right is 64. Its own file so the
 * motion (ui/motion.ts, on every page) does not carry the drawings with it.
 */
export const SLOT = { before: 6, after: 70, top: 4, step: 64 } as const;
