import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  ALCANCE_MONTAJE_URL,
  getAlcanceEntry,
  getLiveAlcanceEntry,
  listAlcanceEntries,
  listBrowsableAlcanceEntries,
  listAlcanceHubSections,
} from './alcance-registry.ts';

describe('alcance-registry', () => {
  it('lists montaje as live with canonical URL', () => {
    const montaje = getLiveAlcanceEntry('montaje-muebles-cocinas');
    assert.ok(montaje);
    assert.equal(montaje.status, 'live');
    assert.equal(
      montaje.url,
      'https://www.reformix.barcelona/alcance-proyecto/montaje-muebles-cocinas',
    );
    assert.equal(ALCANCE_MONTAJE_URL, montaje.url);
  });

  it('exposes live CTA helper for shipped leaf questionnaires', () => {
    assert.equal(getLiveAlcanceEntry('reformas-cocinas')?.status, 'live');
    assert.equal(getLiveAlcanceEntry('reformas-banos')?.status, 'live');
    assert.equal(getAlcanceEntry('pintura-interior')?.status, 'live');
    assert.equal(getAlcanceEntry('instalacion-papel-pintado')?.status, 'live');
    assert.equal(getAlcanceEntry('pladur')?.status, 'live');
    assert.equal(getAlcanceEntry('alicatado')?.status, 'live');
    assert.equal(getAlcanceEntry('reformas-integrales-pisos')?.status, 'live');
    assert.equal(getAlcanceEntry('hoteles-alojamientos')?.status, 'live');
    assert.equal(getAlcanceEntry('ventanas')?.status, 'live');
  });

  it('covers all leaf slugs once (no hubs)', () => {
    const slugs = listAlcanceEntries().map((e) => e.slug);
    assert.equal(new Set(slugs).size, slugs.length);
    assert.equal(slugs.length, 28);
    assert.ok(!slugs.includes('reformas-integrales'));
    assert.ok(!slugs.includes('servicios-tecnicos'));
    assert.ok(!slugs.includes('otro'));
  });

  it('all 28 leaf questionnaires are live for contact CTA', () => {
    const live = listAlcanceEntries().filter((e) => e.status === 'live');
    assert.equal(live.length, 28);
    assert.equal(
      listAlcanceEntries().filter((e) => e.status === 'draft').length,
      0,
    );
  });

  it('hub lists only pages that exist (live + draft)', () => {
    const browsable = listBrowsableAlcanceEntries();
    assert.ok(browsable.every((e) => e.status === 'live' || e.status === 'draft'));
    assert.equal(browsable.length, 28);
    assert.ok(!browsable.some((e) => e.status === 'spec'));
  });

  it('hub sections follow header groups', () => {
    const sections = listAlcanceHubSections();
    assert.deepEqual(
      sections.map((s) => s.id),
      ['integrales', 'por-estancia', 'tecnicos', 'comerciales'],
    );
    assert.equal(
      getAlcanceEntry('montaje-muebles-cocinas')?.group,
      'tecnicos',
    );
    assert.ok(
      sections
        .find((s) => s.id === 'tecnicos')
        ?.items.some((i) => i.slug === 'montaje-muebles-cocinas'),
    );
  });
});
