/**
 * Every tool's icon (app/src/ui/pass/): the file going in and what comes out.
 * Each tool has both pictures and no two tools share them; the markup is safe
 * under the tool pages' policy (no style attribute) and safe to copy into a
 * chip (no id); and each side is its own clipping <svg>, as motion.ts expects.
 */
import { describe, expect, it } from 'vitest';
import { TOOLS } from '../../app/src/ops/tools';
import { PASSES, passSvg } from '../../app/src/ui/pass/index';

describe('tool icons', () => {
  it('draws a before and an after for every tool, and only for tools', () => {
    expect(Object.keys(PASSES).sort()).toEqual(TOOLS.map((t) => t.id).sort());
    for (const tool of TOOLS) {
      const pass = PASSES[tool.id];
      expect(pass.before.length, tool.id).toBeGreaterThan(40);
      expect(pass.after.length, tool.id).toBeGreaterThan(40);
      expect(pass.before, `${tool.id}: the result must differ from the file`).not.toBe(pass.after);
    }
  });

  it('never draws two tools the same way', () => {
    const seen = new Map<string, string>();
    for (const tool of TOOLS) {
      const { before, after } = PASSES[tool.id];
      const key = `${before}|${after}`;
      expect(seen.get(key), tool.id).toBeUndefined();
      seen.set(key, tool.id);
    }
  });

  it('writes markup the tool pages can carry and a chip can copy', () => {
    for (const tool of TOOLS) {
      const svg = passSvg(tool.id, 'related__icon');
      expect(svg, tool.id).not.toMatch(/\sstyle=/);
      expect(svg, tool.id).not.toMatch(/\sid=/);
      expect(svg, tool.id).not.toMatch(/url\(#/);
      expect(svg.match(/<svg\b/g)?.length, tool.id).toBe(3);
      expect(svg.match(/<\/svg>/g)?.length, tool.id).toBe(3);
      expect(svg, tool.id).toMatch(/^<svg class="pass related__icon" viewBox="0 0 128 64" aria-hidden="true" focusable="false">/);
      expect(svg.match(/class="pass__in"/g)?.length, tool.id).toBe(1);
      expect(svg.match(/class="pass__out"/g)?.length, tool.id).toBe(1);
    }
  });
});
