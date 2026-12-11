/**
 * The tool icons pass their page through the light (ui/pass/, the motion in
 * components.css) and the family icons move (motion.css), but only while
 * they are on screen: an icon scrolled away costs nothing, and a page of
 * forty cards on a cheap phone moves only the few in view. Nothing moves for
 * anyone who has asked their phone for less motion; without this script the
 * icons are simply still.
 */
import { SLOT } from './pass/slots.ts';

/**
 * A pass moves everything one slot to the right and starts again, so each
 * side needs one more copy waiting a slot to the left: the next file coming
 * in, and the result that is about to come out of the light. Each side's
 * <svg> clips it, so still it shows nothing.
 */
function addFollowers(icon: Element): void {
  const into = icon.querySelector('.pass__in');
  const out = icon.querySelector('.pass__out');
  const before = into?.firstElementChild;
  const after = out?.firstElementChild;
  if (!into || !out || !before || !after || into.childElementCount > 1) return;
  const next = before.cloneNode(true);
  const result = after.cloneNode(true);
  if (!(next instanceof Element) || !(result instanceof Element)) return;
  next.setAttribute('transform', `translate(${SLOT.before - SLOT.step} ${SLOT.top})`);
  result.setAttribute('transform', `translate(${SLOT.after - SLOT.step} ${SLOT.top})`);
  into.prepend(next);
  out.prepend(result);
}

export function liveIcons(): void {
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const seen = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) entry.target.classList.toggle('is-live', entry.isIntersecting);
    },
    { rootMargin: '40px' },
  );
  const watched = new WeakSet<Element>();
  // A pass needs room to be seen: the cards and a tool page's own icon. The small
  // chips show the still picture, and the family icons move in their own way.
  const watch = (root: ParentNode) => {
    for (const icon of root.querySelectorAll(':is(.tool-card__icon svg.pass, svg.pass.drop-zone__icon)')) {
      if (watched.has(icon)) continue;
      watched.add(icon);
      addFollowers(icon);
      seen.observe(icon);
    }
    for (const drawing of root.querySelectorAll(':is(.family__icon, .family-jump) g.act')) {
      const svg = drawing.parentElement;
      if (svg === null || watched.has(svg)) continue;
      watched.add(svg);
      seen.observe(svg);
    }
  };
  watch(document);
  // Icons drawn later (Open a file's suggestions) move too.
  new MutationObserver((records) => {
    for (const record of records) for (const node of record.addedNodes) if (node instanceof Element) watch(node);
  }).observe(document.body, { childList: true, subtree: true });
}
