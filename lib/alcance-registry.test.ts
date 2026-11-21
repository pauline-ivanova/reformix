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

  it('keeps non-live entries out of live CTA helper', () => {
    assert.equal(getLiveAlcanceEntry('reformas-cocinas'), null);
    assert.equal(getLiveAlcanceEntry('reformas-banos'), null);
    assert.equal(getAlcanceEntry('reformas-cocinas')?.status, 'draft');
    assert.equal(getAlcanceEntry('reformas-banos')?.status, 'draft');
    assert.equal(getAlcanceEntry('pintura-interior')?.status, 'draft');
    assert.equal(getAlcanceEntry('instalacion-papel-pintado')?.status, 'draft');
    assert.equal(getAlcanceEntry('pladur')?.status, 'draft');
    assert.equal(getAlcanceEntry('alicatado')?.status, 'draft');
    assert.equal(getAlcanceEntry('reformas-integrales-pisos')?.status, 'draft');
    assert.equal(getAlcanceEntry('hoteles-alojamientos')?.status, 'draft');
    assert.equal(getAlcanceEntry('ventanas')?.status, 'draft');
  });

  it('covers all leaf slugs once (no hubs)', () => {
    const slugs = listAlcanceEntries().map((e) => e.slug);
    assert.equal(new Set(slugs).size, slugs.length);
    assert.equal(slugs.length, 28);
    assert.ok(!slugs.includes('reformas-integrales'));
    assert.ok(!slugs.includes('servicios-tecnicos'));
    assert.ok(!slugs.includes('otro'));
  });

  it('only montaje is live until wave shipment', () => {
    const live = listAlcanceEntries().filter((e) => e.status === 'live');
    assert.deepEqual(
      live.map((e) => e.slug),
      ['montaje-muebles-cocinas'],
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
