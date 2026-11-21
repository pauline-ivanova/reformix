import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  ALCANCE_OG_IMAGE,
  buildAlcanceHubDescription,
  buildAlcanceHubTitle,
  buildAlcanceLeafDescription,
  buildAlcanceLeafTitle,
} from './alcance-seo-copy.ts';
import { listAlcanceEntries } from './alcance-registry.ts';

describe('alcance-seo-copy', () => {
  it('shares the montaje OG asset path', () => {
    assert.equal(
      ALCANCE_OG_IMAGE,
      '/images/og-alcance-montaje-muebles-cocinas.webp',
    );
  });

  it('keeps leaf titles/descriptions within SEO length', () => {
    for (const entry of listAlcanceEntries()) {
      const title = buildAlcanceLeafTitle(entry.label);
      const description = buildAlcanceLeafDescription(entry.label);
      assert.ok(
        title.length >= 35 && title.length <= 55,
        `${entry.slug} title=${title.length} «${title}»`,
      );
      assert.ok(
        description.length >= 80 && description.length <= 150,
        `${entry.slug} desc=${description.length} «${description}»`,
      );
      assert.match(title, /cuestionario/i);
      assert.match(title, /Reformix/);
      assert.match(description, /presupuesto cerrado/i);
      assert.match(description, /alcance/i);
      assert.ok(!title.includes('...'), `${entry.slug} title truncated: ${title}`);
      assert.ok(
        !description.includes('...'),
        `${entry.slug} description truncated: ${description}`,
      );
    }
  });

  it('keeps hub title/description within SEO length', () => {
    const title = buildAlcanceHubTitle();
    const description = buildAlcanceHubDescription();
    assert.ok(title.length >= 40 && title.length <= 55, title);
    assert.ok(
      description.length >= 80 && description.length <= 150,
      description,
    );
    assert.match(title, /Cuestionarios de obra/i);
    assert.match(description, /cuestionarios de obra/i);
    assert.ok(!title.includes('...'), title);
    assert.ok(!description.includes('...'), description);
  });
});
